// =====================================================================
// La Tassa Lenta: idiomes, "obert ara", carta, reserva per WhatsApp
// Els textos són a textos.js
// =====================================================================

// ===== 1. HORARI =====
// Per a cada dia (0 = diumenge ... 6 = dissabte): [obre, tanca]. 9.5 = 9:30.
const horari = {
  0: [9.5, 14.5], 1: [8, 19], 2: [8, 19], 3: [8, 19],
  4: [8, 19], 5: [8, 19], 6: [9, 20],
};
// Dies de festa que tanquem (mes-dia)
const FESTIUS = ["12-25", "12-26", "01-01", "01-06"];
// L'horari d'una data "AAAA-MM-DD", o null si és festa
const horariDe = (data) => (FESTIUS.includes(data.slice(5)) ? null : horari[diaDeLaSetmana(data)]);
const formatHora = (h) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;

// L'hora de BARCELONA, encara que qui mira la web sigui a Londres o Nova York.
// (Abans fèiem servir l'hora de l'ordinador de qui mira, i això fallava.)
// El "rellotge" de Barcelona es crea una sola vegada (crear-lo costa una mica)
let rellotgeBarcelona;
function araABarcelona() {
  rellotgeBarcelona ||= new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  const parts = rellotgeBarcelona.formatToParts(new Date());
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  const data = `${p.year}-${p.month}-${p.day}`;            // "2026-12-16"
  return { data, dia: diaDeLaSetmana(data), hora: +p.hour + p.minute / 60 };
}
// De "2026-12-16" al dia de la setmana (0 = diumenge)
const diaDeLaSetmana = (data) => new Date(data + "T12:00:00Z").getUTCDay();
// Suma dies a una data "AAAA-MM-DD"
function sumarDies(data, n) {
  const d = new Date(data + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// ===== 2. IDIOMES =====
// Ordre: el que tria la persona > el de l'enllaç (?lang=es) > el del navegador
// Alguns navegadors (mode privat, iframes) no deixen guardar res: no ha de petar
function llegirGuardat(clau) { try { return localStorage.getItem(clau); } catch { return null; } }
function guardar(clau, valor) { try { localStorage.setItem(clau, valor); } catch { /* res */ } }

function idiomaInicial() {
  const triat = llegirGuardat("tassa-idioma");
  const enllac = new URLSearchParams(location.search).get("lang");
  const navegador = (navigator.language || "ca").slice(0, 2);
  for (const opcio of [enllac, triat]) if (Object.hasOwn(textos, opcio ?? "")) return opcio;
  if (navegador === "es") return "es";
  if (navegador === "ca") return "ca";
  return navegador === "en" ? "en" : "ca";
}
let idioma = idiomaInicial();
const t = (clau) => textos[idioma][clau];

// "inici" = la primera vegada, en obrir la web. Si l'idioma és el català, els textos
// ja són al HTML: no els tornem a escriure (així la web està llesta abans).
function posarIdioma(nou, inici = false) {
  idioma = nou;
  if (!(inici && nou === "ca")) {
    document.documentElement.lang = nou;
    document.title = t("titol");
    document.querySelector("meta[name=description]").content = t("descripcio");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  }
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === nou));
  actualitzarEstat();
  pintarCarta();
  pintarHores();
  pintarPersones();
}

document.querySelectorAll("[data-idioma]").forEach((boto) => {
  boto.addEventListener("click", () => {
    guardar("tassa-idioma", boto.dataset.idioma);
    posarIdioma(boto.dataset.idioma);
  });
});

// ===== 3. "OBERT ARA?" =====
const estat = document.getElementById("estat");

