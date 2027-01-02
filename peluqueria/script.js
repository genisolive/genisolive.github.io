// =========================================================
// ARREL · Perruqueria (negoci fictici, demo del portafoli)
// Els textos (ca/es/en) són a textos.js
// =========================================================
document.documentElement.classList.add("js");

// ===== 1. DADES DEL NEGOCI (s'escriuen només aquí) =====
// Horari: 0 = diumenge ... 6 = dissabte. [obre, tanca] en minuts des de les 00:00. null = tancat.
const h = (hores, minuts = 0) => hores * 60 + minuts;
const HORARI = {
  0: null,                     // diumenge
  1: null,                     // dilluns
  2: [h(9, 30), h(19, 30)],    // dimarts
  3: [h(9, 30), h(19, 30)],    // dimecres
  4: [h(9, 30), h(20, 30)],    // dijous
  5: [h(9, 30), h(19, 30)],    // divendres
  6: [h(9), h(15)],            // dissabte
};

// Dies de festa que tanquem (mes-dia)
const FESTIUS = ["12-25", "12-26", "01-01", "01-06"];
const esFesta = (data) => FESTIUS.includes(data.slice(5));
// L'horari d'una data "AAAA-MM-DD" (null si és tancat)
const horariDe = (data) => (esFesta(data) ? null : HORARI[diaDeLaSetmana(data)]);

// Serveis: preu (des: true = «des de»), durada en minuts i qui el fa.
// Els noms de cada servei són a textos.js (textos.ca.serveis...).
const SERVEIS = {
  perruqueria: [
    { id: "tallCurt", preu: 32, min: 45, qui: ["Laia", "Núria"] },
    { id: "tallLlarg", preu: 38, min: 60, qui: ["Laia", "Núria"] },
    { id: "rentar", preu: 22, min: 30, qui: ["Laia", "Núria"] },
    { id: "colorArrel", preu: 39, min: 90, qui: ["Laia"] },
    { id: "balayage", preu: 85, des: true, min: 180, qui: ["Laia"] },
    { id: "keratina", preu: 110, des: true, min: 150, qui: ["Laia"] },
    { id: "infantil", preu: 16, min: 30, qui: ["Laia", "Martí", "Núria"] },
  ],
  barberia: [
    { id: "tallHome", preu: 19, min: 30, qui: ["Martí"] },
    { id: "tallBarba", preu: 27, min: 45, qui: ["Martí"] },
    { id: "barba", preu: 12, min: 20, qui: ["Martí"] },
    { id: "afaitat", preu: 18, min: 30, qui: ["Martí"] },
    { id: "blancs", preu: 22, min: 45, qui: ["Martí"] },
  ],
  maquillatge: [
    { id: "recollit", preu: 45, min: 60, qui: ["Núria"] },
    { id: "maqDia", preu: 35, min: 45, qui: ["Núria"] },
    { id: "maqFesta", preu: 50, min: 60, qui: ["Núria"] },
    { id: "nuvia", preu: 180, des: true, min: 90, qui: ["Núria"] },
    { id: "celles", preu: 10, min: 15, qui: ["Núria"] },
  ],
};
const GRUPS = { perruqueria: "grupPerruqueria", barberia: "grupBarberia", maquillatge: "grupMaquillatge" };
const totsServeis = Object.values(SERVEIS).flat();

