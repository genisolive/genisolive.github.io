// =========================================================
// RADI · Servidor de la botiga (Cloudflare Worker), en mode de prova
//   /            diu si tot està ben configurat
//   /pagar       rep la cistella, calcula el preu i obre el pagament a Stripe
//   /compra      diu si una compra s'ha pagat (ho pregunta a Stripe)
//   /comandes    la pantalla de la botiga, amb contrasenya
// Quan es paga una compra, envia un correu al client i un altre a la botiga (a través de Gmail: correu/gmail.gs).
// No hi ha base de dades: les comandes es llegeixen de Stripe.
// Les dades secretes (STRIPE_SECRET_KEY, CONTRASENYA i CORREU_URL) es guarden a Cloudflare, mai aquí.
// =========================================================
const BOTIGA = "https://genisolive.github.io/bicis-botiga/";
const VERSIO_STRIPE = "2026-12-16.endive";

class ErrorClient extends Error {}
const falla = (codi) => { throw new ErrorClient(codi); };

export default {
  // Cada 5 minuts (vegeu wrangler.jsonc): correus de qui ha pagat i ha tancat la pàgina abans de tornar a la botiga
  async scheduled(_, env) { await correusPendents(env); },

  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    const ruta = `${request.method} ${pathname}`;
    try {
      if (ruta === "GET /") return await estat(env);
      if (pathname === "/pagar" || pathname === "/compra") {
        if (request.method === "OPTIONS") return new Response(null, { headers: cors(env) });
        if (ruta === "POST /pagar") return json(await pagar(request, env), 200, env);
        if (ruta === "GET /compra") return json(await compra(request, env, ctx), 200, env);
      }
      if (ruta === "GET /comandes") return await comandes(request, env);
      if (ruta === "POST /entrar") return await entrar(request, env);
      if (ruta === "POST /estat") return await canviarEstat(request, env);
      return new Response("No existeix", { status: 404 });
    } catch (e) {
      if (e instanceof ErrorClient) return json({ error: e.message }, 400, env);
      console.error(e.message);
      return json({ error: "servidor" }, 502, env);
    }
  },
};

const botiga = (env) => env.BOTIGA || BOTIGA;
const cors = (env) => ({ "access-control-allow-origin": new URL(botiga(env)).origin, "access-control-allow-headers": "content-type", vary: "origin" });
const json = (dades, status, env) => Response.json(dades, { status, headers: { ...cors(env), "cache-control": "no-store" } });

// ---------- STRIPE ----------
const clauDeProva = (env) => /^(sk|rk)_test_/.test(env.STRIPE_SECRET_KEY || "");
async function stripe(env, cami, camps) {
  // Aquest servidor és una prova: amb una clau de veritat es nega a cobrar
  if (!clauDeProva(env)) throw new Error("Falta la clau de prova de Stripe");
  const resposta = await fetch(`${env.STRIPE_URL || "https://api.stripe.com"}/v1/${cami}`, {
    method: camps ? "POST" : "GET",
    headers: { authorization: `Bearer ${env.STRIPE_SECRET_KEY.trim()}`, "stripe-version": VERSIO_STRIPE },
    body: camps && new URLSearchParams(camps),
  });
  const dades = await resposta.json();
  if (!resposta.ok) throw new Error(`Stripe ${resposta.status}: ${dades.error?.message}`);
  return dades;
}

// ---------- PAGAR ----------
const text = (valor, maxim = 120) => (typeof valor === "string" ? valor.trim().slice(0, maxim) : "");
const numeroDe = (sessio) => sessio.id.slice(-6).toUpperCase();

