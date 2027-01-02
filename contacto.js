// ===== Contacto: formulario y botones fijos del móvil =====

// --- 1. El formulario ---
// Los mensajes nos llegan al correo a través de Web3Forms (formulario «websgenis»).
// La clave no es secreta: Web3Forms solo la usa para saber a qué correo enviarlo.
const CLAU_WEB3FORMS = "c5dde11b-28cc-469c-b314-47e160a99f7c";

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
  // interruptor invisible; así el envío lo hacemos nosotros con requestSubmit().
  if (typeof prepararVibracion === "function") prepararVibracion(boton);
  boton.addEventListener("click", () => {
    if (typeof vibrar === "function") vibrar();
    boton.classList.remove("pulsat");
    void boton.offsetWidth;            // reinicia la animación
    boton.classList.add("pulsat");
    if (revisarCampos()) formulario.requestSubmit();
  });

  // Revisamos los campos SOLO al pulsar «Envia» (el formulario lleva "novalidate":
  // así el navegador no se queja mientras escribes). Si falta algo, lo decimos
  // debajo del botón y ponemos el cursor en ese campo.
  function revisarCampos() {
    const nombre = formulario.querySelector("#f-nombre");
    const correo = formulario.querySelector("#f-correo");
    const acepto = formulario.querySelector(".acepto input");
    const correoBien = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.value.trim());
    let fallo = null;
    if (!nombre.value.trim()) fallo = ["formFaltaNombre", nombre];
    else if (!correoBien) fallo = [correo.value.trim() ? "formCorreoMal" : "formFaltaCorreo", correo];
    else if (!acepto.checked) fallo = ["formFaltaPrivacidad", acepto];
    formulario.querySelectorAll("[aria-invalid]").forEach((c) => c.removeAttribute("aria-invalid"));
    if (!fallo) return true;
    ponerEstado(fallo[0], "error");
    fallo[1].setAttribute("aria-invalid", "true");
    fallo[1].focus({ preventScroll: true });
    return false;
  }

  // Los datos tal como los espera Web3Forms
  function prepararDatos() {
    const d = Object.fromEntries(new FormData(formulario));
    return {
      access_key: CLAU_WEB3FORMS,
      subject: d._subject,
      from_name: d.nom ? `${d.nom} (web)` : "Web",
      nom: d.nom, negoci: d.negoci, telefon: d.telefon, email: d.email,
      idioma: document.documentElement.lang,   // para contestarle en su idioma
      missatge: d.missatge, privacitat: d.privacitat,
      botcheck: false,
    };
  }

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (boton.disabled) return;
    if (formulario.querySelector('[name="botcheck"]').checked) return;   // lo ha marcado un robot

    boton.disabled = true;
    boton.querySelector("span").textContent = textoContacto("formEnviando");
    estado.textContent = "";

    // Si el servicio no contesta en 20 segundos, paramos y avisamos
    // (sin sacar a la persona de la web).
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), 20000);

    try {
      const respuesta = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(prepararDatos()),
        signal: control.signal,
      });
      const resultado = await respuesta.json();
      if (!respuesta.ok || String(resultado.success) !== "true") {
        console.warn("Formulario:", resultado.message);
        ponerEstado("formError", "error");
      } else {
        formulario.reset();
        ponerEstado("formOk", "ok");
      }
    } catch (error) {
      console.warn("El servicio no contesta:", error);
      ponerEstado("formError", "error");
    } finally {
      clearTimeout(temporizador);
      boton.disabled = false;
      boton.querySelector("span").textContent = textoContacto("formEnviar");
    }
  });
}

// --- 2. Botones fijos «Parlem» y WhatsApp (solo se ven en el móvil, ver style.css) ---
// Se esconden mientras se ve la portada (ya tiene sus botones) y cuando
// ya estás en el contacto (no hace falta).
const botonFijo = document.querySelector(".fijos");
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

// --- 4. Enlaces a una sección (#precios, #contacto...) ---
// Los llevamos nosotros en lugar del navegador. Si la dirección se queda con #precios,
// Safari puede volver a bajar hasta allí él solo mientras aún se cargan las demos.
// Así la dirección queda siempre limpia y, al recargar, empezamos arriba del todo.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const direccionLimpia = () => history.replaceState(null, "", location.pathname + location.search);

document.addEventListener("click", (evento) => {
  const enlace = evento.target.closest('a[href^="#"]');
  if (!enlace || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
  const id = enlace.getAttribute("href").slice(1);
  const destino = id ? document.getElementById(id) : document.documentElement;
  if (!destino) return;
  evento.preventDefault();
  destino.scrollIntoView();
  // Con el teclado (detail = 0), el tabulador sigue desde la sección, no desde el menú
  if (evento.detail === 0 && id) {
    destino.setAttribute("tabindex", "-1");
    destino.focus({ preventScroll: true });
  }
});

// Si alguien entra con un enlace directo a una sección, vamos de golpe (sin recorrer
// toda la página) y solo una vez más cuando acaba de cargar, si aún no ha tocado nada.
if (location.hash.length > 1) {
  // Una dirección mal escrita (#%) no tiene que romper nada
  let id = "";
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { /* res */ }
  const destino = document.getElementById(id);
  direccionLimpia();
  if (destino) {
    const ir = () => destino.scrollIntoView({ behavior: "instant" });
    let tocado = false;
    ["touchstart", "wheel", "keydown", "pointerdown"].forEach((tipo) =>
      addEventListener(tipo, () => { tocado = true; }, { once: true, passive: true }));
    ir();
    if (document.readyState !== "complete") addEventListener("load", () => { if (!tocado) ir(); }, { once: true });
  }
}