// ===== 2. HORA DE GRANOLLERS (no la del mòbil de qui mira) =====
function araAGranollers() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  const data = `${p.year}-${p.month}-${p.day}`;
  return { data, dia: diaDeLaSetmana(data), minuts: +p.hour * 60 + +p.minute };
}
const diaDeLaSetmana = (data) => new Date(data + "T12:00:00Z").getUTCDay();
function sumarDies(data, n) {
  const d = new Date(data + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function sumarMesos(data, n) {
  const d = new Date(data + "T12:00:00Z");
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 10);
}
const textHora = (minuts) => `${Math.floor(minuts / 60)}:${String(minuts % 60).padStart(2, "0")}`;

// ===== 3. IDIOMES =====
function idiomaInicial() {
  const enllac = new URLSearchParams(location.search).get("lang");
  let triat = null;
  try { triat = localStorage.getItem("arrel-idioma"); } catch (e) { /* navegació privada */ }
  for (const opcio of [enllac, triat]) if (Object.hasOwn(textos, opcio ?? "")) return opcio;
  const navegador = (navigator.language || "ca").slice(0, 2);
  return navegador === "es" ? "es" : navegador === "en" ? "en" : "ca";
}
let idioma = idiomaInicial();
const t = (clau) => textos[idioma][clau];
const omplir = (plantilla, dades) => plantilla.replace(/\{(\w+)\}/g, (_, k) => dades[k]);
const preuText = (s) => {
  const xifra = idioma === "en" ? `€${s.preu}` : `${s.preu} €`;
  return s.des ? `${t("des")} ${xifra}` : xifra;
};
function duradaText(min) {
  const hores = Math.floor(min / 60), minuts = min % 60;
  if (!hores) return omplir(t("minuts"), { m: minuts });
  return minuts ? omplir(t("horesMinuts"), { h: hores, m: minuts }) : omplir(t("hores"), { h: hores });
}

function posarIdioma(nou) {
  idioma = nou;
  document.documentElement.lang = nou;
  document.title = t("titol");
  document.querySelector("meta[name=description]").content = t("descripcio");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === nou));
  const marc = document.querySelector("#mapa iframe");
  if (marc) marc.title = t("mapaTitol");
  pintarPreus();
  pintarServeis();
  actualitzarEstat();
}
document.querySelectorAll("[data-idioma]").forEach((boto) => {
  boto.addEventListener("click", () => {
    try { localStorage.setItem("arrel-idioma", boto.dataset.idioma); } catch (e) { /* res */ }
    posarIdioma(boto.dataset.idioma);
  });
});

// ===== 4. LLISTES DE PREUS (surten de SERVEIS) =====
function pintarPreus() {
  document.querySelectorAll(".preus[data-grup]").forEach((llista) => {
    llista.innerHTML = "";
    SERVEIS[llista.dataset.grup].forEach((s) => {
      const fila = document.createElement("li");
      const nom = document.createElement("span");
      const preu = document.createElement("b");
      nom.textContent = t("serveis")[s.id];
      preu.textContent = preuText(s);
      fila.append(nom, preu);
      llista.append(fila);
    });
  });
}

// ===== 5. «OBERT ARA» a la portada i el dia d'avui a l'horari =====
function actualitzarEstat() {
  const { data, dia, minuts } = araAGranollers();
  const avui = horariDe(data);
  const estat = document.querySelector(".estat");
  const sortida = document.getElementById("estat-text");
  if (!estat || !sortida) return;

  document.querySelectorAll(".horari tr[data-dies]").forEach((fila) => {
    fila.classList.toggle("avui", !esFesta(data) && fila.dataset.dies.split(",").map(Number).includes(dia));
  });

  if (avui && minuts >= avui[0] && minuts < avui[1]) {
    estat.classList.add("obert");
    sortida.textContent = omplir(t("obert"), { h: textHora(avui[1]) });
    return;
  }
  estat.classList.remove("obert");
  for (let i = 0; i < 15; i++) {
    const d = (dia + i) % 7;
    const franja = horariDe(sumarDies(data, i));
    if (!franja) continue;
    if (i === 0 && minuts >= franja[0]) continue;
    const quan = i === 0 ? t("avui") : i === 1 ? t("dema") : { ca: "", es: "el ", en: "on " }[idioma] + t("dies")[d];
    sortida.textContent = omplir(t("tancat"), { quan, h: textHora(franja[0]) });
    return;
  }
}
setInterval(actualitzarEstat, 60 * 1000);

// ===== 6. AVÍS DE DEMO (el telèfon i el WhatsApp són inventats) =====
const avis = document.createElement("div");
avis.className = "avis-demo";
avis.setAttribute("role", "status");
document.body.append(avis);
let temporitzador;
function mostrarAvis(html, durada = 4500) {
  avis.innerHTML = html;
  avis.classList.add("visible");
  clearTimeout(temporitzador);
  temporitzador = setTimeout(() => avis.classList.remove("visible"), durada);
}
avis.addEventListener("click", () => avis.classList.remove("visible"));

document.querySelectorAll("[data-demo]").forEach((enllac) => {
  enllac.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAvis(`<b>${t("negociMostra")}</b> ${t("demo")[enllac.dataset.demo]}.`);
  });
});

// ===== 7. FORMULARI DE CITA =====
const form = document.getElementById("form-cita");
const campServei = document.getElementById("c-servei");
const campPersona = document.getElementById("c-persona");
const campDia = document.getElementById("c-dia");
const campHora = document.getElementById("c-hora");
const campNom = document.getElementById("c-nom");
const campError = document.getElementById("c-error");
const campDurada = document.getElementById("c-durada");
const serveiTriat = () => totsServeis.find((s) => s.id === campServei.value);

