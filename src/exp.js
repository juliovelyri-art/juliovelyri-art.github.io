// Índice de experimentos y ficha de cada uno.
import { $$, reduce, gsap, ScrollTrigger, initCommon, initReveals } from "./common.js";
import { initLabs } from "./labs.js";
import { initChart } from "./chart.js";

initCommon();
initLabs({ reduce });
initChart({ reduce });
initReveals();

// índice de capítulos: marca el que se está leyendo
$$(".toc a").forEach((a) => {
  const sec = document.querySelector(a.getAttribute("href"));
  if (!sec) return;
  ScrollTrigger.create({ trigger: sec, start: "top 40%", end: "bottom 40%", onToggle: (s) => a.classList.toggle("is-active", s.isActive) });
});

if (!reduce) gsap.from(".xp__head h1, .xhead h1", { yPercent: 30, opacity: 0, duration: 1.1, ease: "expo.out" });
