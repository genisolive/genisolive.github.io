// Repassa la fitxa abans de fer la web. Torna { errors, avisos }.
// Un error atura la creació; un avís només recorda què falta.
const fs = require("fs"), path = require("path");
const { contrast, millor } = require("./colors.js");
const DIES = ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"];

// "9:00-14:00, 17:00-20:30" → [[540, 840], [1020, 1230]]. "tancat" → []. Si és mal escrit → null
function llegirHores(text) {
  const net = String(text ?? "").trim().toLowerCase();
  if (net === "tancat") return [];
  const trams = net.split(",").map((t) => {
    const m = t.trim().match(/^(\d{1,2})[:.](\d{2})\s*[-–]\s*(\d{1,2})[:.](\d{2})$/);
    if (!m) return null;
    const [h1, m1, h2, m2] = m.slice(1).map(Number);
    if (h1 > 23 || h2 > 24 || m1 > 59 || m2 > 59 || (h2 === 24 && m2)) return null;
    const obre = h1 * 60 + m1;
    let tanca = h2 * 60 + m2;
    if (tanca === obre) return null;
    if (tanca < obre) tanca += 1440;            // tanca passada la mitjanit (20:00-02:00)
    return [obre, tanca];
  });
  if (trams.includes(null)) return null;
  for (let i = 1; i < trams.length; i++) if (trams[i][0] < trams[i - 1][1]) return null;  // trams desordenats o encavalcats
  return trams;
}
const xifres = (t) => { const n = String(t).replace(/\D/g, ""); return n.length === 11 && n.startsWith("34") ? n.slice(2) : n; };
const dataBona = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;

