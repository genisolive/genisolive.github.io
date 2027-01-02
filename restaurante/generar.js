// =====================================================================
// Fonda Ermengol · fa les pàgines de cada idioma a partir de plantilla.html i textos.js
//
// Ús (a la Terminal, dins de la carpeta del portafoli):
//     node restaurante/generar.js
//
// Crea:  restaurante/index.html                → català
//        restaurante/es/index.html             → castellà
//        restaurante/en/index.html             → anglès
//        restaurante/(es/, en/)avis-legal/     → l'avís legal de cada idioma
//
// Per què? Així cada idioma té la seva adreça, Google els pot llegir tots
// i la carta ja surt escrita a la pàgina (no cal esperar el JavaScript).
// =====================================================================

const fs = require("fs");
const path = require("path");
const carpeta = __dirname;

// Llegim textos.js (és JavaScript normal: el fem córrer i n'agafem les dades)
const codi = fs.readFileSync(path.join(carpeta, "textos.js"), "utf8");
const { textos, carta, passos, menusDia, preu } = new Function(
  codi + "\nreturn { textos, carta, passos, menusDia, preu };"
)();

const plantilla = fs.readFileSync(path.join(carpeta, "plantilla.html"), "utf8");
const plantillaLegal = fs.readFileSync(path.join(carpeta, "plantilla-legal.html"), "utf8");
const idiomes = ["ca", "es", "en"];
const nomsIdiomes = { ca: "Català", es: "Castellano", en: "English" };

// Comprovem que cada idioma tingui les mateixes claus (així no se'n queda cap sense traduir)
for (const clau of Object.keys(textos.ca)) {
  for (const i of idiomes) if (!(clau in textos[i])) throw new Error(`Falta «${clau}» en ${i}`);
}
for (const i of idiomes) if (Object.keys(textos[i]).length !== Object.keys(textos.ca).length) {
  throw new Error(`L'idioma ${i} té claus que el català no té`);
}
void menusDia; // el menú del dia el pinta script.js (canvia cada dia)

function pintarCarta(i, idioma) {
  return Object.entries(carta).map(([grup, plats]) => `
        <div class="grup">
          <h3>${textos[idioma].grups[grup]}</h3>
          <ul>${plats.map((p) => `
            <li><span class="plat">${p.nom[i]}${p.nota ? `<small>${p.nota[i]}</small>` : ""}</span><span class="punts" aria-hidden="true"></span><span class="preu">${preu(p.preu, idioma)}</span></li>`).join("")}
          </ul>
        </div>`).join("");
}

function omplir(html, t, extres) {
  html = html.replace(/\{\{@(\w+)\}\}/g, (_, clau) => {
    if (!(clau in extres)) throw new Error(`Falta el tros {{@${clau}}}`);
    return extres[clau];
  });
  return html.replace(/\{\{(\w+)\}\}/g, (_, clau) => {
    if (typeof t[clau] !== "string") throw new Error(`La clau {{${clau}}} no és un text`);
    return t[clau];
  });
}

idiomes.forEach((idioma, i) => {
  const t = textos[idioma];
  const idiomesHtml = idiomes.map((altre) =>
    `<a href="${textos[altre].ruta}" hreflang="${altre}" lang="${altre}" title="${nomsIdiomes[altre]}"${altre === idioma ? ' aria-current="true"' : ""}>${altre.toUpperCase()}</a>`
  ).join("");

  const pagina = omplir(plantilla, t, {
    idioma,
    idiomes: idiomesHtml,
    carta: pintarCarta(i, idioma),
    passos: passos.map((p) => `\n            <li>${p[i]}</li>`).join(""),
    practic: t.practic.map((p) => `\n          <li>${p}</li>`).join(""),
    preuMigdia: preu(22, idioma),
    preuAvia: preu(58, idioma),
  });
  const legal = omplir(plantillaLegal, t, { idioma, idiomes: idiomesHtml.replace(/href="([^"]+)"/g, 'href="$1avis-legal/"') });

  const desti = path.join(carpeta, idioma === "ca" ? "" : idioma);
  fs.mkdirSync(path.join(desti, "avis-legal"), { recursive: true });
  fs.writeFileSync(path.join(desti, "index.html"), pagina);
  fs.writeFileSync(path.join(desti, "avis-legal", "index.html"), legal);
  console.log("Fet:", path.relative(path.dirname(carpeta), path.join(desti, "index.html")));
});

// Les proteccions de seguretat de la capçalera (vegeu seguretat.js)
require("../seguretat.js");