async function pagar(request, env) {
  const c = await request.json().catch(() => falla("dades"));
  if (!c || !Array.isArray(c.linies) || !c.linies.length || c.linies.length > 30) falla("cistella");
  const resposta = await fetch(new URL("cataleg.json", botiga(env)), { cf: { cacheTtl: 60 } });
  if (!resposta.ok) throw new Error("No s'ha pogut llegir el catàleg");
  const { CATALEG, FRANGES, MARGE_HORES, ENVIAMENT, FESTIUS } = await resposta.json();
  const idioma = ["ca", "es", "en"].includes(c.idioma) ? c.idioma : "ca";

  // De la cistella només ens creiem què vol i quantes unitats. El preu el posa el catàleg.
  const vistes = new Set();
  const linies = c.linies.map((linia) => {
    const [clau, quantitat] = Array.isArray(linia) ? linia : [];
    if (typeof clau !== "string" || vistes.has(clau)) falla("cistella");
    vistes.add(clau);
    const [id, talla] = clau.split(":");
    const p = CATALEG.find((x) => x.id === id) || falla("cistella");
    if (p.talles ? !p.talles.includes(talla) : talla !== undefined) falla("cistella");
    if (!Number.isInteger(quantitat) || quantitat < 1 || quantitat > (p.grup === "usada" ? 1 : 9)) falla("cistella");
    return { p, quantitat, nom: p[idioma][0] + (talla ? ` · ${{ ca: "Talla", es: "Talla", en: "Size" }[idioma]} ${talla}` : "") };
  });
  const subtotal = linies.reduce((s, l) => s + l.p.preu * l.quantitat, 0);

  const nom = text(c.nom), telefon = text(c.telefon, 20);
  if (!nom || !/^(\+?34)?\d{9}$/.test(telefon.replace(/[\s.-]/g, ""))) falla("dades");
  const metadata = { botiga: "radi", idioma, nom, telefon };
  let enviament = 0;
  if (c.entrega === "casa") {
    if (linies.some((l) => l.p.grup === "servei")) falla("entrega");
    const cp = text(c.cp, 5), carrer = text(c.carrer), poblacio = text(c.poblacio);
    if (!carrer || !poblacio || !/^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/.test(cp) || ENVIAMENT.senseServei.includes(cp.slice(0, 2))) falla("entrega");
    enviament = subtotal >= ENVIAMENT.gratisDes ? 0 : ENVIAMENT.preu;
    Object.assign(metadata, { entrega: "casa", adreca: [carrer, text(c.pis), `${cp} ${poblacio}`].filter(Boolean).join(", ") });
  } else {
    if (!recollidaBona(c.dia, c.franja, { FRANGES, MARGE_HORES, FESTIUS })) falla("entrega");
    Object.assign(metadata, { entrega: "botiga", dia: c.dia, franja: c.franja });
  }
  // Si el client ha vist un altre preu (la pàgina feia dies que era oberta), no li cobrem res per sorpresa
  if (c.total !== subtotal + enviament) falla("preu");

  const camps = {
    mode: "payment",
    locale: idioma === "en" ? "en" : "es", // Stripe no té la pàgina de pagament en català
    success_url: `${botiga(env)}?prova&lang=${idioma}&compra={CHECKOUT_SESSION_ID}`,
    cancel_url: `${botiga(env)}?prova&lang=${idioma}&cancelada`,
  };
  const articles = linies.map((l) => [l.nom, l.p.preu, l.quantitat]);
  if (enviament) articles.push([{ ca: "Enviament", es: "Envío", en: "Delivery" }[idioma], enviament, 1]);
  articles.forEach(([nomArticle, preu, quantitat], i) => {
    camps[`line_items[${i}][quantity]`] = quantitat;
    camps[`line_items[${i}][price_data][currency]`] = "eur";
    camps[`line_items[${i}][price_data][unit_amount]`] = preu;
    camps[`line_items[${i}][price_data][product_data][name]`] = nomArticle;
  });
  for (const [k, v] of Object.entries(metadata)) camps[`metadata[${k}]`] = v;
  return { url: (await stripe(env, "checkout/sessions", camps)).url };
}

// El dia i l'hora, sempre segons el rellotge de Barcelona
function recollidaBona(dia, franja, { FRANGES, MARGE_HORES, FESTIUS }) {
  if (typeof dia !== "string" || !/^\d{4}-\d\d-\d\d$/.test(dia) || typeof franja !== "string") return false;
  const data = new Date(`${dia}T00:00:00Z`);
  if (Number.isNaN(data.getTime()) || data - Date.now() > 31 * 86400000) return false;
  if (FESTIUS.includes(dia.slice(5)) || !FRANGES[data.getUTCDay()].includes(franja)) return false;
  // 5 minuts de cortesia per a qui escriu a poc a poc
  const limit = new Date(Date.now() + MARGE_HORES * 3600000 - 5 * 60000);
  const [d, h] = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid", dateStyle: "short", timeStyle: "short" }).format(limit).split(" ");
  return `${dia} ${franja.split("–")[1]}` >= `${d} ${h}`;
}

// ---------- LA COMPRA, PER AL CLIENT ----------
async function compra(request, env, ctx) {
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!/^cs_test_\w+$/.test(id)) falla("compra");
  const s = await stripe(env, `checkout/sessions/${id}?expand[]=line_items&expand[]=payment_intent`);
  if (s.metadata?.botiga !== "radi") falla("compra");
  // El correu surt mentre el client ja veu el «Pagat»; si falla, ho tornarà a provar el rellotge
  ctx.waitUntil(enviarCorreus(env, s).catch((e) => console.error(e.message)));
  const { nom, entrega, adreca, dia, franja } = s.metadata;
  return { pagada: s.payment_status === "paid", numero: numeroDe(s), total: s.amount_total, nom, entrega, adreca, dia, franja,
    linies: s.line_items.data.map((l) => [l.description, l.quantity, l.amount_total]) };
}

