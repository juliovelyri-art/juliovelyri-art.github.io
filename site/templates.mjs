import { lab } from "./labs.mjs";

export const SITE = "https://juliovelyri.com";
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const strip = (s = "") => String(s).replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/* ---------- piezas comunes ---------- */
function head({ t, title, description, path, alt, ogImage = t.lang === "en" ? "/og-2-en.jpg" : "/og-2.jpg" }) {
  const other = t.lang === "es" ? "en" : "es";
  return `<!doctype html>
<html lang="${t.lang}" data-alt="${alt}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="theme-color" content="#0c0c0b" />
  <link rel="canonical" href="${SITE}${path}" />
  <link rel="alternate" hreflang="${t.lang}" href="${SITE}${path}" />
  <link rel="alternate" hreflang="${other}" href="${SITE}${alt}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="${t.lang === "es" ? "es_ES" : "en_GB"}" />
  <meta property="og:image" content="${SITE}${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Julio Velasco" />
  <meta property="og:url" content="${SITE}${path}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${SITE}${ogImage}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <script>
    try { var t = localStorage.getItem("jv-theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
    document.documentElement.classList.add("js");
  </script>
</head>`;
}

function nav(t, { onHome }) {
  const home = t.paths.home;
  const href = (h) => (h === "@exps" ? t.paths.exps : h === "@about" ? t.paths.about : onHome ? h : `${home}${h}`);
  return `
  <header class="nav" id="nav">
    <a class="nav__logo" href="${onHome ? "#top" : home}" aria-label="${t.ui.home}"><i></i>julio velasco</a>
    <ul class="nav__links" id="navLinks">
      ${t.nav.map((n) => `<li><a href="${href(n.href)}">${n.label}</a></li>`).join("\n      ")}
    </ul>
    <div class="nav__tools">
      <button class="icon-btn" id="termBtn" type="button" aria-label="${t.ui.terminal}" title="${t.ui.terminal} (º / ~)" data-icon="terminal-window"></button>
      <div class="settings">
        <button class="icon-btn" id="setBtn" type="button" aria-label="${t.ui.settings}" aria-expanded="false" aria-controls="setPanel" data-icon="gear-six"></button>
        <div class="settings__panel" id="setPanel" role="dialog" aria-label="${t.ui.settings}" hidden>
          <p class="settings__h">${t.ui.theme}</p>
          <div class="seg" role="group" aria-label="${t.ui.theme}">
            <button type="button" data-theme-set="dark">${t.ui.dark}</button>
            <button type="button" data-theme-set="light">${t.ui.light}</button>
          </div>
          <p class="settings__h">${t.ui.language}</p>
          <div class="seg" role="group" aria-label="${t.ui.language}">
            <button type="button" data-lang-set="es" aria-pressed="${t.lang === "es"}">Español</button>
            <button type="button" data-lang-set="en" aria-pressed="${t.lang === "en"}">English</button>
          </div>
        </div>
      </div>
      <button class="icon-btn nav__menu" id="menuBtn" type="button" aria-label="${t.ui.menu}" aria-expanded="false" data-icon="list"></button>
    </div>
  </header>`;
}

function terminal(t) {
  return `
  <div class="term" id="term" role="dialog" aria-label="Terminal" aria-hidden="true">
    <div class="term__bar"><span>julio@laboratorio ~</span><button type="button" id="termClose">${t.ui.close}</button></div>
    <div class="term__out" id="termOut"></div>
    <form class="term__in" id="termForm" autocomplete="off"><span>❯</span><input id="termInput" aria-label="${t.ui.command}" spellcheck="false" /></form>
  </div>`;
}

