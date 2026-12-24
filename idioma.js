// ===== Cambio de idioma: catalán (por defecto), castellano e inglés =====
// Cada texto de la página lleva un atributo data-i18n="clave".
// Aquí está el texto de cada clave en los tres idiomas.
// Para añadir un texto nuevo: ponle data-i18n en el HTML y añade la clave aquí.

// ===== Plazas que quedan de la oferta de lanzamiento =====
// Cuando consigas un cliente, baja este número (3 → 2 → 1 → 0).
// Se cambia solo aquí y sale bien en los 3 idiomas.
const plazas = 3;

const textos = {
  ca: {
    titulo: "Dissenyador web a Barcelona per a comerços · Genís Olivé",
    descripcion: "Disseny de pàgines web a Barcelona per a bars, restaurants i comerços: ràpides, pensades per al mòbil i en català, castellà o anglès. Preu tancat i tracte directe amb mi, sense agència.",
    saltar: "Salta al contingut",
    // --- Menú ---
    menuProyectos: "Projectes",
    menuSobre: "Sobre mi",
    menuComo: "Com treballo",
    menuPrecios: "Preus",
    menuFaq: "Dubtes",
    menuContacto: "Contacte",
    pideWeb: "Demana la teva web",
    // --- Portada ---
    insignia: "Disseny web a Barcelona",
    h1: "Webs professionals<br>per al teu negoci",
    subtitulo: "Ràpides, pensades per al mòbil i en català, castellà o anglès (o en tots tres). Perquè els teus clients sàpiguen on ets, quan obres i com trucar-te.",
    verProyectos: "Veure projectes",
    hablemos: "Parlem-ne",
    // --- Projectes ---
    proyectosTitulo: "Projectes. <span class='gris'>Webs que pots provar.</span>",
    proyectosSub: "Prova-les al teu mòbil o ordinador. Són negocis inventats, fets per ensenyar-te què puc fer per al teu.",
    muestra: "Projecte de mostra",
    cafeTexto: "Cafeteria de barri a Gràcia. Carta amb pestanyes, reserva de taula, 3 idiomes i un horari que et diu si és obert ara.",
    restTexto: "Restaurant de cuina catalana a Sant Gervasi. Carta i menús, reserva de taula, 3 idiomes i un horari que et diu si és obert ara.",
    verWeb: "Veure la demo →",
    perruTexto: "Perruqueria i barberia a Granollers. Serveis i preus, l'equip, cita per WhatsApp i un horari que et diu si és obert ara.",
    burgerTexto: "Hamburgueseria de barri a Llefià, Badalona. Carta amb filtre sense gluten i al·lèrgens, reserva per WhatsApp, per emportar i un horari que et diu si és obert ara.",
    flamaTexto: "Rostisseria amb botiga en línia. Carrito, dia i hora de recollida, pagament de prova i historial de comandes, en 3 idiomes.",
    // --- Sobre mi + per què jo ---
    sobreTitulo: "Hola, soc en Genís.",
    sobreTexto: "Tinc 17 anys, visc a Barcelona i faig webs per a petits negocis. Si el teu local és a prop, passo a conèixer-te i t'ensenyo les demos al mòbil, en persona.",
    porque1Titulo: "Tracte directe",
    porque1Texto: "Parles sempre amb mi, sense intermediaris. Et responc en menys de 24 hores.",
    porque2Titulo: "Pensada per al mòbil",
    porque2Texto: "Els teus clients et busquen des del mòbil. La teva web tindrà botons per trucar, reservar i saber com arribar-hi.",
    porque3Titulo: "Preu tancat",
    porque3Texto: "Saps què pagues des del principi. Sense quotes sorpresa.",
    porque4Titulo: "En el teu idioma",
    porque4Texto: "Català, castellà o anglès. Amb la Web Completa, tots tres, perquè t'entenguin els veïns i els turistes.",
    cifra1: "<strong>300 €</strong><span>la Web Bàsica, pagament únic</span>",
    cifra2: "<strong>7–10 dies</strong><span>i ja tens la teva web</span>",
    cifra3: "<strong>0 €</strong><span>d'allotjament</span>",
    cifra4: "<strong>1 persona</strong><span>que t'atén: jo</span>",
    fraseClientes: "Una web no és per a quedar bé. És perquè qui et troba al mòbil acabi sent client teu: que et truqui, et reservi taula o entri per la porta.",
    ctaProyectos: "Vull una web així →",
    ctaComo: "Comencem? La primera xerrada és gratis →",
    // --- Com treballo ---
    comoTitulo: "De la primera xerrada a la web publicada.",
    paso1Titulo: "Xerrada gratis",
    paso1Texto: "Ens veiem al teu local o en parlem per telèfon. M'expliques què necessites. Sense compromís.",
    paso2Titulo: "Proposta i preu",
    paso2Texto: "Et dic què inclou la teva web, el preu tancat i quan estarà llesta.",
    paso3Titulo: "Disseny amb els teus canvis",
    paso3Texto: "T'ensenyo la primera versió i l'ajustem junts fins que t'agradi.",
    paso4Titulo: "Web publicada",
    paso4Texto: "La poso a internet, comprovo que carregui ràpid i la deixo preparada perquè Google la trobi. I t'ensenyo a canviar els textos tu mateix.",
    flujoResumen: "Veure el procés complet, dia a dia",
    flujoCabecera: "<span>Quan</span><span>Què passa</span><span>Què reps tu</span>",
    f1: "<span>Dia 0</span><span>Xerrada gratis (20–30 min) al teu local o per telèfon. M'expliques el teu negoci i què vols aconseguir.</span><span>Idees concretes per a la teva web, sense compromís.</span>",
    f2: "<span>Dia 1–2</span><span>Proposta per escrit: quines seccions tindrà, preu tancat i data d'entrega.</span><span>Un missatge clar. Sense lletra petita.</span>",
    f3: "<span>Dia 2–3</span><span>Em passes el material: textos, fotos, horari, carta o serveis. Si et falta alguna cosa, t'ajudo.</span><span>Una llista del que necessito.</span>",
    f4: "<span>Dia 3–5</span><span>Primera versió: t'envio un enllaç per veure-la al mòbil, tal com la veuran els teus clients.</span><span>La teva web de prova.</span>",
    f5: "<span>En aprovar-la</span><span>Primer pagament (50 %).</span><span>Confirmació del pagament.</span>",
    f6: "<span>Dia 5–8</span><span>Ajustos: canviem colors, textos i fotos (2 rondes a la Bàsica, 3 a la Completa).</span><span>Cada canvi, visible al mateix enllaç.</span>",
    f7: "<span>Dia 8–9</span><span>Revisió final: provo la web en diversos mòbils, tots els botons i que carregui ràpid.</span><span>Una web sense errors.</span>",
    f8: "<span>Dia 9–10</span><span>Publicació i segon pagament (50 %). La web ja és a internet.</span><span>La teva web en línia i l'accés a tot.</span>",
    f9: "<span>Entrega</span><span>Mini classe (15 min) per canviar textos i preus.</span><span>Una guia curta per no oblidar-ho.</span>",
    f10: "<span>30 dies</span><span>Seguiment: si alguna cosa falla, l'arreglo gratis.</span><span>Tranquil·litat.</span>",
    flujoHerramientas: "Faig servir eines modernes, inclosa la intel·ligència artificial, per treballar més ràpid, i reviso cada detall a mà. La teva web s'allotja en un servei professional, ràpid i segur, sense cost d'allotjament.",
    // --- Garantia ---
    garantiaTitulo: "Treballes sense risc",
    g1: "<strong>Primer la veus, després pagues.</strong> T'ensenyo una primera versió de la teva web. Si no et convenç, no pagues res.",
    g2: "<strong>Canvis inclosos.</strong> Ajustem colors, textos i fotos fins que t'agradi (2 rondes a la Bàsica, 3 a la Completa).",
    g3: "<strong>30 dies d'arranjaments gratis.</strong> Si alguna cosa no funciona com vam acordar, l'arreglo sense cost. Les coses noves (una secció més, un altre disseny) es parlen a part.",
    g4: "<strong>La web és teva.</strong> Et dono accés a tot. No depens de mi.",
    // --- Preus ---
    preciosTitulo: "Preus clars. <span class='gris'>Sense sorpreses.</span>",
    preciosSub: "Pagues un cop i la web és teva. Sense quotes obligatòries. Si vols que m'encarregui jo dels canvis, tens el manteniment per 100 € al mes.",
    precioUnico: "pagament únic",
    p1Etiqueta: "Per començar",
    p1Nombre: "Web Bàsica",
    p1Lista: "<li>Una pàgina amb tot: qui sou, serveis, horari i mapa</li><li>Botons de trucar i «Com arribar-hi»</li><li>Perfecta al mòbil</li><li>En un idioma: el que triïs</li><li>Publicada a internet</li><li>2 rondes de canvis</li>",
    ejBasica: "Exemple de Web Bàsica",
    ejCompleta: "Exemple de Web Completa",
    p2Etiqueta: "La més completa",
    p2Nombre: "Web Completa",
    p2Lista: "<li>Tot el de la Bàsica</li><li>Diverses seccions: carta o catàleg, galeria de fotos, ressenyes</li><li>Formulari de contacte o de reserves</li><li>Fins a 3 idiomes (català, castellà, anglès)</li><li>Preparada per sortir a Google (SEO local)</li><li>3 rondes de canvis en total, en lloc de 2</li>",
    p3Etiqueta: "Opcional",
    p3Nombre: "Manteniment",
    p3Unidad: "al mes",
    p3Lista: "<li>Canvis de preus, horaris, carta o fotos, fins a 10 canvis al mes</li><li>Reviso que tot funcioni</li><li>Sense permanència: ho deixes quan vulguis</li>",
    preciosNota: "El preu te'l dic tancat i per escrit abans de començar. Pagues la meitat quan aproves la primera versió i l'altra meitat a l'entrega, per Bizum o transferència.",
    desDe: "des de",
    p4Etiqueta: "Per vendre per internet",
    p4Nombre: "Botiga en línia",
    ejBotiga: "Exemple de botiga en línia",
    p4Lista: "<li>Tot el de la Completa</li><li>Carrito per triar diversos productes</li><li>Pagament amb targeta o Bizum</li><li>El client tria el dia i l'hora de recollida</li><li>Una pantalla on veus les comandes que entren</li><li>Els diners van directes al teu compte</li>",
    p5Etiqueta: "Si tens una altra idea",
    p5Nombre: "Web a mida",
    p5Cifra: "El preu, segons el projecte <span>tancat abans de començar</span>",
    p5Lista: "<li>M'expliques què t'imagines i ho dissenyem junts des de zero</li><li>Tries l'estil, les seccions i les funcions</li><li>Et dic per escrit què puc fer, el preu i la data d'entrega</li>",
    p5Boton: "Explica'm la teva idea",
    canviTitulo: "Què compta com un canvi?",
    canviLista: "<li><strong>Un canvi</strong> és actualitzar una part de la web que ja existeix: la carta, l'horari, la galeria de fotos o un text. Si m'ho envies tot en un sol missatge, 15 preus de la carta són 1 canvi. L'horari i la carta són 2 canvis.</li><li><strong>Amb el manteniment</strong> tens fins a 10 canvis al mes. M'envies els textos, els preus i les fotos a punt. Els canvis que no fas servir no s'acumulen.</li><li><strong>Una ronda de canvis</strong> és abans de publicar la web: m'envies en una sola llista tot el que vols ajustar i ho faig de cop.</li><li><strong>No compten com a canvi</strong> els errors meus: els arreglo gratis.</li><li><strong>Va a part</strong> tot el que és nou, com una secció, un idioma o un disseny diferent. Et dic el preu abans de fer-ho.</li>",
    ofertaTitulo: "Oferta per als meus 3 primers clients",
    ofertaTexto: "Web Bàsica a <strong>150 €</strong> (en lloc de 300 €), Web Completa a <strong>250 €</strong> (en lloc de 500 €) o Botiga en línia des de <strong>650 €</strong> (en lloc de 700 €), a canvi que em deixis ensenyar la teva web aquí com a exemple.",
    ofertaPlazas: `Queden <strong>${plazas}</strong> places`,
    ofertaBoton: "Vull una plaça",
    noIncluidoTitulo: "Què no hi està inclòs",
    noIncluidoLista: "<li><strong>Domini propi</strong> (elteunegoci.com): es paga a part, uns 10–15 € l'any. Sense domini, la web funciona igual amb una adreça gratuïta.</li><li><strong>Fotos professionals:</strong> faig servir les fotos que em passis (les del mòbil solen servir).</li><li><strong>Comissió dels pagaments:</strong> a la botiga en línia, el servei de pagament (com Stripe) es queda una petita part de cada venda.</li>",
    // --- Ressenyes (amagades fins que hi hagi clients) ---
    resenasTitulo: "Què diuen els meus clients",
    // --- Preguntes freqüents (6: la resta ja es respon a dalt) ---
    faqTitulo: "Dubtes?",
    q1: "Quant triga a estar llesta?",
    r1: "Entre 7 i 10 dies des que tinc tot el material: textos, fotos, horari i dades. Si alguna cosa triga a arribar, la data es mou els mateixos dies.",
    q2: "Necessito comprar un domini?",
    r2: "No és obligatori: la web funciona igual amb una adreça gratuïta. Si en vols una de pròpia (elteunegoci.com), costa uns 10–15 € l'any i t'ajudo a comprar-la al teu nom. Amb domini propi també pots tenir un correu com hola@elteunegoci.com.",
    q3: "Què necessites de mi?",
    r3: "El nom del negoci, l'horari, l'adreça, el telèfon, algunes fotos i la llista de serveis o la carta. Si no tens fotos bones, t'ajudo a fer-les amb el mòbil.",
    q4: "Sortiré a Google?",
    r4: "Preparo la web perquè Google la pugui trobar i entendre, però ningú no pot garantir una posició concreta. Per sortir al mapa, també t'ajudo amb la teva fitxa de Google Business, que és gratuïta.",
    q5: "La web funcionarà si deixo el manteniment?",
    r5: "Sí. La web és teva i continua funcionant igual. Només deixo de fer-te els canvis jo.",
    q6: "Puc afegir més coses més endavant?",
    r6: "Sí: més seccions, reserves en línia o el que necessitis. Et dic el preu tancat abans de fer-ho. Per a les reserves de vegades cal un servei extern amb quota pròpia: t'explico les opcions i tu tries.",
    // --- Contacte ---
    contactoTitulo: "Parlem?",
    contactoTexto: "Deixa'm el teu nom i el teu correu, i et contesto en menys de 24 hores. La primera xerrada és gratis i sense compromís.",
    formNombre: "El teu nom",
    formNegocio: "Nom del negoci (opcional)",
    formTelefono: "Telèfon (opcional)",
    formCorreo: "Correu",
    formMensaje: "Què necessites? (opcional)",
    formPrivacidad: "He llegit la <a href='/avis-legal/#privacitat'>política de privacitat</a> i accepto que facis servir aquestes dades per respondre'm.",
    formEnviar: "Envia",
    formEnviando: "Enviant…",
    formOk: "Gràcies! He rebut el teu missatge. Et contesto en menys de 24 hores.",
    formError: "No s'ha pogut enviar. Torna-ho a provar o escriu-me al correu de sota.",
    formFaltaNombre: "Escriu el teu nom.",
    formFaltaCorreo: "Escriu el teu correu per poder respondre't.",
    formCorreoMal: "Revisa el correu: ha de ser com nom@exemple.com.",
    formFaltaPrivacidad: "Marca la casella de la privacitat per poder enviar-lo.",
    oEscribe: "També em pots escriure a:",
    copiar: "Copia",
    copiado: "Copiat!",
    asuntoCorreo: "Vull una web",
    asuntoFormulario: "Nou missatge des de la web",
    botonFijo: "Parlem",
    pie: "© 2026 Genís Olivé Fernández · Fet a mà (i amb IA)",
    avisLegal: "Avís legal i privacitat",
  },
  es: {
    titulo: "Diseñador web en Barcelona para comercios · Genís Olivé",
    descripcion: "Diseño de páginas web en Barcelona para bares, restaurantes y comercios: rápidas, pensadas para el móvil y en catalán, castellano o inglés. Precio cerrado y trato directo conmigo, sin agencia.",
    saltar: "Saltar al contenido",
    // --- Menú ---
    menuProyectos: "Proyectos",
    menuSobre: "Sobre mí",
    menuComo: "Cómo trabajo",
    menuPrecios: "Precios",
    menuFaq: "Dudas",
    menuContacto: "Contacto",
    pideWeb: "Pide tu web",
    // --- Portada ---
    insignia: "Diseño web en Barcelona",
    h1: "Webs profesionales<br>para tu negocio",
    subtitulo: "Rápidas, pensadas para el móvil y en catalán, castellano o inglés (o en los tres). Para que tus clientes sepan dónde estás, cuándo abres y cómo llamarte.",
    verProyectos: "Ver proyectos",
    hablemos: "Hablemos",
    // --- Proyectos ---
    proyectosTitulo: "Proyectos. <span class='gris'>Webs que puedes probar.</span>",
    proyectosSub: "Pruébalas en tu móvil u ordenador. Son negocios inventados, hechos para enseñarte lo que puedo hacer por el tuyo.",
    muestra: "Proyecto de muestra",
    cafeTexto: "Cafetería de barrio en Gràcia. Carta con pestañas, reserva de mesa, 3 idiomas y un horario que te dice si está abierto ahora.",
    restTexto: "Restaurante de cocina catalana en Sant Gervasi. Carta y menús, reserva de mesa, 3 idiomas y un horario que te dice si está abierto ahora.",
    verWeb: "Ver demo →",
    perruTexto: "Peluquería y barbería en Granollers. Servicios y precios, el equipo, cita por WhatsApp y un horario que te dice si está abierto ahora.",
    burgerTexto: "Hamburguesería de barrio en Llefià, Badalona. Carta con filtro sin gluten y alérgenos, reserva por WhatsApp, para llevar y un horario que te dice si está abierto ahora.",
    flamaTexto: "Rostisería con tienda online. Carrito, día y hora de recogida, pago de prueba e historial de pedidos, en 3 idiomas.",
    // --- Sobre mí + por qué yo ---
    sobreTitulo: "Hola, soy Genís.",
    sobreTexto: "Tengo 17 años, vivo en Barcelona y hago webs para pequeños negocios. Si tu local está cerca, me paso a conocerte y te enseño las demos en el móvil, en persona.",
    porque1Titulo: "Trato directo",
    porque1Texto: "Hablas siempre conmigo, sin intermediarios. Te respondo en menos de 24 horas.",
    porque2Titulo: "Pensada para el móvil",
    porque2Texto: "Tus clientes te buscan desde el móvil. Tu web tendrá botones para llamar, reservar y saber cómo llegar.",
    porque3Titulo: "Precio cerrado",
    porque3Texto: "Sabes lo que pagas desde el principio. Sin cuotas sorpresa.",
    porque4Titulo: "En tu idioma",
    porque4Texto: "Catalán, castellano o inglés. Con la Web Completa, los tres, para que te entiendan los vecinos y los turistas.",
    cifra1: "<strong>300 €</strong><span>la Web Básica, pago único</span>",
    cifra2: "<strong>7–10 días</strong><span>y ya tienes tu web</span>",
    cifra3: "<strong>0 €</strong><span>de alojamiento</span>",
    cifra4: "<strong>1 persona</strong><span>que te atiende: yo</span>",
    fraseClientes: "Una web no es para quedar bien. Es para que quien te encuentra en el móvil acabe siendo tu cliente: que te llame, te reserve mesa o entre por la puerta.",
    ctaProyectos: "Quiero una web así →",
    ctaComo: "¿Empezamos? La primera charla es gratis →",
    // --- Cómo trabajo ---
    comoTitulo: "De la primera charla a la web publicada.",
    paso1Titulo: "Charla gratis",
    paso1Texto: "Nos vemos en tu local o hablamos por teléfono. Me cuentas qué necesitas. Sin compromiso.",
    paso2Titulo: "Propuesta y precio",
    paso2Texto: "Te digo qué incluye tu web, el precio cerrado y cuándo estará lista.",
    paso3Titulo: "Diseño con tus cambios",
    paso3Texto: "Te enseño la primera versión y la ajustamos juntos hasta que te guste.",
    paso4Titulo: "Web publicada",
    paso4Texto: "La pongo en internet, compruebo que cargue rápido y la dejo preparada para que Google la encuentre. Y te enseño a cambiar los textos tú mismo.",
    flujoResumen: "Ver el proceso completo, día a día",
    flujoCabecera: "<span>Cuándo</span><span>Qué pasa</span><span>Qué recibes tú</span>",
    f1: "<span>Día 0</span><span>Charla gratis (20–30 min) en tu local o por teléfono. Me cuentas tu negocio y qué quieres conseguir.</span><span>Ideas concretas para tu web, sin compromiso.</span>",
    f2: "<span>Día 1–2</span><span>Propuesta por escrito: qué secciones tendrá, precio cerrado y fecha de entrega.</span><span>Un mensaje claro. Sin letra pequeña.</span>",
    f3: "<span>Día 2–3</span><span>Me pasas el material: textos, fotos, horario, carta o servicios. Si te falta algo, te ayudo.</span><span>Una lista de lo que necesito.</span>",
    f4: "<span>Día 3–5</span><span>Primera versión: te envío un enlace para verla en tu móvil, como la verán tus clientes.</span><span>Tu web de prueba.</span>",
    f5: "<span>Al aprobarla</span><span>Primer pago (50 %).</span><span>Confirmación del pago.</span>",
    f6: "<span>Día 5–8</span><span>Ajustes: cambiamos colores, textos y fotos (2 rondas en la Básica, 3 en la Completa).</span><span>Cada cambio, visible en el mismo enlace.</span>",
    f7: "<span>Día 8–9</span><span>Revisión final: pruebo la web en varios móviles, todos los botones y que cargue rápido.</span><span>Una web sin errores.</span>",
    f8: "<span>Día 9–10</span><span>Publicación y segundo pago (50 %). La web ya está en internet.</span><span>Tu web en línea y el acceso a todo.</span>",
    f9: "<span>Entrega</span><span>Mini clase (15 min) para cambiar textos y precios.</span><span>Una guía corta para no olvidarlo.</span>",
    f10: "<span>30 días</span><span>Seguimiento: si algo falla, lo arreglo gratis.</span><span>Tranquilidad.</span>",
    flujoHerramientas: "Uso herramientas modernas, incluida la inteligencia artificial, para trabajar más rápido, y reviso cada detalle a mano. Tu web se aloja en un servicio profesional, rápido y seguro, sin coste de alojamiento.",
    // --- Garantía ---
    garantiaTitulo: "Trabajas sin riesgo",
    g1: "<strong>Primero lo ves, después pagas.</strong> Te enseño una primera versión de tu web. Si no te convence, no pagas nada.",
    g2: "<strong>Cambios incluidos.</strong> Ajustamos colores, textos y fotos hasta que te guste (2 rondas en la Básica, 3 en la Completa).",
    g3: "<strong>30 días de arreglos gratis.</strong> Si algo no funciona como acordamos, lo arreglo sin coste. Las cosas nuevas (una sección más, otro diseño) se hablan aparte.",
    g4: "<strong>La web es tuya.</strong> Te doy acceso a todo. No dependes de mí.",
    // --- Precios ---
    preciosTitulo: "Precios claros. <span class='gris'>Sin sorpresas.</span>",
    preciosSub: "Pagas una vez y la web es tuya. Sin cuotas obligatorias. Si quieres que yo me encargue de los cambios, tienes el mantenimiento por 100 € al mes.",
    precioUnico: "pago único",
    p1Etiqueta: "Para empezar",
    p1Nombre: "Web Básica",
    p1Lista: "<li>Una página con todo: quiénes sois, servicios, horario y mapa</li><li>Botones de llamar y «Cómo llegar»</li><li>Perfecta en el móvil</li><li>En un idioma: el que elijas</li><li>Publicada en internet</li><li>2 rondas de cambios</li>",
    ejBasica: "Ejemplo de Web Básica",
    ejCompleta: "Ejemplo de Web Completa",
    p2Etiqueta: "La más completa",
    p2Nombre: "Web Completa",
    p2Lista: "<li>Todo lo de la Básica</li><li>Varias secciones: carta o catálogo, galería de fotos, reseñas</li><li>Formulario de contacto o de reservas</li><li>Hasta 3 idiomas (catalán, castellano, inglés)</li><li>Preparada para salir en Google (SEO local)</li><li>3 rondas de cambios en total, en vez de 2</li>",
    p3Etiqueta: "Opcional",
    p3Nombre: "Mantenimiento",
    p3Unidad: "al mes",
    p3Lista: "<li>Cambios de precios, horarios, carta o fotos, hasta 10 cambios al mes</li><li>Reviso que todo funcione</li><li>Sin permanencia: lo dejas cuando quieras</li>",
    preciosNota: "El precio te lo digo cerrado y por escrito antes de empezar. Pagas la mitad cuando apruebas la primera versión y la otra mitad al entregar, por Bizum o transferencia.",
    desDe: "desde",
    p4Etiqueta: "Para vender por internet",
    p4Nombre: "Tienda online",
    ejBotiga: "Ejemplo de tienda online",
    p4Lista: "<li>Todo lo de la Completa</li><li>Carrito para elegir varios productos</li><li>Pago con tarjeta o Bizum</li><li>El cliente elige el día y la hora de recogida</li><li>Una pantalla donde ves los pedidos que entran</li><li>El dinero va directo a tu cuenta</li>",
    p5Etiqueta: "Si tienes otra idea",
    p5Nombre: "Web a medida",
    p5Cifra: "El precio, según el proyecto <span>cerrado antes de empezar</span>",
    p5Lista: "<li>Me cuentas qué te imaginas y lo diseñamos juntos desde cero</li><li>Eliges el estilo, las secciones y las funciones</li><li>Te digo por escrito qué puedo hacer, el precio y la fecha de entrega</li>",
    p5Boton: "Cuéntame tu idea",
    canviTitulo: "¿Qué cuenta como un cambio?",
    canviLista: "<li><strong>Un cambio</strong> es actualizar una parte de la web que ya existe: la carta, el horario, la galería de fotos o un texto. Si me lo envías todo en un solo mensaje, 15 precios de la carta son 1 cambio. El horario y la carta son 2 cambios.</li><li><strong>Con el mantenimiento</strong> tienes hasta 10 cambios al mes. Me envías los textos, los precios y las fotos listos. Los cambios que no usas no se acumulan.</li><li><strong>Una ronda de cambios</strong> es antes de publicar la web: me envías en una sola lista todo lo que quieres ajustar y lo hago de una vez.</li><li><strong>No cuentan como cambio</strong> los errores míos: los arreglo gratis.</li><li><strong>Va aparte</strong> todo lo que es nuevo, como una sección, un idioma o un diseño distinto. Te digo el precio antes de hacerlo.</li>",
    ofertaTitulo: "Oferta para mis 3 primeros clientes",
    ofertaTexto: "Web Básica a <strong>150 €</strong> (en vez de 300 €), Web Completa a <strong>250 €</strong> (en vez de 500 €) o Tienda online desde <strong>650 €</strong> (en vez de 700 €), a cambio de que me dejes enseñar tu web aquí como ejemplo.",
    ofertaPlazas: `Quedan <strong>${plazas}</strong> plazas`,
    ofertaBoton: "Quiero una plaza",
    noIncluidoTitulo: "Qué no va incluido",
    noIncluidoLista: "<li><strong>Dominio propio</strong> (tunegocio.com): se paga aparte, unos 10–15 € al año. Sin dominio, la web funciona igual con una dirección gratuita.</li><li><strong>Fotos profesionales:</strong> uso las fotos que me pases (las del móvil suelen servir).</li><li><strong>Comisión de los pagos:</strong> en la tienda online, el servicio de pago (como Stripe) se queda una pequeña parte de cada venta.</li>",
    // --- Reseñas (ocultas hasta que haya clientes) ---
    resenasTitulo: "Lo que dicen mis clientes",
    // --- Preguntas frecuentes ---
    faqTitulo: "¿Dudas?",
    q1: "¿Cuánto tarda en estar lista?",
    r1: "Entre 7 y 10 días desde que tengo todo el material: textos, fotos, horario y datos. Si algo tarda en llegar, la fecha se mueve los mismos días.",
    q2: "¿Necesito comprar un dominio?",
    r2: "No es obligatorio: la web funciona igual con una dirección gratuita. Si quieres una propia (tunegocio.com), cuesta unos 10–15 € al año y te ayudo a comprarla a tu nombre. Con dominio propio también puedes tener un correo como hola@tunegocio.com.",
    q3: "¿Qué necesitas de mí?",
    r3: "El nombre del negocio, horario, dirección, teléfono, algunas fotos y la lista de servicios o la carta. Si no tienes fotos buenas, te ayudo a hacerlas con el móvil.",
    q4: "¿Saldré en Google?",
    r4: "Preparo la web para que Google la pueda encontrar y entender, aunque nadie puede garantizar una posición concreta. Para salir en el mapa, te ayudo también con tu ficha de Google Business, que es gratis.",
    q5: "¿La web funcionará si dejo el mantenimiento?",
    r5: "Sí. La web es tuya y sigue funcionando igual. Solo dejo de hacerte yo los cambios.",
    q6: "¿Puedo añadir más cosas más adelante?",
    r6: "Sí: más secciones, reservas online o lo que necesites. Te digo el precio cerrado antes de hacerlo. Para las reservas a veces hace falta un servicio externo con cuota propia: te explico las opciones y tú eliges.",
    // --- Contacto ---
    contactoTitulo: "¿Hablamos?",
    contactoTexto: "Déjame tu nombre y tu correo, y te contesto en menos de 24 horas. La primera charla es gratis y sin compromiso.",
    formNombre: "Tu nombre",
    formNegocio: "Nombre del negocio (opcional)",
    formTelefono: "Teléfono (opcional)",
    formCorreo: "Correo",
    formMensaje: "¿Qué necesitas? (opcional)",
    formPrivacidad: "He leído la <a href='/avis-legal/#es-privacidad'>política de privacidad</a> y acepto que uses estos datos para responderme.",
    formEnviar: "Enviar",
    formEnviando: "Enviando…",
    formOk: "¡Gracias! He recibido tu mensaje. Te contesto en menos de 24 horas.",
    formError: "No se ha podido enviar. Vuelve a intentarlo o escríbeme al correo de abajo.",
    formFaltaNombre: "Escribe tu nombre.",
    formFaltaCorreo: "Escribe tu correo para que pueda responderte.",
    formCorreoMal: "Revisa el correo: debe ser como nombre@ejemplo.com.",
    formFaltaPrivacidad: "Marca la casilla de privacidad para poder enviarlo.",
    oEscribe: "También puedes escribirme a:",
    copiar: "Copiar",
    copiado: "¡Copiado!",
    asuntoCorreo: "Quiero una web",
    asuntoFormulario: "Nuevo mensaje desde la web",
    botonFijo: "Hablemos",
    pie: "© 2026 Genís Olivé Fernández · Hecho a mano (y con IA)",
    avisLegal: "Aviso legal y privacidad",
  },
  en: {
    titulo: "Web designer in Barcelona for local businesses · Genís Olivé",
    descripcion: "Websites for bars, restaurants and shops in Barcelona: fast, built for mobile and in Catalan, Spanish or English. A fixed price, and you deal directly with me, not an agency.",
    saltar: "Skip to content",
    // --- Menu ---
    menuProyectos: "Projects",
    menuSobre: "About me",
    menuComo: "How I work",
    menuPrecios: "Prices",
    menuFaq: "FAQ",
    menuContacto: "Contact",
    pideWeb: "Get your website",
    // --- Hero ---
    insignia: "Web design in Barcelona",
    h1: "Professional websites<br>for your business",
    subtitulo: "Fast, built for phones and in Catalan, Spanish or English (or all three). So your customers know where you are, when you're open and how to call you.",
    verProyectos: "See my work",
    hablemos: "Let's talk",
    // --- Projects ---
    proyectosTitulo: "Projects. <span class='gris'>Try them yourself.</span>",
    proyectosSub: "Try them on your phone or computer. The businesses are made up, to show you what I can do for yours.",
    muestra: "Sample project",
    cafeTexto: "A neighbourhood café in Gràcia. Menu tabs, table booking, 3 languages and opening hours that show if it's open right now.",
    restTexto: "A Catalan restaurant in Sant Gervasi. Menu and set menus, table booking, 3 languages and opening hours that show if it's open right now.",
    verWeb: "View demo →",
    perruTexto: "Hair salon and barber in Granollers. Services and prices, the team, booking by WhatsApp and opening hours that tell you if it's open now.",
    burgerTexto: "A neighbourhood burger bar in Llefià, Badalona. Menu with a gluten-free filter and allergens, booking by WhatsApp, takeaway and opening hours that tell you if it's open now.",
    flamaTexto: "A rotisserie with an online shop. Basket, pick-up day and time, a test payment and order history, in 3 languages.",
    // --- About me + why me ---
    sobreTitulo: "Hi, I'm Genís.",
    sobreTexto: "I'm 17, I live in Barcelona and I build websites for small businesses. If you're nearby, I'll come by to meet you and show you the demos on my phone.",
    porque1Titulo: "You talk to me",
    porque1Texto: "No agency, no middlemen. I reply within 24 hours.",
    porque2Titulo: "Built for phones",
    porque2Texto: "Your customers look you up on their phone. Your website will have buttons to call, book and get directions.",
    porque3Titulo: "Fixed price",
    porque3Texto: "You know the price from day one. No surprise fees.",
    porque4Titulo: "In your language",
    porque4Texto: "Catalan, Spanish or English. With the Complete Website, all three, for locals and tourists alike.",
    cifra1: "<strong>€300</strong><span>for the Basic Website, one-off</span>",
    cifra2: "<strong>7–10 days</strong><span>and your website is ready</span>",
    cifra3: "<strong>€0</strong><span>for hosting</span>",
    cifra4: "<strong>1 person</strong><span>looking after you: me</span>",
    fraseClientes: "A website isn't there to look nice. It's there so that whoever finds you on their phone ends up as your customer: they call, book a table or walk through the door.",
    ctaProyectos: "I want a site like this →",
    ctaComo: "Shall we start? The first chat is free →",
    // --- How I work ---
    comoTitulo: "From the first chat to a live website.",
    paso1Titulo: "Free chat",
    paso1Texto: "We meet at your place or talk on the phone. You tell me what you need. No commitment.",
    paso2Titulo: "Proposal and price",
    paso2Texto: "I tell you what's included, the fixed price and when it'll be ready.",
    paso3Titulo: "Design and changes",
    paso3Texto: "I show you a first version and we adjust it together until you're happy.",
    paso4Titulo: "Website live",
    paso4Texto: "I put it online, check it loads fast and get it ready for Google to find. And I show you how to change the text yourself.",
    flujoResumen: "See the full process, day by day",
    flujoCabecera: "<span>When</span><span>What happens</span><span>What you get</span>",
    f1: "<span>Day 0</span><span>Free chat (20–30 min) at your place or on the phone. You tell me about your business and your goals.</span><span>Clear ideas for your website, no commitment.</span>",
    f2: "<span>Days 1–2</span><span>Written proposal: sections, fixed price and delivery date.</span><span>A clear message. No small print.</span>",
    f3: "<span>Days 2–3</span><span>You send me the content: text, photos, opening hours, menu or services. If anything's missing, I'll help.</span><span>A list of what I need.</span>",
    f4: "<span>Days 3–5</span><span>First version: I send you a link so you can see it on your phone, just like your customers will.</span><span>Your test website.</span>",
    f5: "<span>Once approved</span><span>First payment (50%).</span><span>Payment confirmation.</span>",
    f6: "<span>Days 5–8</span><span>Changes: colours, text and photos (2 rounds for Basic, 3 for Complete).</span><span>Every change on the same link.</span>",
    f7: "<span>Days 8–9</span><span>Final check: I test it on several phones, every button, and make sure it loads fast.</span><span>A website with no errors.</span>",
    f8: "<span>Days 9–10</span><span>Launch and second payment (50%). Your website is online.</span><span>Your live website and access to everything.</span>",
    f9: "<span>Handover</span><span>A short lesson (15 min) on editing text and prices.</span><span>A short guide to keep.</span>",
    f10: "<span>30 days</span><span>Follow-up: if anything breaks, I fix it for free.</span><span>Peace of mind.</span>",
    flujoHerramientas: "I use modern tools, including AI, to work faster, and I check every detail by hand. Your website is hosted on a professional service: fast, secure and free to host.",
    // --- Guarantee ---
    garantiaTitulo: "No risk for you",
    g1: "<strong>See it first, pay later.</strong> I show you a first version of your website. If you don't like it, you pay nothing.",
    g2: "<strong>Changes included.</strong> We adjust colours, text and photos until you're happy (2 rounds for Basic, 3 for Complete).",
    g3: "<strong>30 days of free fixes.</strong> If something doesn't work as agreed, I fix it for free. New things (an extra section, a new design) are priced separately.",
    g4: "<strong>The website is yours.</strong> You get access to everything. You don't depend on me.",
    // --- Prices ---
    preciosTitulo: "Clear prices. <span class='gris'>No surprises.</span>",
    preciosSub: "Pay once and the website is yours. No compulsory fees. If you'd like me to handle changes for you, maintenance is €100 a month.",
    precioUnico: "one-off payment",
    p1Etiqueta: "To get started",
    p1Nombre: "Basic Website",
    p1Lista: "<li>One page with everything: who you are, services, opening hours and map</li><li>Call and “Get directions” buttons</li><li>Works perfectly on phones</li><li>In one language of your choice</li><li>Published online</li><li>2 rounds of changes</li>",
    ejBasica: "Basic Website example",
    ejCompleta: "Complete Website example",
    p2Etiqueta: "Most complete",
    p2Nombre: "Complete Website",
    p2Lista: "<li>Everything in Basic</li><li>Several sections: menu or catalogue, photo gallery, reviews</li><li>Contact or booking form</li><li>Up to 3 languages (Catalan, Spanish, English)</li><li>Set up to show on Google (local SEO)</li><li>3 rounds of changes in total, instead of 2</li>",
    p3Etiqueta: "Optional",
    p3Nombre: "Maintenance",
    p3Unidad: "per month",
    p3Lista: "<li>Updates to prices, hours, menu or photos, up to 10 a month</li><li>I check that everything works</li><li>No contract: stop whenever you like</li>",
    preciosNota: "I give you a fixed price in writing before I start. You pay half when you approve the first version and the rest on delivery, by Bizum or bank transfer.",
    desDe: "from",
    p4Etiqueta: "To sell online",
    p4Nombre: "Online shop",
    ejBotiga: "Online shop example",
    p4Lista: "<li>Everything in Complete</li><li>A basket for several products</li><li>Payment by card or Bizum</li><li>Customers choose the pick-up day and time</li><li>A screen where you see orders come in</li><li>The money goes straight to your account</li>",
    p5Etiqueta: "If you have something else in mind",
    p5Nombre: "Custom website",
    p5Cifra: "Priced by project <span>fixed before we start</span>",
    p5Lista: "<li>You tell me what you have in mind and we design it together from scratch</li><li>You choose the style, sections and features</li><li>I tell you in writing what I can do, the price and the delivery date</li>",
    p5Boton: "Tell me your idea",
    canviTitulo: "What counts as a change?",
    canviLista: "<li><strong>A change</strong> is an update to one existing part of the website: the menu, the opening hours, the photo gallery or a piece of text. If you send it all in one message, 15 menu prices are 1 change. Opening hours plus the menu are 2 changes.</li><li><strong>With maintenance</strong> you get up to 10 changes a month. You send me the text, prices and photos ready to use. Unused changes don't carry over.</li><li><strong>A round of changes</strong> happens before the website goes live: you send me everything you'd like adjusted in a single list and I do it all at once.</li><li><strong>My own mistakes</strong> don't count as changes: I fix them for free.</li><li><strong>Anything new</strong>, such as a section, a language or a different design, is priced separately. I tell you the price first.</li>",
    ofertaTitulo: "Offer for my first 3 clients",
    ofertaTexto: "Basic Website for <strong>€150</strong> (instead of €300), Complete Website for <strong>€250</strong> (instead of €500) or Online Shop from <strong>€650</strong> (instead of €700), in return for letting me show your website here as an example.",
    ofertaPlazas: `<strong>${plazas}</strong> spots left`,
    ofertaBoton: "I want a spot",
    noIncluidoTitulo: "What's not included",
    noIncluidoLista: "<li><strong>Your own domain</strong> (yourbusiness.com): paid separately, about €10–15 a year. Without one, the website works the same on a free address.</li><li><strong>Professional photos:</strong> I use the photos you send me (phone photos are usually fine).</li><li><strong>Payment fees:</strong> with the online shop, the payment service (such as Stripe) keeps a small part of each sale.</li>",
    // --- Reviews (hidden until there are clients) ---
    resenasTitulo: "What my clients say",
    // --- FAQ ---
    faqTitulo: "Questions?",
    q1: "How long does it take?",
    r1: "7 to 10 days from when I have everything: text, photos, opening hours and details. If something arrives late, the date moves by the same number of days.",
    q2: "Do I need to buy a domain?",
    r2: "No: the website works the same on a free address. If you want your own (yourbusiness.com), it costs about €10–15 a year and I'll help you buy it in your name. With your own domain you can also have an email like hello@yourbusiness.com.",
    q3: "What do you need from me?",
    r3: "Your business name, opening hours, address, phone number, a few photos and your list of services or menu. If you don't have good photos, I'll help you take them with your phone.",
    q4: "Will I show up on Google?",
    r4: "I build the website so Google can find and understand it, but nobody can guarantee a specific ranking. To show up on the map, I'll also help you with your free Google Business profile.",
    q5: "Will the website keep working if I stop maintenance?",
    r5: "Yes. The website is yours and keeps working. I just stop making the changes for you.",
    q6: "Can I add more later?",
    r6: "Yes: more sections, online booking or whatever you need. I'll give you a fixed price first. Online booking sometimes needs an outside service with its own fee: I'll explain the options and you choose.",
    // --- Contact ---
    contactoTitulo: "Shall we talk?",
    contactoTexto: "Leave your name and email, and I'll get back to you within 24 hours. The first chat is free, with no commitment.",
    formNombre: "Your name",
    formNegocio: "Business name (optional)",
    formTelefono: "Phone (optional)",
    formCorreo: "Email",
    formMensaje: "What do you need? (optional)",
    formPrivacidad: "I've read the <a href='/avis-legal/#en-privacy'>privacy policy</a> and agree that you use this information to reply to me.",
    formEnviar: "Send",
    formEnviando: "Sending…",
    formOk: "Thanks! I've got your message. I'll reply within 24 hours.",
    formError: "It couldn't be sent. Please try again or email me at the address below.",
    formFaltaNombre: "Please enter your name.",
    formFaltaCorreo: "Please enter your email so I can reply.",
    formCorreoMal: "Please check your email: it should look like name@example.com.",
    formFaltaPrivacidad: "Please tick the privacy box to send it.",
    oEscribe: "Or email me at:",
    copiar: "Copy",
    copiado: "Copied!",
    asuntoCorreo: "I want a website",
    asuntoFormulario: "New message from the website",
    botonFijo: "Let's talk",
    pie: "© 2026 Genís Olivé Fernández · Handmade (with a little AI)",
    avisLegal: "Legal notice and privacy",
  },
};

