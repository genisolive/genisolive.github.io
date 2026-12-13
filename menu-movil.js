// ===== Menú del móvil =====
// El botón de las dos rayas abre y cierra el menú.
// Se cierra solo al tocar un enlace, al pulsar Escape o al tocar fuera.

const botonMenu = document.querySelector(".boton-menu");
const menuMovil = document.getElementById("menu-movil");

const menosMovimientoMenu = window.matchMedia("(prefers-reduced-motion: reduce)");

if (botonMenu && menuMovil) {
  let animacion = null;
  let abierto = false;
  const curva = "cubic-bezier(0.22, 1, 0.36, 1)";   // arranca rápido y frena suave

  function abrirMenu(abrir) {
    if (abrir === abierto) return;
    abierto = abrir;
    botonMenu.setAttribute("aria-expanded", abrir);

    // Sin animación si la persona ha pedido menos movimiento
    if (menosMovimientoMenu.matches) {
      menuMovil.hidden = !abrir;
      return;
    }

    // Solo animamos "transform" y "opacity": el móvil los mueve con la tarjeta
    // gráfica sin recalcular la página, así va fluido incluso en móviles lentos.
    if (animacion) animacion.cancel();
    menuMovil.hidden = false;

    // 1. La caja de cristal baja un poquito y crece desde arriba
    animacion = menuMovil.animate(
      {
        opacity: abrir ? [0, 1] : [1, 0],
        transform: abrir
          ? ["translateY(-8px) scale(0.96)", "none"]
          : ["none", "translateY(-6px) scale(0.98)"],
      },
      { duration: abrir ? 340 : 180, easing: abrir ? curva : "ease-in", fill: "forwards" }
    );
    animacion.onfinish = () => {
      if (!abierto) menuMovil.hidden = true;
      animacion.cancel();   // quitamos el "fill" para que no se quede pegado
      animacion = null;
    };

    // 2. Al abrir, los enlaces aparecen uno detrás de otro
    if (abrir) {
      menuMovil.querySelectorAll("a").forEach((enlace, i) => {
        enlace.animate(
          { opacity: [0, 1], transform: ["translateY(-4px)", "none"] },
          { duration: 280, delay: 40 + i * 30, easing: curva, fill: "backwards" }
        );
      });
    }
  }

  botonMenu.addEventListener("click", () => abrirMenu(!abierto));

  // Al elegir una sección, el menú se cierra para dejar ver la página
  menuMovil.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => abrirMenu(false));
  });

  // Escape cierra el menú y devuelve el foco al botón
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && abierto) {
      abrirMenu(false);
      botonMenu.focus();
    }
  });

  // Tocar fuera de la cabecera también lo cierra
  document.addEventListener("click", (evento) => {
    if (abierto && !evento.target.closest(".cabecera")) abrirMenu(false);
  });

  // Si la pantalla se hace grande (girar la tablet), cerramos el menú
  window.matchMedia("(min-width: 761px)").addEventListener("change", () => abrirMenu(false));
}
