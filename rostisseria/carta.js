// =========================================================
// CARTA I HORARI: és l'únic fitxer que cal tocar per canviar
// un producte, un preu, una hora o un dia de festa.
// =========================================================

// preu: en cèntims (1450 = 14,50 €)
// grup: "ast" (a l'ast), "plats" (plats cuinats) o "acompanyar"
// al: al·lèrgens (els noms són a textos.js)
const CARTA = [
  { id: "pollastre", preu: 1450, grup: "ast", foto: "pollastre", gran: true, al: [],
    ca: ["Pollastre a l'ast", "Sencer, amb el seu suc. Per a 4"],
    es: ["Pollo a l'ast", "Entero, con su jugo. Para 4"],
    en: ["Roast chicken", "Whole, with its juices. Serves 4"] },
  { id: "patates", preu: 350, grup: "acompanyar", foto: "patates", al: ["lactosi"],
    ca: ["Patates de la casa", "Tallades a mà, ració gran"],
    es: ["Patatas de la casa", "Cortadas a mano, ración grande"],
    en: ["House fries", "Hand-cut, large portion"] },
  { id: "macarrons", preu: 680, grup: "plats", foto: "macarrons", al: ["gluten", "lactosi"],
    ca: ["Macarrons", "Amb sofregit de tres hores"],
    es: ["Macarrones", "Con sofrito de tres horas"],
    en: ["Macaroni", "In a three-hour tomato sauce"] },
  { id: "cuixes", preu: 690, grup: "ast", foto: "cuixes", al: [],
    ca: ["Cuixes rostides", "Dues, amb verdura"],
    es: ["Muslos asados", "Dos, con verdura"],
    en: ["Roast thighs", "Two, with greens"] },
  { id: "arrebossat", preu: 750, grup: "plats", foto: "arrebossat", al: ["gluten", "ou"],
    ca: ["Pollastre arrebossat", "Cruixent, quatre trossos"],
    es: ["Pollo rebozado", "Crujiente, cuatro trozos"],
    en: ["Fried chicken", "Crispy, four pieces"] },
  { id: "lasanya", preu: 780, grup: "plats", foto: "lasanya", al: ["gluten", "lactosi", "ou"],
    ca: ["Lasanya de carn", "Només escalfar i a taula"],
    es: ["Lasaña de carne", "Solo calentar y a la mesa"],
    en: ["Beef lasagne", "Just heat and serve"] },
  { id: "crema", preu: 490, grup: "acompanyar", foto: "crema", al: ["lactosi"],
    ca: ["Crema de carbassa", "Mig litre"],
    es: ["Crema de calabaza", "Medio litro"],
    en: ["Pumpkin soup", "Half a litre"] },
  { id: "amanida", preu: 850, grup: "acompanyar", foto: "amanida", al: ["crustacis", "gluten", "lactosi"],
    ca: ["Amanida de gambes", "Per a dos"],
    es: ["Ensalada de gambas", "Para dos"],
    en: ["Prawn salad", "For two"] },
];

// El menú de la franja taronja (no surt a la graella, però es pot afegir a la comanda)
const MENU = { id: "menu", preu: 2400, foto: "pollastre-mini", al: ["crustacis", "gluten", "lactosi"],
  ca: ["Menú de diumenge", ""], es: ["Menú de domingo", ""], en: ["Sunday menu", ""] };

// 0 = diumenge, 5 = divendres, 6 = dissabte
const DIES_OBERTS = [5, 6, 0];
const HORES = ["12:30", "13:00", "13:30", "14:00", "14:30", "15:00"];
const MARGE_MINUTS = 30;                              // el mínim per preparar una comanda
const FESTIUS = ["12-25", "12-26", "01-01", "01-06"]; // mes-dia
