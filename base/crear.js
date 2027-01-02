// Fa la web d'un client a partir de la seva fitxa:   node crear.js exemple
// El resultat queda a clients/NOM/web/. No editis aquella carpeta a mà: es torna a fer cada vegada.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { revisar, llegirHores, xifres, DIES } = require("./revisar.js");
const { paleta, millor } = require("./colors.js");
const TEXTOS = require("./textos.js");

const LLETRES = {
  modern: [["Instrument Sans", "instrument-sans-latin", "400 700"]],
  classic: [["Cormorant Garamond", "cormorant", "300 700"], ["Jost", "jost", "300 500"]],
  barri: [["Alfa Slab One", "alfa-slab-one-latin", "400"], ["Work Sans", "work-sans-latin", "100 900"]],
};

// El navegador bloqueja tot el que no surti en aquesta llista: si la web ha de carregar res d'un altre lloc, afegeix-l'hi
const PROTECCIO = [
  `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://api.web3forms.com; frame-src https://www.google.com https://maps.google.com; form-action 'self'; object-src 'none'; base-uri 'none'">`,
  `<meta name="referrer" content="strict-origin-when-cross-origin">`,
];
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const hora = (m) => `${Math.floor((m % 1440) / 60)}:${String(m % 60).padStart(2, "0")}`;
const majuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

