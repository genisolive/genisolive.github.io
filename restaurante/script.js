// =====================================================================
// Fonda Ermengol: "obert ara", menú del dia, reserva per WhatsApp i mapa
// Els textos són a textos.js. Les pàgines de cada idioma ja vénen escrites
// (les fa generar.js); aquí només hi ha el que canvia segons el dia i l'hora.
// =====================================================================

const idioma = textos[document.documentElement.lang] ? document.documentElement.lang : "ca";
const t = (clau) => textos[idioma][clau];
const posicio = { ca: 0, es: 1, en: 2 }[idioma];

// ===== 1. HORARI =====
// Per a cada dia (0 = diumenge ... 6 = dissabte): els torns [obre, tanca].
// 13 = 13:00, 16 = 16:00. El dilluns no hi ha cap torn (tancat).
const torns = {
  0: [[13, 16]],
  1: [],
  2: [[13, 16], [20, 23]], 3: [[13, 16], [20, 23]], 4: [[13, 16], [20, 23]],
  5: [[13, 16], [20, 23]], 6: [[13, 16], [20, 23]],
};
// Dies de festa que tanquem (mes-dia)
const FESTIUS = ["12-25", "12-26", "01-01", "01-06"];
// Els torns d'una data "AAAA-MM-DD" (cap, si és festa)
const tornsDe = (data) => (FESTIUS.includes(data.slice(5)) ? [] : torns[diaDeLaSetmana(data)]);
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
// "dimarts", "martes", "Tuesday"
const nomDelDia = (data) => new Intl.DateTimeFormat(idioma, { weekday: "long", timeZone: "UTC" })
  .format(new Date(data + "T12:00:00Z"));

// ===== 2. "ARA OBERT / ARA TANCAT" a la portada =====
function actualitzarEstat() {
  const { data, dia, hora } = araABarcelona();
  const avui = tornsDe(data);
  const titol = document.getElementById("estat-titol");
  const hores = document.getElementById("estat-hores");
  const ara = avui.find(([obre, tanca]) => hora >= obre && hora < tanca);
  const mesTard = avui.find(([obre]) => hora < obre);

  if (ara) {
    titol.textContent = t("obertAra");
    hores.textContent = t("finsA")(formatHora(ara[1]));
  } else {
    titol.textContent = t("tancatAra");
    if (mesTard) {
      hores.textContent = t("obrimA")(formatHora(mesTard[0]));
    } else {
      // Busquem el pròxim dia que obrim (si demà és dilluns, és dimarts; els festius també se salten)
      let n = 1;
      while (!tornsDe(sumarDies(data, n)).length) n++;
      const hora1 = formatHora(tornsDe(sumarDies(data, n))[0][0]);
      hores.textContent = n === 1 ? t("dema")(hora1) : t("obrimDia")(nomDelDia(sumarDies(data, n)), hora1);
    }
  }
  document.querySelectorAll(".horari tr").forEach((fila) => {
    fila.classList.toggle("avui", avui.length > 0 && fila.dataset.dies.split(",").includes(String(dia)));
  });
}

// ===== 3. EL MENÚ DE MIGDIA D'AVUI (o el pròxim) =====
function pintarMenuDia() {
  const { data, dia, hora } = araABarcelona();
  // Avui, si hi ha menú i encara no han tancat la cuina del migdia; si no, el pròxim dia amb menú
  const hiHaMenu = (n) => menusDia[(dia + n) % 7] && tornsDe(sumarDies(data, n)).length;
  let n = hiHaMenu(0) && hora < 16 ? 0 : 1;
  while (!hiHaMenu(n)) n++;
  const menu = menusDia[(dia + n) % 7];
  const nomDia = nomDelDia(sumarDies(data, n));
  const llista = (plats) => plats.map((p) => `<li>${p[posicio]}</li>`).join("");
  document.getElementById("menu-avui").innerHTML = `
    <h4>${n === 0 ? t("menuAvui")(nomDia) : t("menuProper")(nomDia)}</h4>
    <dl>
      <dt>${t("plats").primers}</dt><dd><ul>${llista(menu.primers)}</ul></dd>
      <dt>${t("plats").segons}</dt><dd><ul>${llista(menu.segons)}</ul></dd>
      <dt>${t("plats").postres}</dt><dd><ul><li>${menu.postres[posicio]}</li></ul></dd>
    </dl>`;
}

