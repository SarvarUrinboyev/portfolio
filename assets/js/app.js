/* ============================================================================
   APP  —  theme switching (5 themes, deep-link + persistence), scroll-spy nav,
   reveal-on-scroll, project filters. Honors prefers-reduced-motion.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.CONTENT;
  var THEMES = C.themes.map(function (t) { return t.id; });
  var KEY = "portfolio-theme";
  var root = document.documentElement;

  function curTheme() { return root.getAttribute("data-theme") || C.meta.primaryTheme; }

  function applyTheme(id, persist) {
    if (THEMES.indexOf(id) < 0) id = C.meta.primaryTheme;
    root.setAttribute("data-theme", id);
    if (persist) {
      try { localStorage.setItem(KEY, id); } catch (e) {}
      try { var u = new URL(location.href); u.searchParams.set("theme", id); history.replaceState(null, "", u); } catch (e) {}
    }
    var name = (C.themes.filter(function (t) { return t.id === id; })[0] || {}).name || id;
    var tg = document.getElementById("themeToggle");
    if (tg) tg.setAttribute("aria-label", "Mavzu: " + name + " — almashtirish");
    document.querySelectorAll(".theme-opt").forEach(function (o) {
      o.setAttribute("aria-checked", o.getAttribute("data-theme") === id ? "true" : "false");
    });
  }

  function buildPicker() {
    var pop = document.createElement("div");
    pop.className = "theme-pop"; pop.id = "themePop"; pop.hidden = true;
    pop.setAttribute("role", "radiogroup"); pop.setAttribute("aria-label", "Mavzu tanlash");
    pop.innerHTML = '<div class="theme-pop-h">Mavzu</div>' + C.themes.map(function (t) {
      var sw = t.swatch.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("");
      return '<button class="theme-opt" role="radio" data-theme="' + t.id + '" aria-checked="false">' +
        '<span class="sw">' + sw + "</span><span>" + t.name + "</span></button>";
    }).join("");
    document.body.appendChild(pop);
    pop.addEventListener("click", function (e) {
      var b = e.target.closest(".theme-opt");
      if (b) { applyTheme(b.getAttribute("data-theme"), true); pop.hidden = true; }
    });
    return pop;
  }

  function wireToggle() {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    var pop = buildPicker();
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      pop.hidden = !pop.hidden;
      btn.setAttribute("aria-expanded", String(!pop.hidden));
    });
    document.addEventListener("click", function (e) {
      if (!pop.hidden && !pop.contains(e.target) && e.target !== btn) pop.hidden = true;
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") pop.hidden = true; });
  }

  function wireNav() {
    var map = {};
    document.querySelectorAll(".rail-btn[data-nav]").forEach(function (b) { map[b.getAttribute("data-nav")] = b; });
    if (!("IntersectionObserver" in window)) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.id;
          Object.keys(map).forEach(function (k) { map[k].classList.toggle("active", k === id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "projects", "ai", "skills", "standards", "contact"].forEach(function (id) {
      var s = document.getElementById(id); if (s) obs.observe(s);
    });
  }

  function wireReveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var els = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { obs.observe(e); });
  }

  function wireFilters() {
    var filters = document.querySelectorAll(".filter");
    var cards = document.querySelectorAll(".projects-grid .card");
    filters.forEach(function (f) {
      f.addEventListener("click", function () {
        filters.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        f.setAttribute("aria-pressed", "true");
        var val = f.getAttribute("data-filter");
        cards.forEach(function (c) {
          var tags = (c.getAttribute("data-tags") || "").split(",");
          var show = val === "BARCHA" || tags.indexOf(val) >= 0;
          c.classList.toggle("hide", !show);
        });
      });
    });
  }

  function init() {
    applyTheme(curTheme(), false);
    wireToggle(); wireNav(); wireReveal(); wireFilters();
  }

  if (window.__rendered) init();
  else document.addEventListener("content:rendered", init);
})();