function contactBlock(t) {
  return `
    <section class="contact" id="contacto" aria-label="${t.ui.talk}">
      <div class="wrap">
        <div class="contact__top">
          <h2 class="contact__big" id="contactBig"><span>${t.ui.talk}</span><span class="acc">.</span></h2>
        </div>
        <p class="lead" style="margin-top:28px">${t.contact.lead}</p>
        <div class="links">
          ${t.contact.links.map((l) => `<a class="link" href="${l.href}" target="_blank" rel="noopener"><div><span>${l.sub}</span><b>${l.h}</b></div><span data-icon="arrow-up-right"></span></a>`).join("\n          ")}
        </div>
        <footer class="foot">
          <p>${t.ui.footTerm}</p>
          <p>${t.ui.copy}</p>
        </footer>
      </div>
    </section>`;
}

const doc = (parts) => parts.join("\n");

/* ---------- portada ---------- */
export function home(t, exps, alt) {
  const get = (s) => exps.find((e) => e.slug === s);
  const stack = exps.filter((e) => e.home === "stack");
  const drawer = exps.filter((e) => e.home === "drawer");
  const count = exps.length;
  const fact = (f) => {
    const n = f.n === "{exps}" ? count : f.n;
    return `<div class="fact rv"><b data-count="${n}"${f.pre ? ` data-pre="${f.pre}"` : ""}>${f.pre || ""}${n}</b><span>${f.t}</span></div>`;
  };
  const nums = (e) => (e.stats?.length ? `<div class="exp__nums">${e.stats.slice(0, 3).map((s) => `<div><b>${s.n}</b><span>${s.l}</span></div>`).join("")}</div>` : "");
  const why = (e) => (e.why ? `<p class="exp__why"><span class="label">${t.exps.why}</span>${e.whyShort || e.why}</p>` : "");
  const more = (e) => `<a class="more" href="${t.paths.exp(e.slug)}">${t.ui.seeFull} <span data-icon="arrow-up-right"></span></a>`;

  const stackHtml = stack.map((e, i) => `
        <article class="exp${i % 2 ? " exp--flip" : ""}">
          <div class="exp__card">
            <div class="exp__txt">
              <div>
                <div class="exp__top"><span>${e.title}</span><span>${e.status}</span></div>
                <h3 class="exp__title">${e.kicker}</h3>
                <p>${e.what}</p>
                ${why(e)}
              </div>
              <div>${nums(e)}${more(e)}</div>
            </div>
            ${e.lab === "run" ? runMini(t, e) : lab(e.lab, t.lang)}
          </div>
        </article>`).join("");

  const drawerHtml = drawer.map((e) => `
        <details class="drawer__item">
          <summary><span class="drawer__name">${e.title}</span><span class="drawer__line">${e.kicker}</span><span class="drawer__plus" aria-hidden="true"></span></summary>
          <div class="drawer__body">
            <div class="drawer__txt"><p>${e.what}</p>${why(e)}${nums(e)}${more(e)}</div>
            ${e.lab === "run" ? runMini(t, e) : lab(e.lab, t.lang)}
          </div>
        </details>`).join("");

  const lessons = t.lessons.map((l) => {
    const e = get(l.exp);
    return `<article class="lesson"><h3>${l.h}</h3><p>${l.p}</p>${e ? `<a class="lesson__tag" href="${t.paths.exp(e.slug)}">${t.learned.from} · ${e.title}</a>` : ""}</article>`;
  }).join("\n        ");

  return doc([
    head({ t, title: t.meta.title, description: t.meta.description, path: t.paths.home, alt }),
    `<body class="page-home">
  <a class="skip" href="#sobre">${t.ui.skip}</a>
  <div class="grain" aria-hidden="true"></div>
  <div class="boot" id="boot" aria-hidden="true">
    <button class="boot__skip" type="button">${t.ui.skip}</button>
    <pre class="boot__log" id="bootLog"></pre>
    <div class="boot__bar" id="bootBar"></div>
  </div>`,
    nav(t, { onHome: true }),
    `
  <main id="top">
    <section class="hero" aria-label="${t.meta.title}">
      <canvas class="hero__field" id="field" aria-hidden="true"></canvas>
      <div class="wrap hero__inner">
        <div class="hero__copy">
          <p class="hero__roles" aria-hidden="true" data-prefix="${esc(t.hero.rolesPrefix)}"><span id="role">${t.hero.roles[0]}</span></p>
          <p class="hero__sub rv">${t.hero.sub}</p>
          <div class="hero__ctas rv">
            <a class="btn btn--acc magnet" href="#experimentos">${t.hero.ctaExp} <span class="arr" data-icon="arrow-up-right"></span></a>
            <a class="btn magnet" href="#contacto">${t.hero.ctaTalk}</a>
          </div>
        </div>
        <div class="hero__side">
          <div class="capsule" role="img" aria-label="${esc(t.hero.videoAlt)}">
            <video src="/media/julio-montaje.mp4" poster="/media/julio-montaje.jpg" muted loop playsinline autoplay preload="auto"></video>
          </div>
          <div class="hero__status">
            <p class="status" data-date="2026-12-07" data-before="${esc(t.hero.statusBefore)}" data-day="${t.hero.statusDay}" data-days="${t.hero.statusDays}" data-today="${esc(t.hero.statusToday)}" data-after="${esc(t.hero.statusAfter)}"><i class="pulse"></i><span></span></p>
            <p class="status" data-date="2026-12-13" data-before="${esc(t.hero.runBefore)}" data-day="${t.hero.statusDay}" data-days="${t.hero.statusDays}" data-today="${esc(t.hero.runToday)}" data-after="${esc(t.hero.runAfter)}"><i class="pulse pulse--run"></i><span></span></p>
          </div>
        </div>
        <h1 class="hero__name" id="heroName" aria-label="Julio">
          <span class="l">J</span><span class="l">u</span><span class="l">l</span><span class="l">i</span><span class="l">o</span><span class="l l--dot">.</span>
        </h1>
      </div>
    </section>

    <section class="manifesto" id="sobre" aria-label="${t.nav[0].label}">
      <div class="wrap">
        <p class="manifesto__text" id="manifesto">${t.about.manifesto}</p>
        <div class="guinea">
          <figure class="guinea__photo rv"><img src="/img/julio-corriendo.webp" alt="${esc(t.about.photoAlt)}" width="1200" height="1500" loading="lazy" /></figure>
          <div class="guinea__txt">
            <p class="guinea__p rv">${t.about.guinea}</p>
            <p class="guinea__sport rv">${t.about.sport} <a href="${t.paths.exp("maraton")}">${t.about.sportLink} <span data-icon="arrow-up-right"></span></a></p>
            <a class="btn btn--acc magnet rv" href="${t.paths.about}" style="margin-top:28px">${t.me.cta} <span class="arr" data-icon="arrow-up-right"></span></a>
          </div>
        </div>
        <div class="manifesto__foot">
          ${t.about.facts.map(fact).join("\n          ")}
        </div>
      </div>
    </section>

    <section class="sec work" id="trabajo" aria-label="${strip(t.work.title)}">
      <div class="wrap">
        <h2 class="h2 rv">${t.work.title}</h2>
        <p class="lead rv" style="margin-top:24px">${t.work.lead}</p>
        <ol class="areas">
          ${t.work.areas.map((x) => `<li class="area rv"><h3>${x.h}</h3><p>${x.p}</p></li>`).join("\n          ")}
        </ol>
      </div>
    </section>

    ${t.vom.show ? `<section class="sec vom" id="juego" aria-label="${strip(t.vom.title)}">
      <div class="wrap vom__grid">
        <div>
          <h2 class="h2 rv">${t.vom.title}</h2>
          <p class="lead rv" style="margin-top:24px">${t.vom.lead}</p>
          <p class="vom__score" id="vomScore" aria-live="polite"></p>
        </div>
        <div>
          <div class="vom__deck" id="deck"></div>
          <div class="vom__btns">
            <button class="btn" type="button" id="btnLie">${t.vom.lie}</button>
            <button class="btn btn--acc" type="button" id="btnTrue">${t.vom.truth}</button>
          </div>
        </div>
      </div>
    </section>` : ""}

    ${nudoBlock(t)}

    <section class="sec" id="experimentos" aria-label="${strip(t.exps.title)}">
      <div class="wrap exps__head">
        <h2 class="h2 rv">${t.exps.title}</h2>
        <p class="lead rv" style="margin-top:24px">${t.exps.lead}</p>
        <a class="btn magnet rv" href="${t.paths.exps}" style="margin-top:28px">${t.exps.all.replace("{n}", count)} <span class="arr" data-icon="arrow-up-right"></span></a>
      </div>
      <div class="wrap stack" id="stack">${stackHtml}
      </div>
      <div class="wrap drawer">
        <h3 class="drawer__title rv">${t.exps.drawer}</h3>${drawerHtml}
        <p style="margin-top:40px"><a class="btn btn--acc magnet" href="${t.paths.exps}">${t.exps.all.replace("{n}", count)} <span class="arr" data-icon="arrow-up-right"></span></a></p>
      </div>
    </section>

    <section class="sec rules" id="knowhow" aria-label="${strip(t.how.title)}">
      <div class="wrap">
        <h2 class="h2 rv">${t.how.title}</h2>
        <p class="lead rv" style="margin-top:24px">${t.how.lead}</p>
        <div class="rules__grid">
          <figure class="rules__photo rv"><img src="/img/julio-trabajo.webp" alt="${esc(t.how.photoAlt)}" width="1200" height="1500" loading="lazy" /><figcaption>${t.how.caption}</figcaption></figure>
          <ol class="rules__list">
            ${t.how.rules.map((r, i) => `<li class="rule rv"><span class="rule__n">${String(i + 1).padStart(2, "0")}</span><div><h3>${r.h}</h3><p>${r.p}</p></div></li>`).join("\n            ")}
          </ol>
        </div>
        <p style="margin-top:36px"><a class="btn magnet rv" href="${t.paths.about}#knowhow">${t.me.howCta} <span class="arr" data-icon="arrow-up-right"></span></a></p>
      </div>
    </section>

    <section class="sec" id="aprendido" aria-label="${strip(t.learned.title)}">
      <div class="wrap learned__head">
        <div>
          <h2 class="h2 rv">${t.learned.title}</h2>
          <p class="lead rv" style="margin-top:24px">${t.learned.sub}</p>
        </div>
        <div class="lessons__nav"><button class="icon-btn" type="button" id="lPrev" aria-label="${t.learned.prev}">←</button><button class="icon-btn" type="button" id="lNext" aria-label="${t.learned.next}">→</button></div>
      </div>
      <div class="lessons" id="lessons">
        ${lessons}
      </div>
    </section>
`,
    contactBlock(t),
    `  </main>`,
    terminal(t),
    `  <script type="module" src="/src/main.js"></script>
</body>
</html>`,
  ]);
}

