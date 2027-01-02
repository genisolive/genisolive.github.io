// ===== Genera las 3 páginas de idioma a partir de plantilla.html =====
// Uso (en la Terminal, dentro de la carpeta de la web):
//     node generar-idiomas.js
//
// Crea:  index.html     → catalán   (genisolive.github.io/)
//        es/index.html  → castellano (genisolive.github.io/es/)
//        en/index.html  → inglés     (genisolive.github.io/en/)
//
// ¿Por qué? Así Google lee cada idioma con su propia dirección.
// Los textos salen de idioma.js: no hace falta escribirlos dos veces.

const fs = require("fs");
const path = require("path");
const carpeta = __dirname;

// Leemos los textos de idioma.js (solo la parte "const textos = {...}")
const codigo = fs.readFileSync(path.join(carpeta, "idioma.js"), "utf8");
const textos = new Function(codigo.match(/function taula[\s\S]*?\n};\n/)[0] + "return textos;")();

const plantilla = fs.readFileSync(path.join(carpeta, "plantilla.html"), "utf8");

const idiomas = {
  ca: { archivo: "index.html", url: "https://genisolive.github.io/", locale: "ca_ES" },
  es: { archivo: "es/index.html", url: "https://genisolive.github.io/es/", locale: "es_ES" },
  en: { archivo: "en/index.html", url: "https://genisolive.github.io/en/", locale: "en_GB" },
};

// Para poner textos dentro de atributos (title, description...) sin romper las comillas
const escapar = (texto) => texto.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

let faltan = 0;

for (const [idioma, datos] of Object.entries(idiomas)) {
  const t = textos[idioma];
  let html = plantilla;

  // 1. Quitamos el aviso de "esta es la plantilla" y ponemos otro
  html = html.replace(/<!-- ESTA ES LA PLANTILLA[\s\S]*?-->\n/,
    "<!-- NO EDITES ESTE ARCHIVO: se crea solo con «node generar-idiomas.js».\n     Cambia plantilla.html o idioma.js y vuelve a ejecutarlo. -->\n");

  // 2. Huecos de la cabecera: {{idioma}}, {{titulo}}, {{url}}...
  const huecos = { idioma, titulo: t.titulo, descripcion: t.descripcion, url: datos.url, locale: datos.locale, asunto: encodeURIComponent(t.asuntoCorreo), asuntoFormulario: t.asuntoFormulario, mensajeWhatsapp: encodeURIComponent(t.mensajeWhatsapp) };
  html = html.replace(/\{\{(\w+)\}\}/g, (_, clave) => escapar(huecos[clave]));

  // 3. Cada elemento con data-i18n="clave" recibe su texto ya traducido
  html = html.replace(
    /<(\w+)([^>]*?\sdata-i18n="(\w+)"[^>]*)>([\s\S]*?)<\/\1>/g,
    (todo, etiqueta, atributos, clave) => {
      if (t[clave] === undefined) {
        console.warn(`⚠️  Falta "${clave}" en ${idioma}`);
        faltan++;
        return todo;
      }
      return `<${etiqueta}${atributos}>${t[clave]}</${etiqueta}>`;
    }
  );

  // 4. El botón del idioma de esta página sale marcado
  html = html.replace(/data-idioma="(\w+)" aria-pressed="(true|false)"/g,
    (_, boton) => `data-idioma="${boton}" aria-pressed="${boton === idioma}"`);

  // 5. Les demos (el mòbil i l'enllaç) s'obren en el mateix idioma que la pàgina.
  //    Cafeteria, perruqueria, hamburgueseria, rostisseria i bicis (exemples de la Web Completa i de la botiga) amb ?lang=; el restaurant té una adreça per idioma
  //    (/restaurante/, /restaurante/es/, /restaurante/en/)
  html = html.replace(/(src|href)="\/(cafeteria|peluqueria|hamburgueseria|rostisseria|bicis-botiga|bicis)\/"/g, `$1="/$2/?lang=${idioma}"`);
  if (idioma !== "ca") html = html.replace(/(src|href)="\/restaurante\/"/g, `$1="/restaurante/${idioma}/"`);

  // 6. L'avís legal s'obre en el mateix idioma (/avis-legal/#es, #en)
  if (idioma !== "ca") html = html.replace(/href="\/avis-legal\/"/g, `href="/avis-legal/#${idioma}"`);

  const destino = path.join(carpeta, datos.archivo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, html);
  console.log(`✓ ${datos.archivo}`);
}

// Las protecciones de seguridad de la cabecera (ver seguretat.js)
require("./seguretat.js");

if (faltan) {
  console.log(`\nFaltan ${faltan} textos: añádelos en idioma.js y vuelve a ejecutar.`);
  process.exitCode = 1;
}