function actualitzarEstat() {
  const { data, dia, hora } = araABarcelona();
  const avuiObrim = horariDe(data);
  const [obre, tanca] = avuiObrim || [0, 0];
  estat.classList.remove("obert", "tancat");
  if (hora >= obre && hora < tanca) {
    estat.textContent = t("obert")(formatHora(tanca));
    estat.classList.add("obert");
  } else {
    if (hora < obre) estat.textContent = t("tancatAvui")(formatHora(obre));
    else {
      // Busquem el pròxim dia que obrim (demà, o més tard si demà és festa)
      let n = 1;
      while (!horariDe(sumarDies(data, n))) n++;
      const dataObre = sumarDies(data, n);
      const horaObre = formatHora(horariDe(dataObre)[0]);
      const nomDia = new Intl.DateTimeFormat(idioma, { weekday: "long", timeZone: "UTC" }).format(new Date(dataObre + "T12:00:00Z"));
      estat.textContent = n === 1 ? t("tancat")(horaObre) : t("tancatDia")(nomDia, horaObre);
    }
    estat.classList.add("tancat");
  }
  // Ressalta el dia d'avui a la taula d'horari, amb color i amb la paraula «avui»
  // (no només amb color: així també ho entén qui no distingeix bé els colors)
  document.querySelectorAll(".horari tr").forEach((fila) => {
    const esAvui = !!avuiObrim && fila.dataset.dies.split(",").includes(String(dia));
    fila.classList.toggle("avui", esAvui);
    fila.querySelector(".etiqueta-avui")?.remove();
    if (esAvui) fila.cells[0].insertAdjacentHTML("beforeend", ` <span class="etiqueta-avui">${t("avui")}</span>`);
  });
}
// Si algú deixa la web oberta, s'actualitza cada minut i en tornar a la pestanya
setInterval(actualitzarEstat, 60 * 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) actualitzarEstat(); });

// ===== 4. CARTA AMB PESTANYES =====
const llista = document.getElementById("carta-llista");
const avisCarta = document.getElementById("carta-avis");
const posicio = { ca: 0, es: 1, en: 2 };   // quin text de cada plat fem servir
const avisos = { cafes: "avisCafes", menjar: "avisMenjar", brunch: "avisBrunch" };
let pestanya = "cafes";

function pintarCarta() {
  const i = posicio[idioma];
  llista.innerHTML = carta[pestanya].map((plat) => `
    <li class="plat${plat.destacat ? " destacat" : ""}">
      <div>
        <p class="plat-nom">${plat.nom[i]}${plat.al ? ` <span class="alergens">${plat.al}</span>` : ""}${plat.vega ? ` <span class="vega">${t("vega")}</span>` : ""}</p>
        ${plat.desc ? `<p class="plat-desc">${plat.desc[i]}</p>` : ""}
      </div>
      <p class="preu">${plat.preu} €</p>
    </li>`).join("");
  avisCarta.textContent = t(avisos[pestanya]);
  document.querySelectorAll(".pestanyes [data-tab]").forEach((b) => {
    b.setAttribute("aria-selected", b.dataset.tab === pestanya);
    b.tabIndex = b.dataset.tab === pestanya ? 0 : -1;   // amb el tabulador s'entra només a la pestanya activa
  });
  llista.parentElement.setAttribute("aria-labelledby", "tab-" + pestanya);
}

// Pestanyes: amb un clic, o amb les fletxes del teclat (com unes pestanyes de veritat)
const botonsPestanya = [...document.querySelectorAll(".pestanyes [data-tab]")];
botonsPestanya.forEach((boto, n) => {
  boto.addEventListener("click", () => {
    pestanya = boto.dataset.tab;
    pintarCarta();
    // Els plats nous apareixen suaument, no de cop
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) llista.animate({ opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 380, easing: "ease-out" });
  });
  boto.addEventListener("keydown", (e) => {
    const salts = { ArrowRight: 1, ArrowLeft: -1, Home: -n, End: botonsPestanya.length - 1 - n };
    if (!(e.key in salts)) return;
    e.preventDefault();
    const seguent = botonsPestanya[(n + salts[e.key] + botonsPestanya.length) % botonsPestanya.length];
    seguent.focus();
    seguent.click();
  });
});

// ===== 5. RESERVA PER WHATSAPP =====
// El client tria dia, hora i persones. Muntem el missatge i obrim WhatsApp.
const NUMERO_WHATSAPP = "34000000000";   // Número fictici: en una web real, el del local
const form = document.getElementById("form-reserva");
const campDia = document.getElementById("r-dia");
const campHora = document.getElementById("r-hora");
const campPersones = document.getElementById("r-persones");
const error = document.getElementById("r-error");
let persones = 2;

