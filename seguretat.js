// ===== Seguretat: posa les proteccions a totes les pàgines =====
// Ús (a la Terminal, dins la carpeta de la web):
//     node seguretat.js
//
// Escriu a dalt de cada pàgina dues etiquetes <meta>:
//  - Content-Security-Policy: la llista del que la pàgina pot carregar. Tot el que no hi
//    surt, el navegador ho bloqueja, encara que algú aconsegueixi ficar codi a la pàgina.
//  - referrer: quan algú clica un enllaç cap a fora, l'altra web només sap de quin lloc ve.
//
// IMPORTANT: cada <script> escrit dins d'un HTML porta aquí la seva empremta (sha256). Si en
// canvies un i no tornes a executar això, el navegador el bloquejarà. Els .js a part no en necessiten.
// generar-idiomas.js i restaurante/generar.js ja ho executen sols.
// La carpeta base/ va a part: la protecció la posa base/crear.js.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const CLARITY = ["https://*.clarity.ms", "https://c.bing.com"];
const MAPES = ["https://www.google.com", "https://maps.google.com"];
const WEB3FORMS = "https://api.web3forms.com";

function politica(html, servidorBotiga) {
  // Els application/ld+json són dades per a Google, no codi: no cal autoritzar-los
  const empremtes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(([, codi]) => `'sha256-${crypto.createHash("sha256").update(codi).digest("base64")}'`);
  const teClarity = html.includes("/cookies.js");
  const teFormulari = html.includes(WEB3FORMS);
  const esBotiga = html.includes("cataleg.js");
  const regles = {
    "default-src": ["'self'"],
    "script-src": ["'self'", ...new Set(empremtes), ...(teClarity ? [CLARITY[0]] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", ...(teClarity ? CLARITY : [])],
    "connect-src": ["'self'", ...(teClarity ? CLARITY : []), ...(teFormulari ? [WEB3FORMS] : []), ...(esBotiga ? [servidorBotiga] : [])],
    "frame-src": ["'self'", ...(teClarity ? [] : MAPES)],
    "form-action": ["'self'", ...(teFormulari ? [WEB3FORMS] : [])],
    "object-src": ["'none'"],
    "base-uri": ["'none'"],
  };
  return Object.entries(regles).map(([nom, llocs]) => `${nom} ${llocs.join(" ")}`).join("; ");
}

function pagines(carpeta) {
  return fs.readdirSync(carpeta, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith(".") || e.name === "node_modules" || e.name === "base") return [];
    const cami = path.join(carpeta, e.name);
    return e.isDirectory() ? pagines(cami) : e.name.endsWith(".html") ? [cami] : [];
  });
}

const cataleg = fs.readFileSync(path.join(__dirname, "bicis-botiga/cataleg.js"), "utf8");
const servidorBotiga = new URL(cataleg.match(/https:\/\/[\w.-]+\.workers\.dev/)[0]).origin;

let canviades = 0;
for (const fitxer of pagines(__dirname)) {
  const abans = fs.readFileSync(fitxer, "utf8");
  const net = abans.replace(/\n[ \t]*<meta (http-equiv="Content-Security-Policy"|name="referrer")[^>]*>/g, "");
  const despres = net.replace(/([ \t]*)<meta charset="utf-8">/i, (charset, marge) =>
    `${charset}\n${marge}<meta http-equiv="Content-Security-Policy" content="${politica(net, servidorBotiga)}">` +
    `\n${marge}<meta name="referrer" content="strict-origin-when-cross-origin">`);
  if (despres === net) throw new Error(`${fitxer}: no hi trobo <meta charset="UTF-8">`);
  if (despres !== abans) { fs.writeFileSync(fitxer, despres); canviades++; }
}
console.log(`✓ Seguretat: ${canviades} pàgines actualitzades`);
