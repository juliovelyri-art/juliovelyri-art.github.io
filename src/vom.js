import gsap from "gsap";

const EN = document.documentElement.lang === "en";
const CARDS = EN ? [
  { q: "An old computer studies for me at night.", t: true, a: "91 sources and 91 lessons with an AI that lives at home. In the morning, Claude marks its homework." },
  { q: "NUDO was designed by an agency.", t: false, a: "Claude and I designed it. No agency, no designer on the payroll." },
  { q: "NUDO doesn't have a single developer on the payroll.", t: true, a: "I own the product and Claude writes the code. 75 days from the first line to submitting it to the stores." },
  { q: "I have a robot that goes to the gym for me.", t: false, a: "I still do that myself. 56 strength and HYROX sessions since August. If only." },
  { q: "My AI can delete my photos.", t: false, a: "It can't: Apple's photo library can't be deleted from code. I thought it was a flaw. Now I think it's perfect." },
  { q: "I check my knee from 1 to 10 before running.", t: true, a: "Below 8, I don't run. The knee made that rule, not me." },
  { q: "My agents post on my social media without asking me.", t: false, a: "They can prepare and schedule everything. The final yes is always mine." },
  { q: "50 videos were edited in one night without me opening an editor.", t: true, a: "Claude drove Instagram's editing app for me. I reviewed them in the morning and threw out two." },
] : [
  { q: "Un ordenador viejo estudia por mí por las noches.", t: true, a: "91 fuentes y 91 lecciones con una IA que vive en casa. Por la mañana, Claude le corrige los deberes." },
  { q: "NUDO la diseñó una agencia.", t: false, a: "La diseñamos Claude y yo. Sin agencia ni diseñador en nómina." },
  { q: "NUDO no tiene ni un desarrollador en nómina.", t: true, a: "Yo llevo el producto y Claude escribe el código. 75 días desde la primera línea hasta enviarla a las tiendas." },
  { q: "Tengo un robot que va al gimnasio por mí.", t: false, a: "Eso todavía lo hago yo. 56 sesiones de fuerza y HYROX desde agosto. Ojalá." },
  { q: "Mi IA puede borrar mis fotos.", t: false, a: "No puede: por código no se puede borrar una foto de la biblioteca de Apple. Me pareció un fallo. Ahora me parece perfecto." },
  { q: "Antes de correr miro la rodilla del 1 al 10.", t: true, a: "Si no llega a 8, no corro. La regla la puso la rodilla, no yo." },
  { q: "Mis agentes publican en mis redes sin preguntarme.", t: false, a: "Pueden dejarlo todo preparado y programado. El sí final siempre es mío." },
  { q: "50 vídeos se montaron en una noche sin que yo abriera un editor.", t: true, a: "Claude manejó la app de edición de Instagram por mí. Yo los revisé por la mañana y descarté dos." },
];
const W = EN
  ? { of: "of", t: "TRUE", f: "FALSE", truth: "True", next: "Next", again: "Again", res: "result", ok: "Got it.", ko: "Nope.", so: (o, n) => `${o} out of ${n} so far.`, end: (o) => (o >= 7 ? "You know me better than my calendar does." : o >= 5 ? "Not bad for a stranger." : "Fair enough. I find it hard to believe too."), tail: (n) => `${n} were true. No robot, no agency, no agents allowed to publish.` }
  : { of: "de", t: "VERDAD", f: "MENTIRA", truth: "Verdad", next: "Siguiente", again: "Otra vez", res: "resultado", ok: "Acertaste.", ko: "Fallaste.", so: (o, n) => `Llevas ${o} de ${n}.`, end: (o) => (o >= 7 ? "Me conoces mejor que mi calendario." : o >= 5 ? "Nada mal para no conocerme." : "Normal. A mí también me cuesta creérmelo."), tail: (n) => `${n} eran verdad. Ni robot, ni agencia, ni agentes con permiso para publicar.` };

export function initVom({ reduce }) {
  const deck = document.getElementById("deck");
  if (!deck) return;
  const score = document.getElementById("vomScore");
  const bT = document.getElementById("btnTrue"), bL = document.getElementById("btnLie");
  let i = 0, ok = 0, flipped = false;

  function render() {
    deck.innerHTML = "";
    // tres cartas visibles, la de arriba la última
    for (let k = Math.min(CARDS.length - 1, i + 2); k >= i; k--) {
      const c = CARDS[k];
      const el = document.createElement("div");
      el.className = "card";
      el.innerHTML = `<div class="card__n"><span>${String(k + 1).padStart(2, "0")} ${W.of} ${CARDS.length}</span><span class="card__verdict ${c.t ? "t" : ""}">${c.t ? W.t : W.f}</span></div><p class="card__q">${c.q}</p><p class="card__a">${c.a}</p>`;
      const depth = k - i;
      gsap.set(el, { y: depth * 14, scale: 1 - depth * 0.04, opacity: depth > 1 ? 0.5 : 1, zIndex: 10 - depth });
      deck.appendChild(el);
    }
  }

  function answer(guess) {
    if (i >= CARDS.length) { i = 0; ok = 0; score.textContent = ""; bT.textContent = W.truth; bL.style.display = ""; render(); return; }
    const top = deck.lastElementChild;
    if (!flipped) {
      const right = guess === CARDS[i].t;
      if (right) ok++;
      flipped = true;
      top.classList.add("is-flipped");
      score.textContent = `${right ? W.ok : W.ko} ${W.so(ok, i + 1)}`;
      if (!reduce) gsap.fromTo(top, { rotateX: 12 }, { rotateX: 0, duration: 0.6, ease: "expo.out" });
      bT.textContent = W.next; bL.style.display = "none";
      return;
    }
    flipped = false;
    const out = top;
    const go = () => {
      i++;
      if (i >= CARDS.length) {
        deck.innerHTML = `<div class="card"><div class="card__n"><span>${W.res}</span></div><p class="card__q">${ok} ${W.of} ${CARDS.length}. ${W.end(ok)}</p><p class="card__a" style="display:block">${W.tail(CARDS.filter((c) => c.t).length)}</p></div>`;
        bT.textContent = W.again; bL.style.display = "none";
        return;
      }
      render();
      bT.textContent = W.truth; bL.style.display = "";
    };
    if (reduce) go();
    else gsap.to(out, { x: 520, rotate: 14, opacity: 0, duration: 0.5, ease: "power2.in", onComplete: go });
  }

  bT.addEventListener("click", () => answer(true));
  bL.addEventListener("click", () => answer(false));
  render();
}
