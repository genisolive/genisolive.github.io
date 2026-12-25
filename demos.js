// ===== Los móviles de las demos =====
// En el ORDENADOR, cada móvil lleva dentro la web de verdad (un iframe). Son 5 webs
// enteras, así que solo se cargan cuando el móvil está a punto de aparecer: el iframe
// lleva la dirección en "data-src" y aquí se la ponemos.
//
// En el MÓVIL y la tableta ponemos una FOTO de cada web (assets/demos/). Cinco webs
// abiertas a la vez dentro de la página gastan demasiada memoria: el iPhone se queda
// sin y recarga la página sola, y vuelves al principio. Las fotos se hacen con
// generar-fotos-demos.js.
const marcos = document.querySelectorAll(".movil iframe[data-src]");

if (matchMedia("(hover: none), (max-width: 900px)").matches) {
  const fotos = [...marcos].map((iframe) => {
    const demo = iframe.dataset.src.split("/")[1];   // "/cafeteria/?lang=es" → "cafeteria"
    const foto = new Image(732, 1565);
    foto.className = "demo-foto";
    foto.alt = "";
    foto.loading = "lazy";
    foto.decoding = "async";
    iframe.replaceWith(foto);
    return { demo, foto };
  });
  const ponerFotos = () => fotos.forEach(({ demo, foto }) => {
    // Dos tamaños: el navegador elige la pequeña si la pantalla no necesita la grande
    const ruta = `/assets/demos/${demo}-${document.documentElement.lang}`;
    foto.sizes = `${Math.round(foto.parentElement.clientWidth) || 250}px`;
    foto.srcset = `${ruta}-480.webp 480w, ${ruta}.webp 732w`;
    foto.src = `${ruta}.webp`;
  });
  ponerFotos();
  // Si cambian de idioma, cambia también la foto
  new MutationObserver(ponerFotos).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
} else {
  const cargarMovil = (iframe) => { if (!iframe.getAttribute("src")) iframe.src = iframe.dataset.src; };
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      cargarMovil(e.target);
      observador.unobserve(e.target);
    });
  }, { rootMargin: "300px 0px" });   // un poco antes de que se vea
  marcos.forEach((iframe) => observador.observe(iframe));
}