function nudoBlock(t) {
  const n = t.nudo;
  return `<section class="nudo" id="nudo" aria-label="NUDO">
      <svg class="nudo__line" viewBox="0 0 1200 900" preserveAspectRatio="none" aria-hidden="true"><path d="M1240 50 C 980 150, 1130 420, 900 520 S 760 800, 1000 960" /></svg>
      <div class="wrap nudo__in">
        <div class="nudo__copy">
          <img class="nudo__word rv" src="/img/wordmark-white.png" alt="NUDO" width="857" height="224" />
          <h2 class="nudo__title rv">${n.title}</h2>
          <p class="nudo__p rv">${n.p1}</p>
          <p class="nudo__p rv">${n.p2}</p>
          <p class="nudo__p rv">${n.p3}</p>
          <div class="nudo__btns rv">
            <a class="nbtn nbtn--lilac" href="https://nudo.me" target="_blank" rel="noopener">${n.web} <span data-icon="arrow-up-right"></span></a>
            <a class="nbtn" href="https://nudo.me" target="_blank" rel="noopener" data-store="ios"><span data-icon="apple-logo"></span> App Store</a>
            <a class="nbtn" href="https://nudo.me" target="_blank" rel="noopener" data-store="android"><span data-icon="google-play-logo"></span> Google Play</a>
          </div>
          <a class="nudo__how rv" href="${t.paths.exp("nudo")}">${n.how} <span data-icon="arrow-up-right"></span></a>
        </div>
        <figure class="nudo__photo">
          <img src="/img/nudo-gente.webp" alt="${esc(n.photoAlt)}" width="949" height="931" loading="lazy" />
        </figure>
      </div>
    </section>`;
}

