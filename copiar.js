// ===== Botón «Copia» del correo =====
// Copia el correo al portapapeles y durante 2 segundos pone «Copiat!».

// ===== Pequeña vibración al copiar =====
// - Android: el navegador tiene navigator.vibrate().
// - iPhone: Safari no lo tiene, pero desde iOS 18 los interruptores
//   (<input type="checkbox" switch>) hacen una vibración suave al tocarlos.
//   Creamos uno invisible y lo "tocamos" por código.
// - Ordenador: no vibra (no tiene motor de vibración), no pasa nada.
let vibrador = null;
function vibrar() {
  if (navigator.vibrate) {
    navigator.vibrate(12);
    return;
  }
  if (!vibrador) {
    vibrador = document.createElement("label");
    vibrador.className = "vibrador";
    vibrador.setAttribute("aria-hidden", "true");
    const interruptor = document.createElement("input");
    interruptor.type = "checkbox";
    interruptor.setAttribute("switch", "");
    interruptor.tabIndex = -1;
    vibrador.append(interruptor);
    document.body.append(vibrador);
  }
  vibrador.click();
}

document.querySelectorAll("[data-copiar]").forEach((boton) => {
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
      boton.textContent = texto;
      boton.classList.add("cambiando");
    };
    ponerTexto(textos[idioma]?.copiado ?? "✓");
    clearTimeout(boton.temporizador);
    boton.temporizador = setTimeout(() => {
      ponerTexto(textos[idioma]?.copiar ?? "Copia");
    }, 2000);
  });
});
