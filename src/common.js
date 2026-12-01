import "./style.css";
import "./v2.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { icons } from "./icons.js";
import { initTerminal } from "./term.js";

gsap.registerPlugin(ScrollTrigger);

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = window.matchMedia("(pointer: fine)").matches;
export const EN = document.documentElement.lang === "en";
if (reduce) document.documentElement.classList.add("reduced");

/* ---------- iconos ---------- */
export function paintIcons(root = document) {
  $$("[data-icon]", root).forEach((el) => {
    if (el.querySelector("svg")) return;
    const svg = icons[el.dataset.icon];
    if (svg) el.insertAdjacentHTML("afterbegin", svg);
  });
}

/* ---------- tema ---------- */
export function currentTheme() {
  const set = document.documentElement.dataset.theme;
  if (set) return set;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
export function setTheme(next) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("jv-theme", next); } catch (e) {}
  syncSettings();
  window.dispatchEvent(new CustomEvent("themechange"));
}
function syncSettings() {
  const th = currentTheme();
  $$("[data-theme-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeSet === th)));
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", th === "dark" ? "#0c0c0b" : "#ececE8");
}

/* ---------- engranaje: tema e idioma ---------- */
function initSettings() {
  const btn = $("#setBtn"), panel = $("#setPanel");
  if (!btn) return;
  const open = (v) => {
    panel.hidden = !v;
    btn.setAttribute("aria-expanded", String(v));
    if (v && !reduce) gsap.fromTo(panel, { opacity: 0, y: -6, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "expo.out" });
  };
  btn.addEventListener("click", (e) => { e.stopPropagation(); open(panel.hidden); });
  document.addEventListener("click", (e) => { if (!panel.hidden && !panel.contains(e.target)) open(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); } });
  $$("[data-theme-set]").forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.themeSet)));
  $$("[data-lang-set]").forEach((b) => b.addEventListener("click", () => {
    const l = b.dataset.langSet;
    try { localStorage.setItem("jv-lang", l); } catch (e) {}
    if (l !== document.documentElement.lang) location.href = document.documentElement.dataset.alt + location.hash;
  }));
  syncSettings();
}

/* ---------- scroll suave y anclas ---------- */
export let lenis = null;
function initScroll() {
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id === "#top" ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      closeMenu();
      if (lenis) lenis.scrollTo(target, { duration: 1.4 });
      else if (target === 0) window.scrollTo(0, 0);
      else target.scrollIntoView();
    });
  });
  // si llegamos con #ancla desde otra página
  if (location.hash && location.hash.length > 1) {
    const el = $(location.hash);
    if (el) window.addEventListener("load", () => setTimeout(() => (lenis ? lenis.scrollTo(el, { immediate: true }) : el.scrollIntoView()), 60));
  }
}

/* ---------- navegación ---------- */
const nav = () => $("#nav");
function closeMenu() {
  const n = nav(); if (!n) return;
  n.classList.remove("is-open");
  const b = $("#menuBtn"); b.setAttribute("aria-expanded", "false"); b.innerHTML = icons.list;
}
function initNav() {
  const n = nav();
  if (!n) return;
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => {
      n.classList.toggle("is-scrolled", self.scroll() > 40);
      if (!n.classList.contains("is-open")) n.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 600);
    },
  });
  $("#menuBtn").addEventListener("click", () => {
    const open = n.classList.toggle("is-open");
    $("#menuBtn").setAttribute("aria-expanded", String(open));
    $("#menuBtn").innerHTML = icons[open ? "x" : "list"];
  });
  $$(".nav__links a").forEach((a) => {
    const h = a.getAttribute("href");
    if (!h.startsWith("#")) {
      if (location.pathname.startsWith(h)) a.classList.add("is-active");
      return;
    }
    const sec = $(h);
    if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: (s) => a.classList.toggle("is-active", s.isActive) });
  });
}

/* ---------- apariciones ---------- */
export function initReveals() {
  if (reduce) return;
  ScrollTrigger.batch(".rv", {
    start: "top 90%",
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08, overwrite: true }),
  });
}

/* ---------- vídeos: solo se reproducen si se ven ---------- */
function initVideos() {
  const io = new IntersectionObserver((ens) => ens.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) { if (v.preload === "none") v.preload = "auto"; const p = v.play(); if (p) p.catch(() => {}); }
    else v.pause();
  }), { rootMargin: "120px" });
  $$("video").forEach((v) => { if (reduce) { v.removeAttribute("autoplay"); v.pause(); return; } io.observe(v); });
}

/* ---------- botones magnéticos ---------- */
function initMagnets() {
  if (reduce || !finePointer) return;
  $$(".magnet").forEach((b) => {
    const xTo = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.25); yTo((e.clientY - r.top - r.height / 2) * 0.35); });
    b.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
  });
}

/* ---------- contacto ---------- */
function initContact() {
  if (reduce || !$("#contactBig")) return;
  gsap.from("#contactBig span", { yPercent: 100, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: "#contactBig", start: "top 85%" } });
}

export function initCommon() {
  paintIcons();
  initSettings();
  initScroll();
  initNav();
  initVideos();
  initMagnets();
  initContact();
  if ($("#term")) initTerminal({ lenis, setTheme, currentTheme });
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

export { gsap, ScrollTrigger };