function runMini(t, e) {
  return `<div class="exp__lab"><div class="lab__bar"><span>${t.lang === "es" ? "km por semana" : "km per week"}</span><span>${e.dates || ""}</span></div><div class="lab__body"><div class="chart chart--mini" id="chart"><div class="chart__tip" id="chartTip"></div></div></div></div>`;
}

/* ---------- sobre mí ---------- */
export function about(t, exps, alt) {
  const m = t.me;
  const go = (g) => (g === "exps" ? t.paths.exps : t.paths.exp(g));
  const goLabel = (g) => (g === "exps" ? m.endExps : exps.find((e) => e.slug === g)?.title || "");
  const catName = (c) => m.filters.find((f) => f.id === c)?.label || "";
  const now = m.now.map((x) => `
          <${x.go ? `a href="${go(x.go)}"` : "div"} class="mecard rv${x.go ? " mecard--go" : ""}">
            <span class="label">${x.k}</span>
            <h3>${x.h}</h3>
            <p>${x.p}</p>
            ${x.go ? `<span class="mecard__go" data-icon="arrow-up-right"></span>` : ""}
          </${x.go ? "a" : "div"}>`).join("");
  const rows = m.rows.map((r) => `
          <details class="cvrow" data-cat="${r.cat}">
            <summary><time class="cvrow__y">${r.y}</time><span class="cvrow__main"><b>${r.h}</b><span>${r.where}</span></span><span class="cvrow__cat">${catName(r.cat)}</span><span class="drawer__plus" aria-hidden="true"></span></summary>
            <div class="cvrow__body"><p class="cvrow__where">${r.where}</p>${[].concat(r.p).map((x) => `<p>${x.replace("{n}", exps.length)}</p>`).join("")}${r.go ? `<a class="more" href="${go(r.go)}">${goLabel(r.go)} <span data-icon="arrow-up-right"></span></a>` : ""}</div>
          </details>`).join("");
  const filters = m.filters.map((f, i) => `<button class="chip" type="button" data-filter="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`).join("");
  const certs = m.certs.map((c) => `<li class="cert"><b>${c.h}</b><span>${c.by}</span></li>`).join("");
  const langs = m.langs.map((l) => `<li class="cert"><b>${l.h}</b><span>${l.p}</span></li>`).join("");
  const rules = t.how.rules.map((r, i) => `
            <li class="rule rule--long rv"><span class="rule__n">${String(i + 1).padStart(2, "0")}</span><div><h3>${r.h}</h3><p>${r.p}</p><p class="rule__more">${r.more || ""}</p></div></li>`).join("");

  return doc([
    head({ t, title: m.metaTitle, description: m.metaDescription, path: t.paths.about, alt }),
    `<body class="page-about">
  <div class="grain" aria-hidden="true"></div>`,
    nav(t, { onHome: false }),
    `
  <main id="top">
    <section class="xhead mehead">
      <div class="wrap mehead__grid">
        <div>
          <a class="crumb" href="${t.paths.home}">← ${t.ui.backHome}</a>
          <h1 class="h1">${m.title}<br /><em>${m.em}</em></h1>
          <p class="lead rv" style="margin-top:28px">${m.lead}</p>
        </div>
        <figure class="mehead__photo rv"><img src="/img/julio-corriendo.webp" alt="${esc(m.photoAlt)}" width="1200" height="1500" /></figure>
      </div>
    </section>

    <section class="menow" aria-label="${esc(m.nowTitle)}">
      <div class="wrap">
        <h2 class="label menow__t">${m.nowTitle}</h2>
        <div class="menow__grid">${now}
        </div>
      </div>
    </section>

    <section class="sec cv" id="trayectoria" aria-label="${esc(strip(m.cvTitle))}">
      <div class="wrap">
        <h2 class="h2 rv">${m.cvTitle}<br /><em>${m.cvEm}</em></h2>
        <p class="lead rv" style="margin-top:24px">${m.cvLead}</p>
        <div class="cv__filters rv" role="group" aria-label="${esc(m.cvLead)}">${filters}</div>
        <div class="cv__list" id="cvList">${rows}
        </div>
        <div class="cv__extra">
          <div><h3 class="label cv__h">${m.certTitle}</h3><ul class="certs">${certs}</ul></div>
          <div><h3 class="label cv__h">${m.langTitle}</h3><ul class="certs">${langs}</ul></div>
        </div>
      </div>
    </section>

    <section class="sec rules" id="knowhow" aria-label="${esc(strip(m.howTitle))}">
      <div class="wrap">
        <h2 class="h2 rv">${m.howTitle}<br /><em>${m.howEm}</em></h2>
        <p class="lead rv" style="margin-top:24px">${m.howLead}</p>
        <div class="rules__grid">
          <figure class="rules__photo rv"><img src="/img/julio-trabajo.webp" alt="${esc(t.how.photoAlt)}" width="1200" height="1500" loading="lazy" /><figcaption>${t.how.caption}</figcaption></figure>
          <ol class="rules__list">${rules}
          </ol>
        </div>
      </div>
    </section>

    <section class="sec meend">
      <div class="wrap">
        <h2 class="h2 rv">${m.endTitle}</h2>
        <p class="lead rv" style="margin-top:24px">${m.endP}</p>
        <p class="meend__btns rv"><a class="btn btn--acc magnet" href="${t.paths.exp("nudo")}">${m.endNudo} <span class="arr" data-icon="arrow-up-right"></span></a><a class="btn magnet" href="${t.paths.exps}">${m.endExps} <span class="arr" data-icon="arrow-up-right"></span></a></p>
      </div>
    </section>
`,
    contactBlock(t),
    `  </main>`,
    terminal(t),
    `  <script type="module" src="/src/about.js"></script>
</body>
</html>`,
  ]);
}

