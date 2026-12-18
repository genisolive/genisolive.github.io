// =========================================================
// LA MOSSEGADA · Hamburgueseria (negoci fictici, demo del portafoli)
// =========================================================
document.documentElement.classList.add("js");

// ----- HORARI: s'escriu només aquí (0 = diumenge ... 6 = dissabte) -----
// Cada dia: llista de franges [obre, tanca] en minuts des de les 00:00. [] = tancat.
const h = (hores, minuts = 0) => hores * 60 + minuts;
const HORARI = {
  0: [[h(12, 30), h(16, 30)]],                          // diumenge
  1: [],                                                // dilluns
  2: [[h(12, 30), h(16)], [h(19, 30), h(23)]],          // dimarts
  3: [[h(12, 30), h(16)], [h(19, 30), h(23)]],          // dimecres
  4: [[h(12, 30), h(16)], [h(19, 30), h(23)]],          // dijous
  5: [[h(12, 30), h(16)], [h(19, 30), h(24)]],          // divendres
  6: [[h(12, 30), h(16)], [h(19, 30), h(24)]],          // dissabte
};
const NOMS_DIES = ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"];
const text = (minuts) => `${Math.floor(minuts / 60) % 24}:${String(minuts % 60).padStart(2, "0")}`;

// ----- «Obert ara» a la portada -----
function actualitzarEstat() {
  const sortida = document.getElementById("estat-text");
  const estat = document.querySelector(".estat");
  if (!sortida || !estat) return;
  const ara = new Date();
  const dia = ara.getDay();
  const minuts = ara.getHours() * 60 + ara.getMinutes();

  const oberta = HORARI[dia].find(([obre, tanca]) => minuts >= obre && minuts < tanca);
  if (oberta) {
    estat.classList.add("obert");
    sortida.textContent = `Obert ara · fins a les ${text(oberta[1])}`;
    return;
  }
  estat.classList.remove("obert");
  // Busquem la propera obertura (avui més tard o un altre dia)
  for (let i = 0; i < 8; i++) {
    const d = (dia + i) % 7;
    const propera = HORARI[d].find(([obre]) => i > 0 || obre > minuts);
    if (!propera) continue;
    const quan = i === 0 ? "avui" : i === 1 ? "demà" : `el ${NOMS_DIES[d]}`;
    sortida.textContent = `Tancat · obrim ${quan} a les ${text(propera[0])}`;
    return;
  }
}
actualitzarEstat();
setInterval(actualitzarEstat, 60 * 1000);

// Marquem el dia d'avui a la taula d'horari
const diaAvui = new Date().getDay();
document.querySelectorAll(".horari tr[data-dies]").forEach((fila) => {
  if (fila.dataset.dies.split(",").map(Number).includes(diaAvui)) fila.classList.add("avui");
});

// ----- AVÍS DE DEMO (el telèfon, el WhatsApp i les xarxes són inventats) -----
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

const NOMS_DEMO = {
  trucada: "aquí es trucaria a l'hamburgueseria",
  whatsapp: "aquí s'obriria el WhatsApp de l'hamburgueseria",
  correu: "aquí s'obriria el correu",
  feina: "aquí s'obriria un correu per enviar el currículum",
  instagram: "aquí s'obriria l'Instagram de l'hamburgueseria",
  tiktok: "aquí s'obriria el TikTok de l'hamburgueseria",
  google: "aquí s'obririen les ressenyes de Google",
};
document.querySelectorAll("[data-demo]").forEach((enllac) => {
  enllac.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAvis(`<b>Negoci de mostra:</b> ${NOMS_DEMO[enllac.dataset.demo]}.`);
  });
});

// ----- CARTA: pestanyes, «només sense gluten» i foto del plat -----
const pestanyes = [...document.querySelectorAll(".pestanyes [role=tab]")];
const senseGluten = document.getElementById("sense-gluten");
const senseRes = document.getElementById("sense-res");
const fotoPlat = document.getElementById("foto-plat");

function panellObert() {
  return document.getElementById(pestanyes.find((p) => p.getAttribute("aria-selected") === "true").getAttribute("aria-controls"));
}

function aplicarFiltre() {
  const panell = panellObert();
  let visibles = 0;
  panell.querySelectorAll(".plat").forEach((plat) => {
    const amagar = senseGluten.checked && plat.dataset.sg !== "1";
    plat.classList.toggle("amagat", amagar);
    if (!amagar) visibles++;
  });
  senseRes.hidden = visibles > 0;
}

function obrirPestanya(boto, posarFocus = false) {
  pestanyes.forEach((p) => {
    const actiu = p === boto;
    p.setAttribute("aria-selected", actiu);
    p.tabIndex = actiu ? 0 : -1;
    document.getElementById(p.getAttribute("aria-controls")).hidden = !actiu;
  });
  if (posarFocus) boto.focus();
  aplicarFiltre();
  const primer = panellObert().querySelector(".plat:not(.amagat)");
  if (primer) canviarFoto(primer.dataset.foto);
}

