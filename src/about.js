// Página «Sobre mí»: trayectoria filtrable.
import { $$, reduce, gsap, initCommon, initReveals } from "./common.js";

initCommon();
initReveals();

const chips = $$("[data-filter]");
const rows = $$(".cvrow");
chips.forEach((c) =>
  c.addEventListener("click", () => {
    const f = c.dataset.filter;
    chips.forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    rows.forEach((row) => {
      const show = f === "all" || row.dataset.cat === f;
      row.hidden = !show;
      if (!show) row.open = false;
    });
    if (!reduce) gsap.fromTo(rows.filter((row) => !row.hidden), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "expo.out" });
  })
);

if (!reduce) gsap.from(".mehead h1", { yPercent: 30, opacity: 0, duration: 1.1, ease: "expo.out" });
