// ===== Cambio de idioma: catalán (por defecto), castellano e inglés =====
// Cada texto de la página lleva un atributo data-i18n="clave".
// Aquí está el texto de cada clave en los tres idiomas.
// Para añadir un texto nuevo: ponle data-i18n en el HTML y añade la clave aquí.

const textos = {
  ca: {
    titulo: "Genís Olivé Fernández · Webs per a comerços locals",
    descripcion: "Dissenyo webs senzilles, ràpides i boniques per a comerços de barri: cafeteries, perruqueries, restaurants i botigues.",
    menuServicios: "Serveis",
    menuProyectos: "Projectes",
    menuContacto: "Contacte",
    pideWeb: "Demana la teva web",
    insignia: "Disseny web per a comerços",
    h1: "Fes que el teu negoci<br>es vegi de lluny",
    subtitulo: "Webs senzilles, ràpides i boniques per a cafeteries, perruqueries, restaurants i botigues. Que els teus clients sàpiguen on ets, quan obres i com contactar-te.",
    barra: "Tens un negoci? Explica'm què necessites",
    hablemos: "Parlem-ne",
    serviciosAnte: "Què inclou la teva web",
    serviciosTitulo: "El que necessita un local, sense complicacions",
    s1Titulo: "Perfecta al mòbil",
    s1Texto: "La majoria dels teus clients et buscaran des del telèfon. La teva web es veurà genial a qualsevol pantalla.",
    s2Titulo: "Fàcil de trobar",
    s2Texto: "Mapa, horari, telèfon i botó de WhatsApp. Tot el que el teu client necessita, a un toc.",
    s3Titulo: "Ràpida i sense embolics",
    s3Texto: "En pocs dies la tens llesta. Sense quotes complicades i amb canvis senzills quan els necessitis.",
    proyectosAnte: "Les meves webs",
    proyectosTitulo: "Projectes",
    cafeTexto: "Cafeteria a Gràcia: carta, horari amb «obert ara», mapa i botons per trucar i per WhatsApp.",
    verWeb: "Veure la web →",
    tempoTexto: "App web per planificar l'estudi: calendari, agenda del dia, estadístiques i progrés desat al navegador.",
    verApp: "Veure l'app ↗",
    peluTitulo: "Perruqueria",
    peluTexto: "Galeria, ressenyes i reserva de cita.",
    restTitulo: "Restaurant",
    restTexto: "Carta fàcil d'actualitzar.",
    tiendaTitulo: "Botiga local",
    tiendaTexto: "Formulari de contacte i SEO local.",
    pronto: "Properament",
    contactoTitulo: "Tens un negoci?",
    contactoTexto: "Explica'm què necessites i t'ensenyo una proposta sense compromís.",
    escribeme: "Escriu-me",
    pie: "© 2026 Genís Olivé Fernández · Fet a mà (i amb IA)",
  },
  es: {
    titulo: "Genís Olivé Fernández · Webs para comercios locales",
    descripcion: "Diseño webs sencillas, rápidas y bonitas para comercios de barrio: cafeterías, peluquerías, restaurantes y tiendas.",
    menuServicios: "Servicios",
    menuProyectos: "Proyectos",
    menuContacto: "Contacto",
    pideWeb: "Pide tu web",
    insignia: "Diseño web para comercios",
    h1: "Haz que tu negocio<br>se vea desde lejos",
    subtitulo: "Webs sencillas, rápidas y bonitas para cafeterías, peluquerías, restaurantes y tiendas. Que tus clientes sepan dónde estás, cuándo abres y cómo contactarte.",
    barra: "¿Tienes un negocio? Cuéntame qué necesitas",
    hablemos: "Hablemos",
    serviciosAnte: "Qué incluye tu web",
    serviciosTitulo: "Lo que necesita un local, sin complicaciones",
    s1Titulo: "Perfecta en el móvil",
    s1Texto: "La mayoría de tus clientes te buscarán desde el teléfono. Tu web se verá genial en cualquier pantalla.",
    s2Titulo: "Fácil de encontrar",
    s2Texto: "Mapa, horario, teléfono y botón de WhatsApp. Todo lo que tu cliente necesita, a un toque.",
    s3Titulo: "Rápida y sin líos",
    s3Texto: "En pocos días la tienes lista. Sin cuotas complicadas y con cambios sencillos cuando los necesites.",
    proyectosAnte: "Mis webs",
    proyectosTitulo: "Proyectos",
    cafeTexto: "Cafetería en Gràcia: carta, horario con «abierto ahora», mapa y botones de llamar y WhatsApp.",
    verWeb: "Ver la web →",
    tempoTexto: "App web para planificar el estudio: calendario, agenda del día, estadísticas y progreso guardado en el navegador.",
    verApp: "Ver la app ↗",
    peluTitulo: "Peluquería",
    peluTexto: "Galería, reseñas y reserva de cita.",
    restTitulo: "Restaurante",
    restTexto: "Carta fácil de actualizar.",
    tiendaTitulo: "Tienda local",
    tiendaTexto: "Formulario de contacto y SEO local.",
    pronto: "Próximamente",
    contactoTitulo: "¿Tienes un negocio?",
    contactoTexto: "Cuéntame qué necesitas y te enseño una propuesta sin compromiso.",
    escribeme: "Escríbeme",
    pie: "© 2026 Genís Olivé Fernández · Hecho a mano (y con IA)",
  },
  en: {
    titulo: "Genís Olivé Fernández · Websites for local businesses",
    descripcion: "I design simple, fast and beautiful websites for neighbourhood businesses: cafés, hair salons, restaurants and shops.",
    menuServicios: "Services",
    menuProyectos: "Projects",
    menuContacto: "Contact",
    pideWeb: "Get your website",
    insignia: "Web design for businesses",
    h1: "Make your business<br>visible from afar",
    subtitulo: "Simple, fast and beautiful websites for cafés, hair salons, restaurants and shops. So your customers know where you are, when you're open and how to reach you.",
    barra: "Have a business? Tell me what you need",
    hablemos: "Let's talk",
    serviciosAnte: "What your website includes",
    serviciosTitulo: "Everything a local business needs, without the hassle",
    s1Titulo: "Perfect on mobile",
    s1Texto: "Most of your customers will look you up on their phone. Your website will look great on any screen.",
    s2Titulo: "Easy to find",
    s2Texto: "Map, opening hours, phone and a WhatsApp button. Everything your customers need, one tap away.",
    s3Titulo: "Fast and hassle-free",
    s3Texto: "Ready in a few days. No complicated fees, and simple changes whenever you need them.",
    proyectosAnte: "My websites",
    proyectosTitulo: "Projects",
    cafeTexto: "Café in Gràcia: menu, opening hours with “open now”, map, and call and WhatsApp buttons.",
    verWeb: "View website →",
    tempoTexto: "Study-planning web app: calendar, daily agenda, statistics and progress saved in the browser.",
    verApp: "View app ↗",
    peluTitulo: "Hair salon",
    peluTexto: "Gallery, reviews and appointment booking.",
    restTitulo: "Restaurant",
    restTexto: "A menu that's easy to update.",
    tiendaTitulo: "Local shop",
    tiendaTexto: "Contact form and local SEO.",
    pronto: "Coming soon",
    contactoTitulo: "Have a business?",
    contactoTexto: "Tell me what you need and I'll show you a proposal, no strings attached.",
    escribeme: "Email me",
    pie: "© 2026 Genís Olivé Fernández · Handmade (with a little AI)",
  },
};

function cambiarIdioma(idioma) {
  const t = textos[idioma];
  document.documentElement.lang = idioma;
  document.title = t.titulo;
  document.querySelector('meta[name="description"]').content = t.descripcion;

  // Cambia cada texto marcado con data-i18n
  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    elemento.innerHTML = t[elemento.dataset.i18n];
  });

  // Marca el botón del idioma activo
  document.querySelectorAll("[data-idioma]").forEach((boton) => {
    boton.setAttribute("aria-pressed", boton.dataset.idioma === idioma);
  });

  // Recuerda la elección para la próxima visita (si el navegador lo permite)
  try { localStorage.setItem("idioma", idioma); } catch (e) {}
}

// Al hacer clic en CA / ES / EN
document.querySelectorAll("[data-idioma]").forEach((boton) => {
  boton.addEventListener("click", () => cambiarIdioma(boton.dataset.idioma));
});

// Al cargar: el idioma guardado, o catalán si no hay ninguno
let guardado = null;
try { guardado = localStorage.getItem("idioma"); } catch (e) {}
cambiarIdioma(textos[guardado] ? guardado : "ca");
