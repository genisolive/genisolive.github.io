// ===== Botón «Copia» del correo =====
// Copia el correo al portapapeles y durante 2 segundos pone «Copiat!».

// ===== Pequeña vibración al copiar =====
// - Android: el navegador tiene navigator.vibrate().
// - iPhone (iOS 18 o más nuevo): Safari no tiene vibrate(), pero los interruptores
//   (<input type="checkbox" switch>) vibran cuando TÚ los tocas con el dedo.
//   Por eso ponemos una etiqueta invisible ENCIMA del botón: al tocar el botón,
//   en realidad tocas el interruptor (vibra) y el clic sigue llegando al botón (copia).
//   (Tocarlo "por código" ya no funciona en los iPhone nuevos.)
// - Ordenador: no vibra (no tiene motor de vibración).
const esIphone = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

function prepararVibracion(boton) {
  if (!esIphone) return;
  const etiqueta = document.createElement("label");
  etiqueta.className = "vibrador";
  etiqueta.setAttribute("aria-hidden", "true");
  const interruptor = document.createElement("input");
  interruptor.type = "checkbox";
  interruptor.setAttribute("switch", "");
  interruptor.tabIndex = -1;
  // El clic del interruptor no debe contar dos veces
  interruptor.addEventListener("click", (e) => e.stopPropagation());
  etiqueta.append(interruptor);
  boton.append(etiqueta);
}

function vibrar() {
  if (navigator.vibrate) navigator.vibrate(12);
}

document.querySelectorAll("[data-copiar]").forEach((boton) => {
  prepararVibracion(boton);
  boton.addEventListener("click", async () => {
    vibrar();   // primero, mientras dura el toque (si no, el iPhone no deja vibrar)
    const texto = boton.dataset.copiar;
    try {
      await navigator.clipboard.writeText(texto);
    } catch (e) {
      // Navegadores antiguos: seleccionamos el texto a mano y lo copiamos
      const campo = document.createElement("textarea");
      campo.value = texto;
      document.body.append(campo);
      campo.select();
      document.execCommand("copy");
      campo.remove();
    }
    // El texto del botón en el idioma actual (lo guarda idioma.js)
    const idioma = document.documentElement.lang;
    // Cambia el texto con un fundido corto (clase "cambiando", ver style.css)
    const ponerTexto = (texto) => {
      boton.classList.remove("cambiando");
      void boton.offsetWidth;            // reinicia la animación aunque se pulse seguido
      boton.querySelector(".copiar-texto").textContent = texto;
      boton.classList.add("cambiando");
    };
    ponerTexto(textos[idioma]?.copiado ?? "✓");
    clearTimeout(boton.temporizador);
    boton.temporizador = setTimeout(() => {
      ponerTexto(textos[idioma]?.copiar ?? "Copia");
    }, 2000);
  });
});
