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

// ===== Al mòbil: quan el mous amb la mà (giroscopi) =====
// Només als mòbils que donen el giroscopi sense demanar permís (Android): a l'iPhone,
// sense permís, simplement no arriba cap moviment i no passa res.
// A l'iPhone caldria sortir un avís de «permetre accés al moviment», i no ho volem.
// No fem servir la posició absoluta del mòbil, sinó el CANVI: comparem amb una
// mitjana que el segueix a poc a poc. Així, si el deixes quiet (de la manera que
// sigui), les demos tornen al seu lloc.
if (!ambRatoli && !quiet && "DeviceOrientationEvent" in window) {
  const moviles = [...document.querySelectorAll(".destacado .movil")];
  let mitjaB = null, mitjaG = 0, gx = 0, gy = 0, pendent = false;
  const limit = (n, m) => Math.max(-m, Math.min(m, n));

  function pintar() {
    pendent = false;
    moviles.forEach((m) => {
      m.style.setProperty("--gx", gx.toFixed(2) + "deg");
      m.style.setProperty("--gy", gy.toFixed(2) + "deg");
      m.style.setProperty("--gl", (gy * -4).toFixed(1) + "%");
    });
  }

  addEventListener("deviceorientation", (e) => {
    if (e.beta == null || e.gamma == null) return;
    if (mitjaB === null) { mitjaB = e.beta; mitjaG = e.gamma; }
    mitjaB += (e.beta - mitjaB) * 0.03;    // la mitjana va darrere, a poc a poc
    mitjaG += (e.gamma - mitjaG) * 0.03;
    const nouX = limit((mitjaB - e.beta) * 0.6, 12);
    const nouY = limit((e.gamma - mitjaG) * 0.6, 12);
    if (Math.abs(nouX - gx) < 0.05 && Math.abs(nouY - gy) < 0.05) return;   // quiet: no cal repintar
    gx = nouX; gy = nouY;
    if (!pendent) { pendent = true; requestAnimationFrame(pintar); }
  }, { passive: true });
}