function cambiarIdioma(idioma) {
  const t = textos[idioma];
  document.documentElement.lang = idioma;
  document.title = t.titulo;
  document.querySelector('meta[name="description"]').content = t.descripcion;

  // Cambia cada texto marcado con data-i18n.
  // Si a un idioma le falta un texto, usamos el catalán (y avisamos en la consola).
  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    const clave = elemento.dataset.i18n;
    let texto = t[clave];
    if (texto === undefined) {
      console.warn(`Falta el texto "${clave}" en ${idioma}`);
      texto = textos.ca[clave] ?? "";
    }
    // Solo usamos innerHTML si el texto lleva etiquetas (<br>, <strong>...)
    if (texto.includes("<")) elemento.innerHTML = texto;
    else elemento.textContent = texto;
  });

  // El asunto del correo, en el idioma elegido
  document.querySelectorAll("[data-correo]").forEach((enlace) => {
    enlace.href = `mailto:${enlace.dataset.correo}?subject=${encodeURIComponent(t.asuntoCorreo)}`;
  });

  // Las 5 demos (el enlace y el móvil de dentro) se abren en el idioma elegido.
  // Antes se quedaban en catalán si la página se traducía sola.
  // Els exemples de la Web Completa (bicis) i de la botiga (bicis-botiga) també s'obren en l'idioma triat.
  // El de la Bàsica és només en català, com el pla (1 idioma).
  document.querySelectorAll('.precio-ejemplo:not([href^="/bicis-basica/"])').forEach((enlace) => {
    enlace.href = `${enlace.getAttribute("href").split("?")[0]}?lang=${idioma}`;
  });

  document.querySelectorAll(".proyectos-grid a.destacado").forEach((enlace) => {
    const demo = enlace.getAttribute("href").split("?")[0];
    // El restaurant té una adreça per idioma (/restaurante/, /restaurante/es/, /restaurante/en/);
    // les altres demos, ?lang=
    const adreca = demo.startsWith("/restaurante/")
      ? (idioma === "ca" ? "/restaurante/" : `/restaurante/${idioma}/`)
      : `${demo}?lang=${idioma}`;
    enlace.href = adreca;
    const iframe = enlace.querySelector("iframe");
    if (!iframe) return;
    iframe.dataset.src = adreca;
    // Si el móvil ya estaba cargado, lo recargamos en el idioma nuevo
    if (iframe.getAttribute("src")) iframe.src = iframe.dataset.src;
  });

  // El aviso legal y el asunto del formulario, en el idioma elegido
  document.querySelectorAll(".enlace-legal").forEach((enlace) => {
    enlace.href = idioma === "ca" ? "/avis-legal/" : `/avis-legal/#${idioma}`;
  });
  const asunto = document.querySelector('.formulario [name="_subject"]');
  if (asunto) asunto.value = t.asuntoFormulario;

  // Marca el botón del idioma activo
  document.querySelectorAll("[data-idioma]").forEach((boton) => {
    boton.setAttribute("aria-pressed", boton.dataset.idioma === idioma);
  });

  // Cambia la dirección de la barra (/, /es/, /en/) sin recargar la página,
  // así si alguien copia el enlace, lo comparte en su idioma
  const ruta = idioma === "ca" ? "/" : `/${idioma}/`;
  if (location.protocol.startsWith("http") && location.pathname !== ruta) {
    history.replaceState(null, "", ruta + location.hash);
  }

  // Recuerda la elección para la próxima visita (si el navegador lo permite)
  try { localStorage.setItem("idioma", idioma); } catch (e) {}
}

