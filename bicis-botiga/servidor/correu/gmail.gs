// ============================================================
//  CORREUS DE LA BOTIGA · Google Apps Script (gratuït)
//  Envia, des d'aquest Gmail, el correu del client i el de la botiga
//  quan el servidor avisa que s'ha pagat una compra.
//
//  1. Executa «provar» un cop i dona-li permís: rebràs un correu.
//  2. Implementa > Implementació nova > Aplicació web
//     Executa com a: jo · Qui hi té accés: qualsevol persona
//  3. L'adreça que acaba en /exec va a Cloudflare, a CORREU_URL.
//     Qui la tingui pot enviar correus en nom teu: no la comparteixis.
// ============================================================
const NOM = "Radi · Bicis i taller";
const MAXIM_DIA = 40; // compres al dia: fre per si algú abusa de l'adreça

function doPost(e) {
  const pany = LockService.getScriptLock();
  pany.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!/^cs_\w+$/.test(d.id)) return resposta_("dades");
    const memoria = PropertiesService.getScriptProperties();
    const fetes = JSON.parse(memoria.getProperty("fetes") || "[]");
    if (fetes.includes(d.id)) return resposta_("ok"); // aquesta compra ja està avisada
    const avui = Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd");
    const compte = JSON.parse(memoria.getProperty("compte") || "{}");
    const quants = compte.dia === avui ? compte.quants : 0;
    if (quants >= MAXIM_DIA) return resposta_("massa correus avui");

    const jo = Session.getEffectiveUser().getEmail();
    MailApp.sendEmail({ to: jo, subject: d.botiga.assumpte, body: d.botiga.text, name: NOM });
    // Des d'aquí es dona per avisada: si l'adreça del client és dolenta, la botiga no ho ha de rebre cada 5 minuts
    memoria.setProperty("fetes", JSON.stringify(fetes.concat(d.id).slice(-100)));
    memoria.setProperty("compte", JSON.stringify({ dia: avui, quants: quants + 1 }));
    if (d.client) {
      try { MailApp.sendEmail({ to: d.client.a, subject: d.client.assumpte, body: d.client.text, name: NOM }); }
      catch (error) { MailApp.sendEmail(jo, "No s'ha pogut avisar un client", `${d.botiga.text}\n\nMotiu: ${error.message}`); }
    }
    return resposta_("ok");
  } catch (error) {
    return resposta_("error: " + error.message);
  } finally {
    pany.releaseLock();
  }
}

function resposta_(text) { return ContentService.createTextOutput(text); }

function provar() {
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "Els correus de la botiga funcionen", "Ja tens el permís donat. Ara falta el pas de la implementació.");
}
