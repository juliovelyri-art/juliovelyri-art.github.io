import gsap from "gsap";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const EN = document.documentElement.lang === "en";
const tr = (es, en) => (EN ? en : es);

// Cada juego solo arranca si su caja está en la página.
export function initLabs({ reduce }) {
  if ($("#stbInput")) stb();
  if ($("#clipSrc")) clipping(reduce);
  if ($("#night")) night(reduce);
  if ($("#orqGrid")) orquesta(reduce);
  if ($("#lifeQuote")) life(reduce);
  if ($("#phGrid")) photos(reduce);
  if ($("#race")) race(reduce);
  if ($("#knot")) knot(reduce);
  if ($("#metaLog")) meta(reduce);
}

/* ---------- editor de vídeo: frase sobre toma ---------- */
function stb() {
  const input = $("#stbInput"), text = $("#stbText"), video = $("#stbVideo");
  const wrap = (s) => {
    const words = s.trim().split(/\s+/); const lines = []; let cur = "";
    words.forEach((w) => { if ((cur + " " + w).trim().length > 24 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
    if (cur) lines.push(cur);
    return lines.slice(0, 5).join("\n");
  };
  const upd = () => { text.textContent = wrap(input.value || " "); };
  input.addEventListener("input", upd);
  upd();
  $$("#stbClips .chip").forEach((b) => b.addEventListener("click", () => {
    $$("#stbClips .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const c = b.dataset.clip;
    video.poster = `/media/${c}.jpg`;
    video.src = `/media/${c}.mp4`;
    const p = video.play(); if (p) p.catch(() => {});
  }));
}

/* ---------- fábrica de clipping ---------- */
function clipping(reduce) {
  const src = $("#clipSrc"), scan = $("#clipScan"), out = $("#clipOut"), log = $("#clipLog"), go = $("#clipGo"), clock = $("#clipClock");
  const HITS = [0.06, 0.15, 0.22, 0.31, 0.43, 0.52, 0.61, 0.7, 0.81, 0.92];
  out.innerHTML = HITS.map((_, i) => `<div>clip ${i + 1}</div>`).join("");
  HITS.forEach((h) => { const d = document.createElement("div"); d.className = "clip__hit"; d.style.left = `${h * 100}%`; d.style.width = "3.4%"; src.appendChild(d); });
  const hits = $$(".clip__hit", src), outs = $$("div", out);
  let running = false;
  const steps = [
    [0.0, tr("Escuchando el vídeo palabra a palabra, sin salir de casa…", "Listening to the video word by word, without leaving the house…")],
    [0.3, tr("Puntuando los mejores momentos (va lento, paciencia)…", "Scoring the best moments (it's slow, be patient)…")],
    [0.62, tr("Cortando en vertical y poniendo subtítulos…", "Cutting to vertical and adding subtitles…")],
    [0.98, tr("Listo: 10 clips en la carpeta. Ahora decide una persona.", "Done: 10 clips in the folder. Now a human decides.")],
  ];
  go.addEventListener("click", async () => {
    if (running) return; running = true; go.disabled = true;
    hits.forEach((h) => (h.style.opacity = 0)); outs.forEach((o) => o.classList.remove("on"));
    const o = { p: 0 };
    let si = 0;
    await new Promise((res) => {
      gsap.to(o, { p: 1, duration: reduce ? 0.01 : 6.5, ease: "none", onComplete: res, onUpdate: () => {
        scan.style.left = `${o.p * 100}%`;
        const mins = Math.round(o.p * 71);
        clock.textContent = `${String(mins).padStart(2, "0")}:00 / 71:00`;
        while (si < steps.length && o.p >= steps[si][0]) { log.textContent = steps[si][1]; si++; }
        HITS.forEach((h, i) => { if (o.p > h + 0.02 && hits[i].style.opacity !== "1") { hits[i].style.opacity = "1"; outs[i].classList.add("on"); if (!reduce) gsap.from(outs[i], { y: 16, scale: 0.85, duration: 0.5, ease: "back.out(2)" }); } });
      } });
    });
    log.textContent = steps[steps.length - 1][1] + tr(" En la vida real: 38 minutos.", " In real life: 38 minutes.");
    running = false; go.disabled = false; go.textContent = tr("Otra vez", "Again");
  });
}

/* ---------- la escuela: el portátil que estudia de noche ---------- */
function night(reduce) {
  const box = $("#night"), sky = $("#sky"), btn = $("#nightBtn"), clock = $("#nightClock"), state = $("#nightState"), scr = $("#scr"), lessons = $("#lessonCount");
  const ctx = sky.getContext("2d");
  let isNight = true, count = 0, stars = [], visible = false, t = 0, minute = 134;
  const NOTES = EN
    ? ["chunk 14/80 · notes", "only what the text says", "don't invent figures", "summary: hooks", "lesson: storytelling", "original track: es", "chunk 15/80 · notes", "personal brand plan", "summary: startups", "checking figures…"]
    : ["tramo 14/80 · apuntes", "solo lo que dice el texto", "no inventes cifras", "síntesis: ganchos", "lección: storytelling", "pista original: es", "tramo 15/80 · apuntes", "plan marca personal", "síntesis: startups", "comprobando cifras…"];
  const DONE = tr("currículo terminado", "curriculum finished");
  function size() {
    const r = box.getBoundingClientRect(); const dpr = Math.min(2, devicePixelRatio || 1);
    sky.width = r.width * dpr; sky.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: 70 }, () => ({ x: Math.random() * r.width, y: Math.random() * r.height * 0.7, s: Math.random() * 1.4 + 0.3, p: Math.random() * 6 }));
  }
  size(); addEventListener("resize", size);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(box);
  function draw() {
    if (visible) {
      t += 0.02;
      const r = box.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      if (isNight) {
        stars.forEach((s) => { ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t + s.p)); ctx.fillStyle = "#fff"; ctx.fillRect(s.x, s.y, s.s, s.s); });
        ctx.globalAlpha = 1; ctx.fillStyle = "#f3f0d8"; ctx.beginPath(); ctx.arc(r.width - 60, 60, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#1b1838"; ctx.beginPath(); ctx.arc(r.width - 52, 54, 16, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.globalAlpha = 1; ctx.fillStyle = "#fff6c9"; ctx.beginPath(); ctx.arc(r.width - 64, 64, 22, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
  let lines = [];
  setInterval(() => {
    if (!visible) return;
    if (isNight) {
      minute = (minute + 7) % 1440;
      if (count < 91) count = Math.min(91, count + (Math.random() < 0.6 ? 1 : 0));
      lessons.textContent = count;
      lines.push(NOTES[Math.floor(Math.random() * NOTES.length)]);
      lines = lines.slice(-6);
      scr.textContent = lines.join("\n");
      if (count === 91) state.textContent = DONE;
    } else {
      minute = 8 * 60 + ((minute + 3) % 60);
    }
    clock.textContent = `${String(Math.floor(minute / 60) % 24).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
  }, reduce ? 1200 : 420);
  btn.addEventListener("click", () => {
    isNight = !isNight;
    box.classList.toggle("day", !isNight);
    btn.setAttribute("aria-pressed", String(isNight));
    btn.textContent = isNight ? tr("noche", "night") : tr("día", "day");
    state.textContent = isNight ? (count === 91 ? DONE : tr("estudiando", "studying")) : tr("Claude corrige los deberes", "Claude marks the homework");
    scr.textContent = isNight ? lines.join("\n") : tr("3 de 91 lecciones\ncon cifras inventadas.\nCorregidas.", "3 of 91 lessons\nwith made-up figures.\nFixed.");
    minute = isNight ? 134 : 8 * 60 + 5;
  });
}

/* ---------- la noche de los 17 agentes ---------- */
function orquesta(reduce) {
  const grid = $("#orqGrid"), go = $("#orqGo"), merge = $("#orqMerge"), msg = $("#orqMsg"), gate = $("#orqGate"), clock = $("#orqClock");
  const NAMES = EN ? ["deploy", "Apple", "Google", "security", "logs", "testers", "listing", "business"] : ["despliegue", "Apple", "Google", "seguridad", "registros", "testers", "ficha", "negocio"];
  const W = EN ? ["look", "fix", "review", "audits: "] : ["mira", "arregla", "revisa", "audita: "];
  grid.innerHTML = [...Array(17)].map((_, i) => `<div class="agent" title="${i < 8 ? W[3] + NAMES[i] : i < 16 ? W[1] : W[2]}">${i < 8 ? W[0] : i < 16 ? W[1] : W[2]}</div>`).join("");
  const cells = $$(".agent", grid);
  let running = false;
  const setClock = (m) => { clock.textContent = `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
  go.addEventListener("click", async () => {
    if (running) return; running = true; go.disabled = true;
    cells.forEach((c) => { c.classList.remove("done"); c.style.setProperty("--p", "0"); });
    const start = 23 * 60 + 11, end = 24 * 60 + 7 * 60 + 28;
    const o = { m: start };
    const dur = reduce ? 0.01 : 7;
    gsap.to(o, { m: end, duration: dur, ease: "none", onUpdate: () => setClock(Math.round(o.m)) });
    const wave = (from, to, d0, d1) => cells.slice(from, to).forEach((c) => {
      const p = { v: 0 };
      gsap.to(p, { v: 100, duration: reduce ? 0.01 : d1 * (0.6 + Math.random() * 0.4), delay: reduce ? 0 : d0, ease: "none", onUpdate: () => c.style.setProperty("--p", `${p.v / 100}`), onComplete: () => c.classList.add("done") });
    });
    wave(0, 8, 0, 2.4); wave(8, 16, 2.6, 3); wave(16, 17, 5.8, 1.1);
    await sleep(dur * 1000 + 100);
    msg.innerHTML = tr("<b>27 propuestas</b> esperando. Una con sello rojo: 16,5 s con un texto largo.", "<b>27 proposals</b> waiting. One flagged red: 16.5 s with a long text.");
    running = false; go.disabled = false; go.textContent = tr("Otra noche", "Another night");
  });
  merge.addEventListener("click", () => {
    msg.innerHTML = tr("<b>Bloqueado.</b> Publicar solo lo puede hacer Julio, y está dormido.", "<b>Blocked.</b> Only Julio can publish, and he's asleep.");
    gate.classList.remove("shake"); void gate.offsetWidth; if (!reduce) gate.classList.add("shake");
  });
}

/* ---------- panel de vida ---------- */
function life(reduce) {
  const QUOTES = EN
    ? ["Solvitur ambulando: it is solved by walking.", "Don't celebrate until it's signed.", "When it gets hard, I don't look for the easy way.", "On bad days, remember who you're doing it for.", "Closed mouths don't get fed.", "The obstacle is the way.", "Do it, even if it comes out average.", "No matter how much time you've lost. Save the rest."]
    : ["Solvitur ambulando: se resuelve caminando.", "No lo celebres hasta que esté firmado.", "Cuando se pone difícil, no busco hacerlo más fácil.", "En los días malos, recuerda por quién lo haces.", "Las bocas cerradas no comen.", "El obstáculo es el camino.", "Hazlo aunque salga regular.", "No importa cuánto tiempo hayas perdido. Salva el resto."];
  const q = $("#lifeQuote"), msg = $("#lifeMsg");
  let qi = 0;
  q.textContent = QUOTES[0];
  $("#lifeDate").textContent = new Date().toLocaleDateString(EN ? "en-GB" : "es-ES", { weekday: "long", day: "numeric", month: "long" });
  $("#quoteBtn").addEventListener("click", () => {
    qi = (qi + 1) % QUOTES.length;
    if (reduce) { q.textContent = QUOTES[qi]; return; }
    gsap.to(q, { opacity: 0, y: -8, duration: 0.25, onComplete: () => { q.textContent = QUOTES[qi]; gsap.fromTo(q, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }); } });
  });
  const btns = $$(".anchor");
  const MSGS = EN
    ? ["0 of 3. The day is young.", "1 of 3. Off we go.", "2 of 3. Nearly.", "3 of 3. Floor done. Anything else is a bonus."]
    : ["0 de 3. Aún hay día.", "1 de 3. Arrancado.", "2 de 3. Casi.", "3 de 3. Suelo cumplido. Lo demás es extra."];
  btns.forEach((b) => b.addEventListener("click", () => {
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    const n = btns.filter((x) => x.getAttribute("aria-pressed") === "true").length;
    msg.textContent = MSGS[n];
    if (!reduce) gsap.fromTo(b, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: "elastic.out(1,.5)" });
  }));
}

/* ---------- limpia de fotos ---------- */
function photos(reduce) {
  const grid = $("#phGrid"), res = $("#phRes"), go = $("#phGo"), del = $("#phDel"), st = $("#phState");
  const palette = ["#5d7a8c", "#c58b5a", "#7a8f5e", "#a65d57", "#d9c39a", "#4f5d75", "#8c6f9c", "#6c9a8b", "#b9a37c", "#7d7d7d"];
  const TAGS = EN ? { DUP: "DUP", CAPT: "SCRN", BORR: "BLUR" } : { DUP: "DUP", CAPT: "CAPT", BORR: "BORR" };
  const tiles = Array.from({ length: 48 }, (_, i) => {
    const r = (i * 7919) % 100;
    let tag = null;
    if (r < 9) tag = "DUP"; else if (r < 15) tag = "CAPT"; else if (r < 19) tag = "BORR"; else if (r < 23) tag = "FAV";
    return { c: palette[(i * 37) % palette.length], tag };
  });
  tiles.forEach((t, i) => { if (t.tag === "DUP" && i > 0) t.c = tiles[i - 1].c; if (t.tag === "CAPT") t.c = "#e8e8e3"; });
  grid.innerHTML = tiles.map((t, i) => `<div class="ph ${t.tag === "BORR" ? "blur" : ""}" style="--c:${t.c}" data-i="${i}" data-t="${t.tag === "FAV" ? "♥" : TAGS[t.tag] || ""}"></div>`).join("");
  const els = $$(".ph", grid);
  go.addEventListener("click", async () => {
    go.disabled = true;
    let d = 0, c = 0, b = 0;
    for (let i = 0; i < els.length; i++) {
      const t = tiles[i];
      if (t.tag) {
        els[i].classList.add("flag");
        if (t.tag === "DUP") d++; else if (t.tag === "CAPT") c++; else if (t.tag === "BORR") b++;
        res.textContent = tr(`Propuestas: ${d} duplicadas, ${c} capturas, ${b} borrosas. Favoritas: intocables.`, `Suggested: ${d} duplicates, ${c} screenshots, ${b} blurry. Favourites: untouchable.`);
        if (!reduce) await sleep(70);
      }
    }
    st.textContent = tr(`${d + c + b} propuestas`, `${d + c + b} suggestions`);
    go.disabled = false;
  });
  del.addEventListener("click", () => {
    res.textContent = tr("La máquina no borra. Ni aunque se lo pidas. El último clic es tuyo, en la app de Fotos.", "The machine doesn't delete. Not even if you ask. The last click is yours, in the Photos app.");
    del.classList.remove("shake"); void del.offsetWidth; if (!reduce) del.classList.add("shake");
  });
}

/* ---------- sesión continua: carrera de listas ---------- */
function race(reduce) {
  const box = $("#race");
  const FILMS = EN ? ["Iron Man", "The Incredible Hulk", "Iron Man 2", "Thor", "Captain America", "The Avengers"] : ["Iron Man", "El increíble Hulk", "Iron Man 2", "Thor", "Capitán América", "Los Vengadores"];
  const T = EN
    ? { you: "You", of: "of", riv: "Your rival (you only see their percentage)", start: "Tick what you've watched.", win: "You won! Your rival will only know you hit 100%.", lose: "They beat you. No spoilers: you don't know what they watched, only that they finished.", coop: "List finished together. Shared goal done.", half: "You're done. Your rival isn't: here you win together.", comp: "First to finish wins.", coopStart: "It counts when you both finish." }
    : { you: "Tú", of: "de", riv: "Tu rival (solo ves su porcentaje)", start: "Marca lo que vas viendo.", win: "¡Has ganado! Tu rival solo sabrá que llegaste al 100 %.", lose: "Te ha ganado. Sin spoilers: no sabes qué vio, solo que terminó.", coop: "Lista completada entre los dos. Objetivo común cumplido.", half: "Tú ya. Falta tu rival: aquí se gana juntos.", comp: "Gana quien termine primero.", coopStart: "Cuenta cuando terminéis los dos." };
  let me = 0, rival = 0, mode = "comp", timer = null, over = false;
  box.innerHTML = `
    <div style="display:grid;gap:18px">
      <div><div class="label" style="display:flex;justify-content:space-between"><span>${T.you}</span><span id="rMe">0 ${T.of} 6</span></div><div class="race__bar"><i id="rMeBar"></i></div></div>
      <div><div class="label" style="display:flex;justify-content:space-between"><span>${T.riv}</span><span id="rRiv">0 %</span></div><div class="race__bar"><i id="rRivBar" class="riv"></i></div></div>
      <div class="race__films" id="rFilms"></div>
      <p class="small" id="rMsg" style="margin:0;min-height:1.5em">${T.start}</p>
    </div>`;
  const films = $("#rFilms", box);
  const paint = () => {
    films.innerHTML = FILMS.map((f, i) => `<button class="chip" type="button" data-i="${i}" aria-pressed="${i < me}">${f}</button>`).join("");
    $$(".chip", films).forEach((b) => b.addEventListener("click", () => tick(+b.dataset.i)));
    $("#rMe", box).textContent = `${me} ${T.of} 6`;
    $("#rMeBar", box).style.transform = `scaleX(${me / 6})`;
    $("#rRiv", box).textContent = `${Math.round((rival / 6) * 100)} %`;
    $("#rRivBar", box).style.transform = `scaleX(${rival / 6})`;
  };
  const end = (text) => { over = true; clearInterval(timer); timer = null; $("#rMsg", box).textContent = text; };
  const check = () => {
    if (mode === "comp") {
      if (me >= 6) end(T.win);
      else if (rival >= 6) end(T.lose);
    } else if (me >= 6 && rival >= 6) end(T.coop);
    else if (me >= 6) $("#rMsg", box).textContent = T.half;
  };
  const startRival = () => { if (timer || over) return; timer = setInterval(() => { if (rival < 6) { rival++; paint(); check(); } }, reduce ? 900 : 1500); };
  const tick = (i) => {
    if (over) { me = 0; rival = 0; over = false; $("#rMsg", box).textContent = T.start; paint(); return; }
    me = i < me ? i : i + 1; paint(); check(); startRival();
  };
  $$("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    mode = b.dataset.mode; me = 0; rival = 0; over = false; clearInterval(timer); timer = null;
    $("#rMsg", box).textContent = mode === "comp" ? T.comp : T.coopStart;
    paint();
  }));
  paint();
}

/* ---------- NUDO: junta los dos puntos y haz un nudo ---------- */
function knot(reduce) {
  const box = $("#knot"), svg = $("svg", box), rope = $("#rope"), A = $("#pA"), B = $("#pB");
  const VW = 520, VH = 230;
  const pa = { x: 70, y: 115 }, pb = { x: 450, y: 115 };
  let drag = null, tied = false, t = 0;
  const fill = () => { A.setAttribute("fill", "#884af0"); B.setAttribute("fill", "#e4c0ec"); rope.setAttribute("stroke", getComputedStyle(document.documentElement).getPropertyValue("--ink-2").trim()); };
  fill(); window.addEventListener("themechange", fill);
  function draw() {
    A.setAttribute("cx", pa.x); A.setAttribute("cy", pa.y); B.setAttribute("cx", pb.x); B.setAttribute("cy", pb.y);
    const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2;
    const d = Math.hypot(pb.x - pa.x, pb.y - pa.y);
    const sag = Math.max(0, 140 - d * 0.25);
    if (d < 70) {
      const r = 40 + Math.sin(t) * 3;
      rope.setAttribute("d", `M ${pa.x} ${pa.y} C ${mx - 60} ${my - 60}, ${mx + r} ${my - r * 1.6}, ${mx + r} ${my} S ${mx - r * 1.4} ${my + r * 1.3}, ${mx - r} ${my} S ${mx + r * 1.6} ${my - r * 1.2}, ${mx} ${my + r * .4} C ${mx + 30} ${my + 60}, ${pb.x + 40} ${pb.y + 40}, ${pb.x} ${pb.y}`);
    } else {
      rope.setAttribute("d", `M ${pa.x} ${pa.y} Q ${mx} ${my + sag} ${pb.x} ${pb.y}`);
    }
    if (d < 70 && !tied) {
      tied = true; box.classList.add("is-tied");
      if (!reduce) gsap.fromTo([A, B], { scale: 1.6, transformOrigin: "center" }, { scale: 1, duration: 0.6, ease: "elastic.out(1, .4)" });
    }
    if (d >= 90 && tied) { tied = false; box.classList.remove("is-tied"); }
  }
  const toSvg = (e) => { const r = svg.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * VW, y: ((e.clientY - r.top) / r.height) * VH }; };
  box.addEventListener("pointerdown", (e) => {
    const p = toSvg(e);
    drag = Math.hypot(p.x - pa.x, p.y - pa.y) < Math.hypot(p.x - pb.x, p.y - pb.y) ? pa : pb;
    box.setPointerCapture(e.pointerId); move(e);
  });
  const move = (e) => { if (!drag) return; const p = toSvg(e); drag.x = Math.max(16, Math.min(VW - 16, p.x)); drag.y = Math.max(16, Math.min(VH - 16, p.y)); draw(); };
  box.addEventListener("pointermove", move);
  box.addEventListener("pointerup", () => { drag = null; });
  draw();
  if (!reduce) gsap.ticker.add(() => { if (tied) { t += 0.05; draw(); } });
}

/* ---------- esta web: registro de cómo se hizo ---------- */
function meta(reduce) {
  const box = $("#metaLog");
  const L = EN
    ? [["23:02", "voice note from Julio", "«finished by the time I wake up»"], ["23:20", "3 agents read notes and projects", "every figure with a source"], ["00:10", "concept", "a lab notebook where the subject is me"], ["02:40", "first version live", "tested on desktop and mobile"], ["03:30", "design critic agent", "12 problems found, almost all fixed"], ["07:30", "Julio wakes up", "and starts asking for changes"], ["30 Nov", "review from his phone, away from home", "less marathon, more real work"], ["v2", "two languages, one page per experiment", "and his own photos"]]
    : [["23:02", "audio de voz de Julio", "«terminada para cuando me despierte»"], ["23:20", "3 agentes leen notas y proyectos", "cada cifra con su fuente"], ["00:10", "concepto", "un cuaderno de laboratorio donde el sujeto soy yo"], ["02:40", "primera versión publicada", "probada en escritorio y móvil"], ["03:30", "agente crítico de diseño", "12 problemas, casi todos arreglados"], ["07:30", "Julio se despierta", "y empieza a pedir cambios"], ["30 nov", "revisión desde el móvil, fuera de casa", "menos maratón, más trabajo de verdad"], ["v2", "dos idiomas, una página por experimento", "y fotos suyas"]];
  box.innerHTML = L.map(([a, b, c]) => `<div class="meta__l"><span class="t">${a}</span> <span class="k">❯</span> ${b} <span class="t">· ${c}</span></div>`).join("");
  if (reduce) return;
  const lines = $$(".meta__l", box);
  gsap.set(lines, { opacity: 0, x: -8 });
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); gsap.to(lines, { opacity: 1, x: 0, stagger: 0.35, duration: 0.4, ease: "power2.out" }); }).observe(box);
}
