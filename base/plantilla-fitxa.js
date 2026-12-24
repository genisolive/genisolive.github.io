// =====================================================================
// FITXA DEL CLIENT: omple-la i executa  node crear.js NOM-DE-LA-CARPETA
//
// · Un text en diversos idiomes s'escriu així:  { ca: "Hola", es: "Hola", en: "Hi" }
//   Si la web només té un idioma, n'hi ha prou amb "Hola".
// · El que no tinguis, deixa-ho buit ("" o []): aquella part no surt a la web.
// · Les fotos van a la carpeta fotos/. Aquí només n'escrius el nom: "portada.jpg"
// =====================================================================
module.exports = {
  // ----- El negoci -----
  nom: "NOM DEL NEGOCI",
  pla: "completa",               // "basica" (1 idioma, sense carta ni formulari) o "completa"
  idiomes: ["ca"],               // "ca", "es", "en". El primer és el principal
  tipus: "LocalBusiness",        // Per a Google: Restaurant, CafeOrCoffeeShop, Bakery, HairSalon, Store...

  // ----- L'aspecte -----
  estil: "modern",               // "modern", "classic" o "barri"
  colors: { principal: "#1f4d3a", fons: "#fbf8f2" },

  // ----- Els textos -----
  eslogan: "",                   // la frase gran de la portada
  descripcio: "",                // una o dues frases: surt a Google i en compartir l'enllaç
  portada: { foto: "", alt: "" },// alt = què es veu a la foto, per a qui no la pot veure
  sobre: { titol: "", text: "", foto: "", alt: "" },
  destacats: [                   // 2 o 3 coses que el fan especial
    // { titol: "", text: "" },
  ],

  // ----- Contacte -----
  telefon: "",                   // "93 000 00 00"
  whatsapp: "",                  // "600 000 000" (només si en té)
  correu: "",
  instagram: "",                 // només el nom: "elnegoci"
  adreca: { carrer: "", cp: "", poblacio: "", indicacions: "" },

  // ----- Horari ----- ("tancat", "9:00-14:00" o "9:00-14:00, 17:00-20:30")
  horari: {
    dilluns: "tancat", dimarts: "", dimecres: "", dijous: "",
    divendres: "", dissabte: "", diumenge: "tancat",
  },
  festius: ["25-12", "26-12", "01-01", "06-01"],  // dia-mes que tanquen cada any
  vacances: [                    // dies seguits que tanquen
    // { de: "2027-08-01", a: "2027-08-15" },
  ],

  // ----- Només a la Web Completa -----
  carta: {
    titol: "",                   // si és buit: "Carta". Per a una perruqueria: "Serveis i preus"
    nota: "",                    // p. ex. "Preus amb IVA inclòs"
    grups: [
      // { nom: "Entrants", productes: [
      //   { nom: "Croquetes", detall: "De rostit, 6 unitats", preu: 7.5, conte: "gluten, llet, ou" },
      // ] },
    ],
  },
  galeria: [                     // { foto: "sala.jpg", alt: "La sala amb llum natural" }
  ],
  ressenyes: [                   // només ressenyes de veritat, copiades tal com són i amb permís
    // { text: "", nom: "Laura M." },
  ],
  formulari: {
    tipus: "",                   // "taula", "cita", "encarrec", "missatge" o "" (sense formulari)
    envia: "whatsapp",           // "whatsapp" o "correu"
    clau: "",                    // si és per correu: la clau de Web3Forms del client
  },

  // ----- Avís legal (obligatori per publicar) -----
  legal: { titular: "", nif: "", adreca: "", correu: "" },

  // ----- Publicar -----
  adrecaWeb: "",                 // "https://elnegoci.cat/" (quan la tinguis)
  publicada: false,              // true quan el client l'aprova: fins llavors Google no la mostra
  mostra: false,                 // true si el negoci és inventat
  signatura: true,               // "Web feta per Genís Olivé" al peu (false si el client no ho vol)
};
