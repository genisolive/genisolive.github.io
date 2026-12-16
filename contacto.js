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

  // El botón «Envia»: vibra (como «Copia», ver copiar.js), se hunde y envía.
  // Es type="button" porque en el iPhone, para vibrar, encima del botón hay un
  // interruptor invisible; así el envío lo hacemos nosotros con requestSubmit()
  // (que también comprueba que los campos obligatorios estén llenos).
  if (typeof prepararVibracion === "function") prepararVibracion(boton);
  boton.addEventListener("click", () => {
    if (typeof vibrar === "function") vibrar();
    boton.classList.remove("pulsat");
    void boton.offsetWidth;            // reinicia la animación
    boton.classList.add("pulsat");
    formulario.requestSubmit();
  });

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (boton.disabled) return;
    const datos = Object.fromEntries(new FormData(formulario));
    if (datos._honey) return;   // lo ha rellenado un robot

    boton.disabled = true;
    boton.querySelector("span").textContent = textoContacto("formEnviando");
    estado.textContent = "";

    // Si FormSubmit no contesta en 12 segundos, no dejamos a la persona esperando:
    // enviamos el formulario "a la manera clásica" (se abre la página de FormSubmit
    // y después vuelve sola a la web con ?enviat=1)
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), 12000);

    try {
      const respuesta = await fetch(formulario.dataset.ajax, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(datos),
        signal: control.signal,
      });
      const resultado = await respuesta.json();
      if (!respuesta.ok || String(resultado.success) !== "true") {
        console.warn("FormSubmit:", resultado.message);
        ponerEstado("formError", "error");
      } else {
        formulario.reset();
        ponerEstado("formOk", "ok");
      }
    } catch (error) {
      console.warn("FormSubmit no contesta, envío clásico:", error);
      HTMLFormElement.prototype.submit.call(formulario);
      return;
    } finally {
      clearTimeout(temporizador);
      boton.disabled = false;
      boton.querySelector("span").textContent = textoContacto("formEnviar");
    }
  });

  // Si vuelve de FormSubmit (envío clásico), le damos las gracias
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

// --- 3. Color de la barra de la hora/batería del iPhone ---
// Safari pinta esa barra del color de fondo del <body>. Arriba del todo lo ponemos
// del color de la foto (gris verdoso) para que la portada parezca llegar hasta arriba;
// al bajar, vuelve al color claro de la página.
const portadaTinte = document.querySelector(".portada");
if (portadaTinte && "IntersectionObserver" in window) {
  new IntersectionObserver(([entrada]) => {
    document.body.classList.toggle("en-portada", entrada.isIntersecting);
  }, { rootMargin: "0px 0px -85% 0px" }).observe(portadaTinte);
}

// En el iPhone, :active (el botón que se hunde) solo funciona si hay algún "touchstart"
document.addEventListener("touchstart", () => {}, { passive: true });
