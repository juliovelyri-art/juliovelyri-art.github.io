// Portada.
import { $, $$, reduce, finePointer, EN, gsap, ScrollTrigger, initCommon, initReveals } from "./common.js";
import { initLabs } from "./labs.js";
import { initChart } from "./chart.js";
import { initVom } from "./vom.js";

/* ---------- NUDO llega a las tiendas ---------- */
// Pastillas con cuenta atrás (lanzamiento de NUDO, maratón…): data-date="AAAA-MM-DD"
function initLaunch() {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  $$(".status[data-date]").forEach((el) => {
    const [y, m, d] = el.dataset.date.split("-").map(Number);
    const days = Math.round((Date.UTC(y, m - 1, d) - today) / 86400000);
    const span = $("span", el);
    if (days < 0) span.innerHTML = el.dataset.after;
    else if (days === 0) span.innerHTML = el.dataset.today;
    else span.innerHTML = el.dataset.before.replace("{n}", `${days} ${days === 1 ? el.dataset.day : el.dataset.days}`);
  });
}

/* ---------- arranque ---------- */
function boot() {
  const el = $("#boot");
  if (!el) return Promise.resolve();
  let seen = false;
  try { seen = sessionStorage.getItem("jv-boot") === "1"; } catch (e) {}
  if (reduce || seen) { el.remove(); return Promise.resolve(); }
  try { sessionStorage.setItem("jv-boot", "1"); } catch (e) {}
  const lines = EN
    ? [["> waking up the subject", "julio"], ["> coffee", "ok"], ["> status", "in testing"]]
    : [["> despertando al sujeto", "julio"], ["> café", "ok"], ["> estado", "en pruebas"]];
  const log = $("#bootLog");
  return new Promise((resolve) => {
    let done = false;
    const tl = gsap.timeline({ onComplete: finish });
    lines.forEach(([k, v], i) => {
      tl.call(() => { log.insertAdjacentHTML("beforeend", `${k.padEnd(24, " ")}<span class="ok">${v}</span>\n`); }, null, i * 0.2);
    });
    tl.to("#bootBar", { scaleX: 1, duration: lines.length * 0.2 + 0.2, ease: "power2.inOut" }, 0);
    function finish() {
      if (done) return; done = true;
      el.classList.add("is-done");
      gsap.to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut", onComplete: () => el.remove() });
      setTimeout(resolve, 350);
    }
    $(".boot__skip").addEventListener("click", () => { tl.kill(); finish(); });
    el.addEventListener("click", () => { tl.kill(); finish(); });
  });
}

/* ---------- hero: letras que se estiran con el cursor ---------- */
function initHeroName() {
  const letters = $$("#heroName .l");
  if (reduce) return;
  gsap.from(letters, { yPercent: 110, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.06 });
  gsap.from(".hero__side > *", { opacity: 0, y: 30, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.3 });
  if (!finePointer) {
    letters.forEach((l, i) => {
      const o = { w: 100, wg: 800 };
      gsap.to(o, { w: 125, wg: 900, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * 0.25,
        onUpdate: () => { l.style.fontVariationSettings = `"wdth" ${o.w}, "wght" ${o.wg}`; } });
    });
    return;
  }
  const state = letters.map(() => ({ w: 100, wg: 800 }));
  const setters = letters.map((l, i) => () => { l.style.fontVariationSettings = `"wdth" ${state[i].w}, "wght" ${state[i].wg}`; });
  let mx = -9999, my = -9999;
  window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  gsap.ticker.add(() => {
    letters.forEach((l, i) => {
      const r = l.getBoundingClientRect();
      if (r.bottom < 0) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const d = Math.hypot(mx - cx, my - cy);
      const k = Math.max(0, 1 - d / 420);
      state[i].w += ((k > 0 ? 70 + k * 45 : 100) - state[i].w) * 0.12;
      state[i].wg += ((k > 0 ? 300 + k * 600 : 800) - state[i].wg) * 0.12;
      setters[i]();
    });
  });
}