async function preparaFotos(f, origen, desti) {
  let sharp;
  try { sharp = require("sharp"); } catch (e) { throw new Error("Falta l'eina de les fotos. Executa una sola vegada, dins de la carpeta base:  npm install"); }
  const noms = new Set([f.portada.foto, f.sobre?.foto, ...(f.pla === "completa" ? (f.galeria || []).map((g) => g.foto) : [])].filter(Boolean));
  const fotos = {}, usats = new Set();
  fs.mkdirSync(desti, { recursive: true });
  for (const nom of noms) {
    let base = path.parse(nom).name.normalize("NFD").replace(/[^\w-]+/g, "-").toLowerCase();
    while (usats.has(base)) base += "-b";                         // dues fotos amb el mateix nom i diferent extensió
    usats.add(base);
    const amples = nom === f.portada.foto ? [800, 1400, 2000] : [500, 1000, 1500];
    fotos[nom] = { base, mides: [] };
    try {
      for (const ample of amples) {
        // rotate() posa la foto dreta; en desar-la es perden les dades amagades (lloc, mòbil...)
        const r = await sharp(path.join(origen, nom)).rotate().resize({ width: ample, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(desti, `${base}-${ample}.webp`));
        if (fotos[nom].mides.some((m) => m.w === r.width)) { fs.unlinkSync(path.join(desti, `${base}-${ample}.webp`)); continue; }
        fotos[nom].mides.push({ fitxer: `${base}-${ample}.webp`, w: r.width, h: r.height });
      }
    } catch (e) { throw new Error(`No puc obrir la foto ${nom}. Desa-la com a JPG o PNG i torna-ho a provar.`); }
    if (fotos[nom].mides.at(-1).w < amples[1]) console.log(`  Avís: la foto ${nom} és petita (${fotos[nom].mides.at(-1).w} px d'ample) i es pot veure borrosa.`);
  }
  await sharp(path.join(origen, f.portada.foto)).rotate().resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile(path.join(desti, "compartir.jpg"));
  return fotos;
}

function pagina(f, idioma, fotos, versio) {
  const T = TEXTOS[idioma], completa = f.pla === "completa", primer = f.idiomes[0];
  const t = (v) => (v && typeof v === "object" ? v[idioma] : v) || "";
  const arrel = idioma === primer ? "" : "../";
  const enllac = (altre) => (altre === primer ? arrel || "./" : `${arrel}${altre}/`);
  const paragrafs = (v) => t(v).split(/\n\s*\n/).filter((p) => p.trim()).map((p) => `<p>${esc(p.trim())}</p>`).join("\n        ");
  const foto = (nom, alt, sizes, extra = 'loading="lazy"') => {
    const { mides } = fotos[nom], gran = mides.at(-1);
    return `<img src="${arrel}fotos/${mides[Math.min(1, mides.length - 1)].fitxer}" srcset="${mides.map((m) => `${arrel}fotos/${m.fitxer} ${m.w}w`).join(", ")}" sizes="${sizes}" width="${gran.w}" height="${gran.h}" alt="${esc(t(alt))}" ${extra}>`;
  };
  const adreca = [f.adreca.carrer, [f.adreca.cp, f.adreca.poblacio].filter(Boolean).join(" ")].join(", ");
  const lloc = encodeURIComponent(f.mostra ? f.adreca.poblacio : `${f.nom}, ${adreca}`);
  const tel = f.telefon && `tel:+34${xifres(f.telefon)}`;
  const wa = f.whatsapp && `https://wa.me/34${xifres(f.whatsapp)}`;
  const anar = `https://www.google.com/maps/dir/?api=1&amp;destination=${lloc}`;
  // Als negocis inventats, els contactes no obren res: només ho expliquen
  const fals = f.mostra ? " data-inventat" : "";
  const grups = completa ? f.carta?.grups || [] : [], galeria = completa ? f.galeria || [] : [], ressenyes = completa ? f.ressenyes || [] : [];
  const form = completa && f.formulari?.tipus ? f.formulari : null;
  const sobre = t(f.sobre?.text), titolCarta = t(f.carta?.titol) || T.carta;
  const data = (d) => new Intl.DateTimeFormat(idioma === "en" ? "en-GB" : idioma, { day: "numeric", month: "long", timeZone: "UTC" }).format(d);
  const llista = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ${T.iText} ${a.at(-1)}` : a.join(""));
  const festius = (f.festius || []).map((d) => data(new Date(`2028-${d.slice(3)}-${d.slice(0, 2)}`)));
  const nomDia = (i) => majuscula(new Intl.DateTimeFormat(idioma, { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2023, 0, 1 + i))));  // l'1/1/2023 era diumenge
  const trams = DIES.map((d) => llegirHores(f.horari[d]));
  const seccions = [sobre && ["sobre", T.sobre], grups.length && ["carta", titolCarta], galeria.length && ["galeria", T.galeria], form && ["formulari", T.form.titols[form.tipus]], ["on-som", T.onSom]].filter(Boolean);

  const titol = `${f.nom} · ${f.adreca.poblacio}`;
  const cap = [
    `<meta charset="utf-8">`, ...PROTECCIO, `<meta name="viewport" content="width=device-width, initial-scale=1">`,
    `<title>${esc(titol)}</title>`, `<meta name="description" content="${esc(t(f.descripcio))}">`,
    !f.publicada && `<meta name="robots" content="noindex">`,
    `<meta name="theme-color" content="${f.estil === "barri" ? f.colors.principal : f.colors.fons}">`,
    `<meta property="og:type" content="website">`, `<meta property="og:title" content="${esc(titol)}">`, `<meta property="og:description" content="${esc(t(f.descripcio))}">`,
    f.adrecaWeb && `<meta property="og:image" content="${esc(f.adrecaWeb)}fotos/compartir.jpg">`,
    f.adrecaWeb && `<meta property="og:url" content="${esc(f.adrecaWeb)}${idioma === primer ? "" : idioma + "/"}">`,
    f.adrecaWeb && `<link rel="canonical" href="${esc(f.adrecaWeb)}${idioma === primer ? "" : idioma + "/"}">`,
    ...(f.adrecaWeb && f.idiomes.length > 1 ? [...f.idiomes.map((i) => [i, i]), ["x-default", primer]].map(([codi, i]) => `<link rel="alternate" hreflang="${codi}" href="${esc(f.adrecaWeb)}${i === primer ? "" : i + "/"}">`) : []),
    `<link rel="icon" href="${arrel}icona.svg" type="image/svg+xml">`,
    `<link rel="preload" href="${arrel}lletres/${LLETRES[f.estil][0][1]}.woff2" as="font" type="font/woff2" crossorigin>`,
    `<style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }</style>`,
    `<link rel="stylesheet" href="${arrel}estil.css?v=${versio}">`,
    !f.mostra && `<script type="application/ld+json">${json(dadesGoogle(f, t, tel, trams))}</script>`,
  ].filter(Boolean).join("\n  ");

  const camp = (id, etiqueta, control) => `<div class="camp" data-camp="${id}">
            <label for="f-${id}">${esc(etiqueta)}</label>
            ${control}
            <p class="error" id="e-${id}" hidden></p>
          </div>`;
  const F = T.form, ambDia = form && form.tipus !== "missatge";
  const formulari = form && `
    <section class="bloc formulari" id="formulari">
      <h2>${esc(F.titols[form.tipus])}</h2>
      <form id="form" novalidate>
        ${[
          form.tipus === "cita" && camp("servei", F.servei, `<select id="f-servei" name="servei">${grups.map((g) => `<optgroup label="${esc(t(g.nom))}">${(g.productes || []).map((p) => `<option>${esc(t(p.nom))}</option>`).join("")}</optgroup>`).join("")}</select>`),
          form.tipus === "encarrec" && camp("text", F.que, `<textarea id="f-text" name="text" rows="3" maxlength="600" required aria-describedby="e-text"></textarea>`),
          ambDia && camp("dia", F.dia, `<input id="f-dia" name="dia" type="date" required aria-describedby="e-dia">`),
          ambDia && camp("hora", F.hora, `<select id="f-hora" name="hora" required aria-describedby="e-hora"><option value="">${esc(T.js.triaDia)}</option></select>`),
          form.tipus === "taula" && camp("persones", F.persones, `<select id="f-persones" name="persones">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option${n === 2 ? " selected" : ""}>${n}</option>`).join("")}</select>`),
          camp("nom", F.nom, `<input id="f-nom" name="nom" autocomplete="name" maxlength="80" required aria-describedby="e-nom">`),
          camp("telefon", F.telefon, `<input id="f-telefon" name="telefon" type="tel" autocomplete="tel" maxlength="20" required aria-describedby="e-telefon">`),
          form.tipus === "missatge" && camp("text", F.missatge, `<textarea id="f-text" name="text" rows="4" maxlength="600" required aria-describedby="e-text"></textarea>`),
          ["taula", "cita"].includes(form.tipus) && camp("nota", F.nota, `<textarea id="f-nota" name="nota" rows="2" maxlength="300"></textarea>`),
        ].filter(Boolean).join("\n          ")}
        <input class="trampa" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="camp ample" data-camp="privacitat">
          <label class="casella"><input id="f-privacitat" name="privacitat" type="checkbox" required aria-describedby="e-privacitat"><span>${esc(F.privacitat).replace("{a}", `<a href="legal/">`).replace("{/a}", "</a>")}</span></label>
          <p class="error" id="e-privacitat" hidden></p>
        </div>
        <div class="ample">
          <button class="boto" type="submit">${esc(form.envia === "whatsapp" ? F.enviarWhatsapp : F.enviar)}</button>
          ${form.envia === "whatsapp" ? `<p class="nota">${esc(F.whatsappNota)}</p>` : ""}
          <p class="resposta" id="resposta" role="status"></p>
        </div>
      </form>
    </section>`;

  const dades = {
    trams, festius: f.festius || [], vacances: f.vacances || [], mostra: !!f.mostra, idioma, textos: T.js, mapaTitol: T.mapaTitol,
    mapa: `https://www.google.com/maps?q=${lloc}&hl=${idioma}&output=embed`,
    ...(form && { form: { tipus: form.tipus, envia: form.envia, wa: wa || "", clau: form.clau || "", negoci: f.nom } }),
  };

  return `<!DOCTYPE html>
<html lang="${idioma}">
<head>
  ${cap}
</head>
<body class="${f.estil}">
  <a class="saltar" href="#contingut">${esc(T.saltar)}</a>
  <header class="cap">
    <a class="marca" href="${enllac(idioma)}">${esc(f.nom)}</a>
    <nav class="menu" aria-label="${esc(T.seccions)}">${seccions.map(([id, nom]) => `<a href="#${id}">${esc(nom)}</a>`).join("")}</nav>
    ${f.idiomes.length > 1 ? `<nav class="idiomes" aria-label="${esc(T.idioma)}">${f.idiomes.map((i) => `<a href="${enllac(i)}" lang="${i}" hreflang="${i}" aria-label="${i.toUpperCase()} ${esc(TEXTOS[i].nomIdioma)}"${i === idioma ? ' aria-current="page"' : ""}>${i.toUpperCase()}</a>`).join("")}</nav>` : ""}
  </header>

  <main id="contingut">
    <section class="portada">
      <div class="portada-text">
        <p class="estat" id="estat"></p>
        <h1>${esc(t(f.eslogan))}</h1>
        <p class="entrada">${esc(t(f.descripcio))}</p>
        <div class="botons">
          ${form ? `<a class="boto" href="#formulari">${esc(F.titols[form.tipus])}</a>` : tel ? `<a class="boto" href="${tel}"${fals}>${esc(T.trucar)}</a>` : ""}
          ${grups.length ? `<a class="boto segon" href="#carta">${esc(titolCarta)}</a>` : `<a class="boto segon" href="${anar}"${fals}>${esc(T.arribar)}</a>`}
        </div>
      </div>
      <div class="portada-foto">${foto(f.portada.foto, f.portada.alt, "100vw", 'fetchpriority="high"')}</div>
    </section>
${f.destacats?.length ? `
    <ul class="destacats">
      ${f.destacats.map((d) => `<li><strong>${esc(t(d.titol))}</strong> <span>${esc(t(d.text))}</span></li>`).join("\n      ")}
    </ul>` : ""}
${sobre ? `
    <section class="bloc sobre${f.sobre.foto ? "" : " sense-foto"}" id="sobre">
      <div>
        <h2>${esc(t(f.sobre.titol) || T.sobre)}</h2>
        ${paragrafs(f.sobre.text)}
      </div>
      ${f.sobre.foto ? foto(f.sobre.foto, f.sobre.alt, "(max-width: 820px) 100vw, 50vw") : ""}
    </section>` : ""}
${grups.length ? `
    <section class="bloc carta" id="carta">
      <h2>${esc(titolCarta)}</h2>
      ${t(f.carta.nota) ? `<p class="nota">${esc(t(f.carta.nota))}</p>` : ""}
      <div class="grups">
        ${grups.map((g) => `<div class="grup">
          <h3>${esc(t(g.nom))}</h3>
          <ul>
            ${(g.productes || []).map((p) => `<li>
              <p class="linia"><span class="producte">${esc(t(p.nom))}</span>${p.preu === undefined ? "" : ` <span class="punts" aria-hidden="true"></span> <span class="preu">${esc(new Intl.NumberFormat(idioma === "en" ? "en-IE" : idioma, { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(p.preu) ? 0 : 2 }).format(p.preu))}</span>`}</p>
              ${t(p.detall) ? `<p class="detall">${esc(t(p.detall))}</p>` : ""}${t(p.conte) ? `<p class="conte">${esc(T.conte)}: ${esc(t(p.conte))}</p>` : ""}
            </li>`).join("\n            ")}
          </ul>
        </div>`).join("\n        ")}
      </div>
    </section>` : ""}
${galeria.length ? `
    <section class="bloc galeria" id="galeria">
      <h2>${esc(T.galeria)}</h2>
      <ul class="fotos n${Math.min(galeria.length, 5)}">
        ${galeria.map((g) => `<li>${foto(g.foto, g.alt, "(max-width: 820px) 100vw, 50vw")}</li>`).join("\n        ")}
      </ul>
    </section>` : ""}
${ressenyes.length ? `
    <section class="bloc ressenyes">
      <h2>${esc(T.ressenyes)}</h2>
      <div class="frases">
        ${ressenyes.map((r) => `<figure><blockquote>${esc(t(r.text))}</blockquote><figcaption>${esc(r.nom)}</figcaption></figure>`).join("\n        ")}
      </div>
    </section>` : ""}
${formulari || ""}

    <section class="bloc on-som" id="on-som">
      <h2>${esc(T.onSom)}</h2>
      <div class="horari">
        <h3>${esc(T.horari)}</h3>
        <table>
          ${[1, 2, 3, 4, 5, 6, 0].map((i) => `<tr data-dia="${i}"><th scope="row">${esc(nomDia(i))}</th><td>${trams[i].length ? trams[i].map(([a, b]) => `<span>${hora(a)} – ${hora(b)}</span>`).join(" ") : esc(T.tancat)}</td></tr>`).join("\n          ")}
        </table>
        ${festius.length ? `<p class="nota">${esc(T.festius)} ${esc(llista(festius))}.</p>` : ""}
        ${(f.vacances || []).map((v) => `<p class="nota" data-fins="${v.a}">${esc(T.vacances)} ${esc(`${T.del} ${data(new Date(v.de))} ${T.al} ${data(new Date(v.a))}`)}.</p>`).join("")}
      </div>
      <div class="contacte">
        <h3>${esc(f.nom)}</h3>
        <address>
          <p>${esc(f.adreca.carrer)}<br>${esc([f.adreca.cp, f.adreca.poblacio].filter(Boolean).join(" "))}</p>
          ${t(f.adreca.indicacions) ? `<p class="nota">${esc(t(f.adreca.indicacions))}</p>` : ""}
          <ul>
            <li><a href="${anar}"${fals}>${esc(T.arribar)}</a></li>
            ${[tel && [tel, f.telefon], wa && [wa, "WhatsApp"], f.correu && [`mailto:${f.correu}`, f.correu], f.instagram && [`https://www.instagram.com/${f.instagram}/`, "Instagram"]].filter(Boolean).map(([url, nom]) => `<li><a href="${esc(url)}"${fals}>${esc(nom)}</a></li>`).join("\n            ")}
          </ul>
        </address>
      </div>
      <div class="mapa" id="mapa">
        <button class="boto segon" type="button" id="veure-mapa">${esc(T.veureMapa)}</button>
        <p class="nota">${esc(T.mapaAvis)}</p>
      </div>
    </section>
  </main>

  <footer class="peu">
    <p>${esc(f.nom)}${f.mostra ? `. ${esc(T.mostra)}` : ""}</p>
    <p><a href="legal/">${esc(T.legal)}</a></p>
    ${f.signatura === false ? "" : `<p>${esc(T.feta)} <a href="https://genisolive.github.io/${idioma === "ca" ? "" : idioma + "/"}">Genís Olivé</a></p>`}
  </footer>

  <nav class="accions" aria-label="${esc(T.accions)}">
    ${tel ? `<a href="${tel}"${fals}>${esc(T.trucar)}</a>` : ""}<a href="${anar}"${fals}>${esc(T.arribarCurt)}</a>${form ? `<a class="forta" href="#formulari">${esc(F.titols[form.tipus])}</a>` : grups.length ? `<a class="forta" href="#carta">${esc(titolCarta)}</a>` : ""}
  </nav>
  ${f.mostra ? `<p class="avis-mostra" id="avis-mostra" role="status"></p>` : ""}

  <script type="application/json" id="dades">${json(dades)}</script>
  <script src="${arrel}web.js?v=${versio}" defer></script>
</body>
</html>
`;
}

// Les dades que Google fa servir per ensenyar l'horari, el telèfon i l'adreça
function dadesGoogle(f, t, tel, trams) {
  const EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dues = (m) => hora(m).padStart(5, "0");
  return {
    "@context": "https://schema.org", "@type": f.tipus || "LocalBusiness", name: f.nom, description: t(f.descripcio),
    ...(f.adrecaWeb && { url: f.adrecaWeb, image: `${f.adrecaWeb}fotos/compartir.jpg` }), ...(tel && { telephone: tel.slice(4) }),
    address: { "@type": "PostalAddress", streetAddress: f.adreca.carrer, postalCode: f.adreca.cp || undefined, addressLocality: f.adreca.poblacio, addressCountry: "ES" },
    openingHoursSpecification: trams.flatMap((ts, i) => ts.map(([a, b]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: EN[i], opens: dues(a), closes: b === 1440 ? "23:59" : dues(b) }))),
    ...(f.instagram && { sameAs: [`https://www.instagram.com/${f.instagram}/`] }),
  };
}

