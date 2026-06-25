/* ============================================================================
   DOSSIER RENDER  —  builds the identical markup from window.CONTENT.
   Verified Production Ledger styling; CSS/SVG visuals; no framework.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.CONTENT;
  if (!C) { console.error("content.js not loaded"); return; }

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
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/>',
    cube: '<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
    flask: '<path d="M9 3h6M10 3v6L5 19a1 1 0 0 0 1 1.5h12A1 1 0 0 0 19 19l-5-10V3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'
  };
  function svg(name, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || '') + '</svg>'; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function el(id) { return document.getElementById(id); }

  /* real screenshots present in assets/img (others render an intentional fallback) */
  var PRESENT_IMG = { savdopro: 1, chemacademy: 1, alphanexus: 1, tezgo: 1 };
  var PENDING_NOTE = { mexanikai: "render — TODO", mixmobiles: "screenshot — TODO" };

  /* ---------- rail ---------- */
  function renderRail() {
    var nav = C.nav.map(function (n) {
      return '<a class="rail-btn" href="' + n.href + '" data-nav="' + n.id + '" aria-label="' + esc(n.label) + '">' + svg(n.icon) + '<span class="tip">' + esc(n.label) + "</span></a>";
    }).join("");
    el("rail").innerHTML =
      '<a class="rail-brand" href="#home" aria-label="SU — Sarvar Urinboyev, bosh sahifa">SU</a>' +
      '<nav class="rail-nav" aria-label="Asosiy navigatsiya">' + nav + "</nav>" +
      '<button class="rail-btn rail-toggle" id="themeToggle" aria-label="Mavzu — almashtirish">' + svg("sun") + '<span class="tip">Mavzu</span></button>';
  }

  /* ---------- isometric core (hero.webp fallback) ---------- */
  function isoSlab(cx, cy, w, d, t) {
    var L = [cx - w, cy], T = [cx, cy - d], R = [cx + w, cy], B = [cx, cy + d], B2 = [cx, cy + d + t], L2 = [cx - w, cy + t], R2 = [cx + w, cy + t];
    var p = function (a) { return a.map(function (q) { return q.join(","); }).join(" "); };
    return '<polygon class="slab-l" points="' + p([L, B, B2, L2]) + '"/><polygon class="slab-r" points="' + p([B, R, R2, B2]) + '"/><polygon class="slab-t" points="' + p([L, T, R, B]) + '"/>' +
      '<polyline class="edge" points="' + p([L2, L, T, R, R2]) + '"/>';
  }
  function isoCore() {
    return '<svg class="iso" viewBox="0 0 400 380" role="img" aria-label="Engineering systems core (illustrative)">' +
      '<g class="iso-rot">' +
      '<g class="grid-l" opacity=".7"><path d="M20 130 H110 V70"/><path d="M380 150 H300 V90 H250"/><path d="M30 300 H110 V340"/><path d="M380 300 H300 V346"/></g>' +
      '<ellipse class="glow" cx="200" cy="220" rx="120" ry="64"/>' +
      isoSlab(200, 272, 116, 58, 20) + isoSlab(200, 216, 94, 47, 18) + isoSlab(200, 162, 72, 36, 16) +
      '<g transform="translate(200,130)"><path class="core-seal" d="M0 -32 L28 -21 V6 C28 24 15 36 0 44 C-15 36 -28 24 -28 6 V-21 Z"/><text class="core-seal-txt" x="0" y="13" text-anchor="middle" font-size="24">SU</text></g>' +
      "</g></svg>";
  }

  /* ---------- hero ---------- */
  function headline(lines) {
    return lines.map(function (ln) { return ln.replace(/\{accent:(.*?)\}/g, '<span class="accent">$1</span>'); }).join("<br>");
  }
  function renderHero() {
    var id = C.identity, w = id.whoami;
    var eyebrow = id.eyebrow.join(" · ");
    var ctas = id.ctas.map(function (c) {
      return '<a class="btn ' + (c.primary ? "btn-primary" : "btn-secondary") + '" href="' + c.href + '"' + (c.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") + ">" + esc(c.label) + " " + c.arrow + "</a>";
    }).join("");
    var stats = C.stats.map(function (s, i) {
      var ic = ["cal", "cube", "flask", "globe"][i] || "cube";
      return '<div class="stat">' + svg(ic, "sicon") + '<span class="sv">' + esc(s.value) + '</span><span class="sk">' + esc(s.label) + "</span></div>";
    }).join("");
    var orbits = id.orbits.concat(["PRODUCT"]).map(function (o, i) { return '<span class="orbit o' + i + '">' + esc(o) + "</span>"; }).join("");
    var deploy = ["CODE", "TEST", "VERIFY", "SECURE", "DEPLOY"].map(function (d) { return "<span>" + d + "</span>"; }).join(" · ");

    el("home").innerHTML =
      '<div class="wrap hero">' +
      '<div class="hero-top">' +
        '<div class="hero-id"><span class="mark">SU</span><span class="who"><strong>' + esc(id.name) + "</strong><span>" + esc(id.role) + "</span></span></div>" +
        '<div class="hero-top-actions"><a class="btn btn-secondary" href="https://github.com/SarvarUrinboyev" target="_blank" rel="noopener">GitHub ↗</a><a class="btn btn-secondary" href="#contact">Kontakt</a></div>' +
      "</div>" +
      '<div class="hero-grid"><div class="hero-copy reveal">' +
        '<p class="eyebrow">' + esc(eyebrow) + "</p>" +
        "<h1>" + headline(id.headlineLines) + "</h1>" +
        '<p class="hero-sub">' + esc(id.subtitle) + "</p>" +
        '<div class="hero-cta">' + ctas + "</div>" +
        '<div class="term"><span class="tprompt">' + esc(w.prompt) + '</span><span>' + esc(w.user) + ":" + esc(w.path) + '</span><span class="tcmd">' + esc(w.cmd) + '</span><span class="caret" aria-hidden="true"></span></div>' +
      "</div>" +
      '<div class="hero-visual reveal"><span class="pill" style="position:absolute;top:-14px;right:0;z-index:2"><span class="led"></span>' + esc(id.locationPill) + "</span>" +
        '<div class="hero-stage">' + isoCore() + "</div>" + orbits +
        '<div class="deploy-strip">' + deploy + "</div>" +
      "</div></div>" +
      '<dl class="stats reveal">' + stats + "</dl>" +
      "</div>";
  }

  /* ---------- project media ---------- */
  function telemetryBars() {
    var xs = [[8, 30], [20, 46], [34, 22], [48, 38], [62, 28]];
    return '<div class="telemetry">' + xs.map(function (b) { return '<i style="left:' + b[0] + '%;width:' + b[1] + 'px"></i>'; }).join("") + "</div>";
  }
  function projectMedia(p) {
    if (p.id === "slopguard") {
      return '<div class="sf-terminal" aria-label="SlopGuard scan output">' +
        '<div class="dots"><i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i></div>' +
        '<div class="cmd">&gt; <b>slopguard</b> scan</div>' +
        '<div class="ok">✓ No secrets found</div><div class="ok">✓ Licenses OK</div><div class="ok">✓ Repository clean</div>' +
        '<div class="done">scan complete · 0 issues</div></div>';
    }
    if (PRESENT_IMG[p.id]) {
      return '<div class="sf-media"><img src="assets/img/' + p.id + '.webp" alt="' + esc(p.name) + ' — screenshot" loading="lazy" decoding="async" width="900" height="562">' + telemetryBars() + "</div>";
    }
    var todo = PENDING_NOTE[p.id] ? '<span class="fl-todo">' + esc(PENDING_NOTE[p.id]) + "</span>" : "";
    return '<div class="sf-media"><div class="fallback" style="display:flex"><span class="fl-name">' + esc(p.name) + "</span>" + todo + "</div>" + telemetryBars() + "</div>";
  }
  function statusStamp(s) {
    var inner = s.url ? esc(s.label) + ' · <a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.urlLabel) + " ↗</a>" : esc(s.label);
    return '<span class="stamp ' + s.kind + '">' + inner + "</span>";
  }
  function sysfile(p) {
    var stack = p.stack.map(function (t) { return '<span class="tag-mono">' + esc(t) + "</span>"; }).join("");
    var metrics = p.metrics.map(function (m) {
      var green = (m.v === "fail-closed" || /multi-tenancy/.test(m.k)) ? " green" : "";
      return '<div class="metric"><span class="mv' + green + '">' + esc(m.v) + '</span><span class="mk">' + esc(m.k) + "</span></div>";
    }).join("");
    var demo = p.demo ? '<a class="demo-link" href="' + p.demo.href + '" target="_blank" rel="noopener">' + esc(p.demo.label) + "</a>"
      : (p.noDemo ? '<span class="no-demo">pre-launch · no live demo</span>' : '<span class="no-demo">demo: tez orada</span>');
    var info =
      '<div class="sf-top"><span class="sf-num">' + esc(p.n) + "</span>" + statusStamp(p.status) + "</div>" +
      "<h3>" + esc(p.name) + "</h3><p class=\"sf-purpose\">" + esc(p.purpose) + "</p>" +
      '<div class="sf-stack">' + stack + "</div>" +
      '<div class="sf-metrics">' + metrics + "</div>" +
      '<div class="sf-foot"><span class="sf-type">' + esc(p.type) + "</span>" + demo + "</div>";
    var body = p.flagship
      ? '<div class="sf-body"><div class="sf-info">' + info + "</div>" + projectMedia(p) + "</div>"
      : projectMedia(p) + '<div class="sf-info">' + info + "</div>";
    return '<article class="sysfile reveal' + (p.flagship ? " flagship" : "") + '" data-tags="' + p.tags.join(",") + '">' + body + "</article>";
  }
  function renderProjects() {
    var h = C.projectsHeading;
    var filters = C.projectFilters.map(function (f, i) { return '<button class="filter" data-filter="' + f + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + esc(f) + "</button>"; }).join("");
    el("projects").innerHTML =
      '<div class="wrap"><div class="section-head reveal"><p class="eyebrow">LOYIHALAR / VERIFIED PRODUCTION LEDGER</p>' +
      "<h2>" + esc(h.title) + "</h2><p>" + esc(h.sub) + "</p></div>" +
      '<div class="filters reveal" role="group" aria-label="Loyiha filtrlari">' + filters + "</div>" +
      '<div class="ledger">' + C.projects.map(sysfile).join("") + "</div></div>";
  }

  /* ---------- AI routing ---------- */
  function renderAI() {
    var a = C.ai;
    var models = a.models.map(function (m) { return '<div class="node">' + esc(m) + "</div>"; }).join("");
    var spine = a.spine.map(function (m) { return '<div class="node spine">' + esc(m) + "</div>"; }).join("");
    var out = a.output.map(function (m) { return '<div class="node out">' + esc(m) + "</div>"; }).join("");
    var caps = a.capabilities.map(function (c) { return '<div class="cap">' + esc(c) + "</div>"; }).join("");
    var arrow = '<div class="arrow">' + svg("arrow") + "</div>";
    el("ai").innerHTML =
      '<div class="wrap"><div class="ai-panel reveal"><div class="section-head"><p class="eyebrow">AI / LLM ENGINEERING</p>' +
      "<h2>" + esc(a.title) + "</h2><p>" + esc(a.line) + "</p></div>" +
      '<div class="router">' +
        '<div class="col"><div class="col-h">Models</div>' + models + "</div>" + arrow +
        '<div class="col"><div class="col-h">Router · RAG · Tools</div>' + spine + "</div>" + arrow +
        '<div class="col"><div class="col-h">Verified output</div>' + out + "</div>" +
      "</div><div class=\"cap-grid\">" + caps + "</div></div></div>";
  }

  /* ---------- capability matrix ---------- */
  var NOTES = {
    "Languages": "typed, tested, production code",
    "Backend": "production APIs, migrations, auth, real-time",
    "Frontend": "SSR, SPA, desktop (Electron)",
    "Mobile": "cross-platform React Native + Expo",
    "AI / ML": "RAG, agents, routing, tool use, evaluation",
    "Data & Infra": "Postgres, Redis, Docker, CI/CD",
    "Security": "isolation, scanning, threat modeling"
  };
  function renderSkills() {
    var s = C.skills;
    var groups = Object.keys(s.groups).map(function (g) {
      var lis = s.groups[g].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      var note = NOTES[g] ? '<div class="cap-note">→ ' + esc(NOTES[g]) + "</div>" : "";
      return '<div class="cap-group reveal" tabindex="0"><h3>' + esc(g) + "</h3><ul>" + lis + "</ul>" + note + "</div>";
    }).join("");
    el("skills").innerHTML =
      '<div class="wrap"><div class="section-head reveal"><p class="eyebrow">CAPABILITY MATRIX</p><h2>' + esc(s.title) + "</h2></div>" +
      '<div class="matrix">' + groups + "</div></div>";
  }

  /* ---------- engineering standards ---------- */
  function renderStandards() {
    var s = C.standards;
    var items = s.items.map(function (it) {
      return '<div class="principle reveal"><span class="pn">' + esc(it.n) + '</span><span class="std-stamp">' + esc(it.stamp) + "</span>" +
        "<h3>" + esc(it.title) + "</h3><p>" + esc(it.body) + '</p><div class="verify">' + esc(it.verify) + "</div></div>";
    }).join("");
    el("standards").innerHTML =
      '<div class="wrap"><div class="section-head reveal"><p class="eyebrow">ENGINEERING STANDARDS</p><h2>' + esc(s.title) + "</h2></div>" +
      '<div class="standards">' + items + "</div></div>";
  }

  /* ---------- contact ---------- */
  function renderContact() {
    var c = C.contact;
    var channels = c.channels.map(function (ch) {
      var icon = ch.kind === "GitHub" ? "github" : ch.kind === "Telegram" ? "telegram" : "mail";
      var inner = '<span class="cic">' + svg(icon) + '</span><span><span class="ck">' + esc(ch.kind) + '</span><br><span class="cv">' + esc(ch.value) + "</span></span>" +
        '<span class="arrow" aria-hidden="true">' + svg("arrow") + "</span>";
      return ch.href ? '<a class="channel" href="' + ch.href + '"' + (ch.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>" : '<div class="channel">' + inner + "</div>";
    }).join("");
    el("contact").innerHTML =
      '<div class="wrap"><div class="channel-panel reveal"><p class="eyebrow">OPEN CHANNEL</p>' +
      "<h2>" + esc(c.headingEn) + '</h2><p class="tagline">' + esc(c.tagline) + "</p>" +
      '<div class="channels">' + channels + "</div>" +
      '<div class="signature">' + esc(c.signature) + "</div></div>" +
      '<div class="foot">© ' + esc(C.identity.name) + " · Davlat-grade systems dossier · verified, security-first · CSS/SVG only</div></div>";
  }

  function render() {
    document.title = C.meta.title;
    renderRail(); renderHero(); renderProjects(); renderAI(); renderSkills(); renderStandards(); renderContact();
    window.__rendered = true;
    document.dispatchEvent(new CustomEvent("content:rendered"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
