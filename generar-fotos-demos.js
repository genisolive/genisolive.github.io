// ===== Fotos de les demos per al mòbil =====
// Al mòbil, el portafoli no obre les 5 webs de mostra de veritat: n'ensenya una foto (demos.js).
// Si canvies la portada d'una demo, torna a fer les fotos:
//   1. npx http-server -p 8123        (o qualsevol servidor a la carpeta del projecte)
//   2. node generar-fotos-demos.js    (necessita: npm i playwright sharp)
// Es fan amb l'hora d'un dissabte a les 13:30, quan tots els negocis són oberts.
const { chromium } = require("playwright");
const sharp = require("sharp");

const BASE = process.argv[2] || "http://localhost:8123";
const DEMOS = ["cafeteria", "restaurante", "peluqueria", "hamburgueseria", "rostisseria"];
const adreca = (demo, idioma) => demo === "restaurante"
  ? `/restaurante/${idioma === "ca" ? "" : `${idioma}/`}`
  : `/${demo}/?lang=${idioma}`;

(async () => {
  const navegador = await chromium.launch();
  await Promise.all(DEMOS.map(async (demo) => {
    for (const idioma of ["ca", "es", "en"]) {
      const context = await navegador.newContext({ viewport: { width: 390, height: 834 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce", timezoneId: "Europe/Madrid", locale: idioma });
      const pagina = await context.newPage();
      await pagina.clock.setFixedTime(new Date("2027-01-09T13:30:00+01:00"));
      // Dins d'un iframe, com al portafoli: algunes demos baixen la capçalera per no quedar sota la càmera
      await pagina.goto(`${BASE}/robots.txt`);
      await pagina.setContent(`<meta name="viewport" content="width=device-width"><style>body{margin:0}iframe{border:0;display:block;width:390px;height:834px}</style><iframe src="${BASE}${adreca(demo, idioma)}"></iframe>`);
      await pagina.waitForLoadState("networkidle");
      await pagina.waitForTimeout(800);
      // Dues mides: la gran per a pantalles molt nítides (iPhone) i la petita per a la resta
      const captura = await pagina.screenshot();
      await sharp(captura).resize(732).webp({ quality: 78, effort: 6 }).toFile(`assets/demos/${demo}-${idioma}.webp`);
      await sharp(captura).resize(480).webp({ quality: 78, effort: 6 }).toFile(`assets/demos/${demo}-${idioma}-480.webp`);
      await context.close();
    }
  }));
  await navegador.close();
})();
