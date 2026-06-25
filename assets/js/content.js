/* ============================================================================
   SINGLE SOURCE OF TRUTH  —  portfolio content
   Every project, number, skill and string is written ONCE here and consumed by
   the identical markup under all 5 themes. No value is duplicated per theme.
   Numbers are re-verified against each repo (see audit/ + .tmp/verify).
   ========================================================================== */
window.CONTENT = {
  meta: {
    title: "Sarvar Urinboyev — Senior Full-Stack, AI & Security Engineer",
    description:
      "Senior Full-Stack, AI & Security Engineer in Tashkent, Uzbekistan. " +
      "Production multi-tenant SaaS, AI systems, e-commerce and real-time platforms — " +
      "verified, security-first, shipped to live .uz products.",
    primaryTheme: "t5", // Light + Green / Circuit — canonical default
  },

  identity: {
    name: "Sarvar Urinboyev",
    role: "Senior Full-Stack, AI & Security Engineer",
    location: "Toshkent, Uzbekistan",
    locationPill: "TOSHKENT, UZBEKISTAN",
    eyebrow: ["O'ZBEKISTON", "FULL-STACK", "AI", "SECURITY ENGINEER"],
    // Headline rendered as 3 lines; the {accent} token is the highlighted word.
    headlineLines: ["Murakkab tizimlarni", "g'oyadan {accent:productiongacha}", "quraman."],
    subtitle:
      "Ko'p-ijarali SaaS, AI tizimlari, ta'lim, e-commerce va real-time platformalar — " +
      "arxitekturadan jonli mahsulotgacha. Yagona standart: ishlaydigan, tekshirilgan, xavfsiz kod.",
    whoami: { prompt: "$ whoami", user: "sarvar@whitehat", path: "~#", cmd: "building_secure_systems" },
    ctas: [
      { label: "Loyihalarni ko'rish", arrow: "→", href: "#projects", primary: true },
      { label: "GitHub", arrow: "↗", href: "https://github.com/SarvarUrinboyev" },
    ],
    // Orbiting labels around the Cyber Command Core.
    orbits: ["AI / LLM", "SECURITY", "ARCHITECTURE", "DEVOPS", "DATA"],
    securityTags: ["WEB", "PWN", "REV", "OSINT", "FORENSICS", "SECURITY"],
  },

  stats: [
    { value: "10+", label: "yil tajriba" },
    { value: "9", label: "production loyiha" },
    { value: "1,500+", label: "avtomatlashtirilgan test" },
    { value: "4", label: "jonli .uz mahsuloti" },
  ],

  projectsHeading: { kicker: "// 01", title: "Loyihalarim", sub: "Har biri productionda ishlayotgan, real foydalanuvchilar uchun qurilgan tizimlar." },
  projectFilters: ["BARCHA", "SaaS", "AI", "E-COMMERCE", "EDUCATION", "TOOLS", "DASHBOARD"],

  projects: [
    {
      id: "savdopro", n: "01", name: "SavdoPRO", flagship: true,
      tags: ["SaaS", "DASHBOARD"],
      status: { label: "LIVE", kind: "live", url: "https://savdopro.uz", urlLabel: "savdopro.uz" },
      purpose: "Multi-tenant cloud POS SaaS — kassa, ombor, hisobot. Web + desktop (Electron) + mobil.",
      stack: ["Java 21", "Spring Boot 3", "React", "Electron", "React Native"],
      metrics: [
        { v: "307", k: "tests" },
        { v: "47", k: "Flyway migrations" },
        { v: "fail-closed", k: "row-level multi-tenancy" },
      ],
      type: "SaaS · POS",
      media: { kind: "screenshot", shots: ["projects/savdopro-1.webp", "projects/savdopro-3.webp", "projects/savdopro-5.webp"] },
      // Live proof = the production site itself (linked, never deployed/touched by us).
      demo: { href: "https://savdopro.uz", label: "Live demo ↗", verified: true },
    },
    {
      id: "mexanikai", n: "02", name: "MexanikAI", openSource: true,
      tags: ["AI", "TOOLS"],
      status: { label: "OPEN SOURCE", kind: "oss" },
      purpose: "Automotive diagnostic AI assistant — RAG over NHTSA data, OBD-II analysis, multi-tenant workshop API.",
      stack: ["Python", "LangGraph", "FastAPI", "RAG"],
      metrics: [{ v: "783", k: "tests" }],
      type: "AI · RAG",
      media: { kind: "svg", art: "mexanikai" },
      demo: null,
    },
    {
      id: "chemacademy", n: "03", name: "ChemAcademy", openSource: true,
      tags: ["EDUCATION"],
      status: { label: "OPEN SOURCE", kind: "oss" },
      purpose: "Chemistry education platform — interactive lessons, Google / Telegram OAuth, multi-language.",
      stack: ["Java", "Spring", "React"],
      metrics: [{ v: "284", k: "tests" }, { v: "13", k: "languages" }],
      type: "Education",
      media: { kind: "screenshot", shots: ["projects/chemacademy-1.webp", "projects/chemacademy-3.webp", "projects/chemacademy-5.webp"] },
      demo: null,
    },
    {
      id: "slopguard", n: "04", name: "SlopGuard", openSource: true,
      tags: ["TOOLS", "SECURITY"],
      status: { label: "OPEN SOURCE", kind: "oss" },
      purpose: "Security CLI + GitHub Action that catches secret leaks & license gaps in AI-generated code. Zero-dependency; dogfoods itself in CI.",
      stack: ["Node.js"],
      metrics: [{ v: "13", k: "tests" }],
      type: "Tool · Security",
      media: { kind: "svg", art: "slopguard" },
      demo: null,
    },
    {
      id: "alphanexus", n: "05", name: "Alpha Nexus",
      tags: ["DASHBOARD"],
      status: { label: "DASHBOARD", kind: "dash" },
      purpose: "Real-time market analytics dashboard — Finviz-style UI with 10 analytical lenses and live data visualization.",
      stack: ["Python", "WebSocket", "Charting"],
      metrics: [{ v: "10", k: "analytical lenses" }],
      type: "Dashboard · Data-viz",
      media: { kind: "svg", art: "alphanexus" },
      demo: { href: "https://sarvarurinboyev.github.io/alpha-nexus-demo/", label: "Live demo ↗", verified: true },
    },
    {
      id: "mixmobiles", n: "06", name: "Mix Mobiles",
      tags: ["E-COMMERCE"],
      status: { label: "E-COMMERCE", kind: "ecom" },
      purpose: "Multi-vendor e-commerce platform — Click / Payme / Atmos payments, OFD receipts, admin panel.",
      stack: ["Next.js 15", "Drizzle ORM", "TypeScript"],
      metrics: [{ v: "297", k: "tests" }],
      type: "E-commerce",
      media: { kind: "placeholder", todo: "Mix Mobiles screenshot — awaiting asset" },
      demo: null,
    },
    {
      id: "tezgo", n: "07", name: "TEZGO",
      tags: ["SaaS"],
      status: { label: "PRE-LAUNCH", kind: "prelaunch" },
      purpose: "Production-grade ride-hailing platform for Parkent district — real-time driver-rider matching.",
      stack: ["Spring Boot 3", "PostgreSQL", "Redis", "WebSocket"],
      metrics: [{ v: "155", k: "endpoints" }, { v: "262", k: "tests" }],
      type: "Real-time platform",
      media: { kind: "screenshot", shots: ["projects/tezgo-1.webp", "projects/tezgo-3.webp"] },
      demo: null, noDemo: true, // PRE-LAUNCH — intentionally no live-demo link
    },
  ],

  ai: {
    kicker: "// 02",
    title: "AI & LLM",
    line: "AI yordamida tez yetkazaman, lekin har bir natija va raqam tekshirilgan.",
    models: ["Claude Opus", "Claude Sonnet", "Claude Haiku", "GPT", "Gemini", "GLM", "MiniMax", "Kimi K2", "Llama", "Mistral"],
    spine: ["Router", "Tools", "RAG"],
    output: ["Tests", "CI", "Human review"],
    capabilities: [
      "RAG & HybridRetriever", "LangGraph workflows", "MCP / tool-calling",
      "Multi-model routing", "Claude Code workflow", "Prompt engineering", "Vector search",
    ],
  },

  skills: {
    kicker: "// 03",
    title: "Ko'nikmalar",
    groups: {
      "Languages": ["Java", "Python", "TypeScript", "JavaScript", "SQL", "Bash"],
      "Backend": ["Spring Boot 3", "FastAPI", "REST API", "WebSocket", "Microservices", "JWT / OAuth", "Flyway"],
      "Frontend": ["React", "Next.js 15", "Tailwind CSS", "Electron"],
      "Mobile": ["React Native", "Expo"],
      "AI / ML": ["LangGraph", "RAG", "Vector search", "MCP", "Agentic AI", "Anthropic API", "OpenAI API", "Prompt engineering"],
      "Data & Infra": ["PostgreSQL", "Redis", "TimescaleDB", "Docker", "GitHub Actions", "Testcontainers", "CI / CD", "Git"],
      "Security": ["Multi-tenancy isolation", "Secret scanning", "Penetration testing", "Kali Linux", "HackTheBox", "Threat modeling", "OAuth"],
    },
  },

  standards: {
    kicker: "// 04",
    title: "Yondashuvim",
    items: [
      { n: "01", title: "Production-first", body: "Har bir loyiha jonli foydalanuvchilar uchun qurilgan, demo emas.", verify: "4 live .uz products", stamp: "STANDARD" },
      { n: "02", title: "Verified, not fabricated", body: "Har bir raqam real testdan keladi. 1,500+ avtomatlashtirilgan test, CI har commit'da yashil.", verify: "1,500+ tests · CI green", stamp: "STANDARD" },
      { n: "03", title: "Security-first", body: "Fail-closed multi-tenancy, maxfiy kalit skaneri, mas'uliyatli oshkor qilish — har repoda.", verify: "fail-closed · secret scan", stamp: "STANDARD" },
      { n: "04", title: "Ship & iterate", body: "Har yetkazib berish real foydalanuvchi feedback'iga va iteratsiyaga tayanadi.", verify: "ship → measure → iterate", stamp: "STANDARD", optional: true },
    ],
  },

  contact: {
    kicker: "// 05",
    title: "Bog'lanish",
    headingEn: "Open Channel",
    tagline: "Yangi imkoniyatlar uchun ochiq.",
    channels: [
      { kind: "GitHub", value: "github.com/SarvarUrinboyev", href: "https://github.com/SarvarUrinboyev" },
      // CONFIRM: owner to verify/replace these two before publishing
      { kind: "Telegram", value: "t.me/su_engineer", href: "https://t.me/su_engineer" },
      { kind: "Email", value: "sarvar.urinboyev@gmail.com", href: "mailto:sarvar.urinboyev@gmail.com" },
    ],
    signature: "SARVAR URINBOYEV · TOSHKENT, UZBEKISTAN · PRODUCTION SYSTEMS",
  },

  nav: [
    { id: "home", label: "Bosh sahifa", icon: "home", href: "#home" },
    { id: "projects", label: "Loyihalar", icon: "projects", href: "#projects" },
    { id: "ai", label: "AI & LLM", icon: "ai", href: "#ai" },
    { id: "skills", label: "Ko'nikmalar", icon: "skills", href: "#skills" },
    { id: "standards", label: "Yondashuv", icon: "shield", href: "#standards" },
    { id: "contact", label: "Bog'lanish", icon: "mail", href: "#contact" },
  ],

  themes: [
    { id: "t1", name: "Ivory + Green", swatch: ["#f3f0e7", "#1c211b", "#3fae73"] },
    { id: "t2", name: "Dark + Green", swatch: ["#0a0f0a", "#101510", "#4faf79"] },
    { id: "t3", name: "Dark + Gold", swatch: ["#0c0e14", "#15161f", "#d4a24e"] },
    { id: "t4", name: "Light + Indigo", swatch: ["#f6f7fc", "#ffffff", "#6d5ef0"] },
    { id: "t5", name: "Light + Green", swatch: ["#f1f5f1", "#ffffff", "#3fae73"] },
  ],
};
