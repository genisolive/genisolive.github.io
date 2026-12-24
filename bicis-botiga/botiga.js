// =========================================================
// RADI · Botiga en línia (web de mostra)
// 1. Catàleg  2. Cistella  3. Animació  4. Recollida o enviament  5. Calaix i pagament simulat  6. Historial
// Els productes són a cataleg.js. L'idioma i la resta de la pàgina, a ../bicis/script.js
// =========================================================
{
const $ = (id) => document.getElementById(id);
const b = () => frasesBotiga[idioma];
const producte = (id) => CATALEG.find((p) => p.id === id);
const euros = (centims) => new Intl.NumberFormat(idioma === "en" ? "en-GB" : "es-ES", { style: "currency", currency: "EUR", useGrouping: "always", trailingZeroDisplay: "stripIfInteger" }).format(centims / 100);
// En navegació privada pot ser que no es pugui guardar: la botiga funciona igual
const desar = (lloc, clau, valor) => { try { window[lloc].setItem(clau, JSON.stringify(valor)); } catch (e) { /* res */ } };
const recuperar = (lloc, clau) => { try { const v = JSON.parse(window[lloc].getItem(clau)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };

// Una línia de la cistella és "id" o "id:talla" (la mateixa bici en dues talles són dues línies)
const deClau = (clau) => { const [id, talla] = clau.split(":"); return { p: producte(id), talla }; };
const maxim = (p) => (p.grup === "usada" ? 1 : 9);
const clauBona = (clau) => { if (typeof clau !== "string") return false; const { p, talla } = deClau(clau); return !!p && (p.talles ? p.talles.includes(talla) : !talla); };
const nomDe = (clau) => { const { p, talla } = deClau(clau); return p[idioma][0] + (talla ? ` · ${b().talla} ${talla}` : ""); };

// ---------- 1. CATÀLEG ----------
let grup = "tot";
const triades = {}; // la talla triada de cada bici
function pintarCataleg() {
  $("graella").innerHTML = CATALEG.filter((p) => p.grup !== "servei" && (grup === "tot" || p.grup === grup)).map((p) => {
    triades[p.id] ??= p.talles?.includes("M") ? "M" : p.talles?.[0];
    const usada = p.grup === "usada", ja = usada && cistella.has(p.id);
    return `<article class="bici" data-producte="${p.id}">
      <div class="bici-foto"><img src="${p.foto}" alt="" width="700" height="525" loading="lazy"><span class="segell up${usada ? " usada" : ""}">${usada ? b().usada : b().nova}</span></div>
      <h3>${p[idioma][0]}</h3>
      <p class="tipus up">${p[idioma][1]}</p>
      <div class="bici-peu"><p class="preu">${euros(p.preu)}</p>
      ${p.talles ? `<div class="talles" role="group" aria-label="${b().talla}, ${p[idioma][0]}">${p.talles.map((t) => `<button type="button" data-talla="${t}" aria-pressed="${t === triades[p.id]}">${t}</button>`).join("")}</div>` : `<p class="unica up">${b().unica}</p>`}</div>
      <button type="button" class="btn btn-clar btn-ample" data-afegir="${p.id}"${ja ? " disabled" : ""} aria-label="${ja ? b().ja : b().afegir}: ${p[idioma][0]}">${ja ? b().ja : b().afegir}</button>
    </article>`;
  }).join("");
  $("serveis").innerHTML = CATALEG.filter((p) => p.grup === "servei").map((p) => `
    <div data-producte="${p.id}"><h3 class="up">${p[idioma][0]}</h3><p class="import">${euros(p.preu)}</p><p>${p[idioma][1]}</p>
    <button type="button" class="btn btn-fosc" data-afegir="${p.id}" aria-label="${b().afegir}: ${p[idioma][0]}">${b().afegir}</button></div>`).join("");
}
document.querySelectorAll("[data-grup]").forEach((boto) => boto.addEventListener("click", () => {
  grup = boto.dataset.grup;
  document.querySelectorAll("[data-grup]").forEach((x) => x.setAttribute("aria-pressed", x === boto));
  pintarCataleg();
}));
$("graella").addEventListener("click", (e) => {
  const boto = e.target.closest("[data-talla]");
  if (!boto) return;
  triades[boto.closest("[data-producte]").dataset.producte] = boto.dataset.talla;
  boto.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === boto));
});

// ---------- 2. CISTELLA ----------
let cistella = new Map(recuperar("sessionStorage", "radi-cistella").filter((l) => Array.isArray(l) && clauBona(l[0]) && Number.isInteger(l[1]) && l[1] > 0 && l[1] <= maxim(deClau(l[0]).p)));
const subtotal = () => [...cistella].reduce((suma, [clau, q]) => suma + deClau(clau).p.preu * q, 0);
// Els serveis del taller només es fan a la botiga: si n'hi ha cap a la cistella, no es pot enviar
let volCasa = false;
const potEnviar = () => ![...cistella.keys()].some((clau) => deClau(clau).p.grup === "servei");
const aCasa = () => volCasa && potEnviar();
const costEnviament = () => (subtotal() >= ENVIAMENT.gratisDes ? 0 : ENVIAMENT.preu);
const total = () => subtotal() + (aCasa() ? costEnviament() : 0);
const preuOGratis = (centims) => (centims ? euros(centims) : b().gratis);

function pintarCistella() {
  $("linies").innerHTML = [...cistella].map(([clau, q]) => {
    const { p } = deClau(clau);
    return `<li>${p.grup === "servei" ? `<span class="mini" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M20.5 6.5a5 5 0 0 1-6.6 6L7 19.4a2 2 0 0 1-2.8-2.8L11 9.8a5 5 0 0 1 6-6.5l-3 3 .7 2.7 2.7.7z"/></svg></span>` : `<img class="mini" src="fotos/mini-${p.id}.webp" alt="" width="72" height="72">`}
      <div><p>${nomDe(clau)}</p>
      <div class="passos"><button type="button" data-clau="${clau}" data-canvi="-1" aria-label="${b().treure(nomDe(clau))}">−</button><span>${q}</span><button type="button" data-clau="${clau}" data-canvi="1" aria-label="${b().mes(nomDe(clau))}"${q >= maxim(p) ? " disabled" : ""}>+</button></div></div>
      <b>${euros(p.preu * q)}</b></li>`;
  }).join("");
  const buida = !cistella.size;
  $("buida").hidden = !buida;
  $("cistella-peu").hidden = buida;
  $("total").textContent = $("import").textContent = euros(total());
  $("pagar-targeta").textContent = $("pagar-stripe").textContent = b().pagar(euros(total()));
  document.querySelector(".barra-total").textContent = buida ? "" : euros(total());
  document.querySelectorAll(".compte").forEach((el) => { el.textContent = [...cistella.values()].reduce((x, y) => x + y, 0); });
  desar("sessionStorage", "radi-cistella", [...cistella]);
  pintarEntrega();
}
function pintarEntrega() {
  const casa = aCasa();
  document.querySelectorAll("[data-entrega]").forEach((boto) => boto.setAttribute("aria-pressed", (boto.dataset.entrega === "casa") === casa));
  document.querySelector('[data-entrega="casa"]').disabled = !potEnviar();
  $("nomes-botiga").hidden = potEnviar();
  $("preu-enviament").textContent = $("cost-enviament").textContent = preuOGratis(costEnviament());
  $("recollida").hidden = casa;
  $("arriba").hidden = $("desglossament").hidden = !casa;
  $("arriba").textContent = fraseArriba(diesArribada()) + (costEnviament() ? ` ${b().gratisDes(euros(ENVIAMENT.gratisDes))}` : "");
  $("subtotal").textContent = euros(subtotal());
  $("t-dades").textContent = casa ? b().onEnviem : b().aNom;
  $("adreca-camps").hidden = !casa;
  pintarResum();
}
function canviar(clau, quantitat) {
  const q = Math.min(maxim(deClau(clau).p), Math.max(0, (cistella.get(clau) || 0) + quantitat));
  if (q) cistella.set(clau, q); else cistella.delete(clau);
  pintarCistella();
  // Una bici de segona mà és única: quan entra o surt de la cistella, el seu botó canvia
  document.querySelectorAll("[data-afegir]").forEach((boto) => {
    const p = producte(boto.dataset.afegir);
    if (p.grup !== "usada") return;
    boto.disabled = cistella.has(p.id);
    if (!boto.classList.contains("fet")) boto.textContent = boto.disabled ? b().ja : b().afegir;
    boto.setAttribute("aria-label", `${boto.disabled ? b().ja : b().afegir}: ${p[idioma][0]}`);
  });
  $("veu").textContent = b().canvi(q, nomDe(clau));
}
document.addEventListener("click", (e) => {
  const boto = e.target.closest("[data-afegir]");
  if (!boto) return;
  const p = producte(boto.dataset.afegir);
  canviar(p.talles ? `${p.id}:${triades[p.id]}` : p.id, 1);
  animarAfegir(boto);
});
$("linies").addEventListener("click", (e) => {
  const boto = e.target.closest("[data-canvi]");
  if (!boto) return;
  const { clau, canvi } = boto.dataset;
  canviar(clau, Number(canvi));
  // En repintar, el botó premut és nou: hi tornem el focus perquè el teclat no es perdi
  ($("linies").querySelector(`[data-clau="${clau}"][data-canvi="${canvi}"]:not(:disabled)`) || $("linies").querySelector(`[data-clau="${clau}"]`) || $("t-cistella")).focus();
});

// ---------- 3. ANIMACIÓ EN AFEGIR ----------
// La bici surt de la foto rodant cap a la cistella, com una roda; el botó confirma i el número bota.
const quiet = matchMedia("(prefers-reduced-motion: reduce)");
function animarAfegir(boto) {
  clearTimeout(boto.tornar);
  boto.classList.add("fet");
  boto.textContent = b().afegit;
  boto.tornar = setTimeout(() => {
    boto.classList.remove("fet");
    boto.textContent = boto.disabled ? b().ja : b().afegir;
  }, 1500);
  if (quiet.matches) return;
  const desti = [...document.querySelectorAll(".compte")].find((el) => el.checkVisibility());
  const targeta = boto.closest("[data-producte]");
  const foto = targeta.querySelector("img");
  const a = (foto || boto).getBoundingClientRect(), z = desti.getBoundingClientRect();
  const mida = foto ? 120 : 56;
  const x0 = a.left + a.width / 2, y0 = Math.min(Math.max(a.top + a.height / 2, 80), innerHeight - 80);
  const dx = z.left + z.width / 2 - x0, dy = z.top + z.height / 2 - y0;
  const roda = document.createElement("div");
  roda.className = "roda-vol";
  roda.setAttribute("aria-hidden", "true");
  roda.style.cssText = `left:${x0 - mida / 2}px;top:${y0 - mida / 2}px;width:${mida}px;height:${mida}px;`;
  const dins = document.createElement("div");
  if (foto) dins.style.backgroundImage = `url("${foto.currentSrc || foto.src}")`;
  roda.append(dins);
  document.body.append(roda);
  const cim = Math.min(0, dy) * 0.5 - 60;
  const gir = dx < 0 ? -360 : 360;
  dins.animate([
    { transform: "translateY(0) rotate(0) scale(.5)", opacity: 0 },
    { transform: `translateY(${cim * .5}px) rotate(${gir * .15}deg) scale(1)`, opacity: 1, offset: .25, easing: "ease-out" },
    { transform: `translateY(${cim}px) rotate(${gir * .5}deg) scale(.8)`, offset: .5, easing: "ease-in" },
    { transform: `translateY(${dy}px) rotate(${gir}deg) scale(${24 / mida})`, opacity: 1 },
  ], { duration: 720, fill: "forwards" });
  roda.animate([{ transform: "none" }, { transform: `translateX(${dx}px)` }], { duration: 720, easing: "cubic-bezier(.5, 0, .6, 1)", fill: "forwards" }).finished.finally(() => roda.remove());
  desti.animate([{ transform: "none" }, { transform: "scale(1.6)", offset: .35 }, { transform: "none" }], { duration: 420, delay: 660, easing: "ease-out" });
}

// ---------- 4. RECOLLIDA O ENVIAMENT ----------
// L'hora de Barcelona, encara que qui compra tingui el mòbil amb l'hora d'un altre país
const araBCN = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Madrid" }));
const mesDia = (data) => `${String(data.getMonth() + 1).padStart(2, "0")}-${String(data.getDate()).padStart(2, "0")}`;
function propersDies() {
  const llista = [], ara = araBCN();
  for (let i = 0; llista.length < 3; i++) {
    const data = new Date(ara.getFullYear(), ara.getMonth(), ara.getDate() + i);
    if (FESTIUS.includes(mesDia(data))) continue;
    // Cal que quedi temps per preparar-ho abans que s'acabi la franja
    const franges = FRANGES[data.getDay()].filter((t) => fiFranja(data, t) >= ara.getTime() + MARGE_HORES * 3600000);
    if (franges.length) llista.push({ data, i, franges });
  }
  return llista;
}
// El primer i l'últim dia que pot arribar un enviament (sense comptar caps de setmana ni festius)
function diesArribada() {
  const ara = araBCN(), arriba = [];
  for (let i = 1, laborables = 0; arriba.length < 2; i++) {
    const data = new Date(ara.getFullYear(), ara.getMonth(), ara.getDate() + i);
    if ([0, 6].includes(data.getDay()) || FESTIUS.includes(mesDia(data))) continue;
    if (++laborables === ENVIAMENT.dies[arriba.length]) arriba.push(data.getTime());
  }
  return arriba;
}
const diaLlarg = (ms) => new Intl.DateTimeFormat(locale(), { weekday: "long", day: "numeric" }).format(ms).replace(",", "");
const fraseArriba = ([a, z]) => b().arriba(diaLlarg(a), diaLlarg(z));
const adrecaEscrita = () => [$("b-carrer"), $("b-pis")].map((x) => x.value.trim()).filter(Boolean).concat(`${$("b-cp").value.trim()} ${$("b-poblacio").value.trim()}`).join(", ");
// El resum que es veu just abans de pagar
function pintarResum() {
  const d = dies[dia];
  $("resum-entrega").textContent = aCasa() ? `${b().resumCasa(adrecaEscrita())} ${fraseArriba(diesArribada())}` : b().resumBotiga(nomDia(d, true).toLowerCase(), franja);
}
function fiFranja(data, franja) {
  const [h, m] = franja.split("–")[1].split(":").map(Number);
  return new Date(data).setHours(h, m);
}
let dies = propersDies(), dia = 0, franja = null;
const locale = () => (idioma === "en" ? "en-GB" : idioma);
function nomDia(d, llarg) {
  if (d.i < 2) return d.i ? b().dema : b().avui;
  const text = new Intl.DateTimeFormat(locale(), { weekday: llarg ? "long" : "short", day: "numeric" }).format(d.data).replace(",", "");
  return text[0].toUpperCase() + text.slice(1);
}
function pintarDies() {
  if (!dies[dia].franges.includes(franja)) franja = dies[dia].franges[0];
  $("dies").innerHTML = dies.map((d, i) => `<button type="button" data-dia="${i}" aria-pressed="${i === dia}">${nomDia(d)}</button>`).join("");
  $("hores").innerHTML = dies[dia].franges.map((t) => `<button type="button" data-franja="${t}" aria-pressed="${t === franja}">${t}</button>`).join("");
}
$("entrega").addEventListener("click", (e) => {
  const boto = e.target.closest("[data-entrega]");
  if (!boto) return;
  volCasa = boto.dataset.entrega === "casa";
  pintarCistella();
});
$("cistella-peu").addEventListener("click", (e) => {
  const boto = e.target.closest("[data-dia], [data-franja]");
  if (!boto) return;
  if (boto.dataset.dia) dia = Number(boto.dataset.dia); else franja = boto.dataset.franja;
  pintarDies();
  $("cistella-peu").querySelector(boto.dataset.dia ? `[data-dia="${dia}"]` : `[data-franja="${franja}"]`).focus();
});

// ---------- 5. CALAIX I PAGAMENT SIMULAT ----------
// En una botiga de veritat, la cistella (ids i quantitats, mai els preus) s'enviaria a un servidor,
// que calcularia el total i obriria Stripe (és el que fa servidor/ quan s'obre amb ?prova). Aquí, sense ?prova, el nom, el telèfon i l'adreça no s'envien ni es guarden enlloc.
const calaix = $("calaix");
// Tanca el calaix suaument: primer es fa l'animació (classe «tancant» al CSS) i després es tanca
function tancarCalaix(despres) {
  if (!calaix.open || calaix.classList.contains("tancant")) return;
  const acabar = () => {
    calaix.classList.remove("tancant");
    calaix.close();
    if (despres) despres();
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return acabar();
  calaix.classList.add("tancant");
  setTimeout(acabar, 240);
}
calaix.addEventListener("cancel", (e) => { e.preventDefault(); tancarCalaix(); }); // tecla Escape
function pas(id) {
  calaix.querySelectorAll(".pas").forEach((p) => { p.hidden = p.id !== id; });
  calmar();
  const titol = $(id).querySelector("h2");
  calaix.removeAttribute("aria-labelledby");
  calaix.setAttribute("aria-label", titol.textContent);
  if (!calaix.open) calaix.showModal();
  calaix.scrollTop = 0;
  titol.focus();
}
document.querySelectorAll("[data-obre]").forEach((boto) => boto.addEventListener("click", () => {
  if (boto.dataset.obre === "pas-historial") pintarHistorial(); // potser alguna ja ha passat d'hora
  pas(boto.dataset.obre);
}));
$("tancar").addEventListener("click", () => tancarCalaix());
$("seguir").addEventListener("click", () => tancarCalaix());
calaix.addEventListener("click", (e) => { if (e.target === calaix) tancarCalaix(); });

$("anar-dades").addEventListener("click", () => {
  if (aCasa()) return pas("pas-dades");
  // Si la pàgina fa estona que és oberta, potser l'hora triada ja ha passat: la tornem a ensenyar
  const abans = dies[dia].data.getTime(), franjaAbans = franja;
  dies = propersDies();
  dia = Math.max(0, dies.findIndex((d) => d.data.getTime() === abans));
  pintarDies();
  if (dies[dia].data.getTime() === abans && franja === franjaAbans) pas("pas-dades");
});
$("pas-dades").addEventListener("submit", (e) => {
  e.preventDefault();
  const valor = (id) => $(id).value.trim();
  const cp = valor("b-cp");
  // Cada camp amb el seu error ("" vol dir que és correcte). L'adreça només es mira si s'ha d'enviar
  const errors = [
    ["b-nom", "err-nom", valor("b-nom") ? "" : b().errNom],
    ["b-telefon", "err-tel", /^(\+?34)?\d{9}$/.test(valor("b-telefon").replace(/[\s.-]/g, "")) ? "" : b().errTel],
  ];
  if (aCasa()) errors.push(
    ["b-carrer", "err-carrer", valor("b-carrer") ? "" : b().errCarrer],
    ["b-cp", "err-cp", !/^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/.test(cp) ? b().errCp : ENVIAMENT.senseServei.includes(cp.slice(0, 2)) ? b().errZona : ""],
    ["b-poblacio", "err-poblacio", valor("b-poblacio") ? "" : b().errPoblacio],
  );
  errors.forEach(([camp, lloc, text]) => { $(lloc).textContent = text; $(camp).setAttribute("aria-invalid", !!text); });
  const primer = errors.find(([, , text]) => text);
  if (primer) return $(primer[0]).focus();
  pintarResum();
  pas("pas-pagar");
});
// Amb ?prova (i un servidor a cataleg.js), el pagament passa de veritat per Stripe, en mode de prova
const parametres = new URLSearchParams(location.search);
const ambStripe = !!SERVIDOR && parametres.has("prova");
$("pagament-simulat").hidden = ambStripe;
$("pagament-stripe").hidden = !ambStripe;
const dataISO = (d) => `${d.getFullYear()}-${mesDia(d)}`;
$("pagar-stripe").addEventListener("click", async () => {
  const boto = $("pagar-stripe"), valor = (id) => $(id).value.trim();
  boto.disabled = true;
  $("err-pagar").textContent = "";
  try {
    const resposta = await fetch(`${SERVIDOR}/pagar`, {
      method: "POST", headers: { "content-type": "application/json" },
      // El total només serveix perquè el servidor comprovi que el client ha vist el preu bo
      body: JSON.stringify({ idioma, linies: [...cistella], total: total(), nom: valor("b-nom"), telefon: valor("b-telefon"),
        ...(aCasa() ? { entrega: "casa", carrer: valor("b-carrer"), pis: valor("b-pis"), cp: valor("b-cp"), poblacio: valor("b-poblacio") }
          : { entrega: "botiga", dia: dataISO(dies[dia].data), franja }) }),
    });
    const dades = await resposta.json();
    if (dades.url) return location.assign(dades.url);
    $("err-pagar").textContent = b().errPagar[dades.error] || b().errPagar.servidor;
  } catch (e) { $("err-pagar").textContent = b().errPagar.servidor; }
  boto.disabled = false;
});
// Si el client torna enrere des de Stripe, el navegador pot ensenyar la pàgina tal com era
addEventListener("pageshow", () => { $("pagar-stripe").disabled = false; });

// En tornar de Stripe no ens creiem l'adreça de la pàgina: preguntem al servidor si s'ha pagat
async function tornarDeStripe() {
  const id = parametres.get("compra");
  if (!id) { if (parametres.has("cancelada")) pas("pas-cistella"); return; }
  try {
    const c = await (await fetch(`${SERVIDOR}/compra?id=${encodeURIComponent(id)}`)).json();
    if (!c.pagada) throw new Error("No consta com a pagada");
    const quan = c.dia && new Intl.DateTimeFormat(locale(), { weekday: "long", day: "numeric" }).format(new Date(`${c.dia}T12:00`)).replace(",", "");
    $("fet-text").textContent = c.entrega === "casa" ? b().fetCasa(c.nom, c.adreca, fraseArriba(diesArribada()), c.numero)
      : b().fet(c.nom, b().el + quan, idioma === "en" ? c.franja : c.franja.replace("–", " a "), c.numero);
    const fila = (nom, import_) => { const li = document.createElement("li"); [nom, euros(import_)].forEach((t) => { const s = document.createElement("span"); s.textContent = t; li.append(s); }); return li; };
    const llista = document.createElement("ul");
    llista.append(...c.linies.map(([nom, q, import_]) => fila(`${q} × ${nom}`, import_)));
    const suma = document.createElement("p");
    suma.className = "tiquet-total";
    suma.append(...fila(b().pagatStripe, c.total).children);
    $("fet-tiquet").replaceChildren(llista, suma);
    $("fet-historial").hidden = true; // aquesta compra és al servidor, no en aquest navegador
    cistella.clear();
    pintarCistella();
    pintarCataleg();
    pas("pas-fet");
  } catch (e) {
    pas("pas-cistella");
    $("err-tornada").textContent = b().errPagar.tornada;
  }
  history.replaceState(null, "", `?prova&lang=${idioma}`); // si es recarrega la pàgina, no torna a sortir
}

const botonsPagar = document.querySelectorAll("[data-pagar]");
botonsPagar.forEach((boto) => boto.addEventListener("click", () => {
  botonsPagar.forEach((x) => { x.disabled = true; });
  setTimeout(() => {
    botonsPagar.forEach((x) => { x.disabled = false; });
    if (!calaix.open || calaix.classList.contains("tancant") || $("pas-pagar").hidden) return; // ha tancat mentre «pagava»
    const d = dies[dia], casa = aCasa();
    const compra = {
      numero: 1040 + historial.length + Math.floor(Math.random() * 50),
      pagada: Date.now(), metode: boto.dataset.pagar,
      ...(casa ? { arriba: diesArribada(), enviament: costEnviament() } : { dia: d.data.getTime(), franja }),
      linies: [...cistella].map(([clau, q]) => [clau, q, deClau(clau).p.preu]),
    };
    historial = [compra, ...historial].slice(0, 20);
    desar("localStorage", "radi-compres", historial);
    pintarHistorial();
    const nomLlarg = nomDia(d, true);
    $("fet-text").textContent = casa ? b().fetCasa($("b-nom").value.trim(), adrecaEscrita(), fraseArriba(compra.arriba), compra.numero) : b().fet($("b-nom").value.trim(), (d.i > 1 ? b().el : "") + (idioma === "en" && d.i > 1 ? nomLlarg : nomLlarg.toLowerCase()), idioma === "en" ? franja : franja.replace("–", " a "), compra.numero);
    $("fet-tiquet").innerHTML = tiquet(compra);
    $("pas-dades").reset();
    cistella.clear();
    volCasa = false;
    pintarCistella();
    pintarCataleg();
    pas("pas-fet");
  }, 900);
}));

// ---------- 6. HISTORIAL DE COMPRES ----------
// Es guarda al navegador, sense nom, telèfon ni adreça. En una botiga de veritat el guardaria el servidor.
let historial = recuperar("localStorage", "radi-compres").filter((o) => o && Number.isInteger(o.numero) && Number.isFinite(o.pagada)
  && (Array.isArray(o.arriba) ? o.arriba.length === 2 && o.arriba.every(Number.isFinite) && Number.isInteger(o.enviament) : Number.isFinite(o.dia) && /^\d\d:\d\d–\d\d:\d\d$/.test(o.franja))
  && ["bizum", "targeta"].includes(o.metode) && Array.isArray(o.linies) && o.linies.length
  && o.linies.every((l) => Array.isArray(l) && clauBona(l[0]) && Number.isInteger(l[1]) && l[1] > 0 && Number.isInteger(l[2])));
const dataCurta = (ms) => new Intl.DateTimeFormat(locale(), { weekday: "short", day: "numeric", month: "short" }).format(ms);
// El preu és el que es va pagar aquell dia, encara que després canviï a cataleg.js
const tiquet = (o) => `<ul>${o.linies.map(([clau, q, preu]) => `<li><span>${q} × ${nomDe(clau)}</span><span>${euros(q * preu)}</span></li>`).join("")}${o.arriba ? `<li><span>${b().enviament}</span><span>${preuOGratis(o.enviament)}</span></li>` : ""}</ul>
  <p class="tiquet-total"><span>${b().metode[o.metode]}</span><b>${euros(o.linies.reduce((s, [, q, preu]) => s + q * preu, o.enviament || 0))}</b></p>`;
function pintarHistorial() {
  document.querySelectorAll("[data-historial]").forEach((x) => { x.hidden = !historial.length; });
  $("quantes").textContent = `(${historial.length})`;
  $("esborrar").hidden = !historial.length;
  $("historial").innerHTML = historial.map((o, i) => {
    // Un enviament és «en camí» fins que s'acaba l'últim dia previst
    const pendent = (o.arriba ? new Date(o.arriba[1]).setHours(20, 0) : fiFranja(o.dia, o.franja)) > Date.now();
    // Les bicis de segona mà eren úniques: només es pot repetir la resta
    const repetible = o.linies.some(([clau]) => deClau(clau).p.grup !== "usada");
    return `<article class="tiquet"><div class="tiquet-cap"><h3>${b().compra(o.numero)}</h3><span class="up estat-compra${pendent ? " pendent" : ""}">${o.arriba ? (pendent ? b().enCami : b().lliurada) : pendent ? b().pendent : b().passada}</span></div>
      <p class="petit">${o.arriba ? `${b().arribada}: ${dataCurta(o.arriba[0])} – ${dataCurta(o.arriba[1])}` : `${b().quan}: ${dataCurta(o.dia)}, ${o.franja}`}<br>${b().pagada}: ${dataCurta(o.pagada)}</p>${tiquet(o)}
      ${repetible ? `<button type="button" class="btn btn-fosc btn-ample" data-repetir="${i}" aria-label="${b().repetir}: ${b().compra(o.numero)}">${b().repetir}</button>` : ""}</article>`;
  }).join("") || `<p>${b().cap}</p>`;
}
$("historial").addEventListener("click", (e) => {
  const boto = e.target.closest("[data-repetir]");
  if (!boto) return;
  historial[boto.dataset.repetir].linies.filter(([clau]) => deClau(clau).p.grup !== "usada").forEach(([clau, q]) => canviar(clau, q));
  pas("pas-cistella");
});
// Esborrar demana un segon clic, perquè no es pugui fer sense voler
let segur = false;
function calmar() { segur = false; $("esborrar").textContent = textos[idioma].esborrar; }
$("esborrar").addEventListener("click", () => {
  if (!segur) { segur = true; $("esborrar").textContent = b().segur; return; }
  historial = [];
  desar("localStorage", "radi-compres", historial);
  pintarHistorial();
  pas("pas-historial");
});

function pintarTot() { pintarCataleg(); pintarDies(); pintarCistella(); pintarHistorial(); calmar(); }
document.addEventListener("idioma", pintarTot);
pintarTot();
if (ambStripe) tornarDeStripe();
}