// Omple el desplegable de serveis (els mateixos de la carta, amb el preu)
function pintarServeis() {
  const abans = campServei.value;
  campServei.innerHTML = "";
  campServei.add(new Option(t("triaServei"), ""));
  Object.entries(SERVEIS).forEach(([grup, llista]) => {
    const g = document.createElement("optgroup");
    g.label = t(GRUPS[grup]);
    llista.forEach((s) => g.append(new Option(`${t("serveis")[s.id]} · ${preuText(s)}`, s.id)));
    campServei.append(g);
  });
  campServei.value = abans;
  canviServei(true);
}

// En triar el servei: qui el pot fer, quant dura i quines hores hi caben
function canviServei(mantenir = false) {
  const s = serveiTriat();
  const persona = campPersona.value;
  campPersona.innerHTML = "";
  campPersona.add(new Option(t("igual"), ""));
  (s ? s.qui : ["Laia", "Martí", "Núria"]).forEach((p) => campPersona.add(new Option(p, p)));
  campPersona.value = mantenir && [...campPersona.options].some((o) => o.value === persona) ? persona : "";
  campDurada.textContent = !s ? "" : s.id === "nuvia" ? t("duradaNuvia") : omplir(t("durada"), { d: duradaText(s.min) });
  omplirHores();
}
campServei.addEventListener("change", () => { campError.textContent = ""; canviServei(); });

// Dia mínim: avui (a Granollers). Dia màxim: d'aquí a 2 mesos.
const avuiGranollers = araAGranollers().data;
campDia.min = avuiGranollers;
campDia.max = sumarMesos(avuiGranollers, 2);

// Per què és tancat el dia triat: perquè és festa o perquè aquell dia de la setmana no obrim
const textTancat = () => (esFesta(campDia.value) ? t("errFesta") : omplir(t("errTancat"), { dia: t("diesPlural")[diaDeLaSetmana(campDia.value)] }));
function omplirHores() {
  const abans = campHora.value;
  campHora.innerHTML = "";
  if (!campDia.value) {
    campHora.add(new Option(t("triaDiaPrimer"), ""));
    return;
  }
  const dia = diaDeLaSetmana(campDia.value);
  const franja = horariDe(campDia.value);
  if (!franja) {
    campHora.add(new Option(t("diaTancat"), ""));
    campError.textContent = textTancat();
    return;
  }
  // La cita ha de cabre sencera abans de tancar
  const durada = serveiTriat() ? serveiTriat().min : 30;
  const ara = araAGranollers();
  const esAvui = campDia.value === ara.data;
  const hores = [];
  for (let m = franja[0]; m + durada <= franja[1]; m += 30) {
    if (esAvui && m < ara.minuts + 60) continue;   // avui, com a mínim d'aquí a una hora
    hores.push(textHora(m));
  }
  if (!hores.length) {
    campHora.add(new Option(t("noQueden"), ""));
    return;
  }
  campHora.add(new Option(t("triaHora"), ""));
  hores.forEach((hora) => campHora.add(new Option(hora, hora)));
  if (hores.includes(abans)) campHora.value = abans;
}
campDia.addEventListener("change", () => { campError.textContent = ""; omplirHores(); });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const s = serveiTriat();
  const nom = campNom.value.trim();
  const hora = campHora.value;

  if (!s) return mostrarError(t("errServei"), campServei);
  if (!campDia.value) return mostrarError(t("errDia"), campDia);
  if (campDia.value < campDia.min) return mostrarError(t("errPassat"), campDia);
  if (campDia.value > campDia.max) return mostrarError(t("errLluny"), campDia);
  if (!horariDe(campDia.value)) return mostrarError(textTancat(), campDia);
  if (!hora) return mostrarError(t("errHora"), campHora);
  if (!nom) return mostrarError(t("errNom"), campNom);
  campError.textContent = "";

  const data = new Date(campDia.value + "T12:00:00Z");
  const diaMes = new Intl.DateTimeFormat(idioma, { day: "numeric", month: "long", timeZone: "UTC" }).format(data);
  const diaText = `${t("dies")[data.getUTCDay()]} ${diaMes}`;   // p. ex. «dimarts 22 de desembre»
  const amb = campPersona.value ? omplir(t("amb"), { p: campPersona.value }) : "";
  const missatge = omplir(t("missatge"), { nom, servei: t("serveis")[s.id], amb, dia: diaText, hora });

  // Web de mostra: no obrim el WhatsApp de debò, ensenyem el missatge
  const segur = missatge.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  mostrarAvis(`${t("avisCita")}<q>${segur}</q>`, 9000);
});

