# Base per fer webs de clients

Omples una fitxa amb les dades del negoci i en surt una primera versió de la web, que després acabes de polir.

## Preparar l'ordinador (només una vegada)

1. Instal·la Node.js des de [nodejs.org](https://nodejs.org) (la versió LTS).
2. Obre el Terminal, entra a aquesta carpeta (`cd` i arrossega-hi la carpeta `base`) i escriu `npm install`.

## Fer una web

1. **Pregunta.** Fes servir [QUESTIONARI.md](QUESTIONARI.md) amb el client.
2. **Crea la carpeta:** `node nou.js "Bar Pepet"`
3. **Omple** `clients/bar-pepet/fitxa.js` i posa les fotos a `clients/bar-pepet/fotos/`. Pots mirar com està fet `clients/exemple/fitxa.js`.
4. **Fes la web:** `node crear.js bar-pepet`. Si falta alguna cosa, t'ho diu en català.
5. **Mira-la:** `node veure.js bar-pepet` i obre l'adreça que surt.

Per canviar un preu o l'horari, canvia la fitxa i repeteix el pas 4. No toquis `web/` a mà: es torna a fer sencera cada vegada.

## Els tres estils

| Estil | Com és | Per a qui pot anar bé |
|---|---|---|
| `modern` | Lletra gran i neta, línies fines | Botigues, forns, estudis |
| `classic` | Serif elegant, centrat, carta com les de paper | Restaurants, floristeries |
| `barri` | Rètol gruixut, color fort, vores marcades | Bars, hamburgueseries, tallers |

Tria dos colors i la base ajusta els altres perquè tot es llegeixi. És un punt de partida: afegeix-hi algun detall propi de cada negoci, perquè dues webs no s'assemblin massa. Els estils són a `estils/`.

## Abans de publicar

- [ ] El client ha revisat textos, preus, al·lèrgens i horari
- [ ] Has enviat un missatge de prova amb el formulari i li ha arribat
- [ ] La fitxa té el titular i el NIF. L'avís legal és un model senzill: que el revisi algú que hi entengui
- [ ] `adrecaWeb` té l'adreça definitiva i `publicada` és `true` (fins llavors Google no la mostra)
- [ ] L'has mirada en un mòbil de veritat

Per publicar-la, puja el contingut de `web/` a l'allotjament del client.

## Compte

- **Aquest repositori és públic.** Les carpetes de clients no s'hi pugen (ho evita `.gitignore`), només l'exemple inventat. Per tant tampoc no en queda cap còpia a GitHub: guarda-les en un repositori privat de cada client.
- Per rebre el formulari per correu, crea una clau gratuïta a [web3forms.com](https://web3forms.com) amb el correu del client i posa-la a `formulari.clau`.
- No inclou botiga amb pagament. Per a això, mira `bicis-botiga/`.
- Si canvies la base, comprova que tot segueix bé amb `npm run prova`.

Fotos de l'exemple: Unsplash.