/* ---------- índice de experimentos ---------- */
export function expIndex(t, exps, alt) {
  const cards = exps.map((e, i) => `
        <a class="xcard rv" href="${t.paths.exp(e.slug)}">
          <div class="xcard__top"><span class="xcard__n">${String(i + 1).padStart(2, "0")}</span><span class="xcard__st">${e.status}</span></div>
          <h2 class="xcard__t">${e.title}</h2>
          <p class="xcard__k">${e.kicker}</p>
          <p class="xcard__why">${e.whyShort || e.why}</p>
          <span class="xcard__go">${t.ui.seeFull} <span data-icon="arrow-up-right"></span></span>
        </a>`).join("");
  return doc([
    head({ t, title: t.index.metaTitle, description: t.index.metaDescription, path: t.paths.exps, alt }),
    `<body class="page-index">
  <div class="grain" aria-hidden="true"></div>`,
    nav(t, { onHome: false }),
    `
  <main id="top">
    <section class="xhead">
      <div class="wrap">
        <a class="crumb" href="${t.paths.home}">← ${t.ui.backHome}</a>
        <h1 class="h1">${t.index.title}<br /><em>${t.index.em}</em></h1>
        <p class="lead rv" style="margin-top:24px">${t.index.lead}</p>
      </div>
    </section>
    <section class="xgrid-sec">
      <div class="wrap xgrid">${cards}
      </div>
    </section>
`,
    contactBlock(t),
    `  </main>`,
    terminal(t),
    `  <script type="module" src="/src/exp.js"></script>
</body>
</html>`,
  ]);
}

