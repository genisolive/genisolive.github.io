// ===== 3D: la muntanya amb profunditat i boira que es mou =====
// Com funciona, pas a pas:
//  1. La portada ja té la foto de la muntanya com a fons (CSS). Aquesta foto
//     surt de seguida i és la que compta per a la velocitat (Lighthouse).
//  2. Quan la pàgina ja ha acabat de carregar i el navegador està lliure, aquest
//     fitxer posa a sobre un <canvas> amb WebGL (el 3D que porta el navegador,
//     sense cap llibreria) que pinta la mateixa foto, però:
//       - amb PROFUNDITAT: un «mapa de profunditat» (assets/profunditat.webp,
//         1,5 KB, blanc = a prop, negre = lluny) diu a quina distància és cada
//         punt. Quan mous el ratolí (o baixes la pàgina al mòbil), el que és a
//         prop es mou més que el que és lluny, com si miressis per una finestra.
//       - amb BOIRA de veritat: núvols fets amb matemàtiques (soroll) que es
//         mouen molt a poc a poc, més espessos a la vall que a l'herba de davant.
//  3. Si el mòbil té «reduir moviment», o no sap fer WebGL, no es fa res:
//     es queda la foto de sempre.
//  4. Només dibuixa mentre la portada es veu: quan baixes, s'atura (bateria) i, al mòbil,
//     es tanca del tot (memòria).
(() => {
  const portada = document.querySelector(".portada");
  if (!portada) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const esMobil = () => matchMedia("(max-width: 760px)").matches;

  // ---------- Els dos programes petits que corren a la targeta gràfica ----------
  const VERTEX = `
    attribute vec2 pos;
    varying vec2 v;
    void main() {
      v = vec2(pos.x * 0.5 + 0.5, 0.5 - pos.y * 0.5);   // (0,0) = a dalt a l'esquerra
      gl_Position = vec4(pos, 0.0, 1.0);
    }`;

  const FRAGMENT = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec2 v;
    uniform sampler2D uFoto, uProf;
    uniform vec2 uA, uB;        // de la pantalla a la foto (com "background-size: cover")
    uniform vec2 uRetall;       // al mòbil la foto és un retall: on comença i quant fa d'ample
    uniform vec2 uMou;          // cap on mirem (ratolí o scroll), de -1 a 1
    uniform float uT, uFosa, uAsp;

    float prof(vec2 p) { return texture2D(uProf, vec2(uRetall.x + p.x * uRetall.y, p.y)).r; }

    // Soroll: números «a l'atzar» però suaus, per fer els núvols
    float atzar(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * 0.1031);
      q += dot(q, q.yzx + 33.33);
      return fract((q.x + q.y) * q.z);
    }
    float soroll(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(atzar(i), atzar(i + vec2(1.0, 0.0)), f.x),
                 mix(atzar(i + vec2(0.0, 1.0)), atzar(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float nuvol(vec2 p) {
      float s = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { s += a * soroll(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
      return s;
    }

    void main() {
      vec2 base = v * uA + uB;
      vec2 desp = uMou * vec2(0.016, 0.012);

      // Profunditat: el que és a prop (blanc) es desplaça més que el que és lluny.
      // Ho fem 3 vegades per afinar (si no, les vores tremolen).
      float d = prof(base);
      vec2 uv = base;
      for (int i = 0; i < 3; i++) { uv = base - desp * (d - 0.3); d = prof(uv); }
      vec3 color = texture2D(uFoto, uv).rgb;

      // Boira: dues capes. La de lluny, gran i lenta; la de prop, més petita i ràpida.
      // Cada capa també es desplaça amb el ratolí (menys la de lluny): així fa 3D.
      float lluny = 1.0 - smoothstep(0.12, 0.7, d);    // 1 = vall i cel, 0 = herba de davant
      vec2 p = vec2(v.x * uAsp, v.y);
      vec2 q1 = p * 1.8 + vec2(uT * 0.016, 0.0) - desp * 3.0;
      vec2 q2 = p * 3.6 + vec2(uT * 0.034, uT * 0.003) - desp * 9.0;
      float n1 = nuvol(q1 + nuvol(q1 * 0.6 + vec2(uT * 0.008, 0.0)));
      float n2 = nuvol(q2);
      float boira = smoothstep(0.42, 0.9, n1) * (0.2 + 0.8 * lluny)
                  + smoothstep(0.5, 0.95, n2) * 0.45 * (0.15 + 0.85 * lluny);
      boira = clamp(boira * 0.62 * uFosa, 0.0, 0.7);
      color = mix(color, vec3(0.93, 0.945, 0.94), boira);

      gl_FragColor = vec4(color, 1.0);
    }`;

  // ---------- Posar-ho en marxa ----------
  function carregar(src) {
    return new Promise((ok, ko) => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = ko;
      img.src = src;
    });
  }

  let aturar = null;   // per parar-ho tot si canvia de mòbil a ordinador

  async function iniciar() {
    const mobil = esMobil();
    // La mateixa foto que ja ha carregat el CSS (ja és a la memòria del navegador)
    const [foto, mapa] = await Promise.all([
      carregar(mobil ? "/assets/fondo-movil.webp" : "/assets/fondo.webp"),
      carregar("/assets/profunditat.webp"),
    ]).catch(() => []);
    if (!foto) return;

    const canvas = document.createElement("canvas");
    canvas.className = "boira-3d";
    canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl) return;
    // Si l'ordinador no té targeta gràfica i el 3D el fa el processador («software»),
    // aniria a batzegades i gastaria molt: ens quedem amb la foto de sempre.
    // (Passa en ordinadors molt vells i també en els robots que mesuren la velocitat.)
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const targeta = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(targeta)) return;

    function compilar(tipus, codi) {
      const s = gl.createShader(tipus);
      gl.shaderSource(s, codi);
      gl.compileShader(s);
      return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // Un triangle gran que tapa tota la pantalla
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "pos");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    function textura(unitat, img) {
      gl.activeTexture(gl.TEXTURE0 + unitat);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    }
    textura(0, foto);
    textura(1, mapa);

    const u = {};
    ["uFoto", "uProf", "uA", "uB", "uRetall", "uMou", "uT", "uFosa", "uAsp"].forEach((n) => { u[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1i(u.uFoto, 0);
    gl.uniform1i(u.uProf, 1);
    // El retall del mòbil: comença al píxel 434 de 2000 i fa 1300 d'ample
    gl.uniform2f(u.uRetall, mobil ? 434 / 2000 : 0, mobil ? 1300 / 2000 : 1);

    // Mida: com el CSS ("cover" + la mateixa posició), amb un 4 % de zoom perquè
    // en moure's no es vegin les vores de la foto
    const ZOOM = 1.04;
    function mida() {
      const W = portada.clientWidth, H = portada.clientHeight;
      const s = Math.max(W / foto.naturalWidth, H / foto.naturalHeight) * ZOOM;
      const dw = foto.naturalWidth * s, dh = foto.naturalHeight * s;

      // Quants píxels dibuixem: tants com té la foto, i no més (més píxels no la farien
      // més nítida, només cansarien el mòbil). I com a molt 2,2 milions en total.
      let dpr = Math.min(window.devicePixelRatio || 1, Math.max(1, foto.naturalWidth / dw));
      if (W * H * dpr * dpr > 2.2e6) dpr = Math.sqrt(2.2e6 / (W * H));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      const [px, py] = getComputedStyle(portada).backgroundPosition.split(" ").map((x) => parseFloat(x) / 100);
      const ox = (W - dw) * (isNaN(px) ? 0.5 : px), oy = (H - dh) * (isNaN(py) ? 0.5 : py);
      gl.uniform2f(u.uA, W / dw, H / dh);
      gl.uniform2f(u.uB, -ox / dw, -oy / dh);
      gl.uniform1f(u.uAsp, W / H);
    }
    mida();

    // ---------- Cap on mirem ----------
    let objX = 0, objY = 0, mouX = 0, mouY = 0;
    let ratoli = false;
    function enMoure(e) {
      ratoli = true;
      objX = (e.clientX / innerWidth) * 2 - 1;
      objY = (e.clientY / innerHeight) * 2 - 1;
    }
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) addEventListener("pointermove", enMoure, { passive: true });

    // ---------- El bucle de dibuix ----------
    const inici = performance.now();
    let visible = true, enMarxa = false, ultim = 0, primer = true;
    const pas = mobil ? 1000 / 30 - 2 : 0;   // al mòbil, 30 fotogrames per segon n'hi ha prou

    function dibuixar(ara) {
      if (!visible || document.hidden) { enMarxa = false; return; }
      requestAnimationFrame(dibuixar);
      if (ara - ultim < pas) return;
      ultim = ara;

      const t = (ara - inici) / 1000;
      // Sense ratolí (mòbil): es balanceja sol una mica, i en baixar la pàgina mirem cap avall
      if (!ratoli) {
        const baixat = Math.min(scrollY / portada.clientHeight, 1);
        objX = Math.sin(t * 0.25) * 0.5;
        objY = -0.2 + baixat * 1.6;
      }
      mouX += (objX - mouX) * 0.05;   // suau: segueix el ratolí amb una mica de retard
      mouY += (objY - mouY) * 0.05;

      gl.uniform2f(u.uMou, mouX, mouY);
      gl.uniform1f(u.uT, t % 1000);
      gl.uniform1f(u.uFosa, Math.min(t / 3, 1));   // la boira apareix a poc a poc
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (primer) {
        primer = false;
        // Fins que no hi ha el primer dibuix, el canvas és transparent: no es veu cap salt
        requestAnimationFrame(() => canvas.classList.add("visible"));
      }
    }
    function engegar() {
      if (enMarxa || !visible || document.hidden) return;
      enMarxa = true;
      requestAnimationFrame(dibuixar);
    }

    // Al mòbil, quan la portada ja no es veu, tanquem el 3D del tot perquè no ocupi memòria
    // (a sota hi ha la mateixa foto). Si tornes a dalt, es torna a engegar.
    let tancar;
    const observador = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      engegar();
      clearTimeout(tancar);
      if (mobil && !visible) tancar = setTimeout(() => { aturar(); esperarPortada(); }, 1000);
    });
    observador.observe(portada);
    document.addEventListener("visibilitychange", engegar);

    let espera;
    function enCanviarMida() {
      clearTimeout(espera);
      espera = setTimeout(() => {
        if (esMobil() !== mobil) { aturar(); iniciar(); }   // ha canviat de foto: tornem a començar
        else mida();
      }, 150);
    }
    addEventListener("resize", enCanviarMida);

    aturar = () => {
      visible = false;
      observador.disconnect();
      removeEventListener("pointermove", enMoure);
      removeEventListener("resize", enCanviarMida);
      document.removeEventListener("visibilitychange", engegar);
      clearTimeout(tancar);
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();   // allibera la targeta gràfica ara mateix
    };
    canvas.addEventListener("webglcontextlost", () => { if (canvas.isConnected) aturar(); });

    portada.prepend(canvas);
    engegar();
  }

  function esperarPortada() {
    const torna = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      torna.disconnect();
      iniciar();
    });
    torna.observe(portada);
  }

  // Comencem quan la pàgina ja ha carregat del tot i el navegador està lliure,
  // perquè no faci anar més lenta la càrrega
  function quanEstiguiLliure() {
    if ("requestIdleCallback" in window) requestIdleCallback(iniciar, { timeout: 2500 });
    else setTimeout(iniciar, 300);
  }
  if (document.readyState === "complete") quanEstiguiLliure();
  else addEventListener("load", quanEstiguiLliure, { once: true });
})();