function paginaLegal(f, idioma, versio) {
  const T = TEXTOS[idioma], A = T.avis, primer = f.idiomes[0], arrel = idioma === primer ? "../" : "../../";
  const l = f.legal || {}, form = f.pla === "completa" && f.formulari?.tipus ? f.formulari : null, correu = l.correu || f.correu;
  const files = [[A.titular, l.titular], [A.nif, l.nif], [A.adreca, l.adreca], [A.correu, correu], [A.telefon, f.telefon]];
  return `<!DOCTYPE html>
<html lang="${idioma}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(A.titol)} · ${esc(f.nom)}</title>
  <meta name="description" content="${esc(A.titol)} · ${esc(f.nom)}">
  <meta name="robots" content="noindex">
  <link rel="icon" href="${arrel}icona.svg" type="image/svg+xml">
  <style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }</style>
  <link rel="stylesheet" href="${arrel}estil.css?v=${versio}">
</head>
<body class="${f.estil} pagina-legal">
  <header class="cap"><a class="marca" href="../">${esc(f.nom)}</a></header>
  <main class="bloc legal">
    <h1>${esc(A.titol)}</h1>
    ${f.mostra ? `<p><strong>${esc(T.mostra)}</strong></p>` : ""}
    <h2>${esc(A.qui)}</h2>
    <dl>${files.filter(([, v]) => v).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <h2>${esc(A.dadesTitol)}</h2>
    <p>${esc(A.dades)}</p>
    ${f.whatsapp ? `<p>${esc(A.viaWhatsapp)}</p>` : ""}${form?.envia === "correu" ? `<p>${esc(A.viaCorreu)}</p>` : ""}
    ${correu ? `<p>${esc(A.drets.replace("{correu}", () => correu))}</p>` : ""}
    <h2>${esc(A.galetesTitol)}</h2>
    <p>${esc(A.galetes)}</p>
    <p><a href="../">${esc(A.tornar)}</a></p>
  </main>
</body>
</html>
`;
}