// Hores per reservar: cada mitja hora, fins a 1 hora abans de tancar.
// Si és avui, només les que encara no han passat.
function horesDisponibles(data) {
  const ara = araABarcelona();
  if (!data || !horariDe(data)) return [];
  const [obre, tanca] = horariDe(data);
  const hores = [];
  for (let h = obre; h <= tanca - 1; h += 0.5) {
    if (data !== ara.data || h > ara.hora + 0.5) hores.push(formatHora(h));
  }
  return hores;
}

function pintarHores() {
  const abans = campHora.value;
  const hores = horesDisponibles(campDia.value);
  // La primera opció és «Tria l'hora»: així ningú envia una hora sense voler
  campHora.innerHTML = `<option value="">${hores.length ? t("triaHora") : "—"}</option>` +
    hores.map((h) => `<option${h === abans ? " selected" : ""}>${h}</option>`).join("");
}

function pintarPersones() {
  campPersones.textContent = t("persona")(persones);
}

// El primer dia que es pot reservar: avui, o el pròxim dia obert si avui ja no queden hores
const avui = araABarcelona().data;
campDia.min = avui;
let primerDia = avui;
while (!horesDisponibles(primerDia).length) primerDia = sumarDies(primerDia, 1);
campDia.value = primerDia;
const esFesta = () => !!campDia.value && !horariDe(campDia.value);
campDia.addEventListener("change", () => {
  error.textContent = esFesta() ? t("errFesta") : "";
  pintarHores();
});

