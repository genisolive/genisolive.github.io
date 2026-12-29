// ===== Bàner de galetes (cookies) + Microsoft Clarity =====
// Tres botons: «Acceptar totes», «Només essencials» i «Personalitzar».
// «Personalitzar» obre un panell amb cada tipus de galeta i un interruptor:
//   - Essencials: sempre actives (l'idioma i la teva tria del bàner).
//   - Analítica: Microsoft Clarity (mapes de calor). Només es carrega si està activada.
// La tria es desa al navegador (localStorage) i es pot canviar des de l'avís legal
// (botó «Canviar la meva tria»).
//
// Per canviar de projecte de Clarity, només cal canviar aquest codi:
const CLARITY_ID = "zvynenn218";

(function () {
  const CLAU = "cookies";            // "si" (analítica activada) o "no" al localStorage
  const textos = {
    ca: {
      titol: "Galetes",
      text: "Les essencials fan que la web funcioni. Si vols, també faig servir Microsoft Clarity per veure on clica la gent i millorar la web.",
      mes: "Política de galetes",
      totes: "Acceptar totes",
      essencials: "Només essencials",
      personalitzar: "Personalitzar",
      desar: "Desar la tria",
      tornar: "Enrere",
      catEss: "Essencials",
      catEssText: "Desen l'idioma que tries i la teva resposta a aquest bàner. Sense elles la web no funciona bé.",
      sempre: "Sempre actives",
      catAna: "Analítica",
      catAnaText: "Microsoft Clarity: mapes de calor i com es mou la gent per la web, de manera anònima. Galetes _clck i _clsk.",
    },
    es: {
      titol: "Cookies",
      text: "Las esenciales hacen que la web funcione. Si quieres, también uso Microsoft Clarity para ver dónde hace clic la gente y mejorar la web.",
      mes: "Política de cookies",
      totes: "Aceptar todas",
      essencials: "Solo esenciales",
      personalitzar: "Personalizar",
      desar: "Guardar mi elección",
      tornar: "Atrás",
      catEss: "Esenciales",
      catEssText: "Guardan el idioma que eliges y tu respuesta a este banner. Sin ellas la web no funciona bien.",
      sempre: "Siempre activas",
      catAna: "Analítica",
      catAnaText: "Microsoft Clarity: mapas de calor y cómo se mueve la gente por la web, de forma anónima. Cookies _clck y _clsk.",
    },
    en: {
      titol: "Cookies",
      text: "Essential cookies make the site work. If you like, I also use Microsoft Clarity to see where people click and improve the site.",
      mes: "Cookie policy",
      totes: "Accept all",
      essencials: "Essential only",
      personalitzar: "Customise",
      desar: "Save my choice",
      tornar: "Back",
      catEss: "Essential",
      catEssText: "They save the language you choose and your answer to this banner. The site doesn't work properly without them.",
      sempre: "Always on",
      catAna: "Analytics",
      catAnaText: "Microsoft Clarity: heatmaps and how people move around the site, anonymously. Cookies _clck and _clsk.",
    },
  };
  const enllacInfo = { ca: "/avis-legal/#galetes", es: "/avis-legal/#es-cookies", en: "/avis-legal/#en-cookies" };

  const idioma = () => (textos[document.documentElement.lang] ? document.documentElement.lang : "ca");
  const llegir = () => { try { return localStorage.getItem(CLAU); } catch (e) { return null; } };
  const desar = (valor) => { try { localStorage.setItem(CLAU, valor); } catch (e) {} };

  // ----- Clarity -----
  let carregat = false;
  function carregarClarity() {
    if (carregat || !/^[a-z0-9]{6,}$/i.test(CLARITY_ID)) return;
    carregat = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
    // Li diem a Clarity que el visitant ha donat permís (obligatori a Europa)
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  }

  function treureClarity() {
    if (window.clarity) window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
    // Esborrem les galetes que Clarity hagi pogut deixar
    document.cookie.split(";").forEach((c) => {
      const nom = c.split("=")[0].trim();
      if (/^_cl|^CLID$|^MUID$/.test(nom)) {
        document.cookie = nom + "=; Max-Age=0; path=/";
        document.cookie = nom + "=; Max-Age=0; path=/; domain=." + location.hostname;
      }
    });
  }

  function aplicar(analitica) {
    desar(analitica ? "si" : "no");
    if (analitica) carregarClarity(); else treureClarity();
    amagar();
  }

  // ----- Estil del bàner: vidre transparent («liquid glass») -----
  const estil = document.createElement("style");
  estil.textContent = `
    .galetes {
      position: fixed; z-index: 50;
      left: 50%; bottom: calc(18px + env(safe-area-inset-bottom));
      width: min(640px, calc(100% - 24px));
      max-height: calc(100vh - 36px); overflow-y: auto;
      transform: translate(-50%, 24px); opacity: 0;
      transition: opacity 260ms ease, transform 420ms cubic-bezier(0.23, 1, 0.32, 1);
      padding: 18px 18px 18px 22px;
      border-radius: 26px;
      font-family: "Geist", system-ui, -apple-system, sans-serif;
      color: #142019;
      background: linear-gradient(135deg, rgba(255,255,255,0.62), rgba(255,255,255,0.34));
      border: 1px solid rgba(255,255,255,0.65);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.9),
        inset 0 -1px 0 rgba(255,255,255,0.25),
        0 18px 50px rgba(20,32,25,0.22);
      backdrop-filter: blur(22px) saturate(1.7);
      -webkit-backdrop-filter: blur(22px) saturate(1.7);
    }
    /* Reflex de llum a dalt, com el vidre d'Apple */
    .galetes::before {
      content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
      background: linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0) 45%);
      mix-blend-mode: soft-light;
    }
    .galetes.visible { opacity: 1; transform: translate(-50%, 0); }
    .galetes p { margin: 0; font-size: 0.88rem; line-height: 1.45; }
    .galetes strong { font-weight: 600; }
    .galetes a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
    .galetes .botons { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 14px; }
    /* Tots els botons iguals: rebutjar ha de ser tan fàcil com acceptar */
    .galetes button {
      font: inherit; font-size: 0.86rem; font-weight: 600; cursor: pointer;
      padding: 10px 18px; border-radius: 999px;
      color: #142019;
      background: rgba(255,255,255,0.55);
      border: 1px solid rgba(20,32,25,0.18);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.9);
      transition: background 160ms ease, transform 160ms ease;
    }
    .galetes button:hover { background: rgba(255,255,255,0.85); }
    .galetes button:active { transform: scale(0.97); }
    .galetes button:focus-visible, .galetes input:focus-visible + .interruptor { outline: 2px solid #3d7a2a; outline-offset: 2px; }

    /* Panell «Personalitzar» */
    .galetes .panell { display: none; }
    .galetes.obert .resum { display: none; }
    .galetes.obert .panell { display: block; }
    .galetes .categoria {
      display: flex; align-items: center; gap: 16px;
      padding: 12px 14px; margin-top: 10px;
      border-radius: 18px;
      background: rgba(255,255,255,0.45);
      border: 1px solid rgba(255,255,255,0.7);
    }
    .galetes .categoria div { flex: 1; }
    .galetes .categoria p + p { margin-top: 2px; font-size: 0.8rem; color: #4d5a52; }
    .galetes .sempre { font-size: 0.78rem; font-weight: 600; color: #336823; white-space: nowrap; }
    /* Interruptor com el de l'iPhone */
    .galetes label { position: relative; flex-shrink: 0; cursor: pointer; }
    .galetes input { position: absolute; opacity: 0; width: 1px; height: 1px; }
    .galetes .interruptor {
      display: block; width: 46px; height: 28px; border-radius: 999px;
      background: rgba(20,32,25,0.25);
      transition: background 200ms ease;
    }
    .galetes .interruptor::after {
      content: ""; position: absolute; top: 3px; left: 3px;
      width: 22px; height: 22px; border-radius: 50%;
      background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.2);
      transition: transform 260ms cubic-bezier(0.23, 1, 0.32, 1);
    }
    .galetes input:checked + .interruptor { background: #3d7a2a; }
    .galetes input:checked + .interruptor::after { transform: translateX(18px); }

    @media (max-width: 560px) {
      .galetes { padding: 18px; }
      .galetes .botons button { flex: 1 1 40%; }
      .galetes .resum .botons button:last-child { flex-basis: 100%; }
    }
    /* Si el navegador no sap fer vidre, fons gairebé opac perquè es llegeixi */
    @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
      .galetes { background: rgba(255,255,255,0.95); }
    }
    @media (prefers-reduced-motion: reduce) { .galetes, .galetes .interruptor::after { transition: none; } }
  `;
  document.head.appendChild(estil);

  // ----- El bàner -----
  let banner = null;
  function pintarTextos() {
    if (!banner) return;
    const t = textos[idioma()];
    const posa = (sel, text) => { banner.querySelector(sel).textContent = text; };
    banner.querySelector(".resum p").innerHTML =
      `<strong>${t.titol}.</strong> ${t.text} <a href="${enllacInfo[idioma()]}">${t.mes}</a>`;
    posa("[data-accio='essencials']", t.essencials);
    posa("[data-accio='totes']", t.totes);
    posa("[data-accio='personalitzar']", t.personalitzar);
    posa("[data-accio='tornar']", t.tornar);
    posa("[data-accio='desar']", t.desar);
    posa(".panell-titol", t.titol);
    posa(".cat-ess-nom", t.catEss);
    posa(".cat-ess-text", t.catEssText);
    posa(".sempre", t.sempre);
    posa(".cat-ana-nom", t.catAna);
    posa(".cat-ana-text", t.catAnaText);
    banner.querySelector("input").setAttribute("aria-label", t.catAna);
    banner.setAttribute("aria-label", t.titol);
  }

  function mostrar() {
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "galetes";
    banner.setAttribute("role", "region");
    banner.innerHTML = `
      <div class="resum">
        <p></p>
        <div class="botons">
          <button type="button" data-accio="essencials"></button>
          <button type="button" data-accio="totes"></button>
          <button type="button" data-accio="personalitzar"></button>
        </div>
      </div>
      <div class="panell">
        <p><strong class="panell-titol"></strong></p>
        <div class="categoria">
          <div><p><strong class="cat-ess-nom"></strong></p><p class="cat-ess-text"></p></div>
          <span class="sempre"></span>
        </div>
        <div class="categoria">
          <div><p><strong class="cat-ana-nom"></strong></p><p class="cat-ana-text"></p></div>
          <label><input type="checkbox"><span class="interruptor"></span></label>
        </div>
        <div class="botons">
          <button type="button" data-accio="tornar"></button>
          <button type="button" data-accio="desar"></button>
        </div>
      </div>`;
    banner.querySelector("input").checked = llegir() === "si";
    pintarTextos();
    banner.addEventListener("click", (e) => {
      const boto = e.target.closest("[data-accio]");
      if (!boto) return;
      const accio = boto.dataset.accio;
      if (accio === "totes") aplicar(true);
      else if (accio === "essencials") aplicar(false);
      else if (accio === "desar") aplicar(banner.querySelector("input").checked);
      else if (accio === "personalitzar") { banner.classList.add("obert"); banner.querySelector("input").focus(); }
      else if (accio === "tornar") { banner.classList.remove("obert"); banner.querySelector("[data-accio='personalitzar']").focus(); }
    });
    document.body.appendChild(banner);
    requestAnimationFrame(() => requestAnimationFrame(() => banner.classList.add("visible")));
  }

  function amagar() {
    if (!banner) return;
    const b = banner;
    banner = null;
    b.classList.remove("visible");
    setTimeout(() => b.remove(), 450);
  }

  // Si es canvia d'idioma amb els botons CA/ES/EN, el bàner també canvia
  new MutationObserver(pintarTextos).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // Per al botó «Canviar la meva tria» de l'avís legal: obre directament el panell
  window.obrirGaletes = function () {
    mostrar();
    banner.classList.add("obert");
  };

  // ----- En obrir la pàgina -----
  const tria = llegir();
  if (tria === "si") carregarClarity();
  else if (tria !== "no") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostrar);
    else mostrar();
  }
})();
