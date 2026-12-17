// ===== Contacto: formulario y botón fijo «Parlem» del móvil =====

// --- 1. El formulario ---
// Servicio que nos manda los mensajes al correo:
//  · Si CLAU_WEB3FORMS está vacía, usamos FormSubmit (no necesita cuenta).
//  · Si pones aquí la clave de Web3Forms (web3forms.com → escribes tu correo → te la
//    envían), usamos Web3Forms, que es más rápido y fiable. La clave no es secreta.
const CLAU_WEB3FORMS = "c5dde11b-28cc-469c-b314-47e160a99f7c";   // formulari «websgenis»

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

  // Con Web3Forms, el envío "clásico" (sin JavaScript o si falla) también va allí
  if (CLAU_WEB3FORMS) {
    formulario.action = "https://api.web3forms.com/submit";
    const clave = document.createElement("input");
    clave.type = "hidden"; clave.name = "access_key"; clave.value = CLAU_WEB3FORMS;
    formulario.prepend(clave);
    const vuelta = formulario.querySelector('[name="_next"]');
    if (vuelta) vuelta.name = "redirect";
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

  // Los datos tal como los espera cada servicio
  function prepararDatos() {
    const d = Object.fromEntries(new FormData(formulario));
    const asunto = d._subject;
    if (CLAU_WEB3FORMS) {
      return {
        url: "https://api.web3forms.com/submit",
        cuerpo: {
          access_key: CLAU_WEB3FORMS,
          subject: asunto,
          from_name: d.nom ? `${d.nom} (web)` : "Web",
          nom: d.nom, negoci: d.negoci, telefon: d.telefon, email: d.email,
          missatge: d.missatge, privacitat: d.privacitat,
          botcheck: "",
        },
      };
    }
    // FormSubmit: "_replyto" hace que, al pulsar «Responder», el correo vaya a la persona
    if (d.email) d._replyto = d.email;
    return { url: formulario.dataset.ajax, cuerpo: d };
  }

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (boton.disabled) return;
    if (formulario.querySelector('[name="_honey"]').value) return;   // lo ha rellenado un robot

    boton.disabled = true;
    boton.querySelector("span").textContent = textoContacto("formEnviando");
    estado.textContent = "";

    // Si el servicio no contesta en 20 segundos, paramos y avisamos.
    // (Antes lo enviábamos "a la manera clásica", pero eso sacaba a la persona
    // de la web y a veces le enseñaba la página de error 500 del servicio.)
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), 20000);
    const { url, cuerpo } = prepararDatos();

    try {
      const respuesta = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(cuerpo),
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

  // Si vuelve del servicio (envío clásico), le damos las gracias y bajamos al contacto
  if (new URLSearchParams(location.search).has("enviat")) {
    ponerEstado("formOk", "ok");
    history.replaceState(null, "", location.pathname);
    requestAnimationFrame(() => document.getElementById("contacto").scrollIntoView());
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

// --- 4. Al recargar, la página empieza arriba ---
// Antes, al tocar un enlace del menú (o «Parlem»), la dirección se quedaba con
// #contacto, #precios... y al recargar, el navegador saltaba allí directamente.
// Ahora: el enlace baja a la sección pero la dirección queda limpia, y al recargar
// siempre empezamos arriba del todo.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
document.addEventListener("click", (evento) => {
  const enlace = evento.target.closest('a[href^="#"]');
  if (!enlace) return;
  setTimeout(() => history.replaceState(null, "", location.pathname + location.search), 0);
});