/* ---------- ficha de un experimento ---------- */
export function expPage(t, e, exps, alt) {
  const i = exps.findIndex((x) => x.slug === e.slug);
  const next = exps[(i + 1) % exps.length];
  const chapters = (e.chapters || []).map((c, k) => `
          <section class="chap rv" id="c${k + 1}">
            <h2>${c.h}</h2>
            ${c.p.map((p) => `<p>${p}</p>`).join("\n            ")}
          </section>`).join("");
  const toc = (e.chapters || []).map((c, k) => `<li><a href="#c${k + 1}">${c.h}</a></li>`).join("");
  const stats = e.stats?.length ? `<div class="xstats">${e.stats.map((s) => `<div class="rv"><b>${s.n}</b><span>${s.l}</span></div>`).join("")}</div>` : "";
  const labHtml = e.lab === "run" ? runBlock(t) : e.lab ? `<div class="xlab rv">${lab(e.lab, t.lang)}</div>` : "";
  const lessons = e.lessons?.length ? `
          <section class="chap chap--lessons rv">
            <h2>${t.ui.lessons}</h2>
            <ul>${e.lessons.map((l) => `<li>${l}</li>`).join("")}</ul>
          </section>` : "";
  const tools = e.tools?.length ? `<p class="xtools"><span class="label">${t.ui.tools}</span>${e.tools.map((x) => `<span class="chip">${x}</span>`).join("")}</p>` : "";
  const links = e.links?.length ? `<p class="xlinks">${e.links.map((l) => `<a class="btn magnet" href="${l.href}" target="_blank" rel="noopener">${l.label} <span class="arr" data-icon="arrow-up-right"></span></a>`).join("")}</p>` : "";

  return doc([
    head({ t, title: `${strip(e.title)} · Julio Velasco`, description: strip(e.kicker + " " + e.what), path: t.paths.exp(e.slug), alt }),
    `<body class="page-exp" data-exp="${e.slug}">
  <div class="grain" aria-hidden="true"></div>`,
    nav(t, { onHome: false }),
    `
  <main id="top">
    <article class="xp">
      <header class="xp__head">
        <div class="wrap">
          <a class="crumb" href="${t.paths.exps}">← ${t.ui.allExps}</a>
          <div class="xp__meta rv"><span class="xcard__st">${e.status}</span><span>${e.dates || ""}</span></div>
          <h1 class="h1">${e.title}</h1>
          <p class="xp__kicker rv">${e.kicker}</p>
          <div class="xp__intro">
            <div class="rv"><p class="label">${t.ui.what}</p><p>${e.what}</p></div>
            <div class="rv"><p class="label">${t.ui.why}</p><p>${e.why}</p></div>
          </div>
          ${stats}
        </div>
      </header>
      <div class="wrap">${labHtml}</div>
      <div class="wrap xp__body">
        <nav class="toc" aria-label="${t.lang === "es" ? "Capítulos" : "Chapters"}"><ol>${toc}</ol></nav>
        <div class="xp__text">${chapters}${lessons}
          ${tools}
          ${links}
        </div>
      </div>
      <div class="wrap">
        <a class="xnext" href="${t.paths.exp(next.slug)}">
          <span class="label">${t.ui.next}</span>
          <b>${next.title}</b>
          <span>${next.kicker}</span>
        </a>
      </div>
    </article>
`,
    contactBlock(t),
    `  </main>`,
    terminal(t),
    `  <script type="module" src="/src/exp.js"></script>
</body>
</html>`,
  ]);
}

