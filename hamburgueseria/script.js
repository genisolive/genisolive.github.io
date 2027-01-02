// =========================================================
// LA MOSSEGADA · Hamburgueseria (negoci fictici, demo del portafoli)
// Els textos en castellà i anglès són a textos.js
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
// Dies de festa que tanquem (mes-dia)
const FESTIUS = ["12-25", "12-26", "01-01", "01-06"];
const diaDeLaSetmana = (data) => new Date(data + "T12:00:00Z").getUTCDay();
const esFesta = (data) => FESTIUS.includes(data.slice(5));
const horariDe = (data) => (esFesta(data) ? [] : HORARI[diaDeLaSetmana(data)]);
function sumarDies(data, n) {
  const d = new Date(data + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
// L'hora de Badalona, encara que qui mira sigui en un altre país
function araABadalona() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  return { data: `${p.year}-${p.month}-${p.day}`, minuts: +p.hour * 60 + +p.minute };
}
const hora = (minuts) => `${Math.floor(minuts / 60) % 24}:${String(minuts % 60).padStart(2, "0")}`;

// =========================================================
// 1. IDIOMES (CA · ES · EN)
// Ordre: el de l'enllaç (?lang=es) > el que ha triat abans > el del navegador > català
// =========================================================
// El català es llegeix de la mateixa pàgina, abans de canviar res
textos.ca = { titol: document.title, descripcio: document.querySelector("meta[name=description]").content };
document.querySelectorAll("[data-i18n]").forEach((el) => { textos.ca[el.dataset.i18n] ??= el.innerHTML; });
document.querySelectorAll("[data-i18n-alt]").forEach((el) => { textos.ca[el.dataset.i18nAlt] ??= el.alt; });
document.querySelectorAll("[data-i18n-aria]").forEach((el) => { textos.ca[el.dataset.i18nAria] ??= el.getAttribute("aria-label"); });

function idiomaInicial() {
  const enllac = new URLSearchParams(location.search).get("lang");
  let triat = null;
  try { triat = localStorage.getItem("mossegada-idioma"); } catch (e) { /* navegació privada */ }
  for (const opcio of [enllac, triat]) if (Object.hasOwn(textos, opcio ?? "")) return opcio;
  const navegador = (navigator.language || "ca").slice(0, 2);
  return textos[navegador] ? navegador : "ca";
}
let idioma = idiomaInicial();
const f = () => frases[idioma];
const euros = (centims) => new Intl.NumberFormat(idioma === "en" ? "en-GB" : "es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: centims % 100 ? 2 : 0 }).format(centims / 100);

function posarIdioma(nou) {
  idioma = nou;
  avis.classList.remove("visible");
  const t = textos[nou];
  document.documentElement.lang = nou;
  document.title = t.titol;
  document.querySelector("meta[name=description]").content = t.descripcio;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = t[el.dataset.i18n];
    if (text !== undefined && el.innerHTML !== text) el.innerHTML = text;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t[el.dataset.i18nAlt]; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t[el.dataset.i18nAria]); });
  document.querySelectorAll("[data-al]").forEach((el) => { if (el.textContent !== f().al[el.dataset.al]) el.textContent = f().al[el.dataset.al]; });
  document.querySelectorAll(".al").forEach((ul) => ul.setAttribute("aria-label", f().ariaAl));
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === nou));
  // L'avís legal i el portafoli s'obren en el mateix idioma
  document.getElementById("enllac-legal").href = nou === "ca" ? "../avis-legal/" : `../avis-legal/#${nou}`;
  document.getElementById("enllac-portafoli").href = nou === "ca" ? "../" : `../${nou}/`;
  const mapa = document.querySelector(".mapa iframe");
  if (mapa) mapa.title = f().mapaTitol;
  posarBotonsAfegir();
  actualitzarEstat();
  marcarAvui();
  omplirHores();
  pintarComanda();
}

document.querySelectorAll("[data-idioma]").forEach((boto) => {
  boto.addEventListener("click", () => {
    try { localStorage.setItem("mossegada-idioma", boto.dataset.idioma); } catch (e) { /* res */ }
    posarIdioma(boto.dataset.idioma);
  });
});

