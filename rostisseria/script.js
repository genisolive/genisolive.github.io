// =========================================================
// CA LA FLAMA · Rostisseria (web de mostra)
// 1. Idiomes  2. Carta i carrito  3. Dia i hora  4. Animacions  5. Historial  6. Pagament simulat
// Els productes i l'horari són a carta.js; els textos, a textos.js
// =========================================================
const $ = (id) => document.getElementById(id);
const PRODUCTES = [...CARTA, MENU];
const producte = (id) => PRODUCTES.find((p) => p.id === id);

// El navegador pot no deixar guardar res (navegació privada): llavors seguim igual
const guardar = (clau, valor) => { try { sessionStorage.setItem(clau, valor); } catch (e) { /* res */ } };
const llegir = (clau) => { try { return sessionStorage.getItem(clau); } catch (e) { return null; } };

// ---------- 1. IDIOMES (el català es llegeix de la pàgina) ----------
textos.ca = { titol: document.title, descripcio: document.querySelector("meta[name=description]").content };
document.querySelectorAll("[data-i18n]").forEach((el) => { textos.ca[el.dataset.i18n] ??= el.textContent; });
document.querySelectorAll("[data-i18n-alt]").forEach((el) => { textos.ca[el.dataset.i18nAlt] = el.alt; });
document.querySelectorAll("[data-i18n-aria]").forEach((el) => { textos.ca[el.dataset.i18nAria] = el.getAttribute("aria-label"); });

// Ordre: el de l'enllaç (?lang=es) > el que ha triat abans > el del navegador > català
let idioma = [new URLSearchParams(location.search).get("lang"), llegir("flama-idioma"), (navigator.language || "").slice(0, 2)]
  .find((i) => Object.hasOwn(textos, i || "")) || "ca";
const f = () => frases[idioma];
const nom = (p) => p[idioma][0];
const euros = (centims) => new Intl.NumberFormat(idioma === "en" ? "en-GB" : "es-ES", { style: "currency", currency: "EUR" }).format(centims / 100);

function posarIdioma(nou) {
  idioma = nou;
  const t = textos[nou];
  document.documentElement.lang = nou;
  document.title = t.titol;
  document.querySelector("meta[name=description]").content = t.descripcio;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t[el.dataset.i18nAlt]; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t[el.dataset.i18nAria]); });
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === nou));
  $("enllac-portafoli").href = nou === "ca" ? "../" : `../${nou}/`;
  $("enllac-legal").href = nou === "ca" ? "../avis-legal/" : `../avis-legal/#${nou}`;
  $("dies").setAttribute("aria-label", t.recollida);
  $("hores").setAttribute("aria-label", t.hora);
  $("preu-menu").textContent = euros(MENU.preu);
  $("al-menu").textContent = alergens(MENU);
  pintarCarta();
  pintarComanda();
  pintarRecollida();
  pintarHistorial();
}
document.querySelectorAll("[data-idioma]").forEach((b) => b.addEventListener("click", () => {
  guardar("flama-idioma", b.dataset.idioma);
  posarIdioma(b.dataset.idioma);
}));

// ---------- 2. CARTA I CARRITO ----------
// comanda = Map de id → quantitat. Es guarda perquè no es perdi en recarregar la pàgina.
let comanda = new Map();
try {
  comanda = new Map(JSON.parse(llegir("flama-comanda") || "[]").filter(([id, q]) => producte(id) && Number.isInteger(q) && q > 0 && q <= 20));
} catch (e) { /* dades trencades: comencem de zero */ }

const quants = () => [...comanda.values()].reduce((a, b) => a + b, 0);
const total = () => [...comanda].reduce((suma, [id, q]) => suma + producte(id).preu * q, 0);

function passos(p, dinsComanda) {
  const q = comanda.get(p.id) || 0;
  const obert = q > 0 || dinsComanda;
  return `<div class="passos${q ? " ple" : ""}">
    ${obert ? `<button type="button" data-id="${p.id}" data-canvi="-1" aria-label="${f().treure(nom(p))}">−</button><span>${q}</span>` : ""}
    <button type="button" data-id="${p.id}" data-canvi="1" aria-label="${f().afegir(nom(p))}"${q >= 20 ? " disabled" : ""}>+</button></div>`;
}

