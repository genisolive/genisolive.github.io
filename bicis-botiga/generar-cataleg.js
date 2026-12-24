// Copia el catàleg (cataleg.js) a cataleg.json, que és d'on el servidor llegeix els preus de veritat.
// Cal executar-ho cada vegada que es canvia cataleg.js:  node bicis-botiga/generar-cataleg.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const codi = fs.readFileSync(path.join(__dirname, "cataleg.js"), "utf8");
const dades = vm.runInNewContext(`${codi};({ CATALEG, FRANGES, MARGE_HORES, ENVIAMENT, FESTIUS })`);
fs.writeFileSync(path.join(__dirname, "cataleg.json"), JSON.stringify(dades, null, 1) + "\n");
