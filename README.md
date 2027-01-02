# Portafolio: webs para comercios locales

Web publicada en **https://genisolive.github.io**

| Carpeta | Ejercicio | Estado |
|---|---|---|
| `/` (raíz) | 1. Portada del portafolio | ✅ |
| `/cafeteria` | 2. Cafetería «La Tassa Lenta» | ✅ |
| `/peluqueria` | 3. Peluquería «Arrel» (Granollers, estilo granate) | ✅ |
| `/restaurante` | 4. Restaurante «Fonda Ermengol» (estética Boutique, una dirección por idioma: `/restaurante/es/`, `/restaurante/en/`) | ✅ |
| `/hamburgueseria` | 5. Hamburguesería «La Mossegada» (Llefià, estilo bar de toda la vida) | ✅ |
| `/rostisseria` | Botiga de mostra «Ca la Flama»: carrito, hora de recollida i pagament simulat (productes, preus i horari a `carta.js`) | ✅ |
| `/bicis-botiga` | Exemple del pla «Botiga en línia»: Radi amb cistella, talles, recollida o enviament a casa i pagament simulat (productes, preus i cost d'enviament a `cataleg.js`; comparteix estils i textos amb `/bicis`). Si es toca `cataleg.js`, cal executar `node bicis-botiga/generar-cataleg.js`. El pagament de prova amb Stripe s'explica a `bicis-botiga/servidor/README.md` | ✅ |
| `/tienda` | 6. Tienda local | ⏳ |

Hecho con HTML y CSS, sin frameworks, y alojado gratis en GitHub Pages.

## Idiomas: catalán, castellano e inglés

Cada idioma tiene su propia dirección (así Google los encuentra todos):

| Dirección | Idioma |
|---|---|
| `genisolive.github.io/` | Catalán |
| `genisolive.github.io/es/` | Castellano |
| `genisolive.github.io/en/` | Inglés |

**Cómo cambiar un texto o algo de la página:**

1. Cambia `plantilla.html` (la estructura) o `idioma.js` (los textos de los 3 idiomas).
2. En la Terminal, dentro de esta carpeta, ejecuta: `node generar-idiomas.js`
3. Se crean solos `index.html`, `es/index.html` y `en/index.html`. No los edites a mano.

## Restaurante «Fonda Ermengol»: cómo cambiar un texto

1. Cambia `restaurante/textos.js` (textos de los 3 idiomas, carta, menús y vinos) o `restaurante/plantilla.html` (la estructura).
2. En la Terminal, dentro de esta carpeta: `node restaurante/generar.js`
3. Se crean solos `restaurante/index.html`, `restaurante/es/index.html`, `restaurante/en/index.html` y el aviso legal. No los edites a mano.

## Fotos de les demos (mòbil)

Al mòbil, el portafoli ensenya una foto de cada demo (`assets/demos/`) en lloc de la web de verdad, perquè no es quedi sense memòria. Si canvies la portada d'una demo, torna a fer les fotos amb `node generar-fotos-demos.js` (les instruccions són a dalt del fitxer).

## Seguridad

Cada página lleva arriba una lista de lo que puede cargar (Content-Security-Policy). Lo que no está en la lista, el navegador lo bloquea.

- Si añades una página, cambias un `<script>` escrito dentro de un HTML o quieres cargar algo de otra web (un vídeo, otro mapa...), mira `seguretat.js` y ejecuta: `node seguretat.js`
- Este repositorio es público: nunca subas contraseñas ni claves. `.gitignore` frena los archivos típicos (`.env`, `.dev.vars`).
