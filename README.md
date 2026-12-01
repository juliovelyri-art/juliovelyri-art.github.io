# Web personal de Julio Velasco

Portfolio personal en español e inglés: quién soy, mi trabajo de día, NUDO, mis experimentos con IA (cada uno con su ficha) y cómo trabajo.

- En vivo: https://juliovelyri.com/ (GitHub Pages en juliovelyri-art/juliovelyri-art.github.io; DNS en Cloudflare)
- Hecho con Vite, GSAP, Lenis y tipografías Archivo, Geist, Gloock y Poppins (la de NUDO), todo autoalojado.
- Se publica solo en GitHub Pages con cada push a `main` (ver `.github/workflows/deploy.yml`).

## Trabajar en local

```bash
npm install
npm run dev      # genera las páginas y abre http://localhost:5173
npm run build    # genera dist/
node site/build.mjs   # solo regenera las páginas HTML
```

## Cómo está montada

Las páginas HTML **no se editan a mano**: se generan desde `/site` (en desarrollo, al guardar cualquier archivo de `/site`).

| Página | Español | Inglés |
| --- | --- | --- |
| Portada | `/` | `/en/` |
| Todos los experimentos | `/experimentos/` | `/en/experiments/` |
| Ficha de un experimento | `/experimentos/<slug>/` | `/en/experiments/<slug>/` |
| 404 | `/404.html` | |

## Dónde se cambia cada cosa

- Textos de la portada, menú, normas, trabajo, lecciones: `site/i18n/es.mjs` y `site/i18n/en.mjs`
- Cada experimento (qué es, por qué, cifras, capítulos, lecciones): `site/experiments/es/<slug>.json` y `site/experiments/en/<slug>.json`
- Orden de los experimentos, cuáles salen en la portada y con qué juego: `site/experiments/index.mjs` (con `hidden: true` no se publica)
- Plantillas HTML: `site/templates.mjs` · marcado de los juegos: `site/labs.mjs`
- Estilos: `src/style.css` (base y tokens de color) y `src/v2.css` (todo lo nuevo)
- JS: `src/common.js` (menú, engranaje, terminal), `src/main.js` (portada), `src/exp.js` (fichas), `src/labs.js` (juegos), `src/chart.js` (km de la maratón), `src/vom.js` (¿Verdad o mentira?), `src/term.js` (terminal: tecla º, ~ o `)
- Fotos: `public/img/` · vídeos de los juegos: `public/media/`
- Vistas previas al compartir: `public/og-2.jpg` y `public/og-2-en.jpg` (si cambian, subir el número para que WhatsApp no use la vieja)

## Al cambiar de dominio

El dominio se configura en el repo (Settings → Pages → Custom domain) y en el DNS de Cloudflare (registros A/AAAA de GitHub y CNAME de `www`, con la nube en gris). En el código, solo `SITE` en `site/templates.mjs` y regenerar (`node site/build.mjs`).

## Privacidad

Nada de correos, nombres de terceros ni de clientes, claves ni datos médicos más allá de «la rodilla».