// ---------- CORREUS ----------
const FRASES = {
  ca: { assumpte: (n) => `Hem rebut la teva compra ${n}`, hola: (n) => `Hola, ${n}!`, gracies: "Gràcies per la teva compra. Ja l'hem rebuda i està pagada.", total: "Total pagat",
    casa: (a) => `T'ho enviarem a: ${a}`, botiga: (d, f) => `T'esperem a la botiga el ${d}, de ${f}.\nCarrer de Pujades, 112, Barcelona`, dubte: "Si tens cap dubte, respon aquest correu." },
  es: { assumpte: (n) => `Hemos recibido tu compra ${n}`, hola: (n) => `¡Hola, ${n}!`, gracies: "Gracias por tu compra. Ya la hemos recibido y está pagada.", total: "Total pagado",
    casa: (a) => `Te lo enviaremos a: ${a}`, botiga: (d, f) => `Te esperamos en la tienda el ${d}, de ${f}.\nCarrer de Pujades, 112, Barcelona`, dubte: "Si tienes alguna duda, responde a este correo." },
  en: { assumpte: (n) => `We've received your order ${n}`, hola: (n) => `Hi ${n},`, gracies: "Thank you for your order. We've received it and it's paid.", total: "Total paid",
    casa: (a) => `We'll send it to: ${a}`, botiga: (d, f) => `See you at the shop on ${d}, ${f}.\nCarrer de Pujades, 112, Barcelona`, dubte: "If you have any questions, just reply to this email." },
};
const AVIS_PROVA = {
  ca: "Aquesta és una compra de prova d'una botiga inventada: no s'ha cobrat res i no s'enviarà res.",
  es: "Esta es una compra de prueba de una tienda inventada: no se ha cobrado nada y no se enviará nada.",
  en: "This is a test order from a made-up shop: nothing was charged and nothing will be sent.",
};

function correus(s) {
  // El que ha escrit el client surt sense enllaços: ningú ha de poder enviar propaganda des d'aquest Gmail
  const m = Object.fromEntries(Object.entries(s.metadata).map(([k, v]) => [k, k === "franja" ? v : v.replace(/[:/@\\<>]/g, " ").replace(/\.(?=\S)/g, ". ")]));
  m.nom = m.nom.slice(0, 40);
  const idioma = FRASES[m.idioma] ? m.idioma : "ca", f = FRASES[idioma], numero = numeroDe(s);
  const local = { ca: "ca-ES", es: "es-ES", en: "en-GB" }[idioma];
  const diners = (c, l) => new Intl.NumberFormat(l, { style: "currency", currency: "EUR" }).format(c / 100);
  const dia = (l) => new Intl.DateTimeFormat(l, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(`${m.dia}T12:00:00Z`));
  const linies = (l) => s.line_items.data.map((x) => `${x.quantity} × ${x.description}: ${diners(x.amount_total, l)}`).join("\n");
  return {
    id: s.id,
    client: s.customer_details?.email && {
      a: s.customer_details.email, assumpte: `${f.assumpte(numero)} · Radi`,
      text: [f.hola(m.nom), f.gracies, `${linies(local)}\n${f.total}: ${diners(s.amount_total, local)}`,
        m.entrega === "casa" ? f.casa(m.adreca) : f.botiga(dia(local), m.franja), f.dubte, "Radi · Bicis i taller", `— ${AVIS_PROVA[idioma]}`].join("\n\n"),
    },
    botiga: {
      assumpte: `Compra nova ${numero}: ${diners(s.amount_total, "ca-ES")}`,
      text: ["Tens una compra nova i ja està pagada.", `${linies("ca-ES")}\nTotal: ${diners(s.amount_total, "ca-ES")}`,
        m.entrega === "casa" ? `Cal enviar-la a: ${m.adreca}` : `La vindran a buscar: ${dia("ca-ES")}, ${m.franja}`,
        `Client: ${m.nom}\nTelèfon: ${m.telefon}\nCorreu: ${s.customer_details?.email || "no l'ha deixat"}`, `— ${AVIS_PROVA.ca}`].join("\n\n"),
    },
  };
}