/* ---------- hero: roles que rotan ---------- */
function initRoles() {
  const roles = EN
    ? ["Project Manager", "founder of NUDO", "hybrid athlete", "my own guinea pig"]
    : ["Project Manager", "founder de NUDO", "atleta híbrido", "conejillo de indias"];
  const el = $("#role");
  let i = 0;
  if (reduce) return;
  setInterval(() => {
    i = (i + 1) % roles.length;
    gsap.to(el, { yPercent: -100, opacity: 0, duration: 0.35, ease: "power2.in", onComplete: () => {
      el.textContent = roles[i];
      gsap.fromTo(el, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out" });
    } });
  }, 2600);
}

/* ---------- hero: campo de puntos ---------- */
function initField() {
  const c = $("#field");
  const ctx = c.getContext("2d");
  let w, h, dpr, pts = [], mx = -999, my = -999, visible = true, color = "#ecebe5", acc = "#4cc6ff";
  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    color = cs.getPropertyValue("--ink").trim();
    acc = cs.getPropertyValue("--acc-ink").trim();
  };
  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = [];
    const gap = w < 700 ? 26 : 30;
    for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) pts.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
  }
  readColors(); resize();
  window.addEventListener("resize", resize);
  window.addEventListener("themechange", readColors);
  c.parentElement.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
  c.parentElement.addEventListener("pointerleave", () => { mx = my = -999; });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(c);
  let t = 0;
  function frame() {
    if (visible) {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy, R = 150;
        if (!reduce && d2 < R * R) { const d = Math.sqrt(d2) || 1; const f = (1 - d / R) * 2.6; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
        p.vx += (p.ox - p.x) * 0.06; p.vy += (p.oy - p.y) * 0.06; p.vx *= 0.8; p.vy *= 0.8;
        p.x += p.vx; p.y += p.vy;
        const disp = Math.min(1, Math.hypot(p.x - p.ox, p.y - p.oy) / 18);
        const wave = reduce ? 0 : (Math.sin(p.ox * 0.012 + t * 3) + Math.cos(p.oy * 0.015 - t * 2)) * 0.5;
        ctx.globalAlpha = 0.17 + disp * 0.7 + Math.max(0, wave) * 0.08;
        ctx.fillStyle = disp > 0.25 ? acc : color;
        const s = 1.5 + disp * 1.8;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }
  frame();
}

/* ---------- manifiesto palabra a palabra + cifras ---------- */
function initManifesto() {
  const p = $("#manifesto");
  const wrapWords = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) frag.append(t);
          else { const s = document.createElement("span"); s.className = "w"; s.textContent = t; frag.append(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) wrapWords(n);
    });
  };
  wrapWords(p);
  const words = $$(".w", p);
  if (reduce) { words.forEach((w) => w.classList.add("on")); return; }
  ScrollTrigger.create({
    trigger: p, start: "top 78%", end: "bottom 42%", scrub: true,
    onUpdate: (s) => {
      const n = Math.round(s.progress * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    },
  });
  $$("[data-count]").forEach((el) => {
    const to = +el.dataset.count;
    const pre = el.dataset.pre || "";
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => {
      if (to === 0) { gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6 }); return; }
      gsap.to(o, { v: to, duration: 1.6, ease: "expo.out", onUpdate: () => { el.textContent = pre + Math.round(o.v).toLocaleString(EN ? "en-GB" : "es-ES"); } });
    } });
  });
}

/* ---------- NUDO: etiquetas que flotan y se arrastran ---------- */
function initNudo() {
  if (!$("#nudo") || reduce) return;
  gsap.from(".nudo__line path", { strokeDashoffset: 2400, duration: 2.2, ease: "power2.out", scrollTrigger: { trigger: "#nudo", start: "top 70%" } });
  // la foto crece desde abajo al entrar, como en nudo.me
  gsap.fromTo(".nudo__photo img", { scale: 0.82 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".nudo__photo", start: "top bottom", end: "bottom 80%", scrub: true } });
}

/* ---------- experimentos: pila que se apila ---------- */
function initStack() {
  if (reduce || window.matchMedia("(max-width: 900px)").matches) return;
  const cards = $$(".exp");
  const marks = cards.map((c) => { const m = document.createElement("div"); m.className = "exp-mark"; c.before(m); return m; });
  cards.forEach((card, i) => {
    if (i === cards.length - 1) return;
    gsap.fromTo(card.querySelector(".exp__card"), { scale: 1, opacity: 1, filter: "blur(0px)" }, {
      scale: 0.92, opacity: 0, filter: "blur(3px)", ease: "none", immediateRender: false,
      scrollTrigger: { trigger: marks[i + 1], start: "top bottom", end: "top 10%", scrub: true },
    });
  });
}

/* ---------- el cajón: la gráfica se pinta al abrir ---------- */
function initDrawer() {
  $$(".drawer__item").forEach((d) => d.addEventListener("toggle", () => { if (d.open) ScrollTrigger.refresh(); }));
}

/* ---------- normas: se marcan al pasar ---------- */
function initRules() {
  if (reduce) return;
}

/* ---------- aprendizajes ---------- */
function initLessons() {
  const box = $("#lessons");
  const step = () => box.querySelector(".lesson").getBoundingClientRect().width + 14;
  $("#lPrev").addEventListener("click", () => box.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
  $("#lNext").addEventListener("click", () => box.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
}

initCommon();
initLaunch();
initField();
initManifesto();
initNudo();
initChart({ reduce });
initVom({ reduce });
initLabs({ reduce });
initStack();
initDrawer();
initRules();
initLessons();
initRoles();

boot().then(() => {
  initHeroName();
  initReveals();
  if (!reduce) gsap.from(".hero__copy > *", { opacity: 0, y: 24, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.25 });
  ScrollTrigger.refresh();
});
