// ===== Los móviles de las demos: se cargan cuando llegas a ellos =====
// Cada móvil lleva dentro la web de verdad (un iframe). Son 4 webs enteras
// con fotos: si se cargaran todas al abrir la página, pesaría casi 3 MB.
// Por eso el iframe lleva la dirección en "data-src" y aquí se la ponemos
// solo cuando el móvil está a punto de aparecer en la pantalla.
const moviles = document.querySelectorAll(".movil iframe[data-src]");

function cargarMovil(iframe) {
  if (!iframe.getAttribute("src")) iframe.src = iframe.dataset.src;
}

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      cargarMovil(e.target);
      observador.unobserve(e.target);
    });
  }, { rootMargin: "300px 0px" });   // un poco antes de que se vea
  moviles.forEach((iframe) => observador.observe(iframe));
} else {
  moviles.forEach(cargarMovil);
}
