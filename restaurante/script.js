// =====================================================================
// Fonda Ermengol: idiomes, "obert avui", carta, reserva per WhatsApp
// Els textos són a textos.js
// =====================================================================

// ===== 1. HORARI =====
// Per a cada dia (0 = diumenge ... 6 = dissabte): els torns [obre, tanca].
// 13 = 13:00, 16 = 16:00. El dilluns no hi ha cap torn (tancat).
const torns = {
  0: [[13, 16]],
  1: [],
  2: [[13, 16], [20, 23]], 3: [[13, 16], [20, 23]], 4: [[13, 16], [20, 23]],
  5: [[13, 16], [20, 23]], 6: [[13, 16], [20, 23]],
};
const formatHora = (h) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;

// L'hora de BARCELONA, encara que qui mira la web sigui en un altre país
function araABarcelona() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  const data = `${p.year}-${p.month}-${p.day}`;
  return { data, dia: diaDeLaSetmana(data), hora: +p.hour + p.minute / 60 };
}
const diaDeLaSetmana = (data) => new Date(data + "T12:00:00Z").getUTCDay();
function sumarDies(data, n) {
  const d = new Date(data + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// ===== 2. IDIOMES =====
function idiomaInicial() {
  const enllac = new URLSearchParams(location.search).get("lang");
  const triat = localStorage.getItem("fonda-idioma");
  for (const opcio of [enllac, triat]) if (textos[opcio]) return opcio;
  const navegador = (navigator.language || "ca").slice(0, 2);
  return navegador === "es" ? "es" : navegador === "en" ? "en" : "ca";
}
let idioma = idiomaInicial();
const t = (clau) => textos[idioma][clau];

function posarIdioma(nou) {
  idioma = nou;
  document.documentElement.lang = nou;
  document.title = t("titol");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === nou));
  actualitzarEstat();
  pintarCarta();
  pintarPersones();
  pintarHores();
}
document.querySelectorAll("[data-idioma]").forEach((boto) => {
  boto.addEventListener("click", () => {
    localStorage.setItem("fonda-idioma", boto.dataset.idioma);
    posarIdioma(boto.dataset.idioma);
  });
});

// ===== 3. "AVUI OBERT" a la portada =====
function actualitzarEstat() {
  const { dia, hora } = araABarcelona();
  const avui = torns[dia];
  const titol = document.getElementById("estat-titol");
  const hores = document.getElementById("estat-hores");
  const ara = avui.find(([obre, tanca]) => hora >= obre && hora < tanca);
  const seguent = avui.find(([obre]) => hora < obre);

  if (ara) {
    titol.textContent = t("obertAra");
    hores.textContent = t("finsA")(formatHora(ara[1]));
  } else if (seguent) {
    titol.textContent = t("obertAvui");
    hores.textContent = t("obrimA")(formatHora(seguent[0]));
  } else {
    // Busquem el pròxim dia que obrim (si demà és dilluns, és dimarts)
    let n = 1;
    while (!torns[(dia + n) % 7].length) n++;
    titol.textContent = avui.length ? t("obertAvui") : t("tancatAvui");
    hores.textContent = n === 1 ? t("dema")(formatHora(torns[(dia + 1) % 7][0][0])) : t("obrimA")(formatHora(torns[(dia + n) % 7][0][0]));
  }
  document.querySelectorAll(".horari tr").forEach((fila) => {
    fila.classList.toggle("avui", fila.dataset.dies.split(",").includes(String(dia)));
  });
}
setInterval(actualitzarEstat, 60 * 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) actualitzarEstat(); });

// ===== 4. LA CARTA =====
const posicio = { ca: 0, es: 1, en: 2 };
function pintarCarta() {
  const i = posicio[idioma];
  document.getElementById("carta-plats").innerHTML = Object.entries(carta).map(([grup, plats]) => `
    <div class="grup">
      <h3>${t("grups")[grup]}</h3>
      <ul>${plats.map((p) => `
        <li><span class="plat">${p.nom[i]}${p.nota ? `<small>${p.nota[i]}</small>` : ""}</span><span class="punts"></span><span class="preu">${p.preu} €</span></li>`).join("")}
      </ul>
    </div>`).join("");
}

// ===== 5. RESERVA PER WHATSAPP =====
const NUMERO_WHATSAPP = "34000000000";   // Fictici: en una web real, el del restaurant
const campDia = document.getElementById("r-dia");
const campHora = document.getElementById("r-hora");
const campPersones = document.getElementById("r-persones");
const error = document.getElementById("r-error");

// Hores per reservar: cada mitja hora, fins a 1 hora abans de tancar cada torn
function horesDisponibles(data) {
  const ara = araABarcelona();
  const hores = [];
  for (const [obre, tanca] of torns[diaDeLaSetmana(data)]) {
    for (let h = obre; h <= tanca - 1; h += 0.5) {
      if (data !== ara.data || h > ara.hora + 0.5) hores.push(formatHora(h));
    }
  }
  return hores;
}
function pintarHores() {
  const abans = campHora.value;
  const hores = horesDisponibles(campDia.value);
  campHora.innerHTML = hores.length
    ? hores.map((h) => `<option${h === abans ? " selected" : ""}>${h}</option>`).join("")
    : `<option value="">${t("tancat")}</option>`;
}
function pintarPersones() {
  const abans = campPersones.value || "2";
  campPersones.innerHTML = Array.from({ length: 11 }, (_, k) => k + 1)
    .map((n) => `<option value="${n}"${String(n) === abans ? " selected" : ""}>${t("persona")(n)}</option>`).join("");
}

// Primer dia que es pot reservar: avui o el pròxim dia amb hores lliures
const avui = araABarcelona().data;
let primer = avui;
while (!horesDisponibles(primer).length) primer = sumarDies(primer, 1);
campDia.min = avui;
campDia.value = primer;
campDia.addEventListener("change", () => { error.textContent = ""; pintarHores(); });

document.getElementById("form-reserva").addEventListener("submit", (e) => {
  e.preventDefault();
  error.textContent = "";
  const nom = document.getElementById("r-nom").value.trim();
  if (!campDia.value || campDia.value < campDia.min || !campHora.value) {
    error.textContent = t("errDia");
    return campDia.focus();
  }
  if (!nom) {
    error.textContent = t("errNom");
    return document.getElementById("r-nom").focus();
  }
  const diaBonic = new Intl.DateTimeFormat(idioma, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
    .format(new Date(campDia.value + "T12:00:00Z"));
  const missatge = t("missatge")({
    persones: t("persona")(Number(campPersones.value)).toLowerCase(),
    dia: diaBonic,
    hora: campHora.value,
    nom,
    nota: document.getElementById("r-nota").value.trim(),
  });
  // En una web real: window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(missatge)}`)
  mostrarAvis(`${t("demoMissatge")}<q>${missatge.replace(/</g, "&lt;")}</q>`, 7000);
});

// ===== 6. BOTONS DE DEMO (telèfon i WhatsApp ficticis) =====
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
const nomsDemo = { whatsapp: "demoWhatsapp", trucada: "demoTrucada" };
document.querySelectorAll("[data-demo]").forEach((enllac) => {
  enllac.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAvis(`${t("demo")} ${t(nomsDemo[enllac.dataset.demo])}.`);
  });
});

// Dins del mòbil del portafoli (iframe): deixem lloc per a la "illa" de l'iPhone
if (window.self !== window.top) document.documentElement.classList.add("en-marc");

// ===== Comencem =====
posarIdioma(idioma);
