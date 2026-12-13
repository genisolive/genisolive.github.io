// ===== Desplegables suaves =====
// Los <details> (preguntas, proceso completo, "què inclou"...) normalmente
// se abren de golpe. Aquí hacemos que crezcan y se encojan poco a poco.

const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("details").forEach((desplegable) => {
  const titulo = desplegable.querySelector("summary");
  let animacion = null;
  let cerrando = false;

  titulo.addEventListener("click", (evento) => {
    // Si la persona ha pedido menos animaciones, se abre como siempre
    if (menosMovimiento.matches) return;
    evento.preventDefault();

    // Si ya se estaba moviendo, empezamos desde donde está ahora
    const altoInicio = desplegable.offsetHeight;
    if (animacion) animacion.cancel();

    // Medimos el alto cerrado y abierto (el navegador no lo pinta, es instantáneo)
    desplegable.open = false;
    const altoCerrado = desplegable.offsetHeight;
    desplegable.open = true;
    const altoAbierto = desplegable.offsetHeight;

    const abrir = cerrando || altoInicio <= altoCerrado + 1;
    cerrando = !abrir;
    const altoFinal = abrir ? altoAbierto : altoCerrado;

    // El contenido aparece y desaparece con un fundido
    desplegable.querySelectorAll(":scope > :not(summary)").forEach((parte) => {
      parte.animate(
        { opacity: abrir ? [0, 1] : [1, 0], transform: abrir ? ["translateY(-4px)", "none"] : ["none", "translateY(-4px)"] },
        { duration: abrir ? 380 : 220, easing: "ease-out", fill: "none" }
      );
    });

    desplegable.style.overflow = "hidden";
    animacion = desplegable.animate(
      { height: [altoInicio + "px", altoFinal + "px"] },
      { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );

    animacion.onfinish = () => {
      if (!abrir) desplegable.open = false;
      desplegable.style.overflow = "";
      animacion = null;
      cerrando = false;
    };
  });
});
