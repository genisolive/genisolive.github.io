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
    descripcion: "Disseny de pàgines web a Barcelona per a negocis locals: ràpides, pensades per al mòbil i amb preu tancat des de 150 €. Tracte directe amb mi, sense agència.",
    menuProyectos: "Projectes",
    menuContacto: "Contacte",
    pideWeb: "Demana la teva web",
    insignia: "Disseny web a Barcelona",
    h1: "Fes que el teu negoci<br>es vegi de lluny",
    subtitulo: "Webs per a comerços de Barcelona, llestes en <span class=\"sin-corte\">7–10 dies</span> i des de 150 €. Perquè els teus clients sàpiguen on ets, quan obres i com trucar-te.",
    barra: "Tens un negoci? Explica'm què necessites",
    hablemos: "Parlem-ne",
    proyectosTitulo: "Projectes. <span class='gris'>Webs que pots provar.</span>",
    cafeTexto: "Una cafeteria de barri a Gràcia que volia que la gent sabés, des del mòbil, si era oberta i què hi havia per menjar. Solució: carta amb pestanyes, reserva de taula per WhatsApp, 3 idiomes i un horari que diu si és obert ara. És un projecte de mostra: prova-la com si fossis un client.",
    restTexto: "Restaurant de cuina catalana a Sant Gervasi, des de 1962. Carta i menús, reserva de taula per WhatsApp, 3 idiomes i un horari que et diu si és obert ara.",
    verWeb: "Veure la demo →",
    tempoTexto: "App web per planificar l'estudi: calendari, agenda del dia, estadístiques i progrés desat al navegador.",
    verApp: "Veure l'app ↗",
    contactoTitulo: "Parlem?",
    contactoTexto: "Escriu-me i et responc el mateix dia. Només cal que em diguis el nom del teu negoci i què t'agradaria tenir. La primera xerrada és gratis i sense compromís.",
    escribeme: "Envia'm un missatge",
    menuComo: "Com treballo",
    queIncluye: "Què inclou",
    tempoEtiqueta: "App web",
    menuPrecios: "Preus",
    // --- Per què jo ---
    porqueTitulo: "Per què jo? <span class='gris'>Perquè parles amb mi, no amb una agència.</span>",
    porqueEdad: "Tinc 17 anys i faig webs modernes per als negocis del meu barri.",
    porque1Titulo: "Parles amb qui fa la teva web",
    porque1Texto: "Res de passar per tres persones fins que algú t'entén. Si tens un dubte, m'escrius a mi i et responc el mateix dia.",
    porque2Titulo: "Pensada per al mòbil",
    porque2Texto: "Els teus clients et busquen des del mòbil. La teva web tindrà botons per trucar, escriure per WhatsApp i reservar.",
    porque3Titulo: "Preu tancat",
    porque3Texto: "Saps què pagues des del principi. Sense quotes mensuals sorpresa.",
    porque4Titulo: "T'aconsello",
    porque4Texto: "Si no saps què posar-hi, t'ajudo: què busquen els teus clients, quines fotos funcionen i què pots treure.",
    // --- Preus ---
    preciosTitulo: "Preus clars. <span class='gris'>Sense sorpreses.</span>",
    preciosSub: "Pagues un cop i la web és teva. Sense quotes obligatòries. Si vols que m'encarregui jo dels canvis, tens el manteniment per 10 € al mes.",
    precioUnico: "pagament únic",
    p1Etiqueta: "Preu de llançament",
    p1Nombre: "Web Bàsica",
    p1Lista: "<li>Una pàgina amb tot: qui sou, serveis, horari i mapa</li><li>Botons de trucar, WhatsApp i «Com arribar-hi»</li><li>Perfecta al mòbil</li><li>Publicada a internet</li><li>2 rondes de canvis</li>",
    p2Etiqueta: "La més completa",
    p2Nombre: "Web Completa",
    p2Lista: "<li>Tot el de la Bàsica</li><li>Diverses seccions: carta o catàleg, galeria de fotos, ressenyes</li><li>Formulari de contacte o de reserves</li><li>Fins a 3 idiomes (català, castellà, anglès)</li><li>Preparada per sortir a Google (SEO local)</li><li>3 rondes de canvis</li>",
    p3Etiqueta: "Opcional",
    p3Nombre: "Manteniment",
    p3Unidad: "al mes",
    p3Lista: "<li>Canvis de preus, horaris, carta o fotos, fins a 10 canvis al mes</li><li>Reviso que tot funcioni</li><li>Sense permanència: ho deixes quan vulguis</li><li>Si no el vols, t'ensenyo a canviar els textos tu mateix</li>",
    preciosNota: "Preus de llançament per als meus primers clients. El preu final depèn del que necessitis i te'l dic tancat abans de començar. Pagues la meitat quan aproves la primera versió i l'altra meitat a l'entrega.",
    noIncluidoTitulo: "Què no hi està inclòs",
    noIncluidoLista: "<li><strong>Domini propi</strong> (elteunegoci.com): es paga a part, uns 10–15 € l'any. Sense domini, la web funciona igual amb una adreça gratuïta.</li><li><strong>Fotos professionals:</strong> faig servir les fotos que em passis (les del mòbil solen servir).</li><li><strong>Botiga en línia amb pagaments:</strong> de moment no l'ofereixo.</li>",
    muestra: "Projecte de mostra",
    // --- Com treballo ---
    comoTitulo: "De la primera xerrada <span class='gris'>a la web publicada.</span>",
    paso1Titulo: "Xerrada gratis",
    paso1Texto: "Ens veiem al teu local o per WhatsApp. M'expliques què necessites. Sense compromís.",
    paso2Titulo: "Proposta i preu",
    paso2Texto: "Et dic què inclou la teva web, el preu tancat i quan estarà llesta.",
    paso3Titulo: "Disseny amb els teus canvis",
    paso3Texto: "T'ensenyo la primera versió i l'ajustem junts fins que t'agradi.",
    paso4Titulo: "Web publicada",
    paso4Texto: "La poso a internet, comprovo que carregui ràpid i la deixo preparada perquè Google la trobi. I t'ensenyo a canviar els textos tu mateix.",
    flujoResumen: "Veure el procés complet, dia a dia",
    flujoCabecera: "<span>Quan</span><span>Què passa</span><span>Què reps tu</span>",
    f1: "<span>Dia 0</span><span>Xerrada gratis (20–30 min) al teu local o per WhatsApp. M'expliques el teu negoci i què vols aconseguir.</span><span>Idees concretes per a la teva web, sense compromís.</span>",
    f2: "<span>Dia 1–2</span><span>Proposta per escrit: quines seccions tindrà, preu tancat i data d'entrega.</span><span>Un missatge clar. Sense lletra petita.</span>",
    f3: "<span>Dia 2–3</span><span>Em passes el material: textos, fotos, horari, carta o serveis. Si et falta alguna cosa, t'ajudo.</span><span>Una llista del que necessito.</span>",
    f4: "<span>Dia 3–5</span><span>Primera versió: t'envio un enllaç per veure-la al mòbil, tal com la veuran els teus clients.</span><span>La teva web de prova. Si no t'agrada, no pagues res.</span>",
    f5: "<span>En aprovar-la</span><span>Primer pagament (50 %).</span><span>Confirmació del pagament.</span>",
    f6: "<span>Dia 5–8</span><span>Ajustos: canviem colors, textos i fotos (2 rondes a la Bàsica, 3 a la Completa).</span><span>Cada canvi, visible al mateix enllaç.</span>",
    f7: "<span>Dia 8–9</span><span>Revisió final: provo la web en diversos mòbils, tots els botons i que carregui ràpid.</span><span>Una web sense errors.</span>",
    f8: "<span>Dia 9–10</span><span>Publicació i segon pagament (50 %). La web ja és a internet.</span><span>La teva web en línia i l'accés a tot.</span>",
    f9: "<span>Entrega</span><span>Mini classe (15 min): t'ensenyo a canviar textos i preus tu mateix.</span><span>Una guia curta per no oblidar-ho.</span>",
    f10: "<span>30 dies</span><span>Seguiment: si alguna cosa falla, l'arreglo gratis.</span><span>Tranquil·litat.</span>",
    flujoInfo: "Durant el projecte t'escric per WhatsApp cada cop que hi ha alguna cosa nova per veure. Mai et quedes sense saber com va la teva web.",
    flujoHerramientas: "Faig servir eines modernes, inclosa la intel·ligència artificial, per treballar més ràpid, i reviso cada detall a mà. La teva web s'allotja a GitHub Pages: ràpida, segura i sense cost d'allotjament.",
    // --- Garantia ---
    garantiaTitulo: "Treballes sense risc",
    g1: "<strong>Primer la veus, després pagues.</strong> T'ensenyo una primera versió de la teva web. Si no et convenç, no pagues res.",
    g2: "<strong>Canvis inclosos.</strong> Ajustem colors, textos i fotos fins que t'agradi (2 rondes a la Bàsica, 3 a la Completa).",
    g3: "<strong>30 dies d'arranjaments gratis.</strong> Si alguna cosa no funciona com vam acordar, l'arreglo sense cost. Les coses noves (una secció més, un altre disseny) es parlen a part.",
    g4: "<strong>La web és teva.</strong> Et dono accés a tot. No depens de mi.",
    // --- Oferta de llançament ---
    ofertaTitulo: "Oferta per als meus 3 primers clients",
    ofertaTexto: "Web Bàsica a <strong>150 €</strong> (en lloc de 200 €) a canvi de dues coses: una ressenya sincera a Google i permís per ensenyar la teva web al meu portafoli.",
    ofertaPlazas: `Queden <strong>${plazas}</strong> places`,
    ofertaBoton: "Vull una plaça",
    // --- Ressenyes (amagades fins que hi hagi clients) ---
    resenasTitulo: "Què diuen els meus clients",
    // --- Sobre mi ---
    sobreTitulo: "Hola, soc el Genís.",
    sobreTexto: "Tinc 17 anys, visc a Barcelona i faig webs per als negocis del meu barri. Cuido cada web com si fos per a un amic. Si tens un negoci a prop, passo a conèixer-te i a fer un cafè.",
    // --- Preguntes freqüents ---
    faqTitulo: "Dubtes? <span class='gris'>Aquí tens les respostes.</span>",
    q1: "Quant triga a estar llesta?",
    r1: "Entre 7 i 10 dies des que em passes els textos i les fotos.",
    q2: "Necessito comprar un domini?",
    r2: "No és obligatori. La teva web pot funcionar gratis amb una adreça gratuïta. Si en vols una de pròpia (elteunegoci.com), costa uns 10–15 € l'any i t'ajudo a comprar-la al teu nom.",
    q3: "Hi ha quotes mensuals?",
    r3: "No. Pagues un cop i la web és teva. El manteniment de 10 €/mes és opcional.",
    q4: "Podré canviar coses després?",
    r4: "Sí. T'ensenyo a canviar textos i preus tu mateix. Si prefereixes que ho faci jo, amb el manteniment ho faig quan m'ho demanis.",
    q5: "Què necessites de mi?",
    r5: "El nom del negoci, l'horari, l'adreça, el telèfon, algunes fotos i la llista de serveis o la carta. Si no tens fotos bones, t'ajudo a fer-les amb el mòbil.",
    q6: "Com es paga?",
    r6: "La meitat quan aproves la primera versió i l'altra meitat a l'entrega. Per Bizum o transferència.",
    q7: "I si no m'agrada?",
    r7: "Primer veus una versió de prova. Si no et convenç, no pagues res.",
    q8: "Es veurà bé al mòbil?",
    r8: "Sí. Dissenyo primer per al mòbil, que és des d'on et busquen els teus clients.",
    q9: "Sortiré a Google?",
    r9: "Preparo la web perquè Google la pugui trobar i entendre, però ningú no pot garantir una posició concreta. Per sortir al mapa, també t'ajudo amb la teva fitxa de Google Business, que és gratuïta.",
    whatsapp: "Escriu-me per WhatsApp",
    q10: "La web funcionarà si deixo el manteniment?",
    r10: "Sí. La web és teva i continua funcionant igual. Només deixo de fer-te els canvis jo.",
    q11: "Puc tenir un correu propi (hola@elteunegoci.com)?",
    r11: "Sí, si tens domini propi. Va a part del preu de la web (sol costar pocs euros al mes) i t'ajudo a configurar-lo.",
    q12: "Puc afegir més seccions més endavant?",
    r12: "Sí. Et dic el preu tancat abans de fer-ho, igual que amb la web.",
    q13: "I si necessito reserves en línia?",
    r13: "Es pot fer amb un servei extern de reserves, que de vegades té quota pròpia. T'explico les opcions abans i tu tries.",
    q14: "Quan comencen els 7–10 dies?",
    r14: "Quan tinc tot el material: textos, fotos, horari i dades. Si alguna cosa triga a arribar, la data es mou els mateixos dies.",
    menuSobre: "Sobre mi",
    menuFaq: "Dubtes",
    saltar: "Salta al contingut",
    copiar: "Copia",
    copiado: "Copiat!",
    asuntoCorreo: "Vull una web",
    pie: "© 2026 Genís Olivé Fernández · Fet a mà (i amb IA)",
    proximosTexto: "Properament: perruqueria i botiga local.",
    cifra1: "<strong>150 €</strong><span>per començar</span>",
    cifra2: "<strong>7–10 dies</strong><span>fins que és a internet</span>",
    cifra3: "<strong>0 €</strong><span>d'allotjament</span>",
    cifra4: "<strong>1 persona</strong><span>que t'atén: jo</span>",
    fraseClientes: "Una web no és per quedar bé. És perquè qui et troba al mòbil acabi sent client teu: que et truqui, et demani hora o entri per la porta.",
    ctaProyectos: "Vull una web així →",
    ctaComo: "Comencem? La primera xerrada és gratis →",
    q15: "Per què necessito una web si ja tinc Instagram?",
    r15: "Instagram és genial per ensenyar el dia a dia, però no surt bé a Google i no tothom en té. La web és el lloc on algú et troba quan et busca: horari, adreça, carta o serveis i un botó per trucar-te. I és teva: no depèn de cap aplicació.",
    q16: "Per què amb tu i no amb una agència?",
    r16: "Perquè parles sempre amb la persona que fa la teva web, tens un preu tancat i petit, i la tens en 10 dies. Tinc 17 anys i ho faig amb moltes ganes: cada web que faig és la meva carta de presentació.",
  },
  es: {
    titulo: "Diseñador web en Barcelona para comercios · Genís Olivé",
    descripcion: "Diseño de páginas web en Barcelona para negocios locales: rápidas, pensadas para el móvil y con precio cerrado desde 150 €. Trato directo conmigo, sin agencia.",
    menuProyectos: "Proyectos",
    menuContacto: "Contacto",
    pideWeb: "Pide tu web",
    insignia: "Diseño web en Barcelona",
    h1: "Haz que tu negocio<br>se vea desde lejos",
    subtitulo: "Webs para comercios de Barcelona, listas en <span class=\"sin-corte\">7–10 días</span> y desde 150 €. Para que tus clientes sepan dónde estás, cuándo abres y cómo llamarte.",
    barra: "¿Tienes un negocio? Cuéntame qué necesitas",
    hablemos: "Hablemos",
    proyectosTitulo: "Proyectos. <span class='gris'>Webs que puedes probar.</span>",
    cafeTexto: "Una cafetería de barrio en Gràcia que quería que la gente supiera, desde el móvil, si estaba abierta y qué había para comer. Solución: carta con pestañas, reserva de mesa por WhatsApp, 3 idiomas y un horario que dice si está abierto ahora. Es un proyecto de muestra: pruébala como si fueras un cliente.",
    restTexto: "Restaurante de cocina catalana en Sant Gervasi, desde 1962. Carta y menús, reserva de mesa por WhatsApp, 3 idiomas y un horario que te dice si está abierto ahora.",
    verWeb: "Ver demo →",
    tempoTexto: "App web para planificar el estudio: calendario, agenda del día, estadísticas y progreso guardado en el navegador.",
    verApp: "Ver la app ↗",
    contactoTitulo: "¿Hablamos?",
    contactoTexto: "Escríbeme y te respondo el mismo día. Solo dime el nombre de tu negocio y qué te gustaría tener. La primera charla es gratis y sin compromiso.",
    escribeme: "Enviar un mensaje",
    menuComo: "Cómo trabajo",
    queIncluye: "Qué incluye",
    tempoEtiqueta: "App web",
    menuPrecios: "Precios",
    // --- Por qué yo ---
    porqueTitulo: "¿Por qué yo? <span class='gris'>Porque hablas conmigo, no con una agencia.</span>",
    porqueEdad: "Tengo 17 años y hago webs modernas para los negocios de mi barrio.",
    porque1Titulo: "Hablas con quien hace tu web",
    porque1Texto: "Nada de pasar por tres personas hasta que alguien te entiende. Si tienes una duda, me escribes a mí y te respondo el mismo día.",
    porque2Titulo: "Pensada para el móvil",
    porque2Texto: "Tus clientes te buscan desde el móvil. Tu web tendrá botones para llamar, escribir por WhatsApp y reservar.",
    porque3Titulo: "Precio cerrado",
    porque3Texto: "Sabes lo que pagas desde el principio. Sin cuotas mensuales sorpresa.",
    porque4Titulo: "Te aconsejo",
    porque4Texto: "Si no sabes qué poner, te ayudo: qué buscan tus clientes, qué fotos funcionan y qué puedes quitar.",
    // --- Precios ---
    preciosTitulo: "Precios claros. <span class='gris'>Sin sorpresas.</span>",
    preciosSub: "Pagas una vez y la web es tuya. Sin cuotas obligatorias. Si quieres que yo me encargue de los cambios, tienes el mantenimiento por 10 € al mes.",
    precioUnico: "pago único",
    p1Etiqueta: "Precio de lanzamiento",
    p1Nombre: "Web Básica",
    p1Lista: "<li>Una página con todo: quiénes sois, servicios, horario y mapa</li><li>Botones de llamar, WhatsApp y «Cómo llegar»</li><li>Perfecta en el móvil</li><li>Publicada en internet</li><li>2 rondas de cambios</li>",
    p2Etiqueta: "La más completa",
    p2Nombre: "Web Completa",
    p2Lista: "<li>Todo lo de la Básica</li><li>Varias secciones: carta o catálogo, galería de fotos, reseñas</li><li>Formulario de contacto o de reservas</li><li>Hasta 3 idiomas (catalán, castellano, inglés)</li><li>Preparada para salir en Google (SEO local)</li><li>3 rondas de cambios</li>",
    p3Etiqueta: "Opcional",
    p3Nombre: "Mantenimiento",
    p3Unidad: "al mes",
    p3Lista: "<li>Cambios de precios, horarios, carta o fotos, hasta 10 cambios al mes</li><li>Reviso que todo funcione</li><li>Sin permanencia: lo dejas cuando quieras</li><li>Si no lo quieres, te enseño a cambiar los textos tú mismo</li>",
    preciosNota: "Precios de lanzamiento para mis primeros clientes. El precio final depende de lo que necesites y te lo digo cerrado antes de empezar. Pagas la mitad cuando apruebas la primera versión y la otra mitad al entregar.",
    noIncluidoTitulo: "Qué no va incluido",
    noIncluidoLista: "<li><strong>Dominio propio</strong> (tunegocio.com): se paga aparte, unos 10–15 € al año. Sin dominio, la web funciona igual con una dirección gratuita.</li><li><strong>Fotos profesionales:</strong> uso las fotos que me pases (las del móvil suelen servir).</li><li><strong>Tienda online con pagos:</strong> de momento no la ofrezco.</li>",
    muestra: "Proyecto de muestra",
    // --- Cómo trabajo ---
    comoTitulo: "De la primera charla <span class='gris'>a la web publicada.</span>",
    paso1Titulo: "Charla gratis",
    paso1Texto: "Nos vemos en tu local o por WhatsApp. Me cuentas qué necesitas. Sin compromiso.",
    paso2Titulo: "Propuesta y precio",
    paso2Texto: "Te digo qué incluye tu web, el precio cerrado y cuándo estará lista.",
    paso3Titulo: "Diseño con tus cambios",
    paso3Texto: "Te enseño la primera versión y la ajustamos juntos hasta que te guste.",
    paso4Titulo: "Web publicada",
    paso4Texto: "La pongo en internet, compruebo que cargue rápido y la dejo preparada para que Google la encuentre. Y te enseño a cambiar los textos tú mismo.",
    flujoResumen: "Ver el proceso completo, día a día",
    flujoCabecera: "<span>Cuándo</span><span>Qué pasa</span><span>Qué recibes tú</span>",
    f1: "<span>Día 0</span><span>Charla gratis (20–30 min) en tu local o por WhatsApp. Me cuentas tu negocio y qué quieres conseguir.</span><span>Ideas concretas para tu web, sin compromiso.</span>",
    f2: "<span>Día 1–2</span><span>Propuesta por escrito: qué secciones tendrá, precio cerrado y fecha de entrega.</span><span>Un mensaje claro. Sin letra pequeña.</span>",
    f3: "<span>Día 2–3</span><span>Me pasas el material: textos, fotos, horario, carta o servicios. Si te falta algo, te ayudo.</span><span>Una lista de lo que necesito.</span>",
    f4: "<span>Día 3–5</span><span>Primera versión: te envío un enlace para verla en tu móvil, como la verán tus clientes.</span><span>Tu web de prueba. Si no te gusta, no pagas nada.</span>",
    f5: "<span>Al aprobarla</span><span>Primer pago (50 %).</span><span>Confirmación del pago.</span>",
    f6: "<span>Día 5–8</span><span>Ajustes: cambiamos colores, textos y fotos (2 rondas en la Básica, 3 en la Completa).</span><span>Cada cambio, visible en el mismo enlace.</span>",
    f7: "<span>Día 8–9</span><span>Revisión final: pruebo la web en varios móviles, todos los botones y que cargue rápido.</span><span>Una web sin errores.</span>",
    f8: "<span>Día 9–10</span><span>Publicación y segundo pago (50 %). La web ya está en internet.</span><span>Tu web en línea y el acceso a todo.</span>",
    f9: "<span>Entrega</span><span>Mini clase (15 min): te enseño a cambiar textos y precios tú mismo.</span><span>Una guía corta para no olvidarlo.</span>",
    f10: "<span>30 días</span><span>Seguimiento: si algo falla, lo arreglo gratis.</span><span>Tranquilidad.</span>",
    flujoInfo: "Durante el proyecto te escribo por WhatsApp cada vez que hay algo nuevo que ver. Nunca te quedas sin saber cómo va tu web.",
    flujoHerramientas: "Uso herramientas modernas, incluida la inteligencia artificial, para trabajar más rápido, y reviso cada detalle a mano. Tu web se aloja en GitHub Pages: rápida, segura y sin coste de alojamiento.",
    // --- Garantía ---
    garantiaTitulo: "Trabajas sin riesgo",
    g1: "<strong>Primero lo ves, después pagas.</strong> Te enseño una primera versión de tu web. Si no te convence, no pagas nada.",
    g2: "<strong>Cambios incluidos.</strong> Ajustamos colores, textos y fotos hasta que te guste (2 rondas en la Básica, 3 en la Completa).",
    g3: "<strong>30 días de arreglos gratis.</strong> Si algo no funciona como acordamos, lo arreglo sin coste. Las cosas nuevas (una sección más, otro diseño) se hablan aparte.",
    g4: "<strong>La web es tuya.</strong> Te doy acceso a todo. No dependes de mí.",
    // --- Oferta de lanzamiento ---
    ofertaTitulo: "Oferta para mis 3 primeros clientes",
    ofertaTexto: "Web Básica a <strong>150 €</strong> (en vez de 200 €) a cambio de dos cosas: una reseña sincera en Google y permiso para enseñar tu web en mi portafolio.",
    ofertaPlazas: `Quedan <strong>${plazas}</strong> plazas`,
    ofertaBoton: "Quiero una plaza",
    // --- Reseñas (ocultas hasta que haya clientes) ---
    resenasTitulo: "Lo que dicen mis clientes",
    // --- Sobre mí ---
    sobreTitulo: "Hola, soy Genís.",
    sobreTexto: "Tengo 17 años, vivo en Barcelona y hago webs para los negocios de mi barrio. Cuido cada web como si fuera para un amigo. Si tienes un negocio cerca, me paso a conocerte y a tomar un café.",
    // --- Preguntas frecuentes ---
    faqTitulo: "¿Dudas? <span class='gris'>Aquí tienes las respuestas.</span>",
    q1: "¿Cuánto tarda en estar lista?",
    r1: "Entre 7 y 10 días desde que me pasas los textos y las fotos.",
    q2: "¿Necesito comprar un dominio?",
    r2: "No es obligatorio. Tu web puede funcionar gratis con una dirección gratuita. Si quieres una propia (tunegocio.com), cuesta unos 10–15 € al año y te ayudo a comprarla a tu nombre.",
    q3: "¿Hay cuotas mensuales?",
    r3: "No. Pagas una vez y la web es tuya. El mantenimiento de 10 €/mes es opcional.",
    q4: "¿Podré cambiar cosas después?",
    r4: "Sí. Te enseño a cambiar textos y precios tú mismo. Si prefieres que lo haga yo, con el mantenimiento lo hago cuando me lo pidas.",
    q5: "¿Qué necesitas de mí?",
    r5: "El nombre del negocio, horario, dirección, teléfono, algunas fotos y la lista de servicios o la carta. Si no tienes fotos buenas, te ayudo a hacerlas con el móvil.",
    q6: "¿Cómo se paga?",
    r6: "La mitad cuando apruebas la primera versión y la otra mitad al entregar. Por Bizum o transferencia.",
    q7: "¿Y si no me gusta?",
    r7: "Primero ves una versión de prueba. Si no te convence, no pagas nada.",
    q8: "¿Se verá bien en el móvil?",
    r8: "Sí. Diseño primero para el móvil, que es desde donde te buscan tus clientes.",
    q9: "¿Saldré en Google?",
    r9: "Preparo la web para que Google la pueda encontrar y entender, aunque nadie puede garantizar una posición concreta. Para salir en el mapa, te ayudo también con tu ficha de Google Business, que es gratis.",
    whatsapp: "Escríbeme por WhatsApp",
    q10: "¿La web funcionará si dejo el mantenimiento?",
    r10: "Sí. La web es tuya y sigue funcionando igual. Solo dejo de hacerte yo los cambios.",
    q11: "¿Puedo tener un correo propio (hola@tunegocio.com)?",
    r11: "Sí, si tienes dominio propio. Va aparte del precio de la web (suele costar pocos euros al mes) y te ayudo a configurarlo.",
    q12: "¿Puedo añadir más secciones más adelante?",
    r12: "Sí. Te digo el precio cerrado antes de hacerlo, igual que con la web.",
    q13: "¿Y si necesito reservas online?",
    r13: "Se puede hacer con un servicio externo de reservas, que a veces tiene cuota propia. Te explico las opciones antes y tú eliges.",
    q14: "¿Cuándo empiezan los 7–10 días?",
    r14: "Cuando tengo todo el material: textos, fotos, horario y datos. Si algo tarda en llegar, la fecha se mueve los mismos días.",
    menuSobre: "Sobre mí",
    menuFaq: "Dudas",
    saltar: "Saltar al contenido",
    copiar: "Copiar",
    copiado: "¡Copiado!",
    asuntoCorreo: "Quiero una web",
    pie: "© 2026 Genís Olivé Fernández · Hecho a mano (y con IA)",
    proximosTexto: "Próximamente: peluquería y tienda local.",
    cifra1: "<strong>150 €</strong><span>para empezar</span>",
    cifra2: "<strong>7–10 días</strong><span>hasta que está en internet</span>",
    cifra3: "<strong>0 €</strong><span>de alojamiento</span>",
    cifra4: "<strong>1 persona</strong><span>que te atiende: yo</span>",
    fraseClientes: "Una web no es para quedar bien. Es para que quien te encuentra en el móvil acabe siendo tu cliente: que te llame, te pida hora o entre por la puerta.",
    ctaProyectos: "Quiero una web así →",
    ctaComo: "¿Empezamos? La primera charla es gratis →",
    q15: "¿Para qué necesito una web si ya tengo Instagram?",
    r15: "Instagram es genial para enseñar el día a día, pero no sale bien en Google y no todo el mundo lo tiene. La web es el sitio donde alguien te encuentra cuando te busca: horario, dirección, carta o servicios y un botón para llamarte. Y es tuya: no depende de ninguna aplicación.",
    q16: "¿Por qué contigo y no con una agencia?",
    r16: "Porque hablas siempre con la persona que hace tu web, tienes un precio cerrado y pequeño, y la tienes en 10 días. Tengo 17 años y lo hago con muchas ganas: cada web que hago es mi carta de presentación.",
  },
  en: {
    titulo: "Web designer in Barcelona for local businesses · Genís Olivé",
    descripcion: "Website design in Barcelona for local businesses: fast, mobile-first and fixed price from €150. You deal directly with me, no agency.",
    menuProyectos: "Projects",
    menuContacto: "Contact",
    pideWeb: "Get your website",
    insignia: "Web design in Barcelona",
    h1: "Make your business<br>visible from afar",
    subtitulo: "Websites for Barcelona businesses, ready in <span class=\"sin-corte\">7–10 days</span> and from €150. So your customers know where you are, when you're open and how to call you.",
    barra: "Have a business? Tell me what you need",
    hablemos: "Let's talk",
    proyectosTitulo: "Projects. <span class='gris'>Websites you can try.</span>",
    cafeTexto: "A neighbourhood café in Gràcia that wanted people to know, from their phone, whether it was open and what there was to eat. The solution: a tabbed menu, table booking via WhatsApp, 3 languages and opening hours that tell you if it's open now. It's a sample project: try it as if you were a customer.",
    restTexto: "Catalan restaurant in Sant Gervasi, since 1962. Menu and set menus, table booking via WhatsApp, 3 languages and opening hours that tell you if it\'s open now.",
    verWeb: "View demo →",
    tempoTexto: "Study-planning web app: calendar, daily agenda, statistics and progress saved in the browser.",
    verApp: "View app ↗",
    contactoTitulo: "Shall we talk?",
    contactoTexto: "Message me and I'll reply the same day. Just tell me your business name and what you'd like to have. The first chat is free, no strings attached.",
    escribeme: "Send me a message",
    menuComo: "How I work",
    queIncluye: "What's included",
    tempoEtiqueta: "Web app",
    menuPrecios: "Prices",
    // --- Why me ---
    porqueTitulo: "Why me? <span class='gris'>Because you talk to me, not an agency.</span>",
    porqueEdad: "I'm 17 and I build modern websites for the businesses in my neighbourhood.",
    porque1Titulo: "You talk to the person building your site",
    porque1Texto: "No being passed around until someone understands you. If you have a question, you message me and I reply the same day.",
    porque2Titulo: "Built for mobile",
    porque2Texto: "Your customers look you up on their phone. Your website will have buttons to call, message on WhatsApp and book.",
    porque3Titulo: "Fixed price",
    porque3Texto: "You know what you'll pay from the start. No surprise monthly fees.",
    porque4Titulo: "I'll advise you",
    porque4Texto: "Not sure what to include? I'll help: what your customers look for, which photos work and what you can leave out.",
    // --- Prices ---
    preciosTitulo: "Clear prices. <span class='gris'>No surprises.</span>",
    preciosSub: "You pay once and the website is yours. No mandatory fees. If you'd like me to handle changes for you, maintenance is €10 a month.",
    precioUnico: "one-off payment",
    p1Etiqueta: "Launch price",
    p1Nombre: "Basic Website",
    p1Lista: "<li>One page with everything: who you are, services, opening hours and map</li><li>Call, WhatsApp and “Get directions” buttons</li><li>Perfect on mobile</li><li>Published online</li><li>2 rounds of changes</li>",
    p2Etiqueta: "Most complete",
    p2Nombre: "Complete Website",
    p2Lista: "<li>Everything in Basic</li><li>Several sections: menu or catalogue, photo gallery, reviews</li><li>Contact or booking form</li><li>Up to 3 languages (Catalan, Spanish, English)</li><li>Ready to show up on Google (local SEO)</li><li>3 rounds of changes</li>",
    p3Etiqueta: "Optional",
    p3Nombre: "Maintenance",
    p3Unidad: "per month",
    p3Lista: "<li>Changes to prices, hours, menu or photos, up to 10 changes a month</li><li>I check that everything works</li><li>No commitment: cancel whenever you like</li><li>If you'd rather not, I'll teach you to change the text yourself</li>",
    preciosNota: "Launch prices for my first clients. The final price depends on what you need, and I'll give you a fixed quote before starting. You pay half when you approve the first version and the other half on delivery.",
    noIncluidoTitulo: "What's not included",
    noIncluidoLista: "<li><strong>Your own domain</strong> (yourbusiness.com): paid separately, about €10–15 a year. Without one, the website works just the same on a free address.</li><li><strong>Professional photos:</strong> I use the photos you send me (phone photos usually work fine).</li><li><strong>Online shop with payments:</strong> not offered for now.</li>",
    muestra: "Sample project",
    // --- How I work ---
    comoTitulo: "From the first chat <span class='gris'>to a live website.</span>",
    paso1Titulo: "Free chat",
    paso1Texto: "We meet at your shop or on WhatsApp. You tell me what you need. No strings attached.",
    paso2Titulo: "Proposal and price",
    paso2Texto: "I tell you what your website includes, the fixed price and when it'll be ready.",
    paso3Titulo: "Design with your changes",
    paso3Texto: "I show you the first version and we tweak it together until you love it.",
    paso4Titulo: "Website live",
    paso4Texto: "I put it online, check it loads fast and get it ready for Google to find. And I teach you to change the text yourself.",
    flujoResumen: "See the full process, day by day",
    flujoCabecera: "<span>When</span><span>What happens</span><span>What you get</span>",
    f1: "<span>Day 0</span><span>Free chat (20–30 min) at your shop or on WhatsApp. You tell me about your business and what you want to achieve.</span><span>Concrete ideas for your website, no strings attached.</span>",
    f2: "<span>Days 1–2</span><span>Written proposal: which sections it'll have, fixed price and delivery date.</span><span>A clear message. No small print.</span>",
    f3: "<span>Days 2–3</span><span>You send me the material: text, photos, opening hours, menu or services. If anything's missing, I'll help.</span><span>A list of what I need.</span>",
    f4: "<span>Days 3–5</span><span>First version: I send you a link to see it on your phone, just as your customers will.</span><span>Your test website. If you don't like it, you pay nothing.</span>",
    f5: "<span>Once approved</span><span>First payment (50%).</span><span>Payment confirmation.</span>",
    f6: "<span>Days 5–8</span><span>Tweaks: we change colours, text and photos (2 rounds for Basic, 3 for Complete).</span><span>Every change, visible on the same link.</span>",
    f7: "<span>Days 8–9</span><span>Final check: I test the website on several phones, every button, and that it loads fast.</span><span>A website with no errors.</span>",
    f8: "<span>Days 9–10</span><span>Launch and second payment (50%). Your website is online.</span><span>Your website live and access to everything.</span>",
    f9: "<span>Delivery</span><span>Mini lesson (15 min): I teach you to change text and prices yourself.</span><span>A short guide so you don't forget.</span>",
    f10: "<span>30 days</span><span>Follow-up: if anything breaks, I fix it for free.</span><span>Peace of mind.</span>",
    flujoInfo: "During the project I message you on WhatsApp whenever there's something new to see. You'll always know how your website is going.",
    flujoHerramientas: "I use modern tools, including artificial intelligence, to work faster, and I check every detail by hand. Your website is hosted on GitHub Pages: fast, secure and with no hosting costs.",
    // --- Guarantee ---
    garantiaTitulo: "Zero risk for you",
    g1: "<strong>See it first, pay later.</strong> I show you a first version of your website. If you're not convinced, you pay nothing.",
    g2: "<strong>Changes included.</strong> We adjust colours, text and photos until you like it (2 rounds for Basic, 3 for Complete).",
    g3: "<strong>30 days of free fixes.</strong> If something doesn't work as we agreed, I fix it at no cost. New things (an extra section, a different design) are agreed separately.",
    g4: "<strong>The website is yours.</strong> I give you access to everything. You don't depend on me.",
    // --- Launch offer ---
    ofertaTitulo: "Offer for my first 3 clients",
    ofertaTexto: "Basic Website for <strong>€150</strong> (instead of €200) in exchange for two things: an honest Google review and permission to show your website in my portfolio.",
    ofertaPlazas: `<strong>${plazas}</strong> spots left`,
    ofertaBoton: "I want a spot",
    // --- Reviews (hidden until there are clients) ---
    resenasTitulo: "What my clients say",
    // --- About me ---
    sobreTitulo: "Hi, I'm Genís.",
    sobreTexto: "I'm 17, I live in Barcelona and I build websites for the businesses in my neighbourhood. I look after every website as if it were for a friend. If your business is nearby, I'll drop by to meet you over a coffee.",
    // --- FAQ ---
    faqTitulo: "Questions? <span class='gris'>Here are the answers.</span>",
    q1: "How long does it take?",
    r1: "Between 7 and 10 days from when you send me the text and photos.",
    q2: "Do I need to buy a domain?",
    r2: "It's not required. Your website can work for free on a free address. If you want your own (yourbusiness.com), it costs about €10–15 a year and I'll help you buy it in your name.",
    q3: "Are there monthly fees?",
    r3: "No. You pay once and the website is yours. Maintenance at €10/month is optional.",
    q4: "Can I change things later?",
    r4: "Yes. I'll teach you to change text and prices yourself. If you'd rather I do it, with maintenance I'll do it whenever you ask.",
    q5: "What do you need from me?",
    r5: "Your business name, opening hours, address, phone number, a few photos and your list of services or menu. If you don't have good photos, I'll help you take them with your phone.",
    q6: "How do I pay?",
    r6: "Half when you approve the first version and the other half on delivery. By Bizum or bank transfer.",
    q7: "What if I don't like it?",
    r7: "First you see a test version. If you're not convinced, you pay nothing.",
    q8: "Will it look good on mobile?",
    r8: "Yes. I design for mobile first, since that's where your customers look you up.",
    q9: "Will I show up on Google?",
    r9: "I build the website so Google can find and understand it, though nobody can guarantee a specific ranking. To show up on the map, I'll also help you with your Google Business profile, which is free.",
    whatsapp: "Message me on WhatsApp",
    q10: "Will the website keep working if I stop maintenance?",
    r10: "Yes. The website is yours and keeps working the same. I just stop making the changes for you.",
    q11: "Can I have my own email (hello@yourbusiness.com)?",
    r11: "Yes, if you have your own domain. It's separate from the website price (usually a few euros a month) and I'll help you set it up.",
    q12: "Can I add more sections later?",
    r12: "Yes. I'll give you a fixed price before doing it, just like the website.",
    q13: "What if I need online bookings?",
    r13: "It can be done with an external booking service, which sometimes has its own fee. I'll explain the options first and you choose.",
    q14: "When do the 7–10 days start?",
    r14: "Once I have all the material: text, photos, opening hours and details. If something arrives late, the date moves by the same number of days.",
    menuSobre: "About me",
    menuFaq: "FAQ",
    saltar: "Skip to content",
    copiar: "Copy",
    copiado: "Copied!",
    asuntoCorreo: "I want a website",
    pie: "© 2026 Genís Olivé Fernández · Handmade (with a little AI)",
    proximosTexto: "Coming soon: hair salon and local shop.",
    cifra1: "<strong>€150</strong><span>to get started</span>",
    cifra2: "<strong>7–10 days</strong><span>until it's online</span>",
    cifra3: "<strong>€0</strong><span>for hosting</span>",
    cifra4: "<strong>1 person</strong><span>looking after you: me</span>",
    fraseClientes: "A website isn't there to look nice. It's there so that whoever finds you on their phone ends up as your customer: they call you, book an appointment or walk through the door.",
    ctaProyectos: "I want a site like this →",
    ctaComo: "Shall we start? The first chat is free →",
    q15: "Why do I need a website if I already have Instagram?",
    r15: "Instagram is great for showing your day to day, but it doesn't show up well on Google and not everyone uses it. Your website is where people find you when they search: opening hours, address, menu or services and a button to call you. And it's yours: it doesn't depend on any app.",
    q16: "Why you and not an agency?",
    r16: "Because you always talk to the person who builds your site, you get a small fixed price, and it's ready in 10 days. I'm 17 and I put a lot into it: every site I make is my calling card.",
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
