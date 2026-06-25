/* ============================================================================
   RENDER  —  builds the identical semantic markup from window.CONTENT.
   Pure DOM string templating; no framework. Runs once on DOMContentLoaded.
   The SAME output is consumed by every theme (theme only swaps CSS vars).
   ========================================================================== */
(function () {
  "use strict";
  var C = window.CONTENT;
  if (!C) { console.error("content.js not loaded"); return; }

  /* ---------- inline icon set (stroke = currentColor) ---------- */
  var ICON = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9h14v-9"/>',
    projects: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/>',
    ai: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    skills: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1.4"/><circle cx="3.5" cy="12" r="1.4"/><circle cx="3.5" cy="18" r="1.4"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
    github: '<path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.3c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C7.3 4 6.3 4.3 6.3 4.3a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 5 10.7c0 4.5 2.7 5.7 5.5 6-.4.4-.6 1-.5 1.6V22"/>',
    telegram: '<path d="m22 4-3 16-7-5-3 3-1-5-7-3z"/><path d="m22 4-12 9"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M7 17 17 7M9 7h8v8"/>',
    check: '<path d="m4 12 5 5L20 6"/>'
  };
  function svgIcon(name, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function el(id) { return document.getElementById(id); }

  /* ---------- icon rail ---------- */
  function renderRail() {
    var nav = C.nav.map(function (n) {
      return '<a class="rail-btn" href="' + n.href + '" data-nav="' + n.id + '" aria-label="' + esc(n.label) + '">' +
        svgIcon(n.icon) + '<span class="tip">' + esc(n.label) + '</span></a>';
    }).join("");
    el("rail").innerHTML =
      '<a class="rail-brand" href="#home" aria-label="SU — Sarvar Urinboyev, bosh sahifa">SU</a>' +
      '<nav class="rail-nav" aria-label="Asosiy navigatsiya">' + nav + '</nav>' +
      '<button class="rail-btn rail-toggle" id="themeToggle" aria-label="Mavzuni almashtirish">' + svgIcon("sun") + '<span class="tip">Mavzu</span></button>';
  }

  /* ---------- Cyber Command Core (isometric CSS/SVG, recolours per theme) ---- */
  function isoSlab(cx, cy, w, d, t) {
    var L = [cx - w, cy], T = [cx, cy - d], R = [cx + w, cy], B = [cx, cy + d];
    var B2 = [cx, cy + d + t], L2 = [cx - w, cy + t], R2 = [cx + w, cy + t];
    function p(a) { return a.map(function (q) { return q.join(","); }).join(" "); }
    return '<polygon class="face face-left"  points="' + p([L, B, B2, L2]) + '"/>' +
           '<polygon class="face face-right" points="' + p([B, R, R2, B2]) + '"/>' +
           '<polygon class="face face-top"   points="' + p([L, T, R, B]) + '"/>';
  }
  function coreSVG() {
    var circuit =
      '<g class="circuit circuit-dash" opacity=".75">' +
      '<path d="M14 130 H96 V70 H150"/><path d="M386 150 H300 V92 H250"/>' +
      '<path d="M20 286 H104 V340"/><path d="M380 286 H300 V348"/>' +
      '<path d="M200 16 V54"/>' +
      '</g>' +
      '<g class="circuit">' +
      '<circle cx="150" cy="70" r="3"/><circle cx="250" cy="92" r="3"/>' +
      '<circle cx="104" cy="340" r="3"/><circle cx="300" cy="348" r="3"/><circle cx="200" cy="16" r="3"/>' +
      '</g>';
    var stack =
      '<g class="stack">' +
      isoSlab(200, 268, 116, 58, 20) +
      isoSlab(200, 214, 96, 48, 18) +
      isoSlab(200, 162, 74, 37, 16) +
      '</g>';
    var shield =
      '<g class="shield-group" transform="translate(200,128)">' +
      '<path class="shield" d="M0 -34 L30 -22 V6 C30 26 16 38 0 46 C-16 38 -30 26 -30 6 V-22 Z"/>' +
      '<text class="shield-mark" x="0" y="14" text-anchor="middle" font-size="26">SU</text>' +
      '</g>';
    return '<svg viewBox="0 0 400 400" role="img" aria-label="Cyber Command Core — isometric security architecture">' +
      circuit + '<ellipse class="core-glow" cx="200" cy="220" rx="118" ry="66"/>' + stack + shield + '</svg>';
  }
  function renderCore() {
    var orbits = C.identity.orbits.map(function (o, i) {
      return '<span class="orbit-label o' + i + '">' + esc(o) + '</span>';
    }).join("");
    var tags = C.identity.securityTags.map(function (s) { return '<span class="tag-mono">' + esc(s) + '</span>'; }).join("");
    return '<div class="core">' + coreSVG() + orbits + '</div>' +
      '<div class="core-tags">' + tags + '</div>';
  }

  /* ---------- hero ---------- */
  function headline(lines) {
    return lines.map(function (ln) {
      return '<span class="hl">' + ln.replace(/\{accent:(.*?)\}/g, '<span class="accent">$1</span>') + '</span>';
    }).join("<br>");
  }
  function renderHero() {
    var id = C.identity;
    var eyebrow = id.eyebrow.map(function (e) { return "<span>" + esc(e) + "</span>"; }).join("");
    var ctas = id.ctas.map(function (c) {
      return '<a class="btn ' + (c.primary ? "btn-primary" : "") + '" href="' + c.href + '"' +
        (c.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") + '>' +
        esc(c.label) + ' <span aria-hidden="true">' + c.arrow + "</span></a>";
    }).join("");
    var stats = C.stats.map(function (s, i) {
      var icons = ["projects", "shield", "skills", "ai"];
      return '<div class="stat">' + svgIcon(icons[i] || "shield", "sicon") +
        '<span class="sv">' + esc(s.value) + '</span><span class="sk">' + esc(s.label) + "</span></div>";
    }).join("");
    var w = id.whoami;
    el("home").innerHTML =
      '<div class="wrap hero">' +
      '<span class="pill loc-pill"><span class="led"></span>' + esc(id.locationPill) + "</span>" +
      '<div class="hero-grid">' +
      "<div>" +
      '<div class="hero-eyebrow">' + eyebrow + "</div>" +
      "<h1>" + headline(id.headlineLines) + "</h1>" +
      '<p class="hero-sub">' + esc(id.subtitle) + "</p>" +
      '<div class="hero-cta">' + ctas + "</div>" +
      '<div class="term"><span class="tprompt">' + esc(w.prompt) + '</span><span class="tuser">' + esc(w.user) +
      ':' + esc(w.path) + '</span><span class="tcmd">' + esc(w.cmd) + '</span><span class="caret" aria-hidden="true"></span></div>' +
      '<div class="stats">' + stats + "</div>" +
      "</div>" +
      '<div class="hero-visual reveal">' + renderCore() + "</div>" +
      "</div></div>";
  }

  /* ---------- project card SVG art (recolours per theme) ---------- */
  var ART = {
    mexanikai:
      '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="var(--accent)" stroke-width="2" aria-hidden="true">' +
      '<rect width="320" height="200" fill="var(--art-bg)"/>' +
      '<path d="M40 130 q14-40 40-44 h60 q26 0 44 30 l34 6 q14 4 14 16 v18 H40 Z" opacity=".9"/>' +
      '<circle cx="96" cy="148" r="16"/><circle cx="220" cy="148" r="16"/>' +
      '<path d="M16 168 H300" stroke-dasharray="3 7" opacity=".5"/>' +
      '<path d="M16 96 h40 l10-18 12 34 10-16 h44" stroke="var(--accent-2,var(--accent))" stroke-width="2.4"/>' +
      '</svg>',
    slopguard:
      '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="320" height="200" fill="var(--code-bg)"/>' +
      '<g font-family="JetBrains Mono, monospace" font-size="13" fill="var(--code-text)">' +
      '<circle cx="22" cy="24" r="4" fill="#ff5f56"/><circle cx="40" cy="24" r="4" fill="#ffbd2e"/><circle cx="58" cy="24" r="4" fill="#27c93f"/>' +
      '<text x="20" y="64">$ <tspan fill="var(--accent)">slopguard</tspan> scan .</text>' +
      '<text x="20" y="92">✓ no secrets found</text>' +
      '<text x="20" y="118">✓ licenses OK</text>' +
      '<text x="20" y="144">✓ repository clean</text>' +
      '</g>' +
      '<path d="M250 60 l26 10 v22 c0 16-11 26-26 32-15-6-26-16-26-32V70Z" fill="none" stroke="var(--accent)" stroke-width="2"/>' +
      '<path d="m240 92 8 8 16-16" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',
    alphanexus:
      '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="320" height="200" fill="var(--art-bg)"/>' +
      '<g stroke="var(--grid-line)" stroke-width="1"><path d="M0 50H320M0 100H320M0 150H320"/></g>' +
      '<path d="M10 150 L50 120 L90 132 L130 88 L170 104 L210 60 L250 78 L300 36" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M10 150 L50 120 L90 132 L130 88 L170 104 L210 60 L250 78 L300 36 V200 H10 Z" fill="var(--accent)" opacity=".1"/>' +
      '<g fill="var(--accent-2,var(--accent))">' +
      '<rect x="44" y="150" width="8" height="26"/><rect x="124" y="150" width="8" height="34"/><rect x="204" y="150" width="8" height="20"/><rect x="284" y="150" width="8" height="40"/>' +
      '</g></svg>'
  };

  function projectMedia(p) {
    if (p.media.kind === "screenshot") {
      var img = p.media.shots[0];
      return '<div class="shot browser"><div class="bar"><i></i><i></i><i></i></div>' +
        '<img src="' + img + '" alt="' + esc(p.name) + ' screenshot" loading="lazy" decoding="async" width="640" height="400"></div>';
    }
    if (p.media.kind === "svg") {
      return '<div class="svg-art">' + (ART[p.media.art] || "") + "</div>";
    }
    return '<div class="media-ph"><span>' + esc(p.name) + '</span><span class="todo">TODO: ' + esc(p.media.todo) + "</span></div>";
  }
  function statusStamp(s) {
    var inner = s.url
      ? esc(s.label) + ' · <a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.urlLabel) + " ↗</a>"
      : esc(s.label);
    return '<span class="stamp ' + s.kind + '">' + inner + "</span>";
  }
  function projectCard(p) {
    var stack = p.stack.map(function (t) { return '<span class="tag-mono">' + esc(t) + "</span>"; }).join("");
    var metrics = p.metrics.map(function (m) {
      var green = (m.v === "fail-closed" || /multi-tenancy/.test(m.k)) ? " green" : "";
      return '<div class="metric"><span class="mv' + green + '">' + esc(m.v) + '</span><span class="mk">' + esc(m.k) + "</span></div>";
    }).join("");
    var demo = p.demo
      ? '<a class="demo-link" href="' + p.demo.href + '" target="_blank" rel="noopener">' + esc(p.demo.label) + "</a>"
      : (p.noDemo ? '<span class="no-demo">pre-launch · no live demo</span>' : '<span class="no-demo">demo: tez orada</span>');

    var info =
      '<div class="card-top"><span class="card-num">' + esc(p.n) + "</span>" + statusStamp(p.status) + "</div>" +
      "<h3>" + esc(p.name) + "</h3>" +
      '<p class="purpose">' + esc(p.purpose) + "</p>" +
      '<div class="stack">' + stack + "</div>" +
      '<div class="metrics">' + metrics + "</div>" +
      '<div class="card-footer"><span class="type-label">' + esc(p.type) + "</span>" + demo + "</div>";

    var body = p.flagship
      ? '<div class="card-body"><div class="card-info">' + info + "</div>" + projectMedia(p) + "</div>"
      : projectMedia(p) + '<div class="card-info">' + info + "</div>";

    return '<article class="card reveal' + (p.flagship ? " flagship" : "") + '" data-tags="' + p.tags.join(",") + '">' + body + "</article>";
  }
  function renderProjects() {
    var h = C.projectsHeading;
    var filters = C.projectFilters.map(function (f, i) {
      return '<button class="filter" data-filter="' + f + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + esc(f) + "</button>";
    }).join("");
    var cards = C.projects.map(projectCard).join("");
    el("projects").innerHTML =
      '<div class="wrap"><div class="section-head reveal"><span class="kicker">' + esc(h.kicker) + "</span>" +
      "<h2>" + esc(h.title) + '<span class="dot-accent">.</span></h2><p>' + esc(h.sub) + "</p></div>" +
      '<div class="filters reveal" role="group" aria-label="Loyiha filtrlari">' + filters + "</div>" +
      '<div class="projects-grid">' + cards + "</div></div>";
  }

  /* ---------- AI & LLM ---------- */
  function renderAI() {
    var a = C.ai;
    var models = a.models.map(function (m) { return '<div class="node">' + esc(m) + "</div>"; }).join("");
    var spine = a.spine.map(function (m) { return '<div class="node spine">' + esc(m) + "</div>"; }).join("");
    var out = a.output.map(function (m) { return '<div class="node out">' + esc(m) + "</div>"; }).join("");
    var caps = a.capabilities.map(function (c) { return '<div class="cap">' + esc(c) + "</div>"; }).join("");
    var arrow = '<div class="arrow">' + svgIcon("arrow") + "</div>";
    el("ai").innerHTML =
      '<div class="wrap"><div class="section-head reveal"><span class="kicker">' + esc(a.kicker) + "</span>" +
      "<h2>" + esc(a.title) + '<span class="dot-accent">.</span></h2><p class="ai-line">' + esc(a.line) + "</p></div>" +
      '<div class="router reveal">' +
      '<div class="col">' + models + "</div>" + arrow +
      '<div class="col">' + spine + "</div>" + arrow +
      '<div class="col">' + out + "</div>" +
      "</div>" +
      '<div class="cap-grid reveal">' + caps + "</div></div>";
  }

  /* ---------- skills matrix ---------- */
  function renderSkills() {
    var s = C.skills;
    var groups = Object.keys(s.groups).map(function (g) {
      var lis = s.groups[g].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      return '<div class="skill-group reveal"><h3>' + esc(g) + "</h3><ul>" + lis + "</ul></div>";
    }).join("");
    el("skills").innerHTML =
      '<div class="wrap"><div class="section-head reveal"><span class="kicker">' + esc(s.kicker) + "</span>" +
      "<h2>" + esc(s.title) + '<span class="dot-accent">.</span></h2></div><div class="matrix">' + groups + "</div></div>";
  }

  /* ---------- standards ---------- */
  function renderStandards() {
    var s = C.standards;
    var items = s.items.map(function (it) {
      return '<div class="standard reveal"><span class="sn">' + esc(it.n) + "</span>" +
        '<span class="std-stamp">' + esc(it.stamp) + "</span>" +
        "<h3>" + esc(it.title) + "</h3><p>" + esc(it.body) + "</p>" +
        '<div class="verify">' + esc(it.verify) + "</div></div>";
    }).join("");
    el("standards").innerHTML =
      '<div class="wrap"><div class="section-head reveal"><span class="kicker">' + esc(s.kicker) + "</span>" +
      "<h2>" + esc(s.title) + '<span class="dot-accent">.</span></h2></div><div class="standards-grid">' + items + "</div></div>";
  }

  /* ---------- contact ---------- */
  function renderContact() {
    var c = C.contact;
    var channels = c.channels.map(function (ch) {
      var icon = ch.kind === "GitHub" ? "github" : ch.kind === "Telegram" ? "telegram" : "mail";
      var inner =
        '<span class="cic">' + svgIcon(icon) + "</span>" +
        '<span><span class="ck">' + esc(ch.kind) + '</span><br><span class="cv">' + esc(ch.value) + "</span></span>" +
        '<span class="arrow" aria-hidden="true">' + svgIcon("arrow") + "</span>";
      return ch.href
        ? '<a class="channel" href="' + ch.href + '" target="_blank" rel="noopener">' + inner + "</a>"
        : '<div class="channel todo">' + inner + "</div>";
    }).join("");
    el("contact").innerHTML =
      '<div class="wrap"><div class="contact-card reveal">' +
      '<div class="contact-head"><span class="kicker">' + esc(c.kicker) + "</span>" +
      "<h2>" + esc(c.headingEn) + '<span class="dot-accent">.</span></h2><p>' + esc(c.tagline) + "</p></div>" +
      '<div class="channels">' + channels + "</div>" +
      '<div class="signature">' + esc(c.signature) + "</div></div></div>" +
      '<div class="foot">© ' + C.identity.name + " · built with verified, security-first code · CSS/SVG only</div>";
  }

  /* ---------- boot ---------- */
  function render() {
    document.title = C.meta.title;
    renderRail(); renderHero(); renderProjects(); renderAI(); renderSkills(); renderStandards(); renderContact();
    window.__rendered = true;
    document.dispatchEvent(new CustomEvent("content:rendered"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