function revisar(f, carpeta) {
  const errors = [], avisos = [];
  const completa = f.pla === "completa";
  if (!f.nom || f.nom === "NOM DEL NEGOCI") errors.push("Falta el nom del negoci.");
  if (!["basica", "completa"].includes(f.pla)) errors.push('El pla ha de ser "basica" o "completa".');
  if (!["modern", "classic", "barri"].includes(f.estil)) errors.push('L\'estil ha de ser "modern", "classic" o "barri".');
  const idiomes = Array.isArray(f.idiomes) ? f.idiomes : [];
  if (!idiomes.length || idiomes.some((i) => !["ca", "es", "en"].includes(i)) || new Set(idiomes).size !== idiomes.length) errors.push('Els idiomes han de ser "ca", "es" o "en", sense repetir-ne cap.');
  if (f.pla === "basica" && idiomes.length > 1) errors.push("La Web Bàsica té 1 idioma. Deixa'n només un o canvia el pla a \"completa\".");
  for (const c of ["principal", "fons"]) if (!/^#[0-9a-f]{6}$/i.test(f.colors?.[c] || "")) errors.push(`El color «${c}» ha de ser com "#1f4d3a".`);

  const fons = f.colors?.fons;
  if (/^#[0-9a-f]{6}$/i.test(fons || "") && contrast(fons, millor(fons)) < 7) errors.push(`El color de fons ${fons} és massa mitjà i el text no es llegiria bé. Tria'n un de més clar o més fosc.`);

  // Textos: que hi siguin tots els idiomes
  const text = (valor, on, obligatori) => {
    if (valor && typeof valor === "object") {
      const falten = idiomes.filter((i) => !String(valor[i] ?? "").trim());
      if (falten.length === idiomes.length) { if (obligatori) errors.push(`Falta: ${on}.`); }
      else if (falten.length) errors.push(`${on}: falta el text en ${falten.join(" i ")}.`);
    } else if (!valor) { if (obligatori) errors.push(`Falta: ${on}.`); }
    else if (idiomes.length > 1) avisos.push(`${on}: només hi ha un text («${String(valor).slice(0, 30)}»). Sortirà igual en els ${idiomes.length} idiomes.`);
  };
  const foto = (nom, on) => {
    if (!nom) return;
    if (nom !== path.basename(nom)) return errors.push(`${on}: escriu només el nom de la foto, sense carpetes.`);
    const lloc = path.join(carpeta, "fotos", nom);
    if (!fs.existsSync(lloc)) errors.push(`${on}: no trobo fotos/${nom}. Mira que el nom sigui igual, també les majúscules.`);
  };
  text(f.eslogan, "la frase de la portada (eslogan)", true);
  text(f.descripcio, "la descripció", true);
  if (!f.portada?.foto) errors.push("Falta la foto de la portada.");
  foto(f.portada?.foto, "Portada"); if (f.portada?.foto) text(f.portada.alt, "la descripció (alt) de la foto de portada", true);
  text(f.sobre?.titol, "el títol de «sobre»"); text(f.sobre?.text, "el text de «sobre»");
  foto(f.sobre?.foto, "Sobre"); if (f.sobre?.foto) text(f.sobre.alt, "la descripció (alt) de la foto de «sobre»", true);
  (f.destacats || []).forEach((d, i) => { text(d.titol, `el títol del destacat ${i + 1}`, true); text(d.text, `el text del destacat ${i + 1}`, true); });

  // Contacte
  if (!f.telefon) avisos.push("No hi ha telèfon: no sortirà el botó de trucar.");
  else if (!/^[6-9]\d{8}$/.test(xifres(f.telefon))) errors.push(`El telèfon «${f.telefon}» no té 9 xifres.`);
  if (f.whatsapp && !/^[6-9]\d{8}$/.test(xifres(f.whatsapp))) errors.push(`El WhatsApp «${f.whatsapp}» no té 9 xifres.`);
  if (/[/@\s]/.test(f.instagram || "")) errors.push('A Instagram, escriu només el nom, sense @ ni enllaç: "elnegoci".');
  if (!f.adreca?.carrer || !f.adreca?.poblacio) errors.push("Falta l'adreça (carrer i població).");
  if (f.adreca?.cp && !/^\d{5}$/.test(f.adreca.cp)) errors.push("El codi postal ha de tenir 5 xifres.");
  text(f.adreca?.indicacions, "les indicacions per arribar-hi");

  // Horari
  for (const dia of DIES) if (!llegirHores(f.horari?.[dia])) errors.push(`L'horari de ${dia} no s'entén: «${f.horari?.[dia] ?? ""}». Exemple: "9:00-14:00, 17:00-20:30" o "tancat".`);
  for (const d of f.festius || []) {
    const m = String(d).match(/^(\d{2})-(\d{2})$/);
    if (!m || !dataBona(`2028-${m[2]}-${m[1]}`)) errors.push(`El festiu «${d}» ha de ser dia-mes, com "25-12".`);
  }
  for (const v of f.vacances || []) if (!dataBona(v.de) || !dataBona(v.a) || v.de > v.a) errors.push(`Les vacances «${v.de} – ${v.a}» han de ser com { de: "2027-08-01", a: "2027-08-15" }.`);

  // Web Completa
  const teCarta = (f.carta?.grups || []).length > 0;
  if (completa) {
    text(f.carta?.titol, "el títol de la carta"); text(f.carta?.nota, "la nota de la carta");
    (f.carta?.grups || []).forEach((g) => {
      text(g.nom, "el nom d'un grup de la carta", true);
      (g.productes || []).forEach((p) => {
        text(p.nom, "el nom d'un producte", true); text(p.detall, `el detall de «${p.nom?.[idiomes[0]] ?? p.nom}»`); text(p.conte, `els al·lèrgens de «${p.nom?.[idiomes[0]] ?? p.nom}»`);
        if (p.preu !== undefined && (typeof p.preu !== "number" || !(p.preu >= 0))) errors.push(`El preu de «${p.nom?.[idiomes[0]] ?? p.nom}» ha de ser un número amb punt: 7.5`);
      });
    });
    (f.galeria || []).forEach((g) => { if (!g.foto) errors.push("Hi ha una foto de la galeria sense nom."); foto(g.foto, "Galeria"); text(g.alt, `la descripció (alt) de ${g.foto}`, true); });
    (f.ressenyes || []).forEach((r) => { if (!r.text || !r.nom) errors.push("Hi ha una ressenya sense text o sense nom."); });
    const form = f.formulari || {};
    if (form.tipus) {
      if (!["taula", "cita", "encarrec", "missatge"].includes(form.tipus)) errors.push('El formulari ha de ser "taula", "cita", "encarrec", "missatge" o "".');
      if (form.envia === "whatsapp") { if (!f.whatsapp) errors.push("El formulari envia per WhatsApp, però no hi ha número de WhatsApp."); }
      else if (form.envia === "correu") { if (!form.clau && !f.mostra) errors.push("El formulari envia per correu: falta la clau de Web3Forms (web3forms.com)."); }
      else errors.push('El formulari s\'ha d\'enviar per "whatsapp" o "correu".');
      if (form.tipus === "cita" && !teCarta) errors.push("Per demanar cita cal omplir la carta: els serveis del formulari surten d'allà.");
    }
  } else if (teCarta || f.galeria?.length || f.ressenyes?.length || f.formulari?.tipus) avisos.push("La Web Bàsica no inclou carta, galeria, ressenyes ni formulari: no sortiran.");

  // Per publicar
  const faltaLegal = ["titular", "nif", "adreca", "correu"].filter((c) => !f.legal?.[c]);
  if (faltaLegal.length && !f.mostra) (f.publicada ? errors : avisos).push(`Avís legal: falta ${faltaLegal.join(", ")}. És obligatori abans de publicar.`);
  if (f.adrecaWeb && !/^https:\/\/[^\s]+\/$/.test(f.adrecaWeb)) errors.push('L\'adreça de la web ha de començar per https:// i acabar amb /.');
  if (!f.adrecaWeb) (f.publicada ? errors : avisos).push("Encara no hi ha adreça de la web (adrecaWeb): cal per publicar-la.");
  if (f.publicada && f.mostra) errors.push("Una web de mostra no pot sortir a Google: deixa «publicada» en false.");
  if (!f.publicada && !f.mostra) avisos.push("La web és en proves: Google no la mostrarà fins que posis publicada: true.");
  return { errors, avisos };
}
module.exports = { revisar, llegirHores, xifres, DIES };
