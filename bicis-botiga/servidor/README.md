# Servidor de la botiga Radi (mode de prova)

Fa que la botiga cobri de veritat a través de Stripe, amb targetes de prova i sense diners reals.
Es posa en marxa a Cloudflare (gratis) amb aquest botó:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/genisolive/genisolive.github.io/tree/main/bicis-botiga/servidor)

Demana dues dades, que es guarden a Cloudflare i **no s'han d'escriure mai en aquest repositori**, que és públic:

- `STRIPE_SECRET_KEY`: la clau secreta de prova de Stripe (`sk_test_…`). Amb una clau de veritat, el servidor es nega a cobrar.
- `CONTRASENYA`: la de la pantalla de comandes. Ha de tenir 10 caràcters o més.

## Com es prova

1. L'adreça del servidor (`https://….workers.dev`) va a `SERVIDOR`, a `../cataleg.js`.
2. S'obre la botiga amb `?prova` al final: `genisolive.github.io/bicis-botiga/?prova`. Sense `?prova`, el pagament continua sent simulat.
3. Es paga amb la targeta `4242 4242 4242 4242`, una data futura i qualsevol CVC. Amb `4000 0000 0000 0002`, el banc la rebutja.
4. La comanda surt a `/comandes` del servidor i al panell de Stripe.

## Els correus (opcional)

Quan es paga una compra, el client i la botiga reben un correu des d'un compte de Gmail. El codi que s'ha d'enganxar a script.google.com, amb els passos, és a `correu/gmail.gs`. L'adreça que dona (acaba en `/exec`) es guarda a Cloudflare com a secret, amb el nom `CORREU_URL`. **És secreta:** qui la tingui pot enviar correus des d'aquell Gmail.

Si el client tanca la pàgina just després de pagar, el correu surt igualment: el servidor ho repassa cada 5 minuts.

## On és el servidor en marxa

Cloudflare fa servir una còpia d'aquesta carpeta, al repositori `genisolive/botiga-radi`. Un canvi fet aquí s'ha de copiar allà.

## Quan canviï un preu

Després de tocar `cataleg.js`, cal executar `node bicis-botiga/generar-cataleg.js`. El servidor llegeix els preus de `cataleg.json`, mai del navegador del client.

## Què falta abans de fer-la servir amb un client de veritat

- El compte de Stripe del comerç, verificat, i acceptar claus de veritat (`clauDeProva` a `src/index.js`).
- Que una peça única (les bicis de segona mà) no es pugui vendre dues vegades.
- Els correus, des del Gmail o el domini del comerç.
- Treure els avisos de «compra de prova» dels correus.
- Limitar els intents de contrasenya.
- Textos legals: condicions de compra, devolucions i privacitat.
- `/comandes` ensenya, com a màxim, les 100 últimes.
