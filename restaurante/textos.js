// =====================================================================
// Fonda Ermengol · TOTS els textos, en 3 idiomes: català, castellà i anglès
//
// Com canviar un text:
//   1. Busca'l aquí i canvia'l als 3 idiomes.
//   2. A la Terminal, dins de la carpeta del portafoli:  node restaurante/generar.js
//   3. Es tornen a fer sols index.html, es/index.html, en/index.html i l'avís legal.
//
// {{clau}} a plantilla.html  →  el text d'aquesta clau en cada idioma.
// Els textos que són funcions, (h) => ..., els fa servir script.js mentre la web és oberta.
// =====================================================================

// Preus: 9 → "9 €" (català i castellà) · "€9" (anglès). 2.5 → "2,50 €" · "€2.50"
function preu(n, idioma) {
  const xifra = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return idioma === "en" ? `€${xifra}` : `${xifra.replace(".", ",")} €`;
}

const textos = {
  ca: {
    festius: "Festius tancats: 25 i 26 de desembre, 1 i 6 de gener.",
    ruta: "/restaurante/", locale: "ca_ES",
    titol: "Fonda Ermengol · Cuina catalana de mercat a Sant Gervasi, Barcelona",
    descripcio: "Cuina catalana de mercat des de 1962 a Sant Gervasi, Barcelona. Menú de migdia, menú degustació de l'àvia Roser i reserves per WhatsApp.",
    ogTitol: "Fonda Ermengol · Cuina catalana de mercat des de 1962",
    ogDescripcio: "La fonda de l'àvia Roser, a Sant Gervasi. Menú de migdia, carta de mercat i menú degustació.",
    saltar: "Salta a la carta",
    inici: "Fonda Ermengol, tornar a dalt",
    menuCarta: "La carta", menuMenus: "Menús", menuCasa: "La casa", menuOn: "On som",
    idioma: "Idioma", navSeccions: "Seccions", navAccions: "Accions ràpides",
    reservar: "Reservar", reservarTaula: "Reservar taula",
    sobre: "Cuina catalana de mercat",
    altPortada: "Un suquet de peix a la cassola de fang, servit a taula",
    segell: "SANT GERVASI · BARCELONA · DES DE 1962 ·",
    casaSobre: "Tres generacions", casaTitol: "La cuina de l'àvia Roser",
    casaText: "L'àvia Roser Ermengol va obrir la fonda el 1962 per donar dinar als treballadors del barri. Avui la porta la seva néta, la xef Clara, amb les mateixes receptes de foc lent i producte del Mercat de Galvany, a quatre minuts.",
    parell1Titol: "Arròs negre", parell1Text: "De sípia i gambes, amb arròs de Pals",
    parell2Titol: "Cuina de foc lent", parell2Text: "Fons, sofregits i guisats com els de l'àvia",
    altArros: "Una paella d'arròs negre amb gambes i una llesca de llimona",
    altCuina: "Mans tallant verdures en una post de cuina",
    cartaSobre: "Carta d'hivern · canvia amb el mercat", cartaTitol: "La carta",
    cartaNota: "Pregunteu pels al·lèrgens: us expliquem cada plat. IVA inclòs.",
    menusSobre: "Per dinar o per celebrar", menusTitol: "Menús",
    m1Sobre: "De dimarts a divendres, al migdia", m1Titol: "Menú de migdia",
    m1Text: "Primer, segon i postres que canvien cada dia segons el mercat. Amb pa, aigua o una copa de vi.",
    m2Sobre: "De dimarts a dissabte, dinar i sopar · diumenge, dinar", m2Titol: "Menú de l'àvia Roser",
    m2Text: "Set passos amb els plats de sempre de la casa:",
    m2Maridatge: "Maridatge amb vins del Priorat, l'Empordà i el Penedès: 24 € més.",
    bandaTitol: "Una taula per a vosaltres",
    bandaText: "Dinars de feina, sopars d'aniversari o el diumenge en família. Reserveu i us esperem.",
    altSala: "El menjador de la fonda, amb estovalles blanques, rajoles antigues i quadres a la paret",
    altGuisat: "Un plat de carn guisada amb una copa de vi negre",
    ressenyesTitol: "Què en diuen",
    notaGoogle: "4,7 de 5 a Google · 486 ressenyes",
    res1: "«Els canelons són els de casa la meva àvia. I l'arròs, millor.»",
    res2: "«Servei proper i sense presses. El menú de migdia, una joia a Sant Gervasi.»",
    res3: "«Best Catalan food we had in Barcelona. Book ahead!»",
    resSobre: "Per WhatsApp, en un minut", resTitol: "Reservar taula",
    fDia: "Dia", fHora: "Hora", fPersones: "Persones", fNom: "Nom",
    fNota: "Alguna cosa més? (opcional)", fNotaEx: "Al·lèrgies, una celebració...",
    fEnviar: "Enviar per WhatsApp",
    onSobre: "Sant Gervasi, Barcelona", onTitol: "On som",
    adreca: "A quatre minuts del Mercat de Galvany<br>i de l'estació de FGC Muntaner.",
    dl: "Dilluns", tancat: "Tancat", dtDs: "Dimarts a dissabte", dg: "Diumenge",
    obrirMaps: "Com arribar-hi",
    practic: ["Sala accessible amb cadira de rodes i lavabo adaptat", "Reservat per a grups de fins a 24 persones", "Trones i mig plat per als més petits", "Terrassa de cinc taules, de maig a octubre"],
    mapaText: "El mapa és de Google Maps. Només es carrega si el voleu veure.",
    mapaBoto: "Mostrar el mapa", mapaTitol: "Mapa del Mercat de Galvany, Barcelona",
    peu: "Sant Gervasi, Barcelona · Projecte de mostra, negoci fictici", feta: "Web feta per",
    legal: "Avís legal i privadesa", rutaPortafoli: "/",
    trucar: "Trucar", arribar: "Arribar", carta: "Carta",
    // ----- Textos que fa servir script.js -----
    obertAra: "Ara obert", tancatAra: "Ara tancat",
    finsA: (h) => `fins a les ${h}`,
    obrimA: (h) => `obrim a les ${h}`,
    dema: (h) => `demà obrim a les ${h}`,
    obrimDia: (dia, h) => `obrim ${dia} a les ${h}`,
    menuAvui: (dia) => `El menú d'avui, ${dia}`,
    menuProper: (dia) => `El pròxim menú, ${dia}`,
    plats: { primers: "Primers", segons: "Segons", postres: "Postres" },
    persona: (n) => (n === 1 ? "1 persona" : n === 11 ? "Més de 10" : `${n} persones`),
    missatge: (r) => `Hola! Voldríem reservar taula per a ${r.persones} el ${r.dia} a les ${r.hora}. Nom: ${r.nom}.${r.nota ? " " + r.nota : ""}`,
    errTancat: "Aquest dia som tancats. Trieu-ne un altre.",
    errPassat: "Aquesta data ja ha passat. Trieu-ne una a partir d'avui.",
    errNom: "Escriviu el vostre nom, si us plau.",
    demo: "Web de mostra: en un restaurant real, ara s'obriria",
    demoTrucada: "una trucada",
    demoMissatge: "Web de mostra. En un restaurant real, s'obriria WhatsApp amb aquest missatge:",
    grups: { comencar: "Per començar", mercat: "Del mercat", postres: "Postres", vins: "Vins per copes" },
    // ----- Avís legal -----
    legalTitol: "Avís legal i privadesa · Fonda Ermengol",
    legalTornar: "← Tornar a la Fonda Ermengol",
    legalCos: `
      <h1>Avís legal i privadesa</h1>
      <p class="avis">Aquesta és una <b>web de mostra</b>: la Fonda Ermengol no existeix. El negoci, el telèfon, les ressenyes i les dades d'aquesta pàgina són inventats, per ensenyar com seria la d'un restaurant real.</p>
      <h2>Qui som</h2>
      <ul>
        <li><b>Titular:</b> Fonda Ermengol, SL (empresa fictícia)</li>
        <li><b>NIF:</b> B00000000 (fictici)</li>
        <li><b>Adreça:</b> Sant Gervasi, Barcelona</li>
        <li><b>Telèfon:</b> +34 930 000 000 (fictici)</li>
      </ul>
      <h2>Quines dades guardem</h2>
      <p><b>Cap.</b> El formulari de reserva no s'envia a cap servidor: només prepara un missatge de WhatsApp al vostre mòbil, i sou vosaltres qui decidiu enviar-lo. A partir d'aquí, la conversa és entre vosaltres i el restaurant, i la fem servir només per gestionar la reserva.</p>
      <h2>Galetes</h2>
      <p>Aquesta web no fa servir galetes ni cap eina d'estadístiques. Les lletres són a la mateixa web, no a Google. El mapa de Google Maps només es carrega si premeu «Mostrar el mapa»; llavors Google pot fer servir les seves galetes, segons la <a href="https://policies.google.com/privacy?hl=ca" rel="noopener">política de privadesa de Google</a>.</p>
      <h2>Els vostres drets</h2>
      <p>Podeu demanar quines dades vostres tenim, corregir-les o esborrar-les escrivint-nos pel mateix WhatsApp. Si no us responem, podeu reclamar a l'Agència Espanyola de Protecció de Dades (aepd.es).</p>
      <h2>Fotos</h2>
      <p>Les fotos són d'Unsplash, de llicència lliure.</p>`,
  },

  es: {
    festius: "Cerrado los festivos: 25 y 26 de diciembre, 1 y 6 de enero.",
    ruta: "/restaurante/es/", locale: "es_ES",
    titol: "Fonda Ermengol · Cocina catalana de mercado en Sant Gervasi, Barcelona",
    descripcio: "Cocina catalana de mercado desde 1962 en Sant Gervasi, Barcelona. Menú del día, menú degustación de la abuela Roser y reservas por WhatsApp.",
    ogTitol: "Fonda Ermengol · Cocina catalana de mercado desde 1962",
    ogDescripcio: "La fonda de la abuela Roser, en Sant Gervasi. Menú del día, carta de mercado y menú degustación.",
    saltar: "Saltar a la carta",
    inici: "Fonda Ermengol, volver arriba",
    menuCarta: "La carta", menuMenus: "Menús", menuCasa: "La casa", menuOn: "Dónde estamos",
    idioma: "Idioma", navSeccions: "Secciones", navAccions: "Acciones rápidas",
    reservar: "Reservar", reservarTaula: "Reservar mesa",
    sobre: "Cocina catalana de mercado",
    altPortada: "Un suquet de pescado en cazuela de barro, servido en la mesa",
    segell: "SANT GERVASI · BARCELONA · DESDE 1962 ·",
    casaSobre: "Tres generaciones", casaTitol: "La cocina de la abuela Roser",
    casaText: "La abuela Roser Ermengol abrió la fonda en 1962 para dar de comer a los trabajadores del barrio. Hoy la lleva su nieta, la chef Clara, con las mismas recetas a fuego lento y producto del Mercat de Galvany, a cuatro minutos.",
    parell1Titol: "Arroz negro", parell1Text: "De sepia y gambas, con arroz de Pals",
    parell2Titol: "Cocina a fuego lento", parell2Text: "Fondos, sofritos y guisos como los de la abuela",
    altArros: "Una paella de arroz negro con gambas y una rodaja de limón",
    altCuina: "Manos cortando verduras en una tabla de cocina",
    cartaSobre: "Carta de invierno · cambia con el mercado", cartaTitol: "La carta",
    cartaNota: "Preguntad por los alérgenos: os explicamos cada plato. IVA incluido.",
    menusSobre: "Para comer o para celebrar", menusTitol: "Menús",
    m1Sobre: "De martes a viernes, a mediodía", m1Titol: "Menú del día",
    m1Text: "Primero, segundo y postre que cambian cada día según el mercado. Con pan, agua o una copa de vino.",
    m2Sobre: "De martes a sábado, comida y cena · domingo, comida", m2Titol: "Menú de la abuela Roser",
    m2Text: "Siete pasos con los platos de siempre de la casa:",
    m2Maridatge: "Maridaje con vinos del Priorat, el Empordà y el Penedès: 24 € más.",
    bandaTitol: "Una mesa para vosotros",
    bandaText: "Comidas de trabajo, cenas de cumpleaños o el domingo en familia. Reservad y os esperamos.",
    altSala: "El comedor de la fonda, con manteles blancos, baldosas antiguas y cuadros en la pared",
    altGuisat: "Un plato de carne guisada con una copa de vino tinto",
    ressenyesTitol: "Qué dicen de nosotros",
    notaGoogle: "4,7 de 5 en Google · 486 reseñas",
    res1: "«Los canelones son los de casa de mi abuela. Y el arroz, mejor.»",
    res2: "«Servicio cercano y sin prisas. El menú del día, una joya en Sant Gervasi.»",
    res3: "«Best Catalan food we had in Barcelona. Book ahead!»",
    resSobre: "Por WhatsApp, en un minuto", resTitol: "Reservar mesa",
    fDia: "Día", fHora: "Hora", fPersones: "Personas", fNom: "Nombre",
    fNota: "¿Algo más? (opcional)", fNotaEx: "Alergias, una celebración...",
    fEnviar: "Enviar por WhatsApp",
    onSobre: "Sant Gervasi, Barcelona", onTitol: "Dónde estamos",
    adreca: "A cuatro minutos del Mercat de Galvany<br>y de la estación de FGC Muntaner.",
    dl: "Lunes", tancat: "Cerrado", dtDs: "Martes a sábado", dg: "Domingo",
    obrirMaps: "Cómo llegar",
    practic: ["Sala accesible en silla de ruedas y baño adaptado", "Reservado para grupos de hasta 24 personas", "Tronas y medio plato para los más pequeños", "Terraza de cinco mesas, de mayo a octubre"],
    mapaText: "El mapa es de Google Maps. Solo se carga si lo queréis ver.",
    mapaBoto: "Mostrar el mapa", mapaTitol: "Mapa del Mercat de Galvany, Barcelona",
    peu: "Sant Gervasi, Barcelona · Proyecto de muestra, negocio ficticio", feta: "Web hecha por",
    legal: "Aviso legal y privacidad", rutaPortafoli: "/es/",
    trucar: "Llamar", arribar: "Llegar", carta: "Carta",
    obertAra: "Abierto ahora", tancatAra: "Ahora cerrado",
    finsA: (h) => `hasta las ${h}`,
    obrimA: (h) => `abrimos a las ${h}`,
    dema: (h) => `mañana abrimos a las ${h}`,
    obrimDia: (dia, h) => `abrimos el ${dia} a las ${h}`,
    menuAvui: (dia) => `El menú de hoy, ${dia}`,
    menuProper: (dia) => `El próximo menú, ${dia}`,
    plats: { primers: "Primeros", segons: "Segundos", postres: "Postre" },
    persona: (n) => (n === 1 ? "1 persona" : n === 11 ? "Más de 10" : `${n} personas`),
    missatge: (r) => `¡Hola! Queríamos reservar mesa para ${r.persones} el ${r.dia} a las ${r.hora}. Nombre: ${r.nom}.${r.nota ? " " + r.nota : ""}`,
    errTancat: "Ese día estamos cerrados. Elegid otro.",
    errPassat: "Esa fecha ya ha pasado. Elegid una a partir de hoy.",
    errNom: "Escribid vuestro nombre, por favor.",
    demo: "Web de muestra: en un restaurante real, ahora se abriría",
    demoTrucada: "una llamada",
    demoMissatge: "Web de muestra. En un restaurante real, se abriría WhatsApp con este mensaje:",
    grups: { comencar: "Para empezar", mercat: "Del mercado", postres: "Postres", vins: "Vinos por copas" },
    legalTitol: "Aviso legal y privacidad · Fonda Ermengol",
    legalTornar: "← Volver a la Fonda Ermengol",
    legalCos: `
      <h1>Aviso legal y privacidad</h1>
      <p class="avis">Esta es una <b>web de muestra</b>: la Fonda Ermengol no existe. El negocio, el teléfono, las reseñas y los datos de esta página son inventados, para enseñar cómo sería la de un restaurante real.</p>
      <h2>Quiénes somos</h2>
      <ul>
        <li><b>Titular:</b> Fonda Ermengol, SL (empresa ficticia)</li>
        <li><b>NIF:</b> B00000000 (ficticio)</li>
        <li><b>Dirección:</b> Sant Gervasi, Barcelona</li>
        <li><b>Teléfono:</b> +34 930 000 000 (ficticio)</li>
      </ul>
      <h2>Qué datos guardamos</h2>
      <p><b>Ninguno.</b> El formulario de reserva no se envía a ningún servidor: solo prepara un mensaje de WhatsApp en vuestro móvil, y sois vosotros quienes decidís enviarlo. A partir de ahí, la conversación es entre vosotros y el restaurante, y solo la usamos para gestionar la reserva.</p>
      <h2>Cookies</h2>
      <p>Esta web no usa cookies ni ninguna herramienta de estadísticas. Las letras están en la propia web, no en Google. El mapa de Google Maps solo se carga si pulsáis «Mostrar el mapa»; entonces Google puede usar sus cookies, según la <a href="https://policies.google.com/privacy?hl=es" rel="noopener">política de privacidad de Google</a>.</p>
      <h2>Vuestros derechos</h2>
      <p>Podéis pedir qué datos vuestros tenemos, corregirlos o borrarlos escribiéndonos por el mismo WhatsApp. Si no os respondemos, podéis reclamar a la Agencia Española de Protección de Datos (aepd.es).</p>
      <h2>Fotos</h2>
      <p>Las fotos son de Unsplash, de licencia libre.</p>`,
  },

  en: {
    festius: "Closed on public holidays: 25 and 26 December, 1 and 6 January.",
    ruta: "/restaurante/en/", locale: "en_GB",
    titol: "Fonda Ermengol · Catalan market cooking in Sant Gervasi, Barcelona",
    descripcio: "Catalan market cooking since 1962 in Sant Gervasi, Barcelona. Weekday lunch menu, Grandma Roser's tasting menu and bookings via WhatsApp.",
    ogTitol: "Fonda Ermengol · Catalan market cooking since 1962",
    ogDescripcio: "Grandma Roser's fonda in Sant Gervasi. Lunch menu, market menu and tasting menu.",
    saltar: "Skip to the menu",
    inici: "Fonda Ermengol, back to top",
    menuCarta: "Menu", menuMenus: "Set menus", menuCasa: "Our story", menuOn: "Find us",
    idioma: "Language", navSeccions: "Sections", navAccions: "Quick actions",
    reservar: "Book", reservarTaula: "Book a table",
    sobre: "Catalan market cooking",
    altPortada: "A fish suquet stew in a clay pot, served at the table",
    segell: "SANT GERVASI · BARCELONA · SINCE 1962 ·",
    casaSobre: "Three generations", casaTitol: "Grandma Roser's kitchen",
    casaText: "Grandma Roser Ermengol opened the fonda in 1962 to feed the local workers. Today her granddaughter, chef Clara, runs it with the same slow-cooked recipes and produce from Galvany Market, four minutes away.",
    parell1Titol: "Black rice", parell1Text: "With cuttlefish ink and prawns, made with Pals rice",
    parell2Titol: "Slow cooking", parell2Text: "Stocks, sofregit and stews like grandma's",
    altArros: "A pan of black rice with prawns and a slice of lemon",
    altCuina: "Hands chopping vegetables on a cutting board",
    cartaSobre: "Winter menu · it changes with the market", cartaTitol: "The menu",
    cartaNota: "Ask us about allergens: we'll explain every dish. VAT included.",
    menusSobre: "For lunch or to celebrate", menusTitol: "Set menus",
    m1Sobre: "Tuesday to Friday, lunchtime", m1Titol: "Lunch menu",
    m1Text: "Starter, main and dessert that change every day with the market. With bread, water or a glass of wine.",
    m2Sobre: "Tuesday to Saturday, lunch and dinner · Sunday, lunch", m2Titol: "Grandma Roser's menu",
    m2Text: "Seven courses with the house classics:",
    m2Maridatge: "Wine pairing from Priorat, Empordà and Penedès: €24 more.",
    bandaTitol: "A table for you",
    bandaText: "Business lunches, birthday dinners or Sunday with the family. Book and we'll be waiting.",
    altSala: "The dining room, with white tablecloths, old floor tiles and pictures on the wall",
    altGuisat: "A bowl of slow-cooked stew with a glass of red wine",
    ressenyesTitol: "What guests say",
    notaGoogle: "4.7 out of 5 on Google · 486 reviews",
    res1: "“The cannelloni are just like my grandmother's. And the rice is even better.”",
    res2: "“Warm, unhurried service. The lunch menu is a gem in Sant Gervasi.”",
    res3: "“Best Catalan food we had in Barcelona. Book ahead!”",
    resSobre: "Via WhatsApp, in one minute", resTitol: "Book a table",
    fDia: "Day", fHora: "Time", fPersones: "People", fNom: "Name",
    fNota: "Anything else? (optional)", fNotaEx: "Allergies, a celebration...",
    fEnviar: "Send on WhatsApp",
    onSobre: "Sant Gervasi, Barcelona", onTitol: "Find us",
    adreca: "Four minutes from Galvany Market<br>and Muntaner FGC station.",
    dl: "Monday", tancat: "Closed", dtDs: "Tuesday to Saturday", dg: "Sunday",
    obrirMaps: "Get directions",
    practic: ["Wheelchair-accessible dining room and toilet", "Private room for groups of up to 24", "High chairs and half portions for children", "Five-table terrace, May to October"],
    mapaText: "The map comes from Google Maps. It only loads if you want to see it.",
    mapaBoto: "Show the map", mapaTitol: "Map of Galvany Market, Barcelona",
    peu: "Sant Gervasi, Barcelona · Sample project, fictional business", feta: "Website by",
    legal: "Legal notice and privacy", rutaPortafoli: "/en/",
    trucar: "Call", arribar: "Map", carta: "Menu",
    obertAra: "Open now", tancatAra: "Closed now",
    finsA: (h) => `until ${h}`,
    obrimA: (h) => `we open at ${h}`,
    dema: (h) => `we open tomorrow at ${h}`,
    obrimDia: (dia, h) => `we open on ${dia} at ${h}`,
    menuAvui: (dia) => `Today's menu, ${dia}`,
    menuProper: (dia) => `Next lunch menu, ${dia}`,
    plats: { primers: "Starters", segons: "Mains", postres: "Dessert" },
    persona: (n) => (n === 1 ? "1 person" : n === 11 ? "More than 10" : `${n} people`),
    missatge: (r) => `Hi! We'd like to book a table for ${r.persones} on ${r.dia} at ${r.hora}. Name: ${r.nom}.${r.nota ? " " + r.nota : ""}`,
    errTancat: "We're closed that day. Please pick another.",
    errPassat: "That date has already passed. Please pick today or later.",
    errNom: "Please write your name.",
    demo: "Sample website: in a real restaurant, this would open",
    demoTrucada: "a phone call",
    demoMissatge: "Sample website. In a real restaurant, WhatsApp would open with this message:",
    grups: { comencar: "To start", mercat: "From the market", postres: "Desserts", vins: "Wines by the glass" },
    legalTitol: "Legal notice and privacy · Fonda Ermengol",
    legalTornar: "← Back to Fonda Ermengol",
    legalCos: `
      <h1>Legal notice and privacy</h1>
      <p class="avis">This is a <b>sample website</b>: Fonda Ermengol does not exist. The business, phone number, reviews and details on this page are made up, to show what a real restaurant's page would look like.</p>
      <h2>Who we are</h2>
      <ul>
        <li><b>Owner:</b> Fonda Ermengol, SL (fictional company)</li>
        <li><b>Tax ID:</b> B00000000 (fictional)</li>
        <li><b>Address:</b> Sant Gervasi, Barcelona</li>
        <li><b>Phone:</b> +34 930 000 000 (fictional)</li>
      </ul>
      <h2>What data we keep</h2>
      <p><b>None.</b> The booking form is not sent to any server: it only prepares a WhatsApp message on your phone, and you decide whether to send it. From then on, the conversation is between you and the restaurant, and we only use it to manage your booking.</p>
      <h2>Cookies</h2>
      <p>This website uses no cookies and no analytics. The fonts are served from this website, not from Google. The Google Maps map only loads if you press “Show the map”; Google may then use its own cookies, under <a href="https://policies.google.com/privacy?hl=en" rel="noopener">Google's privacy policy</a>.</p>
      <h2>Your rights</h2>
      <p>You can ask what data of yours we hold, correct it or delete it by writing to us on the same WhatsApp. If we don't reply, you can complain to the Spanish Data Protection Agency (aepd.es).</p>
      <h2>Photos</h2>
      <p>The photos are from Unsplash, under a free licence.</p>`,
  },
};