function mostrarError(missatge, camp) {
  campError.textContent = missatge;
  camp.focus();
}

// ===== 8. MAPA: només es carrega si el demanen (així Google no posa galetes abans d'hora) =====
document.getElementById("mapa-boto").addEventListener("click", () => {
  const mapa = document.getElementById("mapa");
  const marc = document.createElement("iframe");
  marc.title = t("mapaTitol");
  marc.src = "https://maps.google.com/maps?q=Carrer%20de%20Corr%C3%B3%2058%2C%20Granollers&z=16&output=embed";
  mapa.replaceChildren(marc);
  mapa.classList.add("carregat");
});

// ===== 9. BUTLLETÍ DEL PEU =====
const butlleti = document.getElementById("form-butlleti");
const butlletiEstat = document.getElementById("butlleti-estat");
butlleti.addEventListener("submit", (e) => {
  e.preventDefault();
  const camp = document.getElementById("b-correu");
  const accepto = document.getElementById("b-accepto");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(camp.value.trim())) {
    butlletiEstat.textContent = t("butlletiErrCorreu");
    camp.focus();
    return;
  }
  if (!accepto.checked) {
    butlletiEstat.textContent = t("butlletiErrAccepto");
    accepto.focus();
    return;
  }
  butlletiEstat.textContent = t("butlletiFet");
  camp.value = "";
  accepto.checked = false;
});
// L'enllaç «política de privacitat» obre el desplegable del peu
document.addEventListener("click", (e) => {
  if (e.target.closest('a[href="#privacitat"]')) document.getElementById("privacitat").open = true;
});

// ===== 10. APARICIONS EN FER SCROLL =====
const reduirMoviment = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".seccio-cap, .servei, .persona, .cites figure, .preguntes-llista").forEach((el) => el.classList.add("apareix"));
document.querySelectorAll(".galeria-foto").forEach((foto, i) => {
  if (!reduirMoviment) {
    foto.style.transitionDelay = `${i * 90}ms`;
    foto.parentElement.style.setProperty("--retard", `${i * 90}ms`);
  }
});
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entrades) => {
    entrades.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("vist");
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".galeria, .apareix").forEach((el) => observador.observe(el));
} else {
  document.querySelectorAll(".galeria, .apareix").forEach((el) => el.classList.add("vist"));
}

// Al mòbil, la galeria es desplaça de costat: així també s'hi pot anar amb el teclat
const galeria = document.getElementById("galeria");
const galeriaTeclat = () => { if (galeria.scrollWidth > galeria.clientWidth + 1) galeria.tabIndex = 0; else galeria.removeAttribute("tabindex"); };
galeriaTeclat();
window.addEventListener("resize", galeriaTeclat);

// ===== 11. PREGUNTES: s'obren i es tanquen lliscant (no de cop) =====
document.querySelectorAll(".preguntes details, .privacitat").forEach((pregunta) => {
  const titol = pregunta.querySelector("summary");
  const resposta = pregunta.querySelector("p");
  let animacio = null;

  titol.addEventListener("click", (e) => {
    if (reduirMoviment) return;   // qui vol menys moviment: s'obre com sempre
    e.preventDefault();

    const altInici = pregunta.offsetHeight;
    if (animacio) animacio.cancel();

    // Mesurem l'alçada tancada i oberta (no es veu, és instantani)
    pregunta.open = false;
    const altTancat = pregunta.offsetHeight;
    pregunta.open = true;
    const altObert = pregunta.offsetHeight;

    const obre = altInici <= altTancat + 1 || (pregunta.classList.contains("tancant"));
    pregunta.classList.toggle("obrint", obre);
    pregunta.classList.toggle("tancant", !obre);

    resposta.animate(
      { opacity: obre ? [0, 1] : [1, 0], transform: obre ? ["translateY(-6px)", "none"] : ["none", "translateY(-6px)"] },
      { duration: obre ? 420 : 220, easing: "ease-out", fill: "forwards" }
    );
    pregunta.style.overflow = "hidden";
    animacio = pregunta.animate(
      { height: [altInici + "px", (obre ? altObert : altTancat) + "px"] },
      { duration: obre ? 450 : 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    animacio.onfinish = () => {
      if (!obre) pregunta.open = false;
      resposta.getAnimations().forEach((a) => a.cancel());
      pregunta.classList.remove("obrint", "tancant");
      pregunta.style.overflow = "";
      animacio = null;
    };
  });
});

// ===== 12. ARRENCADA =====
posarIdioma(idioma);
