// Prepara la carpeta d'un client nou:   node nou.js "Bar Pepet"
const fs = require("fs"), path = require("path");
const nom = process.argv.slice(2).join(" ").trim();
if (!nom) { console.log('Escriu el nom del negoci:  node nou.js "Bar Pepet"'); process.exit(1); }
const carpeta = nom.normalize("NFD").replace(/[\u0300-\u036f·]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
if (!carpeta) { console.log("El nom ha de tenir alguna lletra o número."); process.exit(1); }
const desti = path.join(__dirname, "clients", carpeta);
if (fs.existsSync(desti)) { console.log(`Ja existeix clients/${carpeta}. No he tocat res.`); process.exit(1); }
fs.mkdirSync(path.join(desti, "fotos"), { recursive: true });
const fitxa = fs.readFileSync(path.join(__dirname, "plantilla-fitxa.js"), "utf8").replace('"NOM DEL NEGOCI"', () => JSON.stringify(nom));
fs.writeFileSync(path.join(desti, "fitxa.js"), fitxa);
console.log(`Fet! Ara:
  1. Omple  clients/${carpeta}/fitxa.js
  2. Posa les fotos a  clients/${carpeta}/fotos/
  3. Executa  node crear.js ${carpeta}`);
