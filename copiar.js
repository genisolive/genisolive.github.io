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
    boton.textContent = textos[idioma]?.copiado ?? "✓";
    clearTimeout(boton.temporizador);
    boton.temporizador = setTimeout(() => {
      boton.textContent = textos[idioma]?.copiar ?? "Copia";
    }, 2000);
  });
});
