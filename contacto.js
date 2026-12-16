// ===== Contacto: formulario y botón fijo «Parlem» del móvil =====

// --- 1. El formulario ---
// Se envía con FormSubmit (gratis). Con JavaScript lo enviamos "por detrás"
// y la persona se queda en la página viendo «Gràcies!».
// Sin JavaScript, el formulario se envía normal y FormSubmit la devuelve
// a la web con ?enviat=1 (ver el campo oculto "_next" en plantilla.html).
const formulario = document.querySelector(".formulario");

function textoContacto(clave) {
  const idioma = document.documentElement.lang;
  return textos[idioma]?.[clave] ?? textos.ca[clave];
}

if (formulario) {
  const estado = formulario.querySelector(".formulario-estado");
  const boton = formulario.querySelector(".boton-enviar");

  function ponerEstado(clave, tipo) {
    estado.textContent = textoContacto(clave);
    estado.dataset.tipo = tipo;   // "ok" o "error" (cambia el color, ver style.css)
  }

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const datos = Object.fromEntries(new FormData(formulario));
    if (datos._honey) return;   // lo ha rellenado un robot

    boton.disabled = true;
    boton.querySelector("span").textContent = textoContacto("formEnviando");
    estado.textContent = "";

    try {
      const respuesta = await fetch(formulario.dataset.ajax, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(datos),
      });
      const resultado = await respuesta.json();
      if (!respuesta.ok || String(resultado.success) !== "true") throw new Error(resultado.message);
      formulario.reset();
      ponerEstado("formOk", "ok");
    } catch (error) {
      console.warn("Formulario no enviado:", error);
      ponerEstado("formError", "error");
    } finally {
      boton.disabled = false;
      boton.querySelector("span").textContent = textoContacto("formEnviar");
    }
  });

  // Si vuelve de FormSubmit (sin JavaScript al enviar), le damos las gracias
  if (new URLSearchParams(location.search).has("enviat")) {
    ponerEstado("formOk", "ok");
    history.replaceState(null, "", location.pathname + "#contacto");
  }
}

// --- 2. Botón fijo «Parlem» (solo se ve en el móvil, ver style.css) ---
// Se esconde mientras se ve la portada (ya tiene sus botones) y cuando
// ya estás en el contacto (no hace falta).
const botonFijo = document.querySelector(".boton-fijo");
const zonasSinBoton = [document.querySelector(".portada"), document.getElementById("contacto")];

if (botonFijo && "IntersectionObserver" in window) {
  const visibles = new Set();
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
    botonFijo.classList.toggle("visible", visibles.size === 0);
  }, { threshold: 0.15 });
  zonasSinBoton.forEach((zona) => zona && observador.observe(zona));
}