async function crear(nom, arrelClients = path.join(__dirname, "clients")) {
  const carpeta = path.join(arrelClients, nom), fitxer = path.join(carpeta, "fitxa.js");
  if (!fs.existsSync(fitxer)) throw new Error(`No trobo clients/${nom}/fitxa.js. Per començar un client:  node nou.js "Nom del negoci"`);
  let f;
  try { delete require.cache[require.resolve(fitxer)]; f = require(fitxer); } catch (e) {
    const linia = String(e.stack).match(/fitxa\.js:(\d+)/)?.[1];
    throw new Error(`La fitxa té un error d'escriptura${linia ? ` a prop de la línia ${linia}` : ""}. Sol ser una coma o unes cometes que falten just abans.\n  (${e.message})`);
  }
  const { errors, avisos } = revisar(f, carpeta);
  avisos.forEach((a) => console.log("  Avís: " + a));
  if (errors.length) throw new Error(`Abans de fer la web cal arreglar això de la fitxa:\n${errors.map((e) => "  · " + e).join("\n")}`);

  // Es fa en una carpeta a part i, si tot va bé, substitueix l'anterior
  const web = path.join(carpeta, "web"), nova = path.join(carpeta, "web-nova");
  fs.rmSync(nova, { recursive: true, force: true });
  fs.mkdirSync(path.join(nova, "lletres"), { recursive: true });
  try {
    const fotos = await preparaFotos(f, path.join(carpeta, "fotos"), path.join(nova, "fotos"));
    const llegeix = (x) => fs.readFileSync(path.join(__dirname, x), "utf8");
    const cares = LLETRES[f.estil].map(([familia, arxiu, pes]) => {
      fs.copyFileSync(path.join(__dirname, "estils/lletres", arxiu + ".woff2"), path.join(nova, "lletres", arxiu + ".woff2"));
      return `@font-face { font-family: "${familia}"; src: url("lletres/${arxiu}.woff2") format("woff2"); font-weight: ${pes}; font-display: swap; }`;
    }).join("\n");
    const colors = `:root {\n${Object.entries(paleta(f.colors)).map(([k, v]) => `  --${k}: ${v};`).join("\n")}\n}`;
    const css = [cares, colors, llegeix("estils/comu.css"), llegeix(`estils/${f.estil}.css`)].join("\n\n"), js = llegeix("estils/web.js");
    const versio = crypto.createHash("sha1").update(css + js).digest("hex").slice(0, 8);
    const escriu = (on, text) => { const d = path.join(nova, on); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, text); };
    escriu("estil.css", css); escriu("web.js", js);
    escriu("icona.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${f.colors.principal}"/><text x="32" y="45" font-family="Georgia, serif" font-size="38" font-weight="700" text-anchor="middle" fill="${millor(f.colors.principal)}">${esc([...f.nom][0].toUpperCase())}</text></svg>\n`);
    for (const idioma of f.idiomes) {
      const lloc = idioma === f.idiomes[0] ? "" : idioma + "/";
      escriu(lloc + "index.html", pagina(f, idioma, fotos, versio).replace(/^\s*\n/gm, ""));
      escriu(lloc + "legal/index.html", paginaLegal(f, idioma, versio));
    }
    if (f.publicada) {
      escriu("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${f.adrecaWeb}sitemap.xml\n`);
      escriu("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${f.idiomes.map((i) => `  <url><loc>${esc(f.adrecaWeb)}${i === f.idiomes[0] ? "" : i + "/"}</loc></url>`).join("\n")}\n</urlset>\n`);
    }
    fs.rmSync(web, { recursive: true, force: true });
    fs.renameSync(nova, web);
  } finally { fs.rmSync(nova, { recursive: true, force: true }); }
  return web;
}
module.exports = { crear };

if (require.main === module) {
  const nom = path.basename(process.argv[2] || "");
  if (!nom) { console.log("Escriu el nom de la carpeta del client:  node crear.js exemple"); process.exit(1); }
  crear(nom).then(() => console.log(`Fet! La web és a clients/${nom}/web/. Per veure-la:  node veure.js ${nom}`), (e) => { console.log(e.message); process.exit(1); });
}