// ===== La carta =====
// Cada plat: nom (i nota, si en té) en els 3 idiomes [ca, es, en] i el preu en euros.
const carta = {
  comencar: [
    { nom: ["Pa de coca amb tomàquet i pernil", "Pan de coca con tomate y jamón", "Coca bread with tomato and ham"], preu: 9 },
    { nom: ["Croquetes de rostit de l'àvia", "Croquetas de asado de la abuela", "Grandma's roast croquettes"], nota: ["la unitat", "la unidad", "each"], preu: 2.5 },
    { nom: ["Esqueixada de bacallà", "Esqueixada de bacalao", "Salt cod esqueixada salad"], preu: 14 },
    { nom: ["Escalivada amb anxoves de l'Escala", "Escalivada con anchoas de L'Escala", "Escalivada with L'Escala anchovies"], preu: 13 },
  ],
  mercat: [
    { nom: ["Arròs negre de sípia i gambes", "Arroz negro de sepia y gambas", "Black rice with cuttlefish and prawns"], nota: ["arròs de Pals, mínim 2 persones, preu per persona", "arroz de Pals, mínimo 2 personas, precio por persona", "Pals rice, min. 2 people, price per person"], preu: 22 },
    { nom: ["Canelons de rostit amb beixamel de ceps", "Canelones de asado con bechamel de setas", "Roast cannelloni with porcini béchamel"], preu: 16 },
    { nom: ["Suquet de rap i patata", "Suquet de rape y patata", "Monkfish and potato suquet stew"], nota: ["a la cassola de fang", "en cazuela de barro", "in a clay pot"], preu: 26 },
    { nom: ["Fricandó de vedella amb moixernons", "Fricandó de ternera con perrechicos", "Veal fricandó with St George's mushrooms"], preu: 21 },
  ],
  postres: [
    { nom: ["Crema catalana cremada al moment", "Crema catalana quemada al momento", "Crema catalana, caramelised to order"], preu: 7 },
    { nom: ["Mató de Montserrat amb mel i nous", "Requesón de Montserrat con miel y nueces", "Montserrat curd cheese with honey and walnuts"], preu: 6 },
    { nom: ["Menjar blanc", "Menjar blanc", "Menjar blanc"], nota: ["crema freda d'ametlla", "crema fría de almendra", "chilled almond pudding"], preu: 7 },
  ],
  vins: [
    { nom: ["Xarel·lo", "Xarel·lo", "Xarel·lo"], nota: ["blanc · DO Penedès", "blanco · DO Penedès", "white · DO Penedès"], preu: 4.5 },
    { nom: ["Garnatxa blanca", "Garnacha blanca", "White Garnacha"], nota: ["blanc · DO Empordà", "blanco · DO Empordà", "white · DO Empordà"], preu: 5 },
    { nom: ["Garnatxa i carinyena", "Garnacha y cariñena", "Garnacha and Carignan"], nota: ["negre · DO Montsant", "tinto · DO Montsant", "red · DO Montsant"], preu: 5 },
    { nom: ["Negre del Priorat", "Tinto del Priorat", "Priorat red"], nota: ["negre · DOQ Priorat", "tinto · DOQ Priorat", "red · DOQ Priorat"], preu: 7.5 },
  ],
};