pestanyes.forEach((boto, i) => {
  boto.addEventListener("click", () => obrirPestanya(boto));
  boto.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const seguent = (i + (e.key === "ArrowRight" ? 1 : -1) + pestanyes.length) % pestanyes.length;
    obrirPestanya(pestanyes[seguent], true);
  });
});
senseGluten.addEventListener("change", aplicarFiltre);

// En passar per sobre d'un plat, la foto del costat canvia (només a l'ordinador)
let fotoActual = "del-pare";
function canviarFoto(nom) {
  if (!nom || nom === fotoActual || !fotoPlat) return;
  fotoActual = nom;
  fotoPlat.classList.add("canviant");
  const nova = new Image();
  nova.src = `fotos/${nom}.webp`;
  nova.onload = () => {
    fotoPlat.src = nova.src;
    fotoPlat.classList.remove("canviant");
  };
}
document.querySelectorAll(".plat").forEach((plat) => {
  plat.addEventListener("mouseenter", () => canviarFoto(plat.dataset.foto));
});

// ----- FORMULARI DE RESERVA -----
const form = document.getElementById("form-reserva");
const campDia = document.getElementById("r-dia");
const campHora = document.getElementById("r-hora");
const campError = document.getElementById("r-error");

const dataISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const limit = new Date(); limit.setMonth(limit.getMonth() + 2);
campDia.min = dataISO(new Date());
campDia.max = dataISO(limit);

function omplirHores() {
  campHora.innerHTML = "";
  campError.textContent = "";
  if (!campDia.value) {
    campHora.add(new Option("Tria primer el dia", ""));
    return;
  }
  const data = new Date(campDia.value + "T12:00");
  const franges = HORARI[data.getDay()];
  if (!franges.length) {
    campHora.add(new Option("Aquest dia és tancat", ""));
    campError.textContent = `Els ${NOMS_DIES[data.getDay()]} tanquem. Tria un altre dia.`;
    return;
  }
  // Si és avui, no ensenyem hores que ja han passat
  const esAvui = campDia.value === dataISO(new Date());
  const ara = new Date().getHours() * 60 + new Date().getMinutes();
  campHora.add(new Option("Tria l'hora", ""));
  let n = 0;
  franges.forEach(([obre, tanca], f) => {
    const grup = document.createElement("optgroup");
    grup.label = f === 0 && obre < h(17) ? "Migdia" : "Vespre";
    // Última reserva una hora abans de tancar
    for (let m = obre + 30; m <= tanca - 60; m += 15) {
      if (esAvui && m < ara + 30) continue;
      grup.append(new Option(text(m), text(m)));
      n++;
    }
    if (grup.children.length) campHora.add(grup);
  });
  if (n === 0) {
    campHora.innerHTML = "";
    campHora.add(new Option("Avui ja no queden hores", ""));
  }
}
campDia.addEventListener("change", omplirHores);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const persones = document.getElementById("r-persones").value;
  const nom = document.getElementById("r-nom").value.trim();
  const terrassa = document.getElementById("r-terrassa").checked;
  const hora = campHora.value;

  if (!campDia.value) return mostrarError("Tria el dia.", "r-dia");
  if (!hora) return mostrarError("Tria l'hora.", "r-hora");
  if (!nom) return mostrarError("Escriu el teu nom.", "r-nom");
  campError.textContent = "";

  const data = new Date(campDia.value + "T12:00");
  const diaText = `${NOMS_DIES[data.getDay()]} ${data.getDate()}/${data.getMonth() + 1}`;
  const quants = persones === "1" ? "1 persona" : `${persones} persones`;
  const missatge = `Hola! Soc ${nom}. Voldria reservar taula per a ${quants} el ${diaText} a les ${hora}${terrassa ? ", a la terrassa si pot ser" : ""}. Gràcies!`;

  // Web de mostra: no obrim el WhatsApp de debò, ensenyem el missatge
  mostrarAvis(`<b>Negoci de mostra.</b> En una web real s'obriria el WhatsApp amb aquest missatge:<q>${missatge.replace(/</g, "&lt;")}</q>`, 8000);
});

function mostrarError(missatge, id) {
  campError.textContent = missatge;
  document.getElementById(id).focus();
}

// ----- APARICIONS EN FER SCROLL -----
document.querySelectorAll(".titol, .serveis-llista, .ressenyes figure, .preguntes-llista, .xifres").forEach((el) => el.classList.add("apareix"));
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entrades) => {
    entrades.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("vist");
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".apareix").forEach((el) => observador.observe(el));
} else {
  document.querySelectorAll(".apareix").forEach((el) => el.classList.add("vist"));
}
