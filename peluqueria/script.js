// =========================================================
// ARREL · Perruqueria (negoci fictici, demo del portafoli)
// =========================================================
document.documentElement.classList.add("js");

// ----- HORARI: s'escriu només aquí (0 = diumenge ... 6 = dissabte) -----
// Cada dia: [obre, tanca] en minuts des de les 00:00. null = tancat.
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
const NOMS_DIES = ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"];
const text = (minuts) => `${Math.floor(minuts / 60)}:${String(minuts % 60).padStart(2, "0")}`;

// ----- «Obert ara» a la portada -----
function actualitzarEstat() {
  const ara = new Date();
  const dia = ara.getDay();
  const minuts = ara.getHours() * 60 + ara.getMinutes();
  const avui = HORARI[dia];
  const estat = document.querySelector(".estat");
  const sortida = document.getElementById("estat-text");
  if (!estat || !sortida) return;

  if (avui && minuts >= avui[0] && minuts < avui[1]) {
    estat.classList.add("obert");
    sortida.textContent = `Obert ara · fins a les ${text(avui[1])}`;
    return;
  }
  estat.classList.remove("obert");
  // Busquem el proper dia obert
  for (let i = 0; i < 8; i++) {
    const d = (dia + i) % 7;
    const franja = HORARI[d];
    if (!franja) continue;
    if (i === 0 && minuts >= franja[0]) continue;
    const quan = i === 0 ? "avui" : i === 1 ? "demà" : NOMS_DIES[d];
    sortida.textContent = `Tancat · obrim ${quan} a les ${text(franja[0])}`;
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

// ----- AVÍS DE DEMO (el telèfon i el WhatsApp són inventats) -----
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
  trucada: "aquí es trucaria a la perruqueria",
  whatsapp: "aquí s'obriria el WhatsApp de la perruqueria",
  correu: "aquí s'obriria el correu",
  instagram: "aquí s'obriria l'Instagram de la perruqueria",
};
document.querySelectorAll("[data-demo]").forEach((enllac) => {
  enllac.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAvis(`<b>Negoci de mostra:</b> ${NOMS_DEMO[enllac.dataset.demo]}.`);
  });
});

// ----- FORMULARI DE CITA -----
const form = document.getElementById("form-cita");
const campDia = document.getElementById("c-dia");
const campHora = document.getElementById("c-hora");
const campError = document.getElementById("c-error");

// Dia mínim: avui. Dia màxim: d'aquí a 2 mesos.
const dataISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const avui = new Date();
const limit = new Date(); limit.setMonth(limit.getMonth() + 2);
campDia.min = dataISO(avui);
campDia.max = dataISO(limit);

function omplirHores() {
  campHora.innerHTML = "";
  campError.textContent = "";
  if (!campDia.value) {
    campHora.add(new Option("Tria primer el dia", ""));
    return;
  }
  const data = new Date(campDia.value + "T12:00");
  const franja = HORARI[data.getDay()];
  if (!franja) {
    campHora.add(new Option("Aquest dia és tancat", ""));
    campError.textContent = `Els ${NOMS_DIES[data.getDay()]}${data.getDay() === 0 ? "s" : ""} tanquem. Tria un altre dia.`;
    return;
  }
  // Si és avui, no ensenyem hores que ja han passat
  const esAvui = campDia.value === dataISO(new Date());
  const ara = new Date().getHours() * 60 + new Date().getMinutes();
  campHora.add(new Option("Tria l'hora", ""));
  let n = 0;
  for (let m = franja[0]; m <= franja[1] - 60; m += 30) {
    if (esAvui && m < ara + 60) continue;
    campHora.add(new Option(text(m), text(m)));
    n++;
  }
  if (n === 0) {
    campHora.innerHTML = "";
    campHora.add(new Option("Avui ja no queden hores", ""));
  }
}
campDia.addEventListener("change", omplirHores);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const servei = document.getElementById("c-servei").value;
  const persona = document.getElementById("c-persona").value;
  const nom = document.getElementById("c-nom").value.trim();
  const hora = campHora.value;

  if (!servei) return mostrarError("Tria quin servei vols.", "c-servei");
  if (!campDia.value) return mostrarError("Tria el dia.", "c-dia");
  if (!hora) return mostrarError("Tria l'hora.", "c-hora");
  if (!nom) return mostrarError("Escriu el teu nom.", "c-nom");
  campError.textContent = "";

  const data = new Date(campDia.value + "T12:00");
  const diaText = `${NOMS_DIES[data.getDay()]} ${data.getDate()}/${data.getMonth() + 1}`;
  const amb = persona === "M'és igual" ? "" : ` amb ${persona}`;
  const missatge = `Hola! Soc ${nom}. Voldria cita per a: ${servei}${amb}, el ${diaText} a les ${hora}. Gràcies!`;

  // Web de mostra: no obrim el WhatsApp de debò, ensenyem el missatge
  mostrarAvis(`<b>Negoci de mostra.</b> En una web real s'obriria el WhatsApp amb aquest missatge:<q>${missatge.replace(/</g, "&lt;")}</q>`, 8000);
});

function mostrarError(missatge, id) {
  campError.textContent = missatge;
  document.getElementById(id).focus();
}

// ----- BUTLLETÍ DEL PEU -----
const butlleti = document.getElementById("form-butlleti");
const butlletiEstat = document.getElementById("butlleti-estat");
butlleti.addEventListener("submit", (e) => {
  e.preventDefault();
  const camp = butlleti.querySelector("input");
  if (!camp.value.includes("@")) {
    butlletiEstat.textContent = "Escriu un correu vàlid.";
    camp.focus();
    return;
  }
  butlletiEstat.textContent = "Fet! (és una web de mostra: no s'ha enviat res)";
  camp.value = "";
});

// ----- APARICIONS EN FER SCROLL -----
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

// ----- PREGUNTES: s'obren i es tanquen lliscant (no de cop) -----
document.querySelectorAll(".preguntes details").forEach((pregunta) => {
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
