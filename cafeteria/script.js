// ===== "¿Está abierto ahora?" =====
// Para cada día (0 = domingo ... 6 = sábado): [abre, cierra]. 9.5 = 9:30.
const horario = {
  0: [9.5, 14.5], 1: [8, 19], 2: [8, 19], 3: [8, 19],
  4: [8, 19], 5: [8, 19], 6: [9, 20],
};

const formato = (h) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;
const etiqueta = document.getElementById("estado-abierto");

// Calcula si está abierto AHORA y actualiza la etiqueta y el día resaltado
function actualizarEstado() {
  const ahora = new Date();
  const dia = ahora.getDay();
  const hora = ahora.getHours() + ahora.getMinutes() / 60;
  const [abre, cierra] = horario[dia];

  etiqueta.classList.remove("abierto", "cerrado");
  if (hora >= abre && hora < cierra) {
    etiqueta.textContent = `Abierto ahora · hasta las ${formato(cierra)}`;
    etiqueta.classList.add("abierto");
  } else {
    etiqueta.textContent = hora < abre ? `Cerrado · abrimos a las ${formato(abre)}` : "Cerrado ahora";
    etiqueta.classList.add("cerrado");
  }

  // Resalta el día de hoy en la tabla de horario
  document.querySelectorAll(".horario tr").forEach((fila) => {
    fila.classList.toggle("hoy", fila.dataset.dias.split(",").includes(String(dia)));
  });
}

actualizarEstado();
// Si alguien deja la web abierta, se actualiza cada minuto
// y también al volver a la pestaña
setInterval(actualizarEstado, 60 * 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) actualizarEstado();
});

// ===== Botones de demo =====
// El teléfono y el WhatsApp son ficticios: en vez de abrir un error,
// mostramos un aviso. En una web real, borra este bloque.
const aviso = document.createElement("div");
aviso.className = "aviso-demo";
aviso.setAttribute("role", "status");
document.body.append(aviso);
let temporizador;

document.querySelectorAll("[data-demo]").forEach((enlace) => {
  enlace.addEventListener("click", (evento) => {
    evento.preventDefault();
    aviso.textContent = `Web de ejemplo: en un local real, este botón abriría ${enlace.dataset.demo}.`;
    aviso.classList.add("visible");
    clearTimeout(temporizador);
    temporizador = setTimeout(() => aviso.classList.remove("visible"), 3200);
  });
});
