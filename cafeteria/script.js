// ===== "¿Está abierto ahora?" =====
// Mira el día y la hora actuales y muestra "Abierto" o "Cerrado".

// Horario: para cada día de la semana, [hora de abrir, hora de cerrar].
// Los días van de 0 (domingo) a 6 (sábado), como los cuenta JavaScript.
// 8.5 significa 8:30, 19 significa 19:00.
const horario = {
  0: [9.5, 14.5], // domingo
  1: [8, 19],     // lunes
  2: [8, 19],     // martes
  3: [8, 19],     // miércoles
  4: [8, 19],     // jueves
  5: [8, 19],     // viernes
  6: [9, 20],     // sábado
};

const ahora = new Date();
const dia = ahora.getDay();
const hora = ahora.getHours() + ahora.getMinutes() / 60;
const [abre, cierra] = horario[dia];

const etiqueta = document.getElementById("estado-abierto");

if (hora >= abre && hora < cierra) {
  etiqueta.textContent = "● Abierto ahora";
  etiqueta.classList.add("abierto");
} else {
  etiqueta.textContent = "● Cerrado ahora";
  etiqueta.classList.add("cerrado");
}
