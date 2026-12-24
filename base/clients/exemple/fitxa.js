// EXEMPLE: un forn inventat, amb la Web Completa en 3 idiomes. Serveix de model per omplir fitxes.
module.exports = {
  nom: "Forn Crosta",
  pla: "completa",
  idiomes: ["ca", "es", "en"],
  tipus: "Bakery",

  estil: "modern",
  colors: { principal: "#2a3f8f", fons: "#f4f3ef" },

  eslogan: { ca: "Pa que cruix fins l'endemà.", es: "Pan que cruje hasta el día siguiente.", en: "Bread that's still crusty tomorrow." },
  descripcio: {
    ca: "Pa de massa mare, croissants i coques fets cada matinada al nostre obrador de Vic.",
    es: "Pan de masa madre, cruasanes y cocas hechos cada madrugada en nuestro obrador de Vic.",
    en: "Sourdough bread, croissants and flatbreads baked before dawn in our own bakehouse in Vic.",
  },
  portada: { foto: "prestatge.jpg", alt: { ca: "Pans rodons acabats de coure en un prestatge", es: "Panes redondos recién horneados en un estante", en: "Freshly baked round loaves on a rack" } },
  sobre: {
    titol: { ca: "Comencem a les tres de la matinada", es: "Empezamos a las tres de la madrugada", en: "We start at three in the morning" },
    text: {
      ca: "La massa del pa de pagès reposa tota la nit. Quan arribem, la formem a mà i la posem al forn perquè sigui a punt a les set.\n\nFem servir farina de blat, d'espelta i de sègol, aigua, sal i la mateixa massa mare des del primer dia.",
      es: "La masa del pan de payés reposa toda la noche. Cuando llegamos, la formamos a mano y la metemos en el horno para que esté lista a las siete.\n\nUsamos harina de trigo, de espelta y de centeno, agua, sal y la misma masa madre desde el primer día.",
      en: "Our farmhouse dough rests overnight. When we get in, we shape it by hand and bake it so it's ready by seven.\n\nWe use wheat, spelt and rye flour, water, salt and the same sourdough starter since day one.",
    },
    foto: "mans-pastant.jpg",
    alt: { ca: "Unes mans pastant massa sobre una taula enfarinada", es: "Unas manos amasando sobre una mesa enharinada", en: "Hands kneading dough on a floured table" },
  },
  destacats: [
    { titol: { ca: "Massa mare", es: "Masa madre", en: "Sourdough" }, text: { ca: "En tots els pans, sense llevat afegit.", es: "En todos los panes, sin levadura añadida.", en: "In every loaf, with no added yeast." } },
    { titol: { ca: "Obrador propi", es: "Obrador propio", en: "Our own bakehouse" }, text: { ca: "Darrere del taulell. El pots veure.", es: "Detrás del mostrador. Se puede ver.", en: "Right behind the counter. Have a look." } },
    { titol: { ca: "Encàrrecs", es: "Encargos", en: "Orders" }, text: { ca: "Demana'l avui i te'l guardem.", es: "Pídelo hoy y te lo guardamos.", en: "Order today and we'll keep it for you." } },
  ],

  telefon: "93 000 00 00",
  whatsapp: "600 000 000",
  correu: "hola@example.com",
  instagram: "",
  adreca: { carrer: "Carrer Inventat, 8", cp: "08500", poblacio: "Vic", indicacions: { ca: "A cinc minuts a peu de la plaça Major.", es: "A cinco minutos a pie de la plaza Mayor.", en: "A five-minute walk from Plaça Major." } },

  horari: {
    dilluns: "tancat", dimarts: "7:00-14:00, 17:00-20:30", dimecres: "7:00-14:00, 17:00-20:30", dijous: "7:00-14:00, 17:00-20:30",
    divendres: "7:00-14:00, 17:00-20:30", dissabte: "7:00-14:30", diumenge: "8:00-14:00",
  },
  festius: ["25-12", "26-12", "01-01", "06-01"],
  vacances: [{ de: "2027-08-09", a: "2027-08-23" }],

  carta: {
    titol: { ca: "Pans i dolços", es: "Panes y dulces", en: "Breads and pastries" },
    nota: { ca: "Preus amb IVA inclòs. Pot haver-hi traces de fruits secs a tots els productes.", es: "Precios con IVA incluido. Puede haber trazas de frutos secos en todos los productos.", en: "Prices include VAT. All products may contain traces of nuts." },
    grups: [
      { nom: { ca: "Pans", es: "Panes", en: "Breads" }, productes: [
        { nom: { ca: "Pa de pagès", es: "Pan de payés", en: "Farmhouse loaf" }, detall: { ca: "Rodó, crosta gruixuda, 1 kg", es: "Redondo, corteza gruesa, 1 kg", en: "Round, thick crust, 1 kg" }, preu: 5.2, conte: { ca: "gluten", es: "gluten", en: "gluten" } },
        { nom: { ca: "Pa d'espelta", es: "Pan de espelta", en: "Spelt loaf" }, detall: { ca: "Suau i una mica dolç, 600 g", es: "Suave y un poco dulce, 600 g", en: "Soft and slightly sweet, 600 g" }, preu: 4.9, conte: { ca: "gluten", es: "gluten", en: "gluten" } },
        { nom: { ca: "Pa de sègol", es: "Pan de centeno", en: "Rye loaf" }, detall: { ca: "Dens, amb llavors, 500 g", es: "Denso, con semillas, 500 g", en: "Dense and seeded, 500 g" }, preu: 4.6, conte: { ca: "gluten, sèsam", es: "gluten, sésamo", en: "gluten, sesame" } },
        { nom: { ca: "Barra", es: "Barra", en: "Baguette" }, detall: { ca: "La de cada dia, 250 g", es: "La de cada día, 250 g", en: "The everyday one, 250 g" }, preu: 1.4, conte: { ca: "gluten", es: "gluten", en: "gluten" } },
      ] },
      { nom: { ca: "Dolços", es: "Dulces", en: "Pastries" }, productes: [
        { nom: { ca: "Croissant de mantega", es: "Cruasán de mantequilla", en: "Butter croissant" }, detall: "", preu: 1.8, conte: { ca: "gluten, llet, ou", es: "gluten, leche, huevo", en: "gluten, milk, egg" } },
        { nom: { ca: "Ensaïmada", es: "Ensaimada", en: "Ensaïmada" }, detall: { ca: "Amb saïm, com toca", es: "Con manteca de cerdo, como debe ser", en: "Mallorcan spiral bun made with lard" }, preu: 2, conte: { ca: "gluten, ou", es: "gluten, huevo", en: "gluten, egg" } },
        { nom: { ca: "Coca de sucre", es: "Coca de azúcar", en: "Sugar flatbread" }, detall: { ca: "Amb anís, per a quatre", es: "Con anís, para cuatro", en: "With aniseed, serves four" }, preu: 7.5, conte: { ca: "gluten", es: "gluten", en: "gluten" } },
      ] },
      { nom: { ca: "Només dissabte", es: "Solo sábado", en: "Saturdays only" }, productes: [
        { nom: { ca: "Coca de recapte", es: "Coca de recapte", en: "Coca de recapte" }, detall: { ca: "Escalivada i arengada, la ració", es: "Escalivada y arenque, la ración", en: "Roast vegetables and herring, per slice" }, preu: 3.5, conte: { ca: "gluten, peix", es: "gluten, pescado", en: "gluten, fish" } },
      ] },
    ],
  },
  galeria: [
    { foto: "pa-pages.jpg", alt: { ca: "Pans rústics al costat d'espigues de blat", es: "Panes rústicos junto a espigas de trigo", en: "Rustic loaves next to ears of wheat" } },
    { foto: "croissants.jpg", alt: { ca: "Croissants daurats", es: "Cruasanes dorados", en: "Golden croissants" } },
    { foto: "pa-tallat.jpg", alt: { ca: "Un pa tallat", es: "Un pan cortado", en: "A sliced loaf" } },
    { foto: "dos-pans.jpg", alt: { ca: "Dos pans sobre una fusta", es: "Dos panes sobre una madera", en: "Two loaves on a wooden board" } },
  ],
  ressenyes: [],                 // un negoci inventat no té ressenyes de veritat
  formulari: { tipus: "encarrec", envia: "whatsapp", clau: "" },

  legal: { titular: "Forn Crosta (inventat)", nif: "", adreca: "Carrer Inventat, 8, 08500 Vic", correu: "hola@example.com" },

  adrecaWeb: "",
  publicada: false,
  mostra: true,
};
