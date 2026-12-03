// Genera las páginas HTML de la web (español e inglés) a partir de /site.
// Lo llama vite.config.js antes de cada build y en cada cambio en desarrollo.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(ROOT, "site");

// Primera(s) frase(s) del «por qué», para las tarjetas.
function shortWhy(why = "") {
  const parts = why.split(/(?<=[.!?])\s+/);
  let out = parts[0] || "";
  if (out.length < 70 && parts[1]) out += " " + parts[1];
  return out;
}

function loadExps(lang, order) {
  return order
    .filter((m) => !m.hidden)
    .map((m) => {
      const own = join(SITE, "experiments", lang, `${m.slug}.json`);
      const fallback = join(SITE, "experiments", "es", `${m.slug}.json`);
      const file = existsSync(own) ? own : fallback;
      if (!existsSync(file)) return null;
      const data = JSON.parse(readFileSync(file, "utf8"));
      return { ...m, ...data, whyShort: shortWhy(data.why) };
    })
    .filter(Boolean);
}

export async function generate({ fresh = false } = {}) {
  const v = fresh ? `?t=${Date.now()}` : "";
  const { EXPERIMENTS } = await import(`./experiments/index.mjs${v}`);
  const tpl = await import(`./templates.mjs${v}`);
  const es = (await import(`./i18n/es.mjs${v}`)).default;
  const en = (await import(`./i18n/en.mjs${v}`)).default;

  const pages = {};
  const write = (rel, html) => {
    const abs = join(ROOT, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, html);
    pages[rel.replace(/\/index\.html$|\.html$/, "").replace(/\//g, "-") || "index"] = abs;
  };

  const langs = [
    [es, en],
    [en, es],
  ];
  for (const [t, o] of langs) {
    const exps = loadExps(t.lang, EXPERIMENTS);
    const dir = t.lang === "es" ? "" : "en/";
    write(`${dir}index.html`, tpl.home(t, exps, o.paths.home));
    write(`${t.paths.about.slice(1)}index.html`, tpl.about(t, exps, o.paths.about));
    write(`${t.paths.exps.slice(1)}index.html`, tpl.expIndex(t, exps, o.paths.exps));
    for (const e of exps) write(`${t.paths.exp(e.slug).slice(1)}index.html`, tpl.expPage(t, e, exps, o.paths.exp(e.slug)));
  }
  write("404.html", tpl.notFound(es));

  // sitemap y robots (van a /public, se publican tal cual)
  const urls = [es, en].flatMap((t) => [t.paths.home, t.paths.about, t.paths.exps, ...loadExps(t.lang, EXPERIMENTS).map((e) => t.paths.exp(e.slug))]);
  writeFileSync(join(ROOT, "public/sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${tpl.SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
  writeFileSync(join(ROOT, "public/robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${tpl.SITE}/sitemap.xml\n`);
  return pages;
}

// Uso directo: node site/build.mjs
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  generate().then((p) => console.log(process.argv.includes("--json") ? JSON.stringify(p) : `${Object.keys(p).length} páginas generadas`));
}