// ===== 4. RESERVA PER WHATSAPP =====
const NUMERO_WHATSAPP = "34000000000";   // Fictici: en una web real, el del restaurant
const campDia = document.getElementById("r-dia");
const campHora = document.getElementById("r-hora");
const campPersones = document.getElementById("r-persones");
const campNom = document.getElementById("r-nom");
const error = document.getElementById("r-error");

// Hores per reservar: cada mitja hora, fins a 1 hora abans de tancar cada torn
function horesDisponibles(data) {
  const ara = araABarcelona();
  if (!data || data < ara.data) return [];
  const hores = [];
  for (const [obre, tanca] of tornsDe(data)) {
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
  campPersones.innerHTML = Array.from({ length: 11 }, (_, k) => k + 1)
    .map((n) => `<option value="${n}"${n === 2 ? " selected" : ""}>${t("persona")(n)}</option>`).join("");
}
// Primer dia que es pot reservar: avui o el pròxim dia amb hores lliures.
// Es torna a mirar cada minut: si la pàgina queda oberta després de mitjanit, no es queda a "ahir".
function posarDies() {
  const avui = araABarcelona().data;
  let primer = avui;
  while (!horesDisponibles(primer).length) primer = sumarDies(primer, 1);
  campDia.min = avui;
  campDia.max = sumarDies(avui, 90);          // es pot reservar fins a 3 mesos vista
  if (!campDia.value || campDia.value < primer) campDia.value = primer;
  pintarHores();
}
campDia.addEventListener("change", () => { error.textContent = ""; pintarHores(); });

document.getElementById("form-reserva").addEventListener("submit", (e) => {
  e.preventDefault();
  error.textContent = "";
  const nom = campNom.value.trim();
  if (!campDia.value || campDia.value < campDia.min) {
    error.textContent = t("errPassat");
    return campDia.focus();
  }
  if (!campHora.value) {
    error.textContent = t("errTancat");
    return campDia.focus();
  }
  if (!nom) {
    error.textContent = t("errNom");
    return campNom.focus();
  }
  // "dimecres 23 de desembre" · "miércoles 23 de diciembre" · "Wednesday 23 December"
  const diaBonic = new Intl.DateTimeFormat(idioma === "en" ? "en-GB" : idioma, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
    .format(new Date(campDia.value + "T12:00:00Z")).replace(",", "");
  const missatge = t("missatge")({
    persones: t("persona")(Number(campPersones.value)).toLowerCase(),
    dia: diaBonic,
    hora: campHora.value,
    nom,
    nota: document.getElementById("r-nota").value.trim(),
  });
  // En una web real: window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(missatge)}`)
  void NUMERO_WHATSAPP;
  mostrarAvis(`${t("demoMissatge")}<q>${missatge.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</q>`, 7000);
});

// ===== 5. AVÍS DELS BOTONS DE DEMO (telèfon fictici) =====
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
document.querySelectorAll('[data-demo="trucada"]').forEach((enllac) => {
  enllac.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAvis(`${t("demo")} ${t("demoTrucada")}.`);
  });
});

// ===== 6. MAPA: només es carrega si es prem el botó =====
document.getElementById("mapa-boto").addEventListener("click", () => {
  const caixa = document.getElementById("mapa");
  const mapa = document.createElement("iframe");
  mapa.className = "mapa";
  mapa.title = caixa.dataset.titol;
  mapa.src = `https://maps.google.com/maps?q=Mercat%20de%20Galvany%2C%20Barcelona&z=15&hl=${idioma}&output=embed`;
  caixa.replaceWith(mapa);
  mapa.focus();
});

// ===== Comencem =====
function cadaMinut() {
  actualitzarEstat();
  pintarMenuDia();
  posarDies();
}
pintarPersones();
cadaMinut();
setInterval(cadaMinut, 60 * 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) cadaMinut(); });