// L'adreça /exec de gmail.gs (localhost, per provar-ho a l'ordinador)
const correuPosat = (env) => /^(https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec|http:\/\/localhost:\d+\/)$/.test((env.CORREU_URL || "").trim());
async function enviarCorreus(env, s) {
  if (!correuPosat(env) || s.payment_status !== "paid" || !s.payment_intent || s.payment_intent.metadata?.correu === "si") return;
  // Si s'avisa dues vegades alhora de la mateixa compra, gmail.gs només n'envia una (mira l'id)
  const resposta = await fetch(env.CORREU_URL.trim(), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(correus(s)) });
  const text = (await resposta.text()).trim();
  if (!resposta.ok || text !== "ok") throw new Error(`Correu no enviat: ${resposta.status} ${text.slice(0, 100)}`);
  await stripe(env, `payment_intents/${s.payment_intent.id}`, { "metadata[correu]": "si" });
}
async function correusPendents(env) {
  if (!correuPosat(env) || !clauDeProva(env)) return;
  // Només les compres de les últimes 24 hores: les d'abans de tenir els correus no s'avisen
  const des = Math.floor(Date.now() / 1000) - 86400;
  const { data: sessions } = await stripe(env, `checkout/sessions?limit=100&status=complete&created[gte]=${des}&expand[]=data.line_items&expand[]=data.payment_intent`);
  for (const s of sessions.filter((x) => x.metadata?.botiga === "radi")) {
    try { await enviarCorreus(env, s); } catch (e) { console.error(e.message); }
  }
}

