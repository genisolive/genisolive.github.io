// Comprova que la base funciona:   npm run prova
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path"), os = require("os");
const { crear } = require("./crear.js"), { paleta, contrast } = require("./colors.js"), { revisar, llegirHores } = require("./revisar.js");
const EXEMPLE = path.join(__dirname, "clients/exemple");
const fitxa = (canvis = {}) => ({ ...structuredClone(require(EXEMPLE + "/fitxa.js")), ...canvis });
const errors = (canvis) => revisar(fitxa(canvis), EXEMPLE).errors.join(" | ");

test("entén els horaris", () => {
  assert.deepEqual(llegirHores("9:00-14:00, 17:00-20:30"), [[540, 840], [1020, 1230]]);
  assert.deepEqual(llegirHores("tancat"), []);
  assert.deepEqual(llegirHores("20:00-02:00"), [[1200, 1560]]);
  for (const dolent of ["", "9-14", "25:00-26:00", "9:00-9:00", "17:00-20:00, 9:00-14:00", undefined]) assert.equal(llegirHores(dolent), null, String(dolent));
});
test("l'exemple és correcte", () => assert.equal(errors(), ""));
test("avisa del que és mal escrit", () => {
  assert.match(errors({ telefon: "93 000" }), /9 xifres/);
  assert.match(errors({ pla: "basica" }), /1 idioma/);
  assert.match(errors({ eslogan: { ca: "Hola" } }), /falta el text en es i en/);
  assert.match(errors({ portada: { foto: "no-hi-es.jpg", alt: "x" } }), /no trobo/);
  assert.match(errors({ festius: ["31-02"] }), /festiu/);
  assert.match(errors({ vacances: [{ de: "2027-08-20", a: "2027-08-01" }] }), /vacances/);
  assert.match(errors({ colors: { principal: "#000000", fons: "#808080" } }), /massa mitjà/);
  assert.match(errors({ publicada: true }), /mostra no pot sortir/);
  assert.match(errors({ mostra: false, publicada: true, adrecaWeb: "https://prova.cat/" }), /falta nif/);
});
test("els colors sempre es llegeixen", () => {
  for (const principal of ["#ffc629", "#000000", "#ffffff", "#7a8b99", "#2a3f8f"]) for (const fons of ["#ffffff", "#17181c", "#f4f3ef", "#ffd400"]) {
    const p = paleta({ principal, fons });
    for (const [a, b] of [["tinta", "fons"], ["accent", "fons"], ["suau", "caixa"], ["error", "fons"], ["sobre-principal", "principal"]]) assert.ok(contrast(p[a], p[b]) >= 4.5, `${principal} ${fons} ${a}/${b} ${contrast(p[a], p[b]).toFixed(2)}`);
  }
});
test("fa una web publicable i no deixa passar codi dins dels textos", async () => {
  const lloc = fs.mkdtempSync(path.join(os.tmpdir(), "base-"));
  try {
    fs.cpSync(EXEMPLE + "/fotos", lloc + "/prova/fotos", { recursive: true });
    const f = fitxa({ nom: `Bar "O'Neill" <b>`, mostra: false, publicada: true, adrecaWeb: "https://prova.cat/", eslogan: "</script><script>x()</script>" });
    f.legal.nif = "00000000T";
    fs.writeFileSync(lloc + "/prova/fitxa.js", "module.exports = " + JSON.stringify(f));
    const web = await crear("prova", lloc), html = fs.readFileSync(web + "/index.html", "utf8");
    assert.ok(!html.includes("<script>x()") && !html.includes("<b>"));
    assert.ok(!html.includes('content="noindex"') && html.includes('hreflang="x-default"'));
    const google = JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(google.name, f.nom); assert.equal(google.openingHoursSpecification.length, 10);
    for (const x of ["es/index.html", "en/legal/index.html", "sitemap.xml", "robots.txt", "fotos/compartir.jpg"]) assert.ok(fs.existsSync(path.join(web, x)), x);
  } finally { fs.rmSync(lloc, { recursive: true, force: true }); }
});