// ===== El menú de l'àvia Roser: 7 passos =====
const passos = [
  ["Pa de coca amb tomàquet i oli de les Garrigues", "Pan de coca con tomate y aceite de Les Garrigues", "Coca bread with tomato and Les Garrigues olive oil"],
  ["Croqueta de rostit de l'àvia", "Croqueta de asado de la abuela", "Grandma's roast croquette"],
  ["Esqueixada de bacallà", "Esqueixada de bacalao", "Salt cod esqueixada"],
  ["Canelons de rostit amb beixamel de ceps", "Canelones de asado con bechamel de setas", "Roast cannelloni with porcini béchamel"],
  ["Suquet de rap i patata", "Suquet de rape y patata", "Monkfish and potato suquet"],
  ["Fricandó de vedella amb moixernons", "Fricandó de ternera con perrechicos", "Veal fricandó with St George's mushrooms"],
  ["Crema catalana cremada al moment", "Crema catalana quemada al momento", "Crema catalana, caramelised to order"],
];

// ===== Menú de migdia: un per a cada dia (2 = dimarts ... 5 = divendres) =====
const menusDia = {
  2: {
    primers: [["Escudella de galets", "Escudella de galets", "Catalan broth with pasta shells"], ["Amanida de cigrons amb bacallà", "Ensalada de garbanzos con bacalao", "Chickpea salad with salt cod"]],
    segons: [["Botifarra amb mongetes del ganxet", "Butifarra con judías del ganxet", "Catalan sausage with white beans"], ["Lluç a la planxa amb all i julivert", "Merluza a la plancha con ajo y perejil", "Grilled hake with garlic and parsley"]],
    postres: ["Flam de la casa", "Flan de la casa", "House crème caramel"],
  },
  3: {
    primers: [["Crema de carbassa", "Crema de calabaza", "Pumpkin soup"], ["Espinacs a la catalana", "Espinacas a la catalana", "Catalan-style spinach"]],
    segons: [["Cap-i-pota de l'àvia", "Cap-i-pota de la abuela", "Grandma's cap-i-pota stew"], ["Truita de patates amb amanida", "Tortilla de patatas con ensalada", "Potato omelette with salad"]],
    postres: ["Poma al forn", "Manzana al horno", "Baked apple"],
  },
  4: {
    primers: [["Fideus a la cassola", "Fideos a la cazuela", "Noodles cooked in a clay pot"], ["Escalivada amb formatge de cabra", "Escalivada con queso de cabra", "Escalivada with goat's cheese"]],
    segons: [["Pollastre rostit amb prunes i pinyons", "Pollo asado con ciruelas y piñones", "Roast chicken with prunes and pine nuts"], ["Sardines a la brasa", "Sardinas a la brasa", "Chargrilled sardines"]],
    postres: ["Mató amb mel", "Requesón con miel", "Curd cheese with honey"],
  },
  5: {
    primers: [["Xató amb romesco", "Xató con romesco", "Xató salad with romesco"], ["Arròs caldós de verdures", "Arroz caldoso de verduras", "Brothy vegetable rice"]],
    segons: [["Bacallà a la llauna", "Bacalao a la llauna", "Baked salt cod with paprika"], ["Galta de porc al vi negre", "Carrillera de cerdo al vino tinto", "Pork cheek in red wine"]],
    postres: ["Crema catalana", "Crema catalana", "Crema catalana"],
  },
};
