/* ============================================================
   PULSE — App-Kern (auf allen Seiten geladen)
   Aufgaben: Theme · Sprachschalter · Service-Worker · Helfer
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Sicherer Speicher (localStorage + Fallback) ---------- */
  const mem = {};
  const store = {
    get: function (k) {
      try { const v = localStorage.getItem(k); return v === null ? (k in mem ? mem[k] : null) : v; }
      catch (e) { return k in mem ? mem[k] : null; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; }
    },
    getJSON: function (k, fallback) {
      const raw = this.get(k);
      if (!raw) return fallback;
      try { return JSON.parse(raw); } catch (e) { return fallback; }
    },
    setJSON: function (k, obj) { this.set(k, JSON.stringify(obj)); },
  };

  window.PULSE = window.PULSE || {};
  window.PULSE.store = store;

  /* ---------- THEME (Hell / Dunkel) ---------- */
  const THEME_KEY = "pulse.theme";
  function initTheme() {
    const saved = store.get(THEME_KEY);
    let theme = saved;
    if (!theme) {
      theme = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeMeta(theme);
  }
  function updateThemeMeta(theme) {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement("meta"); meta.name = "theme-color"; document.head.appendChild(meta); }
    meta.content = theme === "dark" ? "#0b0d12" : "#ffffff";
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    store.set(THEME_KEY, next);
    updateThemeMeta(next);
  }
  window.PULSE.toggleTheme = toggleTheme;

  /* ---------- COUNT-UP (animierte Zahlen) ---------- */
  function countUp(el, to, opts) {
    opts = opts || {};
    const dur = opts.duration || 1400;
    const dec = opts.decimals || 0;
    const start = performance.now();
    const from = 0;
    function frame(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const val = from + (to - from) * eased;
      el.textContent = formatNumber(val, dec);
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = formatNumber(to, dec);
    }
    requestAnimationFrame(frame);
  }
  function formatNumber(n, dec) {
    const lang = (window.PULSE && window.PULSE.lang) || "de";
    return new Intl.NumberFormat(lang, { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
  }
  window.PULSE.countUp = countUp;
  window.PULSE.formatNumber = formatNumber;

  /* ---------- REVEAL beim Scrollen ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || prefersReduced()) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (e.isIntersecting) {
          const el = e.target;
          const delay = parseFloat(el.dataset.delay || 0);
          setTimeout(function () { el.classList.add("in"); }, delay * 1000);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }
  function prefersReduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  window.PULSE.prefersReduced = prefersReduced;

  /* ---------- Sprachschalter & Theme-Buttons verdrahten ---------- */
  function wireControls() {
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () { window.PULSE.setLang(btn.dataset.lang); });
    });
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", toggleTheme);
    });
  }

  /* ---------- Footer-Jahr ---------- */
  function setYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Animierte Zähler ([data-count]) ---------- */
  function initCounters() {
    const els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    function run(el) {
      const to = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || 0, 10);
      if (prefersReduced()) { el.textContent = formatNumber(to, dec); return; }
      countUp(el, to, { duration: 1400, decimals: dec });
    }
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Service-Worker (PWA) ---------- */
  function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    // Nur über http(s) registrieren (nicht über file://)
    if (location.protocol === "file:") return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js").catch(function (err) {
        console.warn("Service-Worker-Registrierung fehlgeschlagen:", err);
      });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    initTheme();           // vor Paint setzen (Inline-Script übernimmt Erstsetzung, hier abgesichert)
    wireControls();
    window.PULSE._applyI18n();
    setYear();
    initReveal();
    initCounters();
    registerSW();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
