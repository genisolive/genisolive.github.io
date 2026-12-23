// =========================================================
// RADI · Bicis i taller (web de mostra, Web Completa)
// 1. Idiomes  2. «Obert ara» i dia d'avui  3. Avís de negoci de mostra
// 4. Reserva del taller per WhatsApp  5. Mapa només quan es demana
// =========================================================

// ---------- 1. IDIOMES (CA · ES · EN) ----------
// Ordre: el de l'enllaç (?lang=es) > el que ha triat abans > el del navegador > català
textos.ca = { titol: document.title };
document.querySelectorAll("[data-i18n]").forEach((el) => { textos.ca[el.dataset.i18n] ??= el.innerHTML; });
document.querySelectorAll("[data-i18n-alt]").forEach((el) => { textos.ca[el.dataset.i18nAlt] ??= el.alt; });
document.querySelectorAll("[data-i18n-aria]").forEach((el) => { textos.ca[el.dataset.i18nAria] ??= el.getAttribute("aria-label"); });

function idiomaInicial() {
  const enllac = new URLSearchParams(location.search).get("lang");
  let triat = null;
  try { triat = localStorage.getItem("radi-idioma"); } catch (e) { /* navegació privada */ }
  for (const opcio of [enllac, triat]) if (textos[opcio]) return opcio;
  const navegador = (navigator.language || "ca").slice(0, 2);
  return textos[navegador] ? navegador : "ca";
}
let idioma = idiomaInicial();
const f = () => frases[idioma];

const avis = document.getElementById("avis");

function posarIdioma(nou) {
  idioma = nou;
  avis.classList.remove("visible");
  const t = textos[nou];
  document.documentElement.lang = nou;
  document.title = t.titol;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = t[el.dataset.i18n];
    if (text !== undefined && el.innerHTML !== text) el.innerHTML = text;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t[el.dataset.i18nAlt]; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t[el.dataset.i18nAria]); });
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === nou));
  // L'avís legal i el portafoli s'obren en el mateix idioma
  document.getElementById("enllac-legal").href = nou === "ca" ? "../avis-legal/" : `../avis-legal/#${nou}`;
  document.getElementById("enllac-portafoli").href = nou === "ca" ? "../" : `../${nou}/`;
  const mapa = document.querySelector(".mapa iframe");
  if (mapa) mapa.title = f().mapaTitol;
  document.getElementById("error").textContent = "";
  actualitzarEstat();
  document.dispatchEvent(new Event("idioma"));   // la botiga (/bicis-botiga/) repinta els seus textos
}

document.querySelectorAll("[data-idioma]").forEach((boto) => {
  boto.addEventListener("click", () => {
    try { localStorage.setItem("radi-idioma", boto.dataset.idioma); } catch (e) { /* res */ }
    posarIdioma(boto.dataset.idioma);
  });
});

// ---------- 2. «OBERT ARA» A LA PORTADA I DIA D'AVUI A L'HORARI ----------
// Hores en minuts des de mitjanit. 0 = diumenge.
const horari = {
  0: [],
  1: [[600, 840], [960, 1200]], 2: [[600, 840], [960, 1200]], 3: [[600, 840], [960, 1200]],
  4: [[600, 840], [960, 1200]], 5: [[600, 840], [960, 1200]],
  6: [[600, 840]],
};
const hora = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

// L'hora de Barcelona, encara que qui mira sigui en un altre país
function araBarcelona() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const v = (tipus) => parts.find((p) => p.type === tipus).value;
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday"));
  return { dia, minuts: Number(v("hour")) * 60 + Number(v("minute")) };
}

function actualitzarEstat() {
  const { dia, minuts } = araBarcelona();
  const estat = document.getElementById("estat");
  const tram = horari[dia].find(([obre, tanca]) => minuts >= obre && minuts < tanca);
  if (tram) {
    estat.textContent = f().obert(hora(tram[1]));
    estat.classList.add("obert");
  } else {
    // Busquem la propera obertura (avui més tard o els dies següents)
    let text = "";
    for (let i = 0; i < 7 && !text; i++) {
      const d = (dia + i) % 7;
      const seguent = horari[d].find(([obre]) => i > 0 || obre > minuts);
      if (seguent) {
        const quan = i === 0 ? f().avui : i === 1 ? f().dema : f().elDia(f().dies[d]);
        text = f().tancat(quan, hora(seguent[0]));
      }
    }
    estat.textContent = text;
    estat.classList.remove("obert");
  }
  // L'horari marca la fila d'avui
  document.querySelectorAll("#horari li").forEach((li) => {
    li.classList.toggle("avui", li.dataset.dies.split(",").map(Number).includes(dia));
  });
}
setInterval(actualitzarEstat, 60000);

// ---------- 3. AVÍS DE «NEGOCI DE MOSTRA» ----------
let temporitzador;
function mostrarAvis(html, durada = 4500) {
  avis.innerHTML = html;
  avis.classList.add("visible");
  clearTimeout(temporitzador);
  temporitzador = setTimeout(() => avis.classList.remove("visible"), durada);
}
avis.addEventListener("click", () => avis.classList.remove("visible"));
const escapar = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const avisWhatsapp = (missatge) => mostrarAvis(`${f().demoWhatsapp}\n«${escapar(missatge)}»`, 7000);

document.querySelectorAll("[data-demo]").forEach((enllac) => {
  enllac.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAvis(`<b>${f().demo}</b> ${f().demos[enllac.dataset.demo]}.`);
  });
});
document.querySelectorAll("[data-bici]").forEach((boto) => {
  boto.addEventListener("click", (e) => {
    e.preventDefault();
    const nom = boto.dataset.bici === "Radi Elèctrica" ? textos[idioma].b3n ?? textos.ca.b3n : boto.dataset.bici;
    avisWhatsapp(f().missatgeBici(nom));
  });
});

// ---------- 4. RESERVA DEL TALLER ----------
const formulari = document.getElementById("formulari");
const campDia = document.getElementById("dia");
const error = document.getElementById("error");
// No es pot triar un dia passat
const avuiISO = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });
campDia.min = avuiISO;

formulari.addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  let que = document.getElementById("que").value.trim();
  if (que && !/[.!?]$/.test(que)) que += ".";
  const servei = document.getElementById("servei");
  error.textContent = "";
  if (!nom) { error.textContent = f().errNom; document.getElementById("nom").focus(); return; }
  if (!campDia.value) { error.textContent = f().errDia; campDia.focus(); return; }
  const data = new Date(`${campDia.value}T12:00:00`);
  if (data.getDay() === 0) { error.textContent = f().errDiumenge; campDia.focus(); return; }
  const dia = data.toLocaleDateString(idioma === "en" ? "en-GB" : idioma === "es" ? "es-ES" : "ca-ES", { weekday: "long", day: "numeric", month: "long" });
  const nomServei = servei.options[servei.selectedIndex].textContent.split(" · ")[0].toLowerCase();
  avisWhatsapp(f().missatgeReserva({ nom, dia, servei: nomServei, que }));
});

// ---------- 5. MAPA (Google Maps només quan es prem el botó) ----------
document.getElementById("veure-mapa").addEventListener("click", () => {
  const iframe = document.createElement("iframe");
  iframe.src = "https://www.google.com/maps?q=Carrer+de+Pujades+112,+08005+Barcelona&output=embed";
  iframe.title = f().mapaTitol;
  iframe.loading = "lazy";
  iframe.referrerPolicy = "no-referrer-when-downgrade";
  document.getElementById("mapa").replaceChildren(iframe);
});

posarIdioma(idioma);