const alergens = (p) => (p.al.length ? `${f().al}: ${p.al.map((a) => f().noms[a]).join(", ")}` : f().sense);
let grup = "tot";
function pintarCarta() {
  $("graella").innerHTML = CARTA.filter((p) => grup === "tot" || p.grup === grup).map((p) => `
    <article class="plat${p.gran ? " gran" : ""}">
      <div class="plat-foto"><img src="fotos/${p.foto}.webp" alt="" width="${p.gran ? 1120 : 640}" height="${p.gran ? 520 : 560}" loading="lazy"><div data-passos="${p.id}">${passos(p)}</div></div>
      <div class="plat-text"><h3>${nom(p)}</h3><b>${euros(p.preu)}</b><p>${p[idioma][1]}</p>
      <p class="al">${alergens(p)}</p></div>
    </article>`).join("");
}
document.querySelectorAll("[data-grup]").forEach((b) => b.addEventListener("click", () => {
  grup = b.dataset.grup;
  document.querySelectorAll("[data-grup]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  pintarCarta();
}));

function pintarComanda() {
  $("linies").innerHTML = [...comanda.keys()].map(producte).map((p) => `
    <li data-linia="${p.id}"><img src="fotos/${p.gran ? "pollastre-mini" : p.foto}.webp" alt="" width="62" height="62">
    <div><p class="nom">${nom(p)}</p>${passos(p, true).replace(" ple", "")}</div>
    <b>${euros(p.preu * comanda.get(p.id))}</b></li>`).join("");
  document.querySelectorAll("[data-passos]").forEach((el) => { el.innerHTML = passos(producte(el.dataset.passos)); });
  const buida = comanda.size === 0;
  $("buida").hidden = !buida;
  $("comanda-peu").hidden = buida;
  $("barra-mobil").hidden = buida;
  $("total").textContent = $("total-mobil").textContent = $("import").textContent = euros(total());
  $("pagar-targeta").textContent = f().pagar(euros(total()));
  document.querySelectorAll(".compte").forEach((el) => { el.textContent = quants(); });
  guardar("flama-comanda", JSON.stringify([...comanda]));
}

function canviar(id, quantitat) {
  const abans = comanda.get(id) || 0;
  const totalAbans = total();
  const q = Math.min(20, abans + quantitat);
  if (q > 0) comanda.set(id, q); else comanda.delete(id);
  pintarComanda();
  $("veu").textContent = f().quantitat(Math.max(0, q), nom(producte(id)));
  animarCanvi(id, abans, Math.max(0, q), totalAbans);
}
document.addEventListener("click", (e) => {
  const boto = e.target.closest("[data-canvi]");
  if (!boto) return;
  const { id, canvi } = boto.dataset;
  const zona = boto.closest("#linies") ? "#linies" : "#graella";
  canviar(id, Number(canvi));
  // En repintar, el botó premut és nou: hi tornem el focus perquè el teclat no es perdi
  const igual = (c) => document.querySelector(`${zona} [data-id="${id}"][data-canvi="${c}"]`);
  (igual(canvi) || igual(1) || $("comanda")).focus({ preventScroll: true });
});
let avisMenu;
$("afegir-menu").addEventListener("click", () => {
  canviar("menu", 1);
  // Aquí la comanda pot quedar fora de la pantalla: el mateix botó confirma que s'ha afegit
  $("afegir-menu").textContent = f().afegit;
  clearTimeout(avisMenu);
  avisMenu = setTimeout(() => { $("afegir-menu").textContent = textos[idioma].menuBoto; }, 1600);
});

// ---------- 3. DIA I HORA ----------
// Els 3 propers dies oberts. En una botiga de veritat, el servidor diria quines hores són plenes;
// aquí la primera hora del primer dia surt plena per ensenyar com quedaria.
// L'hora de Barcelona, encara que qui compra tingui el mòbil amb l'hora d'un altre país
const araBCN = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Madrid" }));
function propersDies() {
  const dies = [];
  const ara = araBCN();
  for (let i = 0; dies.length < 3; i++) {
    const data = new Date(ara.getFullYear(), ara.getMonth(), ara.getDate() + i);
    const mesDia = `${String(data.getMonth() + 1).padStart(2, "0")}-${String(data.getDate()).padStart(2, "0")}`;
    if (!DIES_OBERTS.includes(data.getDay()) || FESTIUS.includes(mesDia)) continue;
    const hores = HORES.filter((h) => {
      const [hh, mm] = h.split(":").map(Number);
      return new Date(data).setHours(hh, mm) >= ara.getTime() + MARGE_MINUTS * 60000;
    });
    if (hores.length) dies.push({ data, i, hores, plena: !dies.length && hores.length > 1 ? hores[0] : null });
  }
  return dies;
}
let dies = propersDies();
let dia = 0;
let hora = null;
const horaBona = () => {
  const lliures = dies[dia].hores.filter((h) => h !== dies[dia].plena);
  if (!lliures.includes(hora)) hora = lliures.includes("13:30") ? "13:30" : lliures[0];
};
function nomDia(d, llarg) {
  if (d.i === 0) return f().avui;
  if (d.i === 1) return f().dema;
  const text = new Intl.DateTimeFormat(idioma === "en" ? "en-GB" : idioma, { weekday: llarg ? "long" : "short", day: "numeric" }).format(d.data).replace(",", "");
  return text[0].toUpperCase() + text.slice(1);
}
// El dia dins d'una frase: «t'esperem avui», «te esperamos el domingo 27», «see you Sunday 27»
function quinDia(d) {
  const text = nomDia(d, true);
  if (d.i > 1 && idioma === "en") return text;
  return (d.i > 1 && idioma === "es" ? "el " : "") + text.toLowerCase();
}
function pintarRecollida() {
  horaBona();
  $("dies").innerHTML = dies.map((d, i) => `<button type="button" data-dia="${i}" aria-pressed="${i === dia}">${nomDia(d)}</button>`).join("");
  $("hores").innerHTML = dies[dia].hores.map((h) => `<button type="button" data-hora="${h}" aria-pressed="${h === hora}"${h === dies[dia].plena ? ` disabled aria-label="${h}, ${f().ple}"` : ""}>${h}</button>`).join("");
  $("dia-portada").innerHTML = dies.map((d, i) => `<option value="${i}"${i === dia ? " selected" : ""}>${nomDia(d, true)}</option>`).join("");
  $("hora-portada").innerHTML = dies[dia].hores.map((h) => `<option${h === hora ? " selected" : ""}${h === dies[dia].plena ? " disabled" : ""} value="${h}">${h}${h === dies[dia].plena ? ` (${f().ple})` : ""}</option>`).join("");
}
$("dies").addEventListener("click", (e) => {
  const b = e.target.closest("[data-dia]");
  if (!b) return;
  dia = Number(b.dataset.dia);
  pintarRecollida();
  document.querySelector(`[data-dia="${dia}"]`).focus();
});
$("hores").addEventListener("click", (e) => {
  const b = e.target.closest("[data-hora]");
  if (!b) return;
  hora = b.dataset.hora;
  pintarRecollida();
  document.querySelector(`[data-hora="${hora}"]`).focus();
});
$("dia-portada").addEventListener("change", (e) => { dia = Number(e.target.value); pintarRecollida(); });
$("hora-portada").addEventListener("change", (e) => { hora = e.target.value; pintarRecollida(); });

// ---------- 4. ANIMACIONS ----------
// En afegir un plat: la foto vola fins a la comanda, el botó s'obre, el número gira i el total puja.
// Qui té «reduir el moviment» activat al seu aparell no en veu cap.
const quiet = matchMedia("(prefers-reduced-motion: reduce)");
const REBOT = "cubic-bezier(.34, 1.56, .64, 1)";
const VOL = 620; // mil·lisegons que triga la foto a arribar

function esVeu(el) {
  if (!el || !el.checkVisibility({ visibilityProperty: true })) return false;
  const r = el.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  return x > 0 && x < innerWidth && y > 0 && y < innerHeight;
}

function volar(id, desti) {
  const foto = document.querySelector(`#graella [data-passos="${id}"]`)?.closest(".plat-foto").querySelector("img");
  const origen = foto || $("afegir-menu");
  if (!esVeu(origen)) return false;
  const a = origen.getBoundingClientRect(), b = desti.getBoundingClientRect();
  const mida = Math.min(150, a.height);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  // Dues capes: una es mou de costat i l'altra puja i baixa. Juntes dibuixen la corba.
  const capa = document.createElement("div");
  capa.className = "vol";
  capa.setAttribute("aria-hidden", "true");
  capa.style.cssText = `left:${a.left + a.width / 2 - mida / 2}px;top:${a.top + a.height / 2 - mida / 2}px;width:${mida}px;height:${mida}px`;
  const copia = document.createElement("img");
  copia.src = foto ? foto.currentSrc || foto.src : `fotos/${producte(id).foto}.webp`;
  copia.alt = "";
  capa.append(copia);
  document.body.append(capa);
  const cim = Math.min(0, dy) - 70;
  const final = Math.max(.16, b.height / mida);
  copia.animate([
    { transform: "translateY(0) scale(.6)", opacity: 0, easing: "ease-out" },
    { transform: `translateY(${cim * .35}px) scale(1)`, opacity: 1, offset: .22, easing: "ease-out" },
    { transform: `translateY(${cim}px) scale(.8)`, offset: .5, easing: "ease-in" },
    { transform: `translateY(${dy}px) scale(${final})`, opacity: 1 },
  ], { duration: VOL, fill: "forwards" });
  capa.animate([{ transform: "none" }, { transform: `translateX(${dx}px)` }], { duration: VOL, easing: "cubic-bezier(.5, 0, .6, 1)", fill: "forwards" })
    .finished.finally(() => capa.remove());
  return true;
}

let comptador = 0;
function pujarTotal(de, a) {
  const torn = ++comptador;
  const inici = performance.now();
  const pas = (ara) => {
    if (torn !== comptador) return; // hi ha hagut un altre canvi: aquest ja no compta
    const t = Math.min(1, Math.max(0, (ara - inici) / 450));
    $("total").textContent = $("total-mobil").textContent = euros(Math.round(de + (a - de) * (1 - (1 - t) ** 3)));
    if (t < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

function animarCanvi(id, abans, ara, totalAbans) {
  comptador++;
  if (quiet.matches || abans === ara) return;
  const puja = ara > abans;
  const linia = document.querySelector(`[data-linia="${id}"]`);
  const boto = document.querySelector(`#graella [data-passos="${id}"] .passos`);

  // El botó + s'obre (o es tanca) i el número gira cap amunt o cap avall
  if (boto && (!abans || !ara)) boto.animate([{ clipPath: abans ? "none" : "inset(0 0 0 65% round 99px)", transform: "scale(.94)" }, { clipPath: "inset(0 0 0 0 round 99px)", transform: "none" }], { duration: 320, easing: "cubic-bezier(.2, .8, .2, 1)" });
  [boto, linia].forEach((el) => el?.querySelector(".passos span, :scope > span")?.animate([{ transform: `translateY(${puja ? 14 : -14}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "ease-out" }));
  pujarTotal(totalAbans, total());
  if (!puja) return;

  const barra = $("barra-mobil");
  const miniatura = linia?.querySelector("img");
  const compteBarra = barra.querySelector(".compte");
  const ambBarra = barra.checkVisibility({ visibilityProperty: true }) && !barra.classList.contains("fora");
  const desti = ambBarra ? compteBarra : [miniatura, document.querySelector(".boto-comanda .compte")].find(esVeu);
  const vola = desti && volar(id, desti);
  // Amb el primer plat, la barra puja des de baix (després de mesurar on ha d'arribar la foto)
  if (ambBarra && comanda.size === 1 && !abans) barra.animate([{ transform: "translateY(110px)" }, { transform: "none" }], { duration: 420, easing: REBOT });
  const espera = vola ? VOL - 60 : 0;

  // Quan arriba, tot el que ha canviat fa un petit rebot
  const rebot = { duration: 420, delay: espera, easing: REBOT, fill: "backwards" };
  if (abans === 0) {
    linia?.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 300, delay: Math.max(0, espera - 200), easing: "ease-out", fill: "backwards" });
    miniatura?.animate([{ transform: "scale(0)" }, { transform: "none" }], rebot);
  } else miniatura?.animate([{ transform: "none" }, { transform: "scale(1.18)" }, { transform: "none" }], { duration: 360, delay: espera, easing: "ease-out" });
  document.querySelectorAll(".compte").forEach((el) => el.animate([
    { transform: "none", boxShadow: "0 0 0 0 #ff5a1fb0" },
    { transform: "scale(1.35)", offset: .35 },
    { transform: "none", boxShadow: "0 0 0 16px #ff5a1f00" },
  ], { duration: 480, delay: espera, easing: "ease-out" }));
}

// ---------- 5. HISTORIAL DE COMANDES ----------
// Es guarda al navegador (localStorage) perquè hi sigui quan tornis. Sense nom ni telèfon.
// En una botiga de veritat el guardaria el servidor, i es podria veure des de qualsevol aparell.
const CLAU_HISTORIAL = "flama-historial";
const MAX_HISTORIAL = 20;
let historial = [];
try {
  const desat = JSON.parse(localStorage.getItem(CLAU_HISTORIAL) || "[]");
  historial = desat.filter((o) => Number.isInteger(o.numero) && Number.isFinite(o.pagada) && Number.isFinite(o.recollida)
    && ["bizum", "targeta"].includes(o.metode) && Array.isArray(o.linies) && o.linies.length
    && o.linies.every(([id, q, preu]) => producte(id) && Number.isInteger(q) && q > 0 && Number.isInteger(preu)));
} catch (e) { /* dades trencades o navegació privada: comencem de zero */ }

function desarHistorial() {
  try { localStorage.setItem(CLAU_HISTORIAL, JSON.stringify(historial)); } catch (e) { /* res */ }
  pintarHistorial();
}

const dataHora = (ms) => new Intl.DateTimeFormat(idioma === "en" ? "en-GB" : idioma, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(ms);
// El preu és el que es va pagar aquell dia, encara que després canviï a carta.js
const pagatEn = (o) => o.linies.reduce((suma, [, q, preu]) => suma + q * preu, 0);
const tiquet = (o) => `
  <ul class="tiquet-linies">${o.linies.map(([id, q, preu]) => `<li><span>${q} × ${nom(producte(id))}</span><span>${euros(q * preu)}</span></li>`).join("")}</ul>
  <p class="tiquet-total"><span>${f().metode[o.metode]}</span><b>${euros(pagatEn(o))}</b></p>`;

function pintarHistorial() {
  document.querySelectorAll("[data-historial]").forEach((b) => { b.hidden = !historial.length; });
  $("quantes").textContent = historial.length;
  $("esborrar").hidden = !historial.length;
  $("historial").innerHTML = historial.map((o, i) => {
    const pendent = o.recollida > Date.now();
    return `<article class="tiquet">
      <div class="tiquet-cap"><h3>${f().numero(o.numero)}</h3><span class="estat${pendent ? " pendent" : ""}">${pendent ? f().perRecollir : f().passada}</span></div>
      <p>${f().recollida}: ${dataHora(o.recollida)}<br>${f().pagada}: ${dataHora(o.pagada)}</p>
      ${tiquet(o)}
      <button type="button" class="boto ample" data-repetir="${i}" aria-label="${f().repetir}, ${f().numero(o.numero)}">${f().repetir}</button>
    </article>`;
  }).join("") || `<p>${f().capComanda}</p>`;
}

document.querySelectorAll("[data-historial]").forEach((b) => b.addEventListener("click", () => {
  pintarHistorial(); // potser alguna ja ha passat d'hora
  if (!finestra.open) finestra.showModal();
  pas("pas-historial");
}));
$("historial").addEventListener("click", (e) => {
  const b = e.target.closest("[data-repetir]");
  if (!b) return;
  // Torna a posar els mateixos plats, amb els preus d'avui
  historial[b.dataset.repetir].linies.forEach(([id, q]) => comanda.set(id, Math.min(20, (comanda.get(id) || 0) + q)));
  comptador++;
  pintarComanda();
  tancarFinestra(() => {
    $("comanda").scrollIntoView();
    $("comanda").focus({ preventScroll: true });
  });
});
// Esborrar demana un segon clic, perquè no es pugui fer sense voler
let segur = false;
const calmar = () => { segur = false; $("esborrar").textContent = textos[idioma].esborrar; };
$("esborrar").addEventListener("click", () => {
  if (!segur) { segur = true; $("esborrar").textContent = f().segurEsborrar; return; }
  calmar();
  historial = [];
  desarHistorial();
  pas("pas-historial");
});

// ---------- 6. PAGAMENT SIMULAT ----------
// En una botiga de veritat, aquí s'enviaria la comanda (ids i quantitats, mai els preus) a un
// servidor, que calcularia el total i obriria la pàgina de Stripe. El nom i el telèfon d'aquesta
// mostra no s'envien ni es guarden enlloc.
const finestra = $("pagament");
// Tanca la finestra suaument: primer es fa l'animació (classe «tancant» al CSS) i després es tanca
function tancarFinestra(despres) {
  if (!finestra.open || finestra.classList.contains("tancant")) return;
  const acabar = () => {
    finestra.classList.remove("tancant");
    finestra.close();
    if (despres) despres();
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return acabar();
  finestra.classList.add("tancant");
  setTimeout(acabar, 240);
}
finestra.addEventListener("cancel", (e) => { e.preventDefault(); tancarFinestra(); }); // tecla Escape
const PASSOS = ["pas-nom", "pas-pagar", "pas-fet", "pas-historial"];
function pas(id) {
  PASSOS.forEach((p) => { $(p).hidden = p !== id; });
  finestra.classList.toggle("fet", id === "pas-fet");
  calmar();
  finestra.setAttribute("aria-label", $(id).querySelector("h2").textContent);
  finestra.removeAttribute("aria-labelledby");
  finestra.scrollTop = 0;
  $(id).querySelector("h2").focus();
}
$("obrir-pagament").addEventListener("click", () => {
  // Si la pàgina fa estona que és oberta, potser l'hora triada ja ha passat
  const abans = dies[dia].data.getTime();
  dies = propersDies();
  dia = Math.max(0, dies.findIndex((d) => d.data.getTime() === abans));
  const horaTriada = hora;
  pintarRecollida();
  if (hora !== horaTriada) return;
  finestra.showModal();
  pas("pas-nom");
});
$("tancar").addEventListener("click", () => tancarFinestra());
$("enrere").addEventListener("click", () => tancarFinestra());
finestra.addEventListener("click", (e) => { if (e.target === finestra) tancarFinestra(); });

$("pas-nom").addEventListener("submit", (e) => {
  e.preventDefault();
  const senseNom = !$("nom").value.trim();
  const malTelefon = !/^(\+?34)?\d{9}$/.test($("telefon").value.replace(/[\s.-]/g, ""));
  $("err-nom").textContent = senseNom ? f().errNom : "";
  $("err-tel").textContent = malTelefon ? f().errTel : "";
  $("nom").setAttribute("aria-invalid", senseNom);
  $("telefon").setAttribute("aria-invalid", malTelefon);
  if (senseNom) return $("nom").focus();
  if (malTelefon) return $("telefon").focus();
  pas("pas-pagar");
});

document.querySelectorAll("[data-pagar]").forEach((b) => b.addEventListener("click", () => {
  const botons = document.querySelectorAll("[data-pagar]");
  botons.forEach((x) => { x.disabled = true; });
  setTimeout(() => {
    botons.forEach((x) => { x.disabled = false; });
    if (!finestra.open || finestra.classList.contains("tancant") || $("pas-pagar").hidden) return; // ha tancat mentre «pagava»
    $("fet-dia").textContent = f().aLes(quinDia(dies[dia]), "").trim();
    $("fet-hora").textContent = hora;
    const [hh, mm] = hora.split(":").map(Number);
    const nova = {
      numero: 20 + Math.floor(Math.random() * 60),
      pagada: Date.now(),
      recollida: new Date(dies[dia].data).setHours(hh, mm),
      metode: b.id === "pagar-targeta" ? "targeta" : "bizum",
      linies: [...comanda].map(([id, q]) => [id, q, producte(id).preu]),
    };
    historial = [nova, ...historial].slice(0, MAX_HISTORIAL);
    desarHistorial();
    $("fet-numero").textContent = nova.numero;
    $("fet-tiquet").innerHTML = tiquet(nova);
    $("fet-nom").textContent = f().aNomDe($("nom").value.trim());
    comanda.clear();
    pas("pas-fet");
    pintarComanda();
  }, 900);
}));
$("nova").addEventListener("click", () => tancarFinestra(() => { $("pas-nom").reset(); $("carta").scrollIntoView(); }));

// Al mòbil, el botó de baix s'amaga quan la comanda ja es veu
new IntersectionObserver(([e]) => $("barra-mobil").classList.toggle("fora", e.isIntersecting), { threshold: 0, rootMargin: "0px 0px -25% 0px" }).observe($("comanda"));

posarIdioma(idioma);
