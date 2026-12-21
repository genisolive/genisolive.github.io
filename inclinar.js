// ===== 3D: el mòbil de les demos s'inclina cap al ratolí =====
// Només a l'ordinador (amb ratolí) i si no hi ha posat «reduir moviment».
// Al mòbil ho fa el CSS sol, quan baixes la pàgina (mira style.css, «inclinar-movil»).
// Aquí només calculem on és el ratolí dins la targeta i ho passem al CSS
// amb tres variables: --rx i --ry (quants graus gira) i --llum (on cau el reflex).
const ambRatoli = matchMedia("(hover: hover) and (pointer: fine)").matches;
const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (ambRatoli && !quiet) {
  document.querySelectorAll(".destacado").forEach((targeta) => {
    const movil = targeta.querySelector(".movil");
    if (!movil) return;
    let pendent = false;
    let x = 0.5, y = 0.5;

    // Un cop per fotograma com a molt: així no fa feina de més
    function pintar() {
      pendent = false;
      movil.style.setProperty("--ry", ((x - 0.5) * 22).toFixed(2) + "deg");
      movil.style.setProperty("--rx", ((0.5 - y) * 14).toFixed(2) + "deg");
      movil.style.setProperty("--llum", (100 - x * 100).toFixed(1) + "%");
    }

    targeta.addEventListener("mouseenter", () => {
      movil.classList.add("seguint");
      movil.style.setProperty("--ty", "-6px");
      movil.style.setProperty("--brill", "1");
    });
    targeta.addEventListener("mousemove", (e) => {
      const caixa = targeta.getBoundingClientRect();
      x = (e.clientX - caixa.left) / caixa.width;
      y = (e.clientY - caixa.top) / caixa.height;
      if (!pendent) { pendent = true; requestAnimationFrame(pintar); }
    });
    targeta.addEventListener("mouseleave", () => {
      movil.classList.remove("seguint");   // torna al seu lloc a poc a poc
      ["--rx", "--ry", "--ty", "--brill"].forEach((v) => movil.style.removeProperty(v));
    });
  });
}
