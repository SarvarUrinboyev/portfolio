/* ============================================================================
   DOSSIER APP  —  light/dark mode toggle, scroll-spy nav, reveal, filters.
   Honors prefers-reduced-motion. Content stays visible with no JS.
   ========================================================================== */
(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "dossier-mode";

  function applyMode(m, persist) {
    if (m === "dark") root.setAttribute("data-mode", "dark");
    else root.removeAttribute("data-mode");
    if (persist) { try { localStorage.setItem(KEY, m); } catch (e) {} }
    var b = document.getElementById("themeToggle");
    if (b) b.setAttribute("aria-label", (m === "dark" ? "Yorug‘" : "Qorong‘i") + " rejim — almashtirish");
  }

  function wireToggle() {
    var b = document.getElementById("themeToggle");
    if (!b) return;
    b.addEventListener("click", function () {
      var cur = root.getAttribute("data-mode") === "dark" ? "dark" : "light";
      applyMode(cur === "dark" ? "light" : "dark", true);
    });
  }

  function wireNav() {
    if (!("IntersectionObserver" in window)) return;
    var map = {};
    document.querySelectorAll(".rail-btn[data-nav]").forEach(function (x) { map[x.getAttribute("data-nav")] = x; });
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { var id = en.target.id; Object.keys(map).forEach(function (k) { map[k].classList.toggle("active", k === id); }); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "projects", "ai", "skills", "standards", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }

  function wireReveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var els = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { obs.observe(e); });
  }

  function wireFilters() {
    var filters = document.querySelectorAll(".filter");
    var cards = document.querySelectorAll(".ledger .sysfile");
    filters.forEach(function (f) {
      f.addEventListener("click", function () {
        filters.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        f.setAttribute("aria-pressed", "true");
        var val = f.getAttribute("data-filter");
        cards.forEach(function (c) {
          var tags = (c.getAttribute("data-tags") || "").split(",");
          c.classList.toggle("hide", !(val === "BARCHA" || tags.indexOf(val) >= 0));
        });
      });
    });
  }

  function init() {
    var saved; try { saved = localStorage.getItem(KEY); } catch (e) {}
    applyMode(saved === "dark" ? "dark" : "light", false);
    wireToggle(); wireNav(); wireReveal(); wireFilters();
  }

  if (window.__rendered) init();
  else document.addEventListener("content:rendered", init);
})();