// Al hacer clic en CA / ES / EN
document.querySelectorAll("[data-idioma]").forEach((boton) => {
  boton.addEventListener("click", () => cambiarIdioma(boton.dataset.idioma));
});

// Al cargar: cada página ya viene con su idioma (lo pone generar-idiomas.js).
// Solo cambiamos si alguien entra en la portada (catalán) pero la última vez eligió otro.
const idiomaPagina = document.documentElement.lang;
let guardado = null;
try { guardado = localStorage.getItem("idioma"); } catch (e) {}

// Si es la primera visita a la portada, miramos el idioma del móvil/ordenador.
// Así a quien lo tiene en castellano no le sale el traductor de Google
// (que traduce fatal: "Genise", "se debe a las tapas"...).
// Si el navegador incluye el catalán, o es el robot de Google, se queda en catalán.
function idiomaDelNavegador() {
  if (/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) return null;
  const lista = (navigator.languages || [navigator.language || ""]).map((l) => l.toLowerCase());
  if (lista.some((l) => l.startsWith("ca"))) return null;
  const primero = lista[0] || "";
  if (primero.startsWith("es")) return "es";
  if (primero.startsWith("en")) return "en";
  return null;
}

if (idiomaPagina === "ca" && !textos[guardado]) guardado = idiomaDelNavegador();

if (idiomaPagina === "ca" && textos[guardado] && guardado !== "ca") {
  cambiarIdioma(guardado);
} else if (textos[idiomaPagina]) {
  try { localStorage.setItem("idioma", idiomaPagina); } catch (e) {}
}
