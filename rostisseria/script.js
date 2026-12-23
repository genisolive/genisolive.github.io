// =========================================================
// CA LA FLAMA · Rostisseria (web de mostra)
// 1. Idiomes  2. Carta i carrito  3. Dia i hora  4. Pagament simulat
// Els productes i l'horari són a carta.js; els textos, a textos.js
// =========================================================
const $ = (id) => document.getElementById(id);
const PRODUCTES = [...CARTA, MENU];
const producte = (id) => PRODUCTES.find((p) => p.id === id);

// El navegador pot no deixar guardar res (navegació privada): llavors seguim igual
const guardar = (clau, valor) => { try { sessionStorage.setItem(clau, valor); } catch (e) { /* res */ } };
const llegir = (clau) => { try { return sessionStorage.getItem(clau); } catch (e) { return null; } };

// ---------- 1. IDIOMES (el català es llegeix de la pàgina) ----------
textos.ca = { titol: document.title };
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
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t[el.dataset.i18nAlt]; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t[el.dataset.i18nAria]); });
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === nou));
  $("enllac-portafoli").href = nou === "ca" ? "../" : `../${nou}/`;
  $("enllac-legal").href = nou === "ca" ? "../avis-legal/" : `../avis-legal/#${nou}`;
  $("dies").setAttribute("aria-label", t.recollida);
  $("hores").setAttribute("aria-label", t.hora);
  $("preu-menu").textContent = euros(MENU.preu);
  pintarCarta();
  pintarComanda();
  pintarRecollida();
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

let grup = "tot";
function pintarCarta() {
  $("graella").innerHTML = CARTA.filter((p) => grup === "tot" || p.grup === grup).map((p) => `
    <article class="plat${p.gran ? " gran" : ""}">
      <div class="plat-foto"><img src="fotos/${p.foto}.webp" alt="" width="${p.gran ? 1120 : 640}" height="${p.gran ? 520 : 560}" loading="lazy"><div data-passos="${p.id}">${passos(p)}</div></div>
      <div class="plat-text"><h3>${nom(p)}</h3><b>${euros(p.preu)}</b><p>${p[idioma][1]}</p>
      <p class="al">${p.al.length ? `${f().al}: ${p.al.map((a) => f().noms[a]).join(", ")}` : f().sense}</p></div>
    </article>`).join("");
}
document.querySelectorAll("[data-grup]").forEach((b) => b.addEventListener("click", () => {
  grup = b.dataset.grup;
  document.querySelectorAll("[data-grup]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  pintarCarta();
}));

function pintarComanda() {
  $("linies").innerHTML = [...comanda.keys()].map(producte).map((p) => `
    <li><img src="fotos/${p.gran ? "pollastre-mini" : p.foto}.webp" alt="" width="62" height="62">
    <div><p class="nom">${nom(p)}</p>${passos(p, true).replace(" ple", "")}</div>
    <b>${euros(p.preu * comanda.get(p.id))}</b></li>`).join("");
  document.querySelectorAll("[data-passos]").forEach((el) => { el.innerHTML = passos(producte(el.dataset.passos)); });
  const buida = comanda.size === 0;
  $("buida").hidden = !buida;
  $("comanda-peu").hidden = buida;
  $("barra-mobil").hidden = buida;
  $("total").textContent = $("total-mobil").textContent = $("import").textContent = euros(total());
  $("pagar-targeta").textContent = f().pagar(euros(total()));
  document.querySelector(".compte").textContent = quants();
  guardar("flama-comanda", JSON.stringify([...comanda]));
}

function canviar(id, quantitat) {
  const q = Math.min(20, (comanda.get(id) || 0) + quantitat);
  if (q > 0) comanda.set(id, q); else comanda.delete(id);
  pintarComanda();
  $("veu").textContent = f().quantitat(Math.max(0, q), nom(producte(id)));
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
$("afegir-menu").addEventListener("click", () => canviar("menu", 1));

// ---------- 3. DIA I HORA ----------
// Els 3 propers dies oberts. En una botiga de veritat, el servidor diria quines hores són plenes;
// aquí la primera hora del primer dia surt plena per ensenyar com quedaria.
function propersDies() {
  const dies = [];
  const ara = new Date();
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

// ---------- 4. PAGAMENT SIMULAT ----------
// En una botiga de veritat, aquí s'enviaria la comanda (ids i quantitats, mai els preus) a un
// servidor, que calcularia el total i obriria la pàgina de Stripe. El nom i el telèfon d'aquesta
// mostra no s'envien ni es guarden enlloc.
const finestra = $("pagament");
const PASSOS = ["pas-nom", "pas-pagar", "pas-fet"];
function pas(id) {
  PASSOS.forEach((p) => { $(p).hidden = p !== id; });
  finestra.classList.toggle("fet", id === "pas-fet");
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
$("tancar").addEventListener("click", () => finestra.close());
$("enrere").addEventListener("click", () => finestra.close());
finestra.addEventListener("click", (e) => { if (e.target === finestra) finestra.close(); });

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
    if (!finestra.open || $("pas-pagar").hidden) return; // ha tancat mentre «pagava»
    $("fet-dia").textContent = f().aLes(nomDia(dies[dia], true).toLowerCase(), "").trim();
    $("fet-hora").textContent = hora;
    $("fet-numero").textContent = 20 + Math.floor(Math.random() * 60);
    $("fet-nom").textContent = f().aNomDe($("nom").value.trim());
    comanda.clear();
    pas("pas-fet");
    pintarComanda();
  }, 900);
}));
$("nova").addEventListener("click", () => { finestra.close(); $("pas-nom").reset(); $("carta").scrollIntoView(); });

// Al mòbil, el botó de baix s'amaga quan la comanda ja es veu
new IntersectionObserver(([e]) => $("barra-mobil").classList.toggle("fora", e.isIntersecting), { threshold: 0, rootMargin: "0px 0px -25% 0px" }).observe($("comanda"));

posarIdioma(idioma);
