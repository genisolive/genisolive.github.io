// ===== Pastillas que se mueven =====
// 1. Al pasar el ratón por el menú o por los idiomas, una pastilla
//    translúcida "sigue" al ratón de un botón a otro.
// 2. En los idiomas, la bola blanca se desliza suavemente hasta el idioma elegido.

// Coloca una pastilla justo encima de un botón (misma posición y tamaño)
function colocar(pastilla, boton, animar) {
  if (!animar) pastilla.style.transition = "none";
  pastilla.style.width = boton.offsetWidth + "px";
  pastilla.style.height = boton.offsetHeight + "px";
  pastilla.style.transform = `translate(${boton.offsetLeft}px, ${boton.offsetTop}px)`;
  if (!animar) {
    pastilla.offsetWidth;              // obliga al navegador a aplicar el cambio ya
    pastilla.style.transition = "";    // y vuelve a activar la animación
  }
}

// Crea una pastilla dentro de un grupo de botones
function crearPastilla(grupo, clase) {
  const pastilla = document.createElement("span");
  pastilla.className = "pastilla " + clase;
  pastilla.setAttribute("aria-hidden", "true");
  grupo.prepend(pastilla);
  return pastilla;
}

// Pastilla que sigue al ratón (solo con ratón, no en pantallas táctiles)
function seguirRaton(grupo, botones) {
  const pastilla = crearPastilla(grupo, "pastilla-raton");

  botones.forEach((boton) => {
    boton.addEventListener("pointerenter", (evento) => {
      if (evento.pointerType !== "mouse") return;
      const estabaEscondida = !pastilla.classList.contains("visible");
      // Si aparece de cero, sale directamente en su sitio; si no, se desliza
      colocar(pastilla, boton, !estabaEscondida);
      pastilla.classList.add("visible");
    });
  });

  grupo.addEventListener("pointerleave", () => pastilla.classList.remove("visible"));
}

// --- Menú: solo la pastilla que sigue al ratón ---
// (los "if" comprueban que el elemento existe, por si un día lo quitas del HTML)
const menu = document.querySelector(".menu");
if (menu) seguirRaton(menu, menu.querySelectorAll("a"));

// --- Idiomas: pastilla del ratón + bola blanca del idioma activo ---
const idiomas = document.querySelector(".idiomas");
if (idiomas) {
  seguirRaton(idiomas, idiomas.querySelectorAll("button"));

  const bolaBlanca = crearPastilla(idiomas, "pastilla-activa");
  const botonActivo = () => idiomas.querySelector('[aria-pressed="true"]');

  // Posición inicial, sin animación
  colocar(bolaBlanca, botonActivo(), false);

  // Cuando idioma.js cambia el idioma activo, la bola se desliza hasta él
  new MutationObserver(() => colocar(bolaBlanca, botonActivo(), true))
    .observe(idiomas, { attributes: true, subtree: true, attributeFilter: ["aria-pressed"] });

  // Si cambia el tamaño de la ventana o terminan de cargar las letras, recolocamos.
  // requestAnimationFrame: como mucho una vez por fotograma, aunque "resize" salte muchas veces.
  let pendiente = false;
  const recolocar = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; colocar(bolaBlanca, botonActivo(), false); });
  };
  window.addEventListener("resize", recolocar);
  if (document.fonts) document.fonts.ready.then(recolocar);
}