// ---------- LES COMANDES, PER A LA BOTIGA ----------
// La galeta no porta la contrasenya, sinó una signatura feta amb ella
async function signatura(env) {
  const clau = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.CONTRASENYA), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", clau, new TextEncoder().encode("comandes-radi"));
  return [...new Uint8Array(bytes)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
async function iguals(a, b) {
  const [x, y] = await Promise.all([a, b].map((t) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
  return crypto.subtle.timingSafeEqual(x, y);
}
const contrasenyaBona = (env) => (env.CONTRASENYA || "").length >= 10;
async function hiHaPermis(request, env) {
  const galeta = /(?:^|; )sessio=([0-9a-f]{64})/.exec(request.headers.get("cookie") || "");
  return contrasenyaBona(env) && !!galeta && iguals(galeta[1], await signatura(env));
}
const tornar = (cami, capcaleres) => new Response(null, { status: 303, headers: { location: cami, ...capcaleres } });

async function entrar(request, env) {
  const escrita = (await request.formData()).get("contrasenya");
  if (!contrasenyaBona(env) || typeof escrita !== "string" || !(await iguals(escrita, env.CONTRASENYA))) {
    await new Promise((r) => setTimeout(r, 1000));
    return tornar("/comandes?error");
  }
  return tornar("/comandes", { "set-cookie": `sessio=${await signatura(env)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=2592000` });
}

async function canviarEstat(request, env) {
  if (!(await hiHaPermis(request, env))) return tornar("/comandes");
  const dades = await request.formData(), id = String(dades.get("id"));
  if (!/^pi_\w+$/.test(id)) falla("compra");
  await stripe(env, `payment_intents/${id}`, { "metadata[preparada]": dades.get("preparada") === "si" ? "si" : "" });
  return tornar("/comandes");
}

const segur = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const euros = (c) => new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" }).format(c / 100);
const data = (ms, opcions) => new Intl.DateTimeFormat("ca-ES", { timeZone: "Europe/Madrid", ...opcions }).format(ms);

async function comandes(request, env) {
  if (!(await hiHaPermis(request, env))) {
    const error = new URL(request.url).searchParams.has("error");
    return pagina("Comandes", `<h1>Comandes de Radi</h1>
      <form method="post" action="/entrar"><label for="c">Contrasenya</label><input id="c" name="contrasenya" type="password" autocomplete="current-password" required>
      ${error ? "<p class='mal'>La contrasenya no és correcta.</p>" : ""}<button>Entrar</button></form>`);
  }
  const { data: sessions } = await stripe(env, "checkout/sessions?limit=100&status=complete&expand[]=data.line_items&expand[]=data.payment_intent.latest_charge");
  const pagades = sessions.filter((s) => s.payment_status === "paid" && s.metadata?.botiga === "radi");
  const targetes = pagades.map((s) => {
    const m = s.metadata, pi = s.payment_intent, preparada = pi.metadata?.preparada === "si", retornada = pi.latest_charge?.refunded;
    return `<article${preparada || retornada ? " class='feta'" : ""}>
      <header><h2>Compra ${numeroDe(s)}</h2><b class="etiqueta">${retornada ? "Diners retornats" : preparada ? "Preparada" : "Per preparar"}</b></header>
      <ul>${s.line_items.data.map((l) => `<li><span>${l.quantity} × ${segur(l.description)}</span><span>${euros(l.amount_total)}</span></li>`).join("")}</ul>
      <p class="total"><span>Pagat</span><b>${euros(s.amount_total)}</b></p>
      <p><b>${m.entrega === "casa" ? "Enviar a" : "Ve a recollir-ho"}:</b> ${m.entrega === "casa" ? segur(m.adreca) : `${data(new Date(`${m.dia}T12:00:00Z`), { weekday: "long", day: "numeric", month: "long" })}, ${segur(m.franja)}`}</p>
      <p><b>Client:</b> ${segur(m.nom)} · <a href="tel:${segur(m.telefon.replace(/[^\d+]/g, ""))}">${segur(m.telefon)}</a></p>
      <p class="petit">Pagada el ${data(s.created * 1000, { dateStyle: "long", timeStyle: "short" })}</p>
      ${retornada ? "" : `<form method="post" action="/estat"><input type="hidden" name="id" value="${segur(pi.id)}"><button name="preparada" value="${preparada ? "no" : "si"}"${preparada ? " class='clar'" : ""}>${preparada ? "Tornar a «Per preparar»" : "Marcar com a preparada"}</button></form>`}
    </article>`;
  }).join("");
  return pagina("Comandes", `<h1>Comandes de Radi</h1><p class="avis">Mode de prova: cap d'aquests pagaments és de veritat.</p>
    <p><a href="/comandes">Actualitzar</a></p>${targetes || "<p>Encara no hi ha cap comanda pagada.</p>"}`);
}

// ---------- ESTAT DEL SERVIDOR ----------
async function estat(env) {
  let clau = "La clau de Stripe és correcta.", clauBe = true;
  if (!clauDeProva(env)) { clauBe = false; clau = "Falta la clau de Stripe, o no és la de prova. Ha de començar per sk_test_."; }
  else try { await stripe(env, "checkout/sessions?limit=1"); } catch { clauBe = false; clau = "Stripe no accepta la clau. Torna-la a copiar sencera."; }
  const passBe = contrasenyaBona(env), tot = clauBe && passBe;
  const linia = (be, t) => `<li class="${be ? "be" : "mal"}">${be ? "✓" : "✗"} ${t}</li>`;
  return pagina("Servidor de Radi", `<h1>${tot ? "Tot a punt" : "Falta una cosa"}</h1><ul class="llista">
    ${linia(true, "El servidor està en marxa.")}${linia(clauBe, clau)}${linia(passBe, passBe ? "La contrasenya està posada." : "La contrasenya ha de tenir 10 caràcters o més.")}
    ${correuPosat(env) ? linia(true, "Els correus estan connectats.") : `<li>– ${env.CORREU_URL ? "L'adreça dels correus no és bona: ha de ser la de script.google.com que acaba en /exec." : "Els correus encara no estan connectats (falta CORREU_URL)."}</li>`}</ul>
    <p><a href="/comandes">Veure les comandes</a></p>`);
}

const pagina = (titol, cos) => new Response(`<!DOCTYPE html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${titol} · Radi</title><style>
*{box-sizing:border-box}body{margin:0 auto;max-width:640px;padding:24px 16px 64px;font:17px/1.5 Arimo,Arial,sans-serif;color:#111;background:#fff}
h1{font-size:28px;margin:8px 0 16px}h2{font-size:19px;margin:0}a{color:inherit}article{border:1px solid #111;padding:16px;margin:16px 0}article.feta{border-color:#bbb;color:#595959}
header,li,.total{display:flex;justify-content:space-between;gap:12px}ul{list-style:none;padding:0;margin:12px 0}.llista li{display:block;padding:6px 0}p{margin:8px 0}.total{border-top:1px solid #ddd;padding-top:8px}
.etiqueta{font-size:14px;background:#ffdbb3;color:#111;padding:3px 8px;align-self:start}.feta .etiqueta{background:#eee}.avis{background:#ffdbb3;padding:10px 12px}.petit{font-size:15px;color:#595959}.mal{color:#b00020}.be{color:#0a6b2d}
label{display:block;font-weight:bold}input{width:100%;font:inherit;padding:12px;border:1px solid #111;margin:6px 0 12px}button{width:100%;font:inherit;font-weight:bold;padding:13px;border:1px solid #111;background:#111;color:#fff;cursor:pointer}.clar{background:#fff;color:#111}
</style></head><body>${cos}</body></html>`, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer", "x-frame-options": "DENY", "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'" } });
