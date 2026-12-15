// ===== Botón «Copia» del correo =====
// Copia el correo al portapapeles y durante 2 segundos pone «Copiat!».

document.querySelectorAll("[data-copiar]").forEach((boton) => {
  boton.addEventListener("click", async () => {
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
    boton.classList.add("copiado");
    clearTimeout(boton.temporizador);
    boton.temporizador = setTimeout(() => {
      boton.classList.remove("copiado");
      ponerTexto(textos[idioma]?.copiar ?? "Copia");
    }, 2000);
  });
});