// =========================================================
// 2. «OBERT ARA» A LA PORTADA I DIA D'AVUI A L'HORARI
// =========================================================
function actualitzarEstat() {
  const sortida = document.getElementById("estat-text");
  const estat = document.querySelector(".estat");
  const { data, minuts } = araABadalona();

  const oberta = horariDe(data).find(([obre, tanca]) => minuts >= obre && minuts < tanca);
  if (oberta) {
    estat.classList.add("obert");
    sortida.textContent = f().obert(hora(oberta[1]));
    return;
  }
  estat.classList.remove("obert");
  // Busquem la propera obertura (avui més tard o un altre dia)
  for (let i = 0; i < 15; i++) {
    const d = sumarDies(data, i);
    const propera = horariDe(d).find(([obre]) => i > 0 || obre > minuts);
    if (!propera) continue;
    const quan = i === 0 ? f().avui : i === 1 ? f().dema : f().elDia(f().dies[diaDeLaSetmana(d)]);
    sortida.textContent = f().tancat(quan, hora(propera[0]));
    return;
  }
}
setInterval(actualitzarEstat, 60 * 1000);

function marcarAvui() {
  const { data } = araABadalona();
  const avui = horariDe(data).length || !esFesta(data) ? diaDeLaSetmana(data) : -1; // els festius no marquem cap fila
  document.querySelectorAll(".horari tr[data-dies]").forEach((fila) => {
    const esAvui = fila.dataset.dies.split(",").map(Number).includes(avui);
    fila.classList.toggle("avui", esAvui);
    fila.cells[0].dataset.avui = esAvui ? f().avuiTaula : "";
  });
}

// =========================================================
// 3. AVÍS DE DEMO (el telèfon, el WhatsApp i les xarxes són inventats)
// =========================================================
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
    mostrarAvis(`<b>${f().demo}</b> ${f().demos[enllac.dataset.demo]}.`);
  });
});

// =========================================================
// 4. CARTA: pestanyes, «només sense gluten» i foto del plat
// =========================================================
const carta = document.getElementById("carta");
const pestanyes = [...document.querySelectorAll(".pestanyes [role=tab]")];
const senseGluten = document.getElementById("sense-gluten");
const senseRes = document.getElementById("sense-res");
const avisSg = document.getElementById("avis-sg");

const panellObert = () => document.getElementById(pestanyes.find((p) => p.getAttribute("aria-selected") === "true").getAttribute("aria-controls"));

