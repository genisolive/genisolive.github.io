// ===== Menú del móvil =====
// El botón de las dos rayas abre y cierra el menú.
// Se cierra solo al tocar un enlace, al pulsar Escape o al tocar fuera.

const botonMenu = document.querySelector(".boton-menu");
const menuMovil = document.getElementById("menu-movil");

if (botonMenu && menuMovil) {
  function abrirMenu(abrir) {
    menuMovil.hidden = !abrir;
    botonMenu.setAttribute("aria-expanded", abrir);
  }

  botonMenu.addEventListener("click", () => abrirMenu(menuMovil.hidden));

  // Al elegir una sección, el menú se cierra para dejar ver la página
  menuMovil.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => abrirMenu(false));
  });

  // Escape cierra el menú y devuelve el foco al botón
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !menuMovil.hidden) {
      abrirMenu(false);
      botonMenu.focus();
    }
  });

  // Tocar fuera de la cabecera también lo cierra
  document.addEventListener("click", (evento) => {
    if (!menuMovil.hidden && !evento.target.closest(".cabecera")) abrirMenu(false);
  });

  // Si la pantalla se hace grande (girar la tablet), cerramos el menú
  window.matchMedia("(min-width: 761px)").addEventListener("change", () => abrirMenu(false));
}
