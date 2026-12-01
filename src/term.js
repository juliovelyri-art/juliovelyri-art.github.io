const $ = (s) => document.querySelector(s);
const ESC = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const EN = document.documentElement.lang === "en";
const HOME = EN ? "/en/" : "/";
const EXPS = EN ? "/en/experiments/" : "/experimentos/";
const LINKS = `linkedin   <a href="https://www.linkedin.com/in/julio-velascoyribarren" target="_blank" rel="noopener">/in/julio-velascoyribarren</a>
instagram  <a href="https://www.instagram.com/juliovelyri/" target="_blank" rel="noopener">@juliovelyri</a>
nudo       <a href="https://nudo.me" target="_blank" rel="noopener">nudo.me</a>`;

const LIST = [
  ["nudo", EN ? "the app, from idea to the stores" : "la app, de la idea a las tiendas"],
  ["maraton", EN ? "first marathon, with an AI coach" : "primera maratón, con la IA de coach"],
  ["editor", EN ? "one line and a clip, out comes a reel" : "una frase y un vídeo, sale un reel"],
  ["escuela", EN ? "a computer that studies at night" : "un ordenador que estudia de noche"],
  ["noche-agentes", EN ? "17 agents audit NUDO overnight" : "17 agentes auditan NUDO de noche"],
  ["clipping", EN ? "a computer that cuts clips" : "un ordenador que corta clips"],
  ["panel", EN ? "one screen every morning" : "una pantalla cada mañana"],
  ["fotos", EN ? "the machine suggests, I delete" : "la máquina propone, yo borro"],
  ["marvel", EN ? "film lists to finish with friends" : "listas de pelis con amigos"],
  ["web", EN ? "this very site" : "esta misma web"],
];

