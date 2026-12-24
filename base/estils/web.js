// Horari en directe, mapa i formulari. Les dades surten de la fitxa.
(() => {
  const D = JSON.parse(document.getElementById("dades").textContent), T = D.textos;
  const $ = (id) => document.getElementById(id);
  const omple = (text, valors) => text.replace(/\{(\w+)\}/g, (_, k) => valors[k] ?? "");
  const hora = (m) => `${Math.floor((m % 1440) / 60)}:${String(m % 60).padStart(2, "0")}`;

  // Dia i hora d'ara a Barcelona, encara que el mòbil tingui una altra zona horària
  function ara() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { avui: `${p.year}-${p.month}-${p.day}`, minuts: p.hour * 60 + +p.minute };
  }
  const suma = (dia, n) => { const d = new Date(dia); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const diaSetmana = (dia) => new Date(dia).getUTCDay();
  const idioma = D.idioma === "en" ? "en-GB" : D.idioma;
  const dataLlarga = (dia, opcions) => new Intl.DateTimeFormat(idioma, { timeZone: "UTC", ...opcions }).format(new Date(dia));
  function tramsDe(dia) {
    if (D.festius.includes(`${dia.slice(8)}-${dia.slice(5, 7)}`) || D.vacances.some((v) => dia >= v.de && dia <= v.a)) return [];
    return D.trams[diaSetmana(dia)];
  }

  function pintaEstat() {
    const { avui, minuts } = ara(), ahir = suma(avui, -1);
    const obert = tramsDe(avui).find(([a, b]) => minuts >= a && minuts < b) || tramsDe(ahir).find(([, b]) => minuts + 1440 < b);
    let text = T.tancatSense;
    if (obert) text = omple(T.obert, { h: hora(obert[1]) });
    else for (let i = 0; i < 60; i++) {
      const dia = suma(avui, i), tram = tramsDe(dia).find(([a]) => i || a > minuts);
      if (!tram) continue;
      const nom = i > 6 ? dataLlarga(dia, { day: "numeric", month: "long" }) : dataLlarga(dia, { weekday: "long" });
      const quan = i === 0 ? T.avui : i === 1 ? T.dema : omple(i > 6 && D.idioma === "ca" ? "el {dia}" : T.elDia, { dia: nom });
      text = omple(T.tancatAra, { quan, h: hora(tram[0]) }); break;
    }
    if ($("estat").textContent !== text) $("estat").textContent = text;
    $("estat").classList.toggle("obert", !!obert);
    document.querySelectorAll("tr[data-dia]").forEach((f) => f.classList.toggle("avui", +f.dataset.dia === diaSetmana(avui)));
    document.querySelectorAll("[data-fins]").forEach((v) => { v.hidden = v.dataset.fins < avui; });
  }
  pintaEstat();
  setInterval(pintaEstat, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) pintaEstat(); });

  // El mapa de Google només es carrega si algú el demana
  $("veure-mapa").addEventListener("click", () => {
    const marc = document.createElement("iframe");
    marc.src = D.mapa; marc.title = D.mapaTitol; marc.referrerPolicy = "no-referrer-when-downgrade"; marc.tabIndex = 0;
    $("mapa").replaceChildren(marc); marc.focus();
  });

  // Negocis inventats: els telèfons i enllaços no existeixen
  let espera;
  document.querySelectorAll("[data-inventat]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const avis = $("avis-mostra");
    avis.textContent = T.mostraEnllac; avis.classList.add("visible");
    clearTimeout(espera); espera = setTimeout(() => avis.classList.remove("visible"), 3500);
  }));

  // ---------- Formulari ----------
  const form = $("form");
  if (!form) return;
  const F = D.form, c = form.elements;
  const mostraError = (camp, text) => {
    const p = $("e-" + camp); p.textContent = text || ""; p.hidden = !text;
    c[camp].setAttribute("aria-invalid", String(!!text));
    return !text;
  };
  // Hores cada 30 minuts, fins a mitja hora abans de tancar. Avui, amb una hora de marge
  function hores(dia) {
    const { avui, minuts } = ara(), llista = [];
    for (const [a, b] of tramsDe(dia)) for (let m = a; m <= b - 30 && m < 1440; m += 30) if (dia > avui || m >= minuts + 60) llista.push(m);
    return dia < avui ? [] : llista;
  }
  function revisaDia() {
    const dia = c.dia.value, abans = c.hora.value;
    if (!dia) { c.hora.replaceChildren(new Option(T.triaDia, "")); return mostraError("dia", T.errDia); }
    const llista = hores(dia);
    c.hora.replaceChildren(new Option(llista.length ? T.triaHora : T.senseHores, ""), ...llista.map((m) => new Option(hora(m), hora(m))));
    if (llista.some((m) => hora(m) === abans)) c.hora.value = abans;
    return mostraError("dia", dia < ara().avui ? T.errDia : !tramsDe(dia).length ? T.diaTancat : llista.length ? "" : T.senseHores);
  }
  if (c.dia) { c.dia.min = ara().avui; c.dia.addEventListener("change", revisaDia); }
  const proves = {
    text: () => mostraError("text", c.text.value.trim() ? "" : T.errText),
    dia: revisaDia,
    hora: () => mostraError("hora", c.hora.value ? "" : T.errHora),
    nom: () => mostraError("nom", c.nom.value.trim() ? "" : T.errNom),
    telefon: () => mostraError("telefon", /^(\+|00)(?!34)\d{7,14}$|^((\+|00)34)?[6-9]\d{8}$/.test(c.telefon.value.replace(/[\s.()-]/g, "")) ? "" : T.errTelefon),
    privacitat: () => mostraError("privacitat", c.privacitat.checked ? "" : T.errPrivacitat),
  };
  form.addEventListener("input", (e) => { const p = $("e-" + e.target.name); if (p && !p.hidden && e.target.name !== "dia") proves[e.target.name]?.(); });

  const resposta = $("resposta"), boto = form.querySelector("[type=submit]");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const camps = ["text", "dia", "hora", "nom", "telefon", "privacitat"].filter((n) => c[n]);
    const dolents = camps.filter((n) => !proves[n]());
    if (dolents.length) { resposta.textContent = ""; c[dolents[0]].focus(); return; }
    if (c.web.value) return;                               // ho ha omplert un robot
    const v = { nom: c.nom.value.trim(), telefon: c.telefon.value.trim(), h: c.hora?.value, persones: c.persones?.value, servei: c.servei?.value, que: c.text?.value.trim(), dia: c.dia && dataLlarga(c.dia.value, { weekday: "long", day: "numeric", month: "long" }) };
    const missatge = [omple(T.hola, v), F.tipus === "missatge" ? v.que : omple(T[F.tipus], v), c.nota?.value.trim(), omple(T.telefon, v)].filter(Boolean).join("\n");
    if (D.mostra) { resposta.textContent = `${T.mostra}\n\n${missatge}`; return; }
    if (F.envia === "whatsapp") { window.open(`${F.wa}?text=${encodeURIComponent(missatge)}`, "_blank", "noopener"); return; }
    boto.disabled = true; resposta.textContent = T.enviant;
    try {
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify({ access_key: F.clau, subject: `Web ${F.negoci}: ${v.nom}`, from_name: F.negoci, name: v.nom, phone: v.telefon, message: missatge }) });
      if (!r.ok) throw new Error(r.status);
      form.reset(); if (c.dia) c.hora.replaceChildren(new Option(T.triaDia, "")); resposta.textContent = T.enviat;
    } catch (err) { resposta.textContent = T.errEnviar; }
    boto.disabled = false;
  });
})();