function aplicarFiltre() {
  const panell = panellObert();
  let visibles = 0;
  panell.querySelectorAll(".plat").forEach((plat) => {
    const amagar = senseGluten.checked && plat.dataset.sg !== "1";
    plat.classList.toggle("amagat", amagar);
    if (!amagar) visibles++;
  });
  senseRes.hidden = visibles > 0;
  // Amb el filtre posat, les hamburgueses van amb pa sense gluten: ho expliquem i amaguem «Gluten*»
  carta.classList.toggle("filtre-sg", senseGluten.checked);
  avisSg.hidden = !senseGluten.checked;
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
  const primer = panellObert().querySelector(".plat[data-foto]:not(.amagat)");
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

// A l'ordinador, la foto del costat ensenya el plat on hi ha el ratolí (o el focus del teclat).
// Els plats sense foto pròpia (data-foto) no la canvien.
// La foto és una targeta de dues cares (#gir-plat): posem la foto nova a la cara
// que no es veu i girem la targeta. Si mentre gira ja has passat a un altre plat,
// en acabar de girar es torna a girar cap a l'últim (així no fa tombarelles sense parar).
const gir = document.getElementById("gir-plat");
const cares = gir ? [...gir.querySelectorAll("img")] : [];
let fotoActual = "classica";   // la que es veu ara
let fotoVolguda = "classica";  // la de l'últim plat que has tocat
let girant = false;

function canviarFoto(nom) {
  if (!nom || !gir) return;
  fotoVolguda = nom;
  if (girant || nom === fotoActual) return;
  const amagada = cares[gir.classList.contains("girat") ? 0 : 1];
  const nova = new Image();
  nova.src = `fotos/${nom}.webp`;
  girant = true;
  nova.onload = nova.onerror = () => {
    amagada.src = nova.src;
    fotoActual = nom;
    gir.classList.toggle("girat");
    // Amb «reduir moviment» no hi ha transició: el canvi és immediat
    const temps = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 720;
    setTimeout(() => { girant = false; canviarFoto(fotoVolguda); }, temps);
  };
}
document.querySelectorAll(".plat[data-foto]").forEach((plat) => {
  plat.addEventListener("mouseenter", () => canviarFoto(plat.dataset.foto));
  plat.addEventListener("focusin", () => canviarFoto(plat.dataset.foto));
});

// =========================================================
// 5. COMANDA PER EMPORTAR (botó + de la carta → WhatsApp)
// =========================================================
const plats = Object.fromEntries([...document.querySelectorAll(".plat")].map((el) => [el.dataset.id, el]));
const nomPlat = (id) => plats[id].querySelector(".nom").textContent.trim();
const esBurger = (id) => plats[id].closest("#p-burgers") !== null;
const comanda = new Map(); // id → { quantitat, patates }

function posarBotonsAfegir() {
  document.querySelectorAll(".plat .afegir").forEach((boto) => {
    boto.setAttribute("aria-label", f().afegir(nomPlat(boto.closest(".plat").dataset.id)));
  });
}
document.querySelectorAll(".plat .afegir").forEach((boto) => {
  boto.addEventListener("click", () => {
    const id = boto.closest(".plat").dataset.id;
    const linia = comanda.get(id) || { quantitat: 0, patates: false };
    linia.quantitat++;
    comanda.set(id, linia);
    pintarComanda();
    mostrarAvis(f().afegit(nomPlat(id)), 3500);
  });
});

function totalComanda() {
  let total = 0;
  comanda.forEach((linia, id) => { total += linia.quantitat * (Number(plats[id].dataset.preu) + (linia.patates ? 200 : 0)); });
  return total;
}
const aDomicili = () => document.querySelector("input[name=entrega]:checked").value === "domicili";

function pintarComanda() {
  const llista = document.getElementById("comanda-llista");
  llista.innerHTML = "";
  comanda.forEach((linia, id) => {
    const li = document.createElement("li");
    const preu = linia.quantitat * (Number(plats[id].dataset.preu) + (linia.patates ? 200 : 0));
    li.innerHTML = `
      <div class="comanda-quantitat">
        <button type="button" data-accio="menys" aria-label="${f().treure(nomPlat(id))}">−</button>
        <span>${linia.quantitat}</span>
        <button type="button" data-accio="mes" aria-label="${f().posar(nomPlat(id))}">+</button>
      </div>
      <div class="comanda-nom">${nomPlat(id)}${esBurger(id) ? `<label><input type="checkbox" data-accio="patates"${linia.patates ? " checked" : ""}> ${f().ambPatates}</label>` : ""}</div>
      <b>${euros(preu)}</b>`;
    li.querySelectorAll("[data-accio]").forEach((control) => {
      const accio = control.dataset.accio;
      control.addEventListener(accio === "patates" ? "change" : "click", () => {
        if (accio === "mes") linia.quantitat++;
        if (accio === "menys") linia.quantitat--;
        if (accio === "patates") linia.patates = control.checked;
        if (linia.quantitat <= 0) comanda.delete(id);
        pintarComanda();
        // Que el focus no es perdi en tornar a pintar la llista
        const igual = [...llista.children].find((el) => el.dataset.id === id);
        const nouControl = igual && igual.querySelector(`[data-accio="${accio}"]`);
        (nouControl || document.getElementById("comanda-buida")).focus?.();
      });
    });
    li.dataset.id = id;
    llista.append(li);
  });

  const buida = comanda.size === 0;
  document.getElementById("comanda-buida").hidden = !buida;
  document.getElementById("comanda-peu").hidden = buida;
  const total = totalComanda() + (aDomicili() ? 200 : 0);
  document.getElementById("comanda-total").textContent = euros(total);
  const falta = aDomicili() ? 1500 - totalComanda() : 0;
  document.getElementById("comanda-avis").textContent = falta > 0 ? f().minim(euros(falta)) : "";
  document.getElementById("comanda-enviar").disabled = falta > 0;
}
document.querySelectorAll("input[name=entrega]").forEach((r) => r.addEventListener("change", pintarComanda));

document.getElementById("comanda-enviar").addEventListener("click", () => {
  const linies = [...comanda].map(([id, l]) => `- ${l.quantitat} × ${nomPlat(id)}${l.patates ? ` (${f().ambPatates.replace(/ \(.*\)/, "")})` : ""}`).join("\n");
  const missatge = f().missatgeComanda({ linies, total: euros(totalComanda() + (aDomicili() ? 200 : 0)), domicili: aDomicili() });
  // Web de mostra: no obrim el WhatsApp de debò, ensenyem el missatge
  mostrarAvis(`${f().demoWhatsapp}<q>${missatge.replace(/</g, "&lt;").replace(/\n/g, "<br>")}</q>`, 9000);
});

// =========================================================
// 6. FORMULARI DE RESERVA
// =========================================================
const form = document.getElementById("form-reserva");
const campDia = document.getElementById("r-dia");
const campHora = document.getElementById("r-hora");
const campError = document.getElementById("r-error");

campDia.min = araABadalona().data;
campDia.max = sumarDies(campDia.min, 60);

function omplirHores() {
  const triada = campHora.value;
  campHora.innerHTML = "";
  campError.textContent = "";
  if (!campDia.value) {
    campHora.add(new Option(f().triaDia, ""));
    return;
  }
  const data = new Date(campDia.value + "T12:00");
  const franges = horariDe(campDia.value);
  if (!franges.length) {
    campHora.add(new Option(f().diaTancat, ""));
    campError.textContent = esFesta(campDia.value) ? f().festa : f().tanquem(f().dies[data.getDay()]);
    return;
  }
  // Si és avui, no ensenyem hores que ja han passat
  const { data: avui, minuts: ara } = araABadalona();
  const esAvui = campDia.value === avui;
  campHora.add(new Option(f().triaHora, ""));
  let n = 0;
  franges.forEach(([obre, tanca]) => {
    const grup = document.createElement("optgroup");
    grup.label = obre < h(17) ? f().migdia : f().vespre;
    // Primera reserva mitja hora després d'obrir; l'última, una hora abans de tancar
    for (let m = obre + 30; m <= tanca - 60; m += 15) {
      if (esAvui && m < ara + 30) continue;
      grup.append(new Option(hora(m), hora(m)));
      n++;
    }
    if (grup.children.length) campHora.add(grup);
  });
  if (n === 0) {
    campHora.innerHTML = "";
    campHora.add(new Option(f().senseHores, ""));
  }
  campHora.value = triada;
  if (campHora.selectedIndex < 0) campHora.selectedIndex = 0;
}
campDia.addEventListener("change", omplirHores);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = document.getElementById("r-nom").value.trim();
  if (!campDia.value || campDia.value < campDia.min || campDia.value > campDia.max) return mostrarError(f().errDia, "r-dia");
  if (!campHora.value) return mostrarError(f().errHora, "r-hora");
  if (!nom) return mostrarError(f().errNom, "r-nom");
  campError.textContent = "";

  const data = new Date(campDia.value + "T12:00");
  const dia = new Intl.DateTimeFormat(idioma === "en" ? "en-GB" : idioma, { weekday: "long", day: "numeric", month: "long" }).format(data).replace(",", "");
  const missatge = f().missatgeReserva({
    nom, dia, hora: campHora.value,
    persones: f().persona(document.getElementById("r-persones").value),
    terrassa: document.getElementById("r-terrassa").checked,
  });
  // Web de mostra: no obrim el WhatsApp de debò, ensenyem el missatge
  mostrarAvis(`${f().demoWhatsapp}<q>${missatge.replace(/</g, "&lt;")}</q>`, 8000);
});

function mostrarError(missatge, id) {
  campError.textContent = missatge;
  document.getElementById(id).focus();
}

// =========================================================
// 7. MAPA: només es carrega si la persona el demana (Google hi posa galetes)
// =========================================================
document.getElementById("mapa-boto").addEventListener("click", () => {
  const mapa = document.getElementById("mapa");
  const iframe = document.createElement("iframe");
  iframe.title = f().mapaTitol;
  iframe.src = "https://maps.google.com/maps?q=Avinguda%20de%20Mart%C3%AD%20Pujol%2C%20Badalona&z=15&output=embed";
  mapa.innerHTML = "";
  mapa.append(iframe);
  iframe.focus();
});

// =========================================================
// 8. APARICIONS EN FER SCROLL
// =========================================================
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

// Tot a punt: posem l'idioma (també omple els al·lèrgens, l'estat i les hores)
posarIdioma(idioma);
