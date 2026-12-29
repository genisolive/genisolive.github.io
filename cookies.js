// ===== Bàner de galetes (cookies) + Microsoft Clarity =====
// Clarity (mapes de calor i gravacions) NOMÉS es carrega si el visitant prem «Acceptar».
// Si prem «Rebutjar», no es carrega res. La tria es desa al navegador (localStorage)
// i es pot canviar des de l'avís legal (botó «Canviar la meva tria»).
//
// Per canviar de projecte de Clarity, només cal canviar aquest codi:
const CLARITY_ID = "zvynenn218";

(function () {
  const CLAU = "cookies";            // "si" o "no" al localStorage
  const textos = {
    ca: {
      titol: "Galetes",
      text: "Faig servir Microsoft Clarity per veure on clica la gent i millorar la web. Només funciona si ho acceptes.",
      mes: "Política de galetes",
      si: "Acceptar",
      no: "Rebutjar",
    },
    es: {
      titol: "Cookies",
      text: "Uso Microsoft Clarity para ver dónde hace clic la gente y mejorar la web. Solo funciona si lo aceptas.",
      mes: "Política de cookies",
      si: "Aceptar",
      no: "Rechazar",
    },
    en: {
      titol: "Cookies",
      text: "I use Microsoft Clarity to see where people click and improve the site. It only runs if you accept.",
      mes: "Cookie policy",
      si: "Accept",
      no: "Reject",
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

  // ----- Estil del bàner: vidre transparent («liquid glass») -----
  const estil = document.createElement("style");
  estil.textContent = `
    .galetes {
      position: fixed; z-index: 50;
      left: 50%; bottom: calc(18px + env(safe-area-inset-bottom));
      width: min(560px, calc(100% - 24px));
      transform: translate(-50%, 24px); opacity: 0;
      transition: opacity 260ms ease, transform 420ms cubic-bezier(0.23, 1, 0.32, 1);
      display: flex; align-items: center; gap: 16px;
      padding: 16px 16px 16px 22px;
      border-radius: 26px;
      font-family: "Geist", system-ui, -apple-system, sans-serif;
      color: #142019;
      background: linear-gradient(135deg, rgba(255,255,255,0.58), rgba(255,255,255,0.30));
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
    .galetes .botons { display: flex; gap: 8px; flex-shrink: 0; }
    /* Els dos botons iguals: rebutjar ha de ser tan fàcil com acceptar */
    .galetes button {
      font: inherit; font-size: 0.88rem; font-weight: 600; cursor: pointer;
      padding: 11px 20px; border-radius: 999px;
      color: #142019;
      background: rgba(255,255,255,0.55);
      border: 1px solid rgba(20,32,25,0.18);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.9);
      transition: background 160ms ease, transform 160ms ease;
    }
    .galetes button:hover { background: rgba(255,255,255,0.85); }
    .galetes button:active { transform: scale(0.97); }
    .galetes button:focus-visible { outline: 2px solid #3d7a2a; outline-offset: 2px; }
    @media (max-width: 560px) {
      .galetes { flex-direction: column; align-items: stretch; gap: 12px; padding: 18px; }
      .galetes .botons button { flex: 1; }
    }
    /* Si el navegador no sap fer vidre, fons gairebé opac perquè es llegeixi */
    @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
      .galetes { background: rgba(255,255,255,0.95); }
    }
    @media (prefers-reduced-motion: reduce) { .galetes { transition: none; } }
  `;
  document.head.appendChild(estil);

  // ----- El bàner -----
  let banner = null;
  function pintarTextos() {
    if (!banner) return;
    const t = textos[idioma()];
    banner.querySelector("p").innerHTML =
      `<strong>${t.titol}.</strong> ${t.text} <a href="${enllacInfo[idioma()]}">${t.mes}</a>`;
    banner.querySelector("[data-tria='no']").textContent = t.no;
    banner.querySelector("[data-tria='si']").textContent = t.si;
    banner.setAttribute("aria-label", t.titol);
  }

  function mostrar() {
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "galetes";
    banner.setAttribute("role", "region");
    banner.innerHTML = `<p></p><div class="botons"><button type="button" data-tria="no"></button><button type="button" data-tria="si"></button></div>`;
    pintarTextos();
    banner.addEventListener("click", (e) => {
      const boto = e.target.closest("[data-tria]");
      if (!boto) return;
      const tria = boto.dataset.tria;
      desar(tria);
      if (tria === "si") carregarClarity(); else treureClarity();
      amagar();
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

  // Per al botó «Canviar la meva tria» de l'avís legal
  window.obrirGaletes = mostrar;

  // ----- En obrir la pàgina -----
  const tria = llegir();
  if (tria === "si") carregarClarity();
  else if (tria !== "no") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostrar);
    else mostrar();
  }
})();
