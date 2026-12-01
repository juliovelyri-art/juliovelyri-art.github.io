// Marcado de los mini-juegos. La lógica vive en src/labs.js (busca estos ids).
const T = {
  es: {
    stb: ["Pruébalo: escribe tu frase", "formato texto sobre vídeo", "Tu frase", "Toma", "No hay paz para el hombre que ha visto en qué puede convertirse.", { atardecer: "atardecer", playa: "playa", naturaleza: "naturaleza", entrenando: "entrenando", portatil: "portátil", escribiendo: "escribiendo" }],
    night: ["Pruébalo: cambia la hora", "noche", "estudiando", "lecciones escritas"],
    orq: ["Pruébalo: empieza la noche", "8 miran · 8 arreglan · 1 revisa a todos", "<b>0 cambios</b> en la app sin mi permiso.", "Empezar", "Publicar"],
    clip: ["Pruébalo: lanza la fábrica", "Vídeo de 71 minutos en la cola.", "Procesar vídeo", "Tú: 30 s para elegir 3 clips. Él: 38 min para 10, sin descanso."],
    life: ["Pruébalo: marca tus anclas", "ancla", ["Contenido", "Movimiento", "NUDO"], "0 de 3. Aún hay día.", "Otra frase"],
    photos: ["Pruébalo: revisa la galería", "48 fotos", "Galería sin revisar.", "Revisar", "Borrar todo"],
    race: ["Pruébalo: echa una carrera", "competición", "objetivo común"],
    knot: ["Pruébalo: haz un nudo", "Arrastra un punto hacia el otro", "Nudo hecho"],
    meta: ["Cómo se hizo esta web", "registro"],
  },
  en: {
    stb: ["Try it: write your line", "text over video format", "Your line", "Clip", "There is no peace for the man who has seen what he can become.", { atardecer: "sunset", playa: "beach", naturaleza: "nature", entrenando: "training", portatil: "laptop", escribiendo: "writing" }],
    night: ["Try it: change the time", "night", "studying", "lessons written"],
    orq: ["Try it: start the night", "8 look · 8 fix · 1 reviews them all", "<b>0 changes</b> to the app without my say-so.", "Start", "Publish"],
    clip: ["Try it: start the factory", "A 71-minute video in the queue.", "Process video", "You: 30 s to pick 3 clips. It: 38 min for 10, no breaks."],
    life: ["Try it: tick your anchors", "anchor", ["Content", "Movement", "NUDO"], "0 of 3. The day is young.", "Another quote"],
    photos: ["Try it: review the gallery", "48 photos", "Gallery not reviewed yet.", "Review", "Delete all"],
    race: ["Try it: race a friend", "competition", "shared goal"],
    knot: ["Try it: tie a knot", "Drag one dot towards the other", "Knot tied"],
    meta: ["How this site was made", "log"],
  },
};

export function lab(key, lang) {
  const t = T[lang][key];
  switch (key) {
    case "stb": {
      const clips = Object.entries(t[5]).map(([k, v], i) => `<button class="chip" type="button" data-clip="${k}" aria-pressed="${i === 0}">${v}</button>`).join("");
      return box(t[0], `<span>${t[1]}</span>`, `
        <div class="stb">
          <div class="stb__phone">
            <video id="stbVideo" src="/media/atardecer.mp4" poster="/media/atardecer.jpg" muted loop playsinline preload="none"></video>
            <div class="stb__text" id="stbText"></div>
          </div>
          <div class="stb__ctrl">
            <label for="stbInput">${t[2]}</label>
            <textarea id="stbInput" maxlength="90">${t[4]}</textarea>
            <label>${t[3]}</label>
            <div class="stb__clips" id="stbClips">${clips}</div>
          </div>
        </div>`);
    }
    case "night":
      return box(t[0], `<button class="chip" type="button" id="nightBtn" aria-pressed="true">${t[1]}</button>`, `
        <div class="night" id="night">
          <canvas class="night__sky" id="sky" aria-hidden="true"></canvas>
          <div class="night__hud"><span id="nightClock">02:14</span><span id="nightState">${t[2]}</span></div>
          <div class="night__laptop" aria-hidden="true"><div class="scr" id="scr"></div><div class="base"></div></div>
          <div class="night__big"><span id="lessonCount">0</span><small>${t[3]}</small></div>
        </div>`);
    case "orq":
      return box(t[0], `<span id="orqClock">23:11</span>`, `
        <div class="orq">
          <div class="orq__grid" id="orqGrid"></div>
          <p class="label orq__legend">${t[1]}</p>
          <div class="orq__gate" id="orqGate">
            <p id="orqMsg">${t[2]}</p>
            <div style="display:flex;gap:8px"><button class="btn" type="button" id="orqGo">${t[3]}</button><button class="btn" type="button" id="orqMerge"><span data-icon="lock-simple"></span> ${t[4]}</button></div>
          </div>
        </div>`);
    case "clip":
      return box(t[0], `<span id="clipClock">00:00 / 71:00</span>`, `
        <div class="clip">
          <div class="clip__src" id="clipSrc"><div class="clip__scan" id="clipScan"></div></div>
          <div class="clip__out" id="clipOut"></div>
          <div class="clip__log" id="clipLog">${t[1]}</div>
          <div class="clip__row"><button class="btn btn--acc" type="button" id="clipGo">${t[2]}</button><span class="small">${t[3]}</span></div>
        </div>`);
    case "life":
      return box(t[0], `<span id="lifeDate"></span>`, `
        <div class="life">
          <p class="life__quote" id="lifeQuote"></p>
          <div class="anchors" id="anchors">${t[2].map((a) => `<button class="anchor" type="button" aria-pressed="false"><small>${t[1]}</small><b>${a}</b></button>`).join("")}</div>
          <div class="life__foot"><span id="lifeMsg">${t[3]}</span><button class="chip" type="button" id="quoteBtn">${t[4]}</button></div>
        </div>`);
    case "photos":
      return box(t[0], `<span id="phState">${t[1]}</span>`, `
        <div class="photos">
          <div class="photos__grid" id="phGrid"></div>
          <div class="photos__res" id="phRes">${t[2]}</div>
          <div class="clip__row"><button class="btn btn--acc" type="button" id="phGo">${t[3]}</button><button class="btn" type="button" id="phDel">${t[4]}</button></div>
        </div>`);
    case "race":
      return box(t[0], `<span style="display:flex;gap:6px"><button class="chip" type="button" data-mode="comp" aria-pressed="true">${t[1]}</button><button class="chip" type="button" data-mode="coop" aria-pressed="false">${t[2]}</button></span>`, `<div class="race" id="race" style="width:100%"></div>`);
    case "knot":
      return box(t[0], "", `
        <div class="knot" id="knot">
          <svg viewBox="0 0 520 230" preserveAspectRatio="none" aria-hidden="true">
            <path id="rope" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            <circle id="pA" r="16" /><circle id="pB" r="16" />
          </svg>
          <span class="knot__hint">${t[1]}</span>
          <span class="knot__msg">${t[2]}</span>
        </div>`);
    case "meta":
      return box(t[0], `<span>${t[1]}</span>`, `<div class="meta" id="metaLog"></div>`);
    default:
      return "";
  }
}

function box(title, right, body, foot = "") {
  return `<div class="exp__lab">
      <div class="lab__bar"><span>${title}</span>${right}</div>
      <div class="lab__body">${body}</div>${foot}
    </div>`;
}