export function initTerminal({ lenis, setTheme, currentTheme }) {
  const term = $("#term"), out = $("#termOut"), form = $("#termForm"), input = $("#termInput");
  let opened = false;
  const hist = []; let hi = 0;

  // ir a una sección: si no está en esta página, a la portada con su ancla
  const go = (sel) => {
    const el = $(sel);
    close();
    if (!el) { location.href = HOME + sel; return; }
    if (lenis) lenis.scrollTo(el, { duration: 1.4 }); else el.scrollIntoView();
  };
  const goExp = (slug) => { close(); location.href = `${EXPS}${slug}/`; };
  const print = (html) => { out.insertAdjacentHTML("beforeend", html + "\n"); out.scrollTop = out.scrollHeight; };

  const CMDS = EN ? {
    help: () => `<span class="c">commands</span>
  whoami        who I am, in short
  work          what I do by day
  nudo          the app
  experiments   list of experiments (open one: «open nudo»)
  rules         the rules I work by
  contact       where to find me
  theme         light / dark
  clear         clear the screen
  exit          close the terminal`,
    whoami: () => `Julio. Project Manager by day, founder of NUDO by night, hybrid athlete.
I've sold on the street, built online shops and worked in restaurants.
I learn fast, I fix it and I keep moving.`,
    work: () => { setTimeout(() => go("#trabajo"), 700); return "Project Manager at a tech consultancy. International programmes, nothing falling through the cracks. Opening…"; },
    nudo: () => { setTimeout(() => go("#nudo"), 700); return "The app to meet people on the move. Out on 7 December. Opening…"; },
    experiments: () => LIST.map(([s, d]) => `${s.padEnd(16, " ")} ${d}`).join("\n") + `\n<span class="d">type «open &lt;name&gt;» to read one</span>`,
    open: (a) => { const s = a[0] || ""; if (!LIST.some(([x]) => x === s)) return `Which one? Type «experiments».`; setTimeout(() => goExp(s), 500); return `Opening ${s}…`; },
    rules: () => `1. if something is unclear, ask: don't guess
2. make it clear to a tipsy grandma
3. simple wins
4. say what you'll do, and do it
5. write everything down
6. the important stuff is signed by a person`,
    contact: () => LINKS,
    theme: () => { setTheme(currentTheme() === "dark" ? "light" : "dark"); return "Done."; },
    clear: () => { out.innerHTML = ""; return null; },
    exit: () => { close(); return null; },
    sudo: (args) => args.join(" ").includes("hire") ? `Permission granted. Message me on LinkedIn and let's talk.` : `Nice try. The only one with sudo here is Julio.`,
    rm: () => `Not a chance. Nothing gets deleted here without permission (rule 6).`,
    coffee: () => `Brewing… AI can't make coffee. Yet.`,
    hello: () => `Hi. Type «help» to see what you can do.`,
  } : {
    ayuda: () => `<span class="c">comandos</span>
  quien         quién soy, en corto
  trabajo       qué hago de día
  nudo          la app
  experimentos  lista de experimentos (abre uno: «abre nudo»)
  reglas        las normas con las que trabajo
  contacto      dónde encontrarme
  tema          claro / oscuro
  limpiar       limpia la pantalla
  salir         cierra la terminal`,
    quien: () => `Julio. Project Manager de día, founder de NUDO de noche, atleta híbrido.
He vendido en la calle, he montado tiendas online y he trabajado en restaurantes.
Aprendo rápido, lo resuelvo y sigo moviéndome.`,
    trabajo: () => { setTimeout(() => go("#trabajo"), 700); return "Project Manager en consultoría tecnológica. Programas internacionales, sin que nada se caiga. Abriendo…"; },
    nudo: () => { setTimeout(() => go("#nudo"), 700); return "La app para conocer gente moviéndote. Sale el 7 de diciembre. Abriendo…"; },
    experimentos: () => LIST.map(([s, d]) => `${s.padEnd(16, " ")} ${d}`).join("\n") + `\n<span class="d">escribe «abre &lt;nombre&gt;» para leer uno</span>`,
    abre: (a) => { const s = a[0] || ""; if (!LIST.some(([x]) => x === s)) return `¿Cuál? Escribe «experimentos».`; setTimeout(() => goExp(s), 500); return `Abriendo ${s}…`; },
    reglas: () => `1. si algo es ambiguo, pregunta: no adivines
2. que lo entienda una abuela borracha
3. lo simple gana
4. lo que digo, lo hago
5. todo queda escrito
6. lo importante lo firma una persona`,
    contacto: () => LINKS,
    tema: () => { setTheme(currentTheme() === "dark" ? "light" : "dark"); return "Hecho."; },
    limpiar: () => { out.innerHTML = ""; return null; },
    salir: () => { close(); return null; },
    sudo: (args) => args.join(" ").includes("contrat") ? `Permiso concedido. Escríbeme por LinkedIn y hablamos.` : `Buen intento. Aquí el único con sudo es Julio.`,
    rm: () => `Ni de broma. Aquí no se borra nada sin permiso (norma 6).`,
    cafe: () => `Preparando… La IA no sabe hacer café. Todavía.`,
    hola: () => `Hola. Escribe «ayuda» para ver qué puedes hacer.`,
  };
  // alias en el otro idioma
  if (EN) Object.assign(CMDS, { ayuda: CMDS.help, quien: CMDS.whoami, experimentos: CMDS.experiments, abre: CMDS.open, contacto: CMDS.contact, salir: CMDS.exit, limpiar: CMDS.clear, cafe: CMDS.coffee, hola: CMDS.hello });
  else Object.assign(CMDS, { help: CMDS.ayuda, whoami: CMDS.quien, experiments: CMDS.experimentos, open: CMDS.abre, contact: CMDS.contacto, exit: CMDS.salir, clear: CMDS.limpiar, hello: CMDS.hola });

  function run(line) {
    const [cmd, ...args] = line.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/\s+/);
    print(`<span class="c">❯</span> ${ESC(line)}`);
    if (!cmd) return;
    const fn = CMDS[cmd];
    const r = fn ? fn(args) : EN ? `I don't know «${ESC(cmd)}». Try «help».` : `No conozco «${ESC(cmd)}». Prueba con «ayuda».`;
    if (r) print(r);
  }

  function open() {
    if (!opened) { print(`<span class="d">${EN ? "julio's lab · type «help»" : "laboratorio de julio · escribe «ayuda»"}</span>`); opened = true; }
    term.classList.add("is-open"); term.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop();
    setTimeout(() => input.focus(), 50);
  }
  function close() { term.classList.remove("is-open"); term.setAttribute("aria-hidden", "true"); if (lenis) lenis.start(); }

  form.addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; if (v.trim()) { hist.push(v); hi = hist.length; } input.value = ""; run(v); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && hi > 0) { hi--; input.value = hist[hi]; e.preventDefault(); }
    if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; e.preventDefault(); }
    if (e.key === "Escape") close();
  });
  $("#termBtn").addEventListener("click", () => (term.classList.contains("is-open") ? close() : open()));
  document.querySelectorAll(".js-term").forEach((b) => b.addEventListener("click", open));
  $("#termClose").addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "º" || e.key === "~" || e.key === "`") { e.preventDefault(); open(); }
  });
}