function runBlock(t) {
  const es = t.lang === "es";
  const L = es
    ? { real: "km reales por semana", left: "lo que queda", cmp: "Comparar con el plan",
        loop: [["Yo registro", "Datos y sensaciones", "Cada día: reloj, anillo, gimnasio y cómo noto la rodilla del 1 al 10. Para correr hace falta un 8."], ["Claude cruza", "Patrones y planes", "Compara lo previsto con lo real, encuentra patrones y reescribe la semana. Si me equivoco dos veces, lo convierte en regla."], ["Yo decido", "Todo lo que importa", "La meta, cuándo parar, cuándo cambiar un rodaje por montaña. Y a veces correr 30 km cuando tocaban 26."]],
        tl: [["7 ago", "La rodilla dice basta.", "Se para todo. Nace la regla de las 24 horas."], ["17 ago", "6 minutos.", "Lo que tardó Claude en montar el bloque entero en el calendario."], ["20 sep", "Reto de 50 km.", "Paro a propósito en el km 32. Llegar entero a diciembre importa más.", 1], ["6 oct", "La carrera cambia de fecha.", "De 15 a 17 semanas. Solo se tocan las últimas."], ["8 nov", "35 km de ensayo.", "3 horas y 16 minutos. La tirada más larga de mi vida."], ["16-22 nov", "Pico: 60,5 km.", "La semana más dura. Piernas frescas al final.", 1]] }
    : { real: "actual km per week", left: "still to come", cmp: "Compare with the plan",
        loop: [["I log", "Data and feel", "Every day: watch, ring, gym and how my knee feels from 1 to 10. I need an 8 to run."], ["Claude connects", "Patterns and plans", "It compares plan and reality, spots patterns and rewrites the week. If I make the same mistake twice, it becomes a rule."], ["I decide", "Everything that matters", "The goal, when to stop, when to swap a run for the mountains. And sometimes running 30 km when 26 were planned."]],
        tl: [["7 Aug", "The knee says no.", "Everything stops. The 24-hour rule is born."], ["17 Aug", "6 minutes.", "How long Claude took to put the whole block in my calendar."], ["20 Sep", "A 50 km challenge.", "I stop on purpose at km 32. Reaching December in one piece matters more.", 1], ["6 Oct", "The race moves.", "From 15 to 17 weeks. Only the last ones change."], ["8 Nov", "35 km rehearsal.", "3 hours and 16 minutes. The longest run of my life."], ["16-22 Nov", "Peak: 60.5 km.", "The hardest week. Fresh legs at the end.", 1]] };
  return `
        <div class="run rv">
          <div class="chart" id="chart"><div class="chart__tip" id="chartTip"></div></div>
          <div class="chart__legend">
            <span><i style="background:var(--ink)"></i>${L.real}</span>
            <span><i style="border:1px dashed var(--line-2)"></i>${L.left}</span>
            <button class="chip" type="button" id="ghostBtn" aria-pressed="false">${L.cmp}</button>
          </div>
          <div class="loop">${L.loop.map(([a, b, c]) => `<div class="rv"><span class="label">${a}</span><h3>${b}</h3><p>${c}</p></div>`).join("")}</div>
          <div class="timeline">${L.tl.map(([d, b, p, hot]) => `<div class="tl rv${hot ? " is-hot" : ""}"><time>${d}</time><p><b>${b}</b>${p}</p></div>`).join("")}</div>
        </div>`;
}

/* ---------- 404 ---------- */
export function notFound(t) {
  return doc([
    head({ t, title: "404 · Julio Velasco", description: "Esta página no existe.", path: "/404.html", alt: "/en/" }),
    `<body class="page-404">
  <div class="grain" aria-hidden="true"></div>
  <main class="nf">
    <div class="wrap">
      <p class="label">error 404 · también en inglés: page not found</p>
      <h1 class="h1">Aquí no hay nada.<br /><em>Ni siquiera un experimento.</em></h1>
      <p class="lead">Puede que el enlace esté mal o que la página se haya mudado. Lo que buscas seguramente está en la portada.</p>
      <p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px"><a class="btn btn--acc" href="/">Ir a la portada</a><a class="btn" href="/experimentos/">Ver experimentos</a><a class="btn" href="/en/">English</a></p>
    </div>
  </main>
  <script type="module" src="/src/nf.js"></script>
</body>
</html>`,
  ]);
}
