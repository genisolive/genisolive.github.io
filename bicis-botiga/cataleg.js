// =========================================================
// RADI · CATÀLEG: l'únic fitxer que cal tocar per canviar
// un producte, un preu, un horari de recollida, el preu de
// l'enviament o un festiu.
// =========================================================

// preu: en cèntims (59000 = 590 €)
// grup: "nova", "usada" (només n'hi ha una) o "servei"
// talles: si en té, el client n'ha de triar una
const CATALEG = [
  { id: "ciutat", grup: "nova", preu: 59000, foto: "../bicis/fotos/bici-ciutat.webp", talles: ["S", "M", "L"],
    ca: ["Radi Ciutat", "Urbana · 8 velocitats"], es: ["Radi Ciutat", "Urbana · 8 velocidades"], en: ["Radi Ciutat", "City · 8 speeds"] },
  { id: "rapida", grup: "nova", preu: 48000, foto: "../bicis/fotos/bici-rapida.webp", talles: ["S", "M", "L"],
    ca: ["Radi Ràpida", "Una sola marxa · lleugera"], es: ["Radi Ràpida", "Una sola marcha · ligera"], en: ["Radi Ràpida", "Single speed · lightweight"] },
  { id: "electrica", grup: "nova", preu: 169000, foto: "../bicis/fotos/bici-electrica.webp", talles: ["M", "L"],
    ca: ["Radi Elèctrica", "Motor central · 70 km"], es: ["Radi Eléctrica", "Motor central · 70 km"], en: ["Radi Electric", "Mid-drive motor · 70 km"] },
  { id: "vintage", grup: "usada", preu: 32000, foto: "fotos/vintage.webp",
    ca: ["Clàssica blanca", "Talla M · seient de cuir"], es: ["Clásica blanca", "Talla M · sillín de cuero"], en: ["White classic", "Size M · leather saddle"] },
  { id: "plata", grup: "usada", preu: 38000, foto: "fotos/plata.webp",
    ca: ["Carretera platejada", "Talla L · revisada"], es: ["Carretera plateada", "Talla L · revisada"], en: ["Silver road bike", "Size L · fully checked"] },
  { id: "llum", grup: "usada", preu: 21000, foto: "fotos/llum.webp",
    ca: ["Passeig gris", "Talla S · per a cada dia"], es: ["Paseo gris", "Talla S · para el día a día"], en: ["Grey cruiser", "Size S · for every day"] },
  { id: "punxada", grup: "servei", preu: 1200,
    ca: ["Punxada", "Canvi de cambra i revisió de la roda. Al moment."], es: ["Pinchazo", "Cambio de cámara y revisión de la rueda. Al momento."], en: ["Puncture", "New inner tube and wheel check. While you wait."] },
  { id: "revisio", grup: "servei", preu: 3900,
    ca: ["Revisió completa", "Frens, canvi, cadena, pressió i cargols. En 24 hores."], es: ["Revisión completa", "Frenos, cambio, cadena, presión y tornillos. En 24 horas."], en: ["Full service", "Brakes, gears, chain, tyre pressure and bolts. Within 24 hours."] },
  { id: "posada", grup: "servei", preu: 5900,
    ca: ["Posada a punt elèctrica", "Revisió completa més bateria i motor."], es: ["Puesta a punto eléctrica", "Revisión completa más batería y motor."], en: ["E-bike tune-up", "Full service plus battery and motor."] },
];

// Franges per recollir: 0 = diumenge (tancat)
const LABORABLE = ["10:00–12:00", "12:00–14:00", "16:00–18:00", "18:00–20:00"];
const FRANGES = { 0: [], 1: LABORABLE, 2: LABORABLE, 3: LABORABLE, 4: LABORABLE, 5: LABORABLE, 6: ["10:00–12:00", "12:00–14:00"] };
const MARGE_HORES = 2;                                       // el mínim per preparar una compra

// Enviament a casa
const ENVIAMENT = {
  preu: 2900,                                                // en cèntims (2900 = 29 €)
  gratisDes: 100000,                                         // gratis a partir de 1.000 € de compra
  dies: [2, 4],                                              // arriba entre 2 i 4 dies laborables després
  senseServei: ["07", "35", "38", "51", "52"],               // codis postals on no enviem: Balears, Canàries, Ceuta i Melilla
};
const FESTIUS = ["12-25", "12-26", "01-01", "01-06"];        // mes-dia

// L'adreça del servidor que cobra amb Stripe (vegeu servidor/README.md). No és secreta.
// Només es fa servir si la pàgina s'obre amb ?prova. Si és buida, el pagament sempre és simulat.
const SERVIDOR = "https://botiga-radi.genisolive-webs.workers.dev";
