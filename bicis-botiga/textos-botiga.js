// =========================================================
// RADI · Textos de la botiga en castellà i anglès (el català és a index.html).
// La resta de textos de la pàgina són a ../bicis/textos.js
// A «frasesBotiga» hi ha els que escriu botiga.js, en els 3 idiomes.
// =========================================================
Object.assign(textos.es, {
  titol: "Radi · Tienda de bicis online, Barcelona",
  franjaB: "Compra online y recógela en el Poblenou", franjaB2: "Pago con tarjeta o Bizum",
  cistella: "Cesta", h1b: "Elige la bici, paga y pasa a buscarla", botoComprar: "Comprar una bici",
  ariaFiltre: "Filtrar las bicis", fTot: "Todas", fNoves: "Nuevas", fUsades: "Segunda mano",
  tPreusB: "Paga el taller y trae la bici",
  c1: "1. Elige y paga", c1t: "Añade a la cesta las bicis y los servicios que quieras. Pagas con tarjeta o Bizum.",
  c2: "2. Di cuándo vienes", c2t: "Eliges el día y la hora. Si has comprado una bici, la tendremos montada y a punto.",
  c3: "3. Pruébala en la tienda", c3t: "Te ajustamos el sillín y das una vuelta. Si no te va bien, te devolvemos el dinero.",
  tancarB: "Cerrar", tCistella: "Tu cesta", buida: "Todavía no hay nada. Elige una bici o un servicio del taller.",
  quan: "¿Cuándo vienes a la tienda?", ariaDia: "Día", ariaHora: "Hora", total: "Total", continuar: "Continuar",
  meves: "Mis compras", enrere: "← Volver a la cesta", enrere2: "← Volver atrás",
  aNom: "¿A nombre de quién?", nomB: "Nombre", telefonB: "Teléfono", aPagament: "Continuar al pago",
  aPagar: "Total a pagar", simulat: "Pago de prueba. No se cobra nada y no hace falta ninguna tarjeta. En una tienda real, esta pantalla sería la de Stripe.",
  bizum: "Paga con Bizum", oTargeta: "o con tarjeta", numTargeta: "Tarjeta de prueba", caducitat: "Caducidad",
  pagat: "Pagado. ¡Hasta pronto!", seguir: "Seguir mirando",
  onEsGuarda: "Compras de prueba. Solo se guardan en este navegador, sin tu nombre ni tu teléfono.", esborrar: "Borrar el historial",
  peuMostraB: "Negocio inventado: es una web de muestra (ejemplo de la tienda online).",
});
Object.assign(textos.en, {
  titol: "Radi · Online bike shop, Barcelona",
  franjaB: "Buy online and pick it up in Poblenou", franjaB2: "Pay by card or Bizum",
  cistella: "Basket", h1b: "Choose your bike, pay and pick it up", botoComprar: "Buy a bike",
  ariaFiltre: "Filter the bikes", fTot: "All", fNoves: "New", fUsades: "Second-hand",
  tPreusB: "Pay for repairs, bring the bike",
  c1: "1. Choose and pay", c1t: "Add the bikes and services you want to your basket. Pay by card or Bizum.",
  c2: "2. Tell us when", c2t: "Choose the day and time. If you've bought a bike, we'll have it built and ready.",
  c3: "3. Try it at the shop", c3t: "We adjust the saddle and you take it for a ride. If it isn't right, we give you your money back.",
  tancarB: "Close", tCistella: "Your basket", buida: "Nothing here yet. Choose a bike or a workshop service.",
  quan: "When are you coming?", ariaDia: "Day", ariaHora: "Time", total: "Total", continuar: "Continue",
  meves: "My purchases", enrere: "← Back to the basket", enrere2: "← Go back",
  aNom: "Who is it for?", nomB: "Name", telefonB: "Phone", aPagament: "Continue to payment",
  aPagar: "Total to pay", simulat: "Test payment. Nothing is charged and you don't need a card. In a real shop, this would be Stripe's screen.",
  bizum: "Pay with Bizum", oTargeta: "or by card", numTargeta: "Test card", caducitat: "Expiry",
  pagat: "Paid. See you soon!", seguir: "Keep browsing",
  onEsGuarda: "Test purchases. They are only saved in this browser, without your name or phone number.", esborrar: "Clear history",
  peuMostraB: "Made-up business: this is a sample website (online shop example).",
});

const frasesBotiga = {
  ca: { afegir: "Afegir a la cistella", afegit: "Afegit ✓", ja: "Ja és a la cistella", talla: "Talla", unica: "Només n'hi ha una", nova: "Nova", usada: "Segona mà",
    treure: (n) => `Treure ${n}`, mes: (n) => `Afegir ${n}`, esborra: "Treure", canvi: (q, n) => `${q} de ${n} a la cistella`, pagar: (e) => `Pagar ${e}`,
    errNom: "Escriu el teu nom.", errTel: "Escriu un telèfon de 9 xifres.", avui: "Avui", dema: "Demà",
    fet: (n, dia, franja, num) => `${n}, t'esperem ${dia}, de ${franja}, al carrer de Pujades, 112. La teva compra és la número ${num}.`, el: "",
    compra: (n) => `Compra ${n}`, pendent: "Per recollir", passada: "Recollida", quan: "Recollida", pagada: "Pagada", repetir: "Tornar a comprar",
    metode: { bizum: "Pagat amb Bizum", targeta: "Pagat amb targeta" }, cap: "Encara no tens cap compra.", segur: "Segur? Torna a prémer" },
  es: { afegir: "Añadir a la cesta", afegit: "Añadido ✓", ja: "Ya está en la cesta", talla: "Talla", unica: "Solo hay una", nova: "Nueva", usada: "Segunda mano",
    treure: (n) => `Quitar ${n}`, mes: (n) => `Añadir ${n}`, esborra: "Quitar", canvi: (q, n) => `${q} de ${n} en la cesta`, pagar: (e) => `Pagar ${e}`,
    errNom: "Escribe tu nombre.", errTel: "Escribe un teléfono de 9 cifras.", avui: "Hoy", dema: "Mañana",
    fet: (n, dia, franja, num) => `${n}, te esperamos ${dia}, de ${franja}, en la calle Pujades, 112. Tu compra es la número ${num}.`, el: "el ",
    compra: (n) => `Compra ${n}`, pendent: "Por recoger", passada: "Recogida", quan: "Recogida", pagada: "Pagada", repetir: "Volver a comprar",
    metode: { bizum: "Pagado con Bizum", targeta: "Pagado con tarjeta" }, cap: "Todavía no tienes ninguna compra.", segur: "¿Seguro? Pulsa otra vez" },
  en: { afegir: "Add to basket", afegit: "Added ✓", ja: "Already in your basket", talla: "Size", unica: "Only one left", nova: "New", usada: "Second-hand",
    treure: (n) => `Remove ${n}`, mes: (n) => `Add ${n}`, esborra: "Remove", canvi: (q, n) => `${q} × ${n} in your basket`, pagar: (e) => `Pay ${e}`,
    errNom: "Write your name.", errTel: "Enter a 9-digit phone number.", avui: "Today", dema: "Tomorrow",
    fet: (n, dia, franja, num) => `${n}, see you ${dia}, ${franja}, at Carrer de Pujades, 112. Your purchase number is ${num}.`, el: "on ",
    compra: (n) => `Purchase ${n}`, pendent: "To collect", passada: "Collected", quan: "Pick-up", pagada: "Paid", repetir: "Buy again",
    metode: { bizum: "Paid with Bizum", targeta: "Paid by card" }, cap: "You don't have any purchases yet.", segur: "Sure? Press again" },
};