document.querySelectorAll("[data-pas]").forEach((boto) => {
  boto.addEventListener("click", () => {
    persones = Math.min(9, Math.max(1, persones + Number(boto.dataset.pas)));
    pintarPersones();
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  error.textContent = "";
  const nom = document.getElementById("r-nom").value.trim();
  if (!campDia.value || campDia.value < campDia.min) {
    error.textContent = t("errDia");
    return campDia.focus();
  }
  if (esFesta()) {
    error.textContent = t("errFesta");
    return campDia.focus();
  }
  if (!campHora.value) {
    error.textContent = t("errHora");
    return campHora.focus();
  }
  if (!nom) {
    error.textContent = t("errNom");
    return document.getElementById("r-nom").focus();
  }
  // "dissabte, 19 de desembre" en l'idioma triat
  const diaBonic = new Intl.DateTimeFormat(idioma, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
    .format(new Date(campDia.value + "T12:00:00Z"));
  const missatge = t("missatge")({
    persones: t("persona")(persones).toLowerCase(),
    dia: diaBonic,
    hora: campHora.value,
    nom,
    nota: document.getElementById("r-nota").value.trim(),
  });

  // En una web real: window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(missatge)}`)
  // Com que és una demo, ensenyem el missatge que s'enviaria.
  mostrarAvis(`${t("demoMissatge")}<q>${missatge.replace(/</g, "&lt;")}</q>`, 7000);
});

// ===== 6. BOTONS DE DEMO =====
// El telèfon, el WhatsApp i l'Instagram són ficticis: en lloc d'obrir un error,
// mostrem un avís. En una web real, esborra aquest bloc.
const avis = document.createElement("div");
avis.className = "avis-demo";
avis.setAttribute("role", "status");
document.body.append(avis);
let temporitzador;

function mostrarAvis(html, durada = 3200) {
  avis.innerHTML = html;
  avis.classList.add("visible");
  clearTimeout(temporitzador);
  temporitzador = setTimeout(() => avis.classList.remove("visible"), durada);
}
avis.addEventListener("click", () => avis.classList.remove("visible"));

const nomsDemo = { whatsapp: "demoWhatsapp", trucada: "demoTrucada", instagram: "demoInstagram" };
document.querySelectorAll("[data-demo]").forEach((enllac) => {
  enllac.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAvis(`${t("demo")} ${t(nomsDemo[enllac.dataset.demo])}.`);
  });
});

// ===== 7. FOTOS =====
// Si una foto no carrega, amaguem la imatge trencada i queda el fons de color
document.querySelectorAll(".foto img, .portada-foto").forEach((img) => {
  const amagar = () => img.classList.add("sense-foto");
  img.addEventListener("error", amagar);
  if (img.complete && img.naturalWidth === 0 && img.loading !== "lazy") amagar();
});

// ===== 8. MAPA: només quan la persona el demana =====
// El mapa de Google posa galetes (cookies). Per això no es carrega sol:
// primer surt un botó i, en prémer-lo, posem el mapa.
document.getElementById("mapa-boto").addEventListener("click", () => {
  const mapa = document.createElement("iframe");
  mapa.className = "mapa";
  mapa.title = t("onSom");
  mapa.src = "https://maps.google.com/maps?q=Gr%C3%A0cia%2C%20Barcelona&z=15&output=embed";
  document.getElementById("mapa").replaceWith(mapa);
});

// ===== 9. BARRA DE BAIX (MÒBIL) =====
// En mòbils petits (iPhone SE), la barra tapava el botó «Reserva» de la portada.
// Mentre la barra i aquest botó es toquen, amaguem la barra (el botó ja fa la mateixa feina).
const barraMobil = document.querySelector(".barra-mobil");
const ctaPortada = document.querySelector(".barra-cta");
let mirantBarra = false;
function revisarBarra() {
  mirantBarra = false;
  const estil = getComputedStyle(barraMobil);
  if (estil.display === "none") return;           // a l'ordinador no hi ha barra
  const cta = ctaPortada.getBoundingClientRect();
  // On és la barra quan es veu (sense comptar l'animació d'amagar-la)
  const baixBarra = window.innerHeight - parseFloat(estil.bottom);
  const dalt = baixBarra - barraMobil.offsetHeight;
  const toca = cta.bottom > dalt - 8 && cta.top < baixBarra;
  barraMobil.classList.toggle("amagada", toca);
}
const demanarRevisio = () => { if (!mirantBarra) { mirantBarra = true; requestAnimationFrame(revisarBarra); } };
window.addEventListener("scroll", demanarRevisio, { passive: true });
window.addEventListener("resize", demanarRevisio);
demanarRevisio();   // al següent fotograma: no fem esperar la càrrega de la web
window.addEventListener("load", revisarBarra);

// ===== Comencem =====
posarIdioma(idioma, true);

// ===== BOLA QUE LLISCA (idiomes i pestanyes de la carta) =====
// Com al portafoli: en triar un idioma o una pestanya, la bola de color
// es desplaça suaument fins al botó triat, en lloc de canviar de cop.
function bolaQueLlisca(grup, atribut) {
  if (!grup) return;
  const bola = document.createElement("span");
  bola.className = "bola";
  bola.setAttribute("aria-hidden", "true");
  grup.prepend(bola);
  const colocar = (animar) => {
    const actiu = grup.querySelector(`[${atribut}="true"]`);
    if (!actiu) return;
    if (!animar) bola.style.transition = "none";
    bola.style.width = actiu.offsetWidth + "px";
    bola.style.height = actiu.offsetHeight + "px";
    bola.style.transform = `translate(${actiu.offsetLeft}px, ${actiu.offsetTop}px)`;
    if (!animar) { bola.offsetWidth; bola.style.transition = ""; }
  };
  // La primera vegada, al següent fotograma (quan el navegador ja ha col·locat la pàgina)
  let pendent = false;
  const recolocar = () => {
    if (pendent) return;
    pendent = true;
    requestAnimationFrame(() => { pendent = false; colocar(false); });
  };
  recolocar();
  new MutationObserver(() => colocar(true)).observe(grup, { attributes: true, subtree: true, attributeFilter: [atribut] });
  window.addEventListener("resize", recolocar);
  if (document.fonts) document.fonts.ready.then(recolocar);
}
bolaQueLlisca(document.querySelector(".idiomes"), "aria-pressed");
bolaQueLlisca(document.querySelector(".pestanyes"), "aria-selected");
