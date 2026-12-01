// Orden y piezas de cada experimento. El texto vive en experiments/<idioma>/<slug>.json.
// lab: el mini-juego que lo acompaña (ver site/labs.mjs).
// home: "stack" = tarjeta grande en la portada · "drawer" = en el cajón · null = solo en /experimentos
export const EXPERIMENTS = [
  { slug: "nudo", lab: "knot", home: null, img: "/img/nudo-logo.png" },
  // Top 3 de la portada
  { slug: "maraton", lab: "run", home: "stack", img: "/img/julio-carrera.webp" },
  { slug: "panel", lab: "life", home: "stack" },
  { slug: "editor", lab: "stb", home: "stack" },
  // Cajón de la portada
  { slug: "fotos", lab: "photos", home: "drawer" },
  { slug: "marvel", lab: "race", home: "drawer" },
  // Solo en /experimentos (Escuela y Noche de agentes: aún sin trabajar, no van a la portada)
  { slug: "clipping", lab: "clip", home: null },
  { slug: "escuela", lab: "night", home: null },
  { slug: "noche-agentes", lab: "orq", home: null },
  { slug: "web", lab: "meta", home: null },
];
