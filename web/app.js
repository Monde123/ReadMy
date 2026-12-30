import { ARCHETYPES, TEMPLATES } from "./catalog.js";
import {
  renderProfileMarkdown,
  renderDocumentViewportPreview,
  renderFullReadmeHtml,
  escapeHtml,
} from "./engine.js";

// State (Dark-first Obsidian Precision Studio + English-first with EN/FR toggle)
let currentTheme = localStorage.getItem("readmy_theme") || "dark";
let currentLang = localStorage.getItem("readmy_lang") || "en";
let activeArchetype = "all";
let activeSilhouette = "all";
let searchQuery = "";
let currentView = "grid";
let selectedTemplate = TEMPLATES[0];

// 8 flagship templates showcasing all 8 sculptural SVG silhouette families in the Hero Workbench
const HERO_STAGE_IDS = [
  "003-ai-engineer",          // prism
  "005-frontend-developer",   // bento
  "033-dungeon-rpg-character-sheet", // crest
  "034-audio-synth-rack",     // wave
  "terminal",                 // cascade
  "036-fintech-saas-builder", // isometric
  "013-magazine-editorial",   // typographic
  "024-pitch-deck",           // artifact
];
let heroTemplate = TEMPLATES.find((t) => t.id === HERO_STAGE_IDS[0]) || TEMPLATES[0];

let studioData = {
  name: "Alex Vance",
  role: "Staff Infrastructure & AI Systems Architect",
  summary: "Building deterministic zero-dependency developer tools and low-latency distributed engines.",
  handle: "octocat",
  projects: [
    { name: "HyperScale", url: "https://github.com/octocat/hyperscale", description: "Distributed lock-free stream processor", stars: 2840 },
    { name: "ZeroKernel", url: "https://github.com/octocat/zerokernel", description: "Minimalist RISC-V hypervisor in Rust", stars: 1530 },
  ],
};

const STUDIO_PRESETS = {
  ai: {
    templateId: "003-ai-engineer",
    name: "Dr. Elena Rostova",
    role: "Staff Machine Learning Systems Engineer",
    summary: "Distributed LLM training, quantized tensor runtimes (vLLM / TensorRT-LLM), and native CUDA compilation on H100 SXM5 clusters.",
    projects: [
      { name: "Aura-Reason-7B", url: "https://github.com/example/aura-reason", description: "Open-weights reasoning model with Direct Preference Optimization", stars: 1800 },
      { name: "TurboRAG-Engine", url: "https://github.com/example/turborag", description: "Asynchronous distributed retrieval pipeline (4,000 QPS @ p99 < 50ms)", stars: 3200 },
    ],
  },
  cyber: {
    templateId: "031-cyberpunk-netrunner",
    name: "Vektor // 0xNULL",
    role: "Offensive Security Specialist & Cyberware Builder",
    summary: "Firmware reverse engineering, low-level hardware bus introspection, and memory corruption exploit development.",
    projects: [
      { name: "GhostInTheFirmware", url: "https://github.com/example/ghost-firmware", description: "Bare-metal UEFI emulation & fuzzing framework in C", stars: 1250 },
      { name: "BusPirate-Bridge", url: "https://github.com/example/buspirate", description: "JTAG/SPI hardware sniffing tools for ARM/RISC-V", stars: 980 },
    ],
  },
  sre: {
    templateId: "014-neon-command-center",
    name: "Marcus Thorne",
    role: "Platform Architect & Distributed SRE Lead",
    summary: "Kubernetes control plane architecture, eBPF telemetry pipelines, zero-toil remediation engines, and 99.999% SLA governance.",
    projects: [
      { name: "KubeMesh-Controller", url: "https://github.com/example/kubemesh", description: "Autonomous eBPF load-balancer and service discovery mesh", stars: 2400 },
      { name: "ZeroToil-Alert", url: "https://github.com/example/zerotoil", description: "Automated alert triage & correlation engine in Go", stars: 1650 },
    ],
  },
  founder: {
    templateId: "024-pitch-deck",
    name: "Sarah Jenkins",
    role: "Founder & CEO @ CloudMatrix",
    summary: "Building deterministic developer infrastructure. Bootstrapped, profitable, serving 450k developers worldwide.",
    projects: [
      { name: "CloudMatrix-Core", url: "https://github.com/example/cloudmatrix", description: "Distributed state storage engine for Edge workers", stars: 4200 },
      { name: "DevMetrics", url: "https://github.com/example/devmetrics", description: "Engineering productivity & SLA scorecards", stars: 1100 },
    ],
  },
  minimal: {
    templateId: "minimal",
    name: "Alex Vance",
    role: "Systems Programmer & Minimalist Software Craftsman",
    summary: "Building deterministic, zero-dependency software. Nothing invented, nothing broken.",
    projects: [
      { name: "HyperScale", url: "https://github.com/octocat/hyperscale", description: "Distributed lock-free stream processor", stars: 2840 },
      { name: "ZeroKernel", url: "https://github.com/octocat/zerokernel", description: "Minimalist RISC-V hypervisor in Rust", stars: 1530 },
    ],
  },
};

const I18N = {
  en: {
    navExplore: "Explore 22",
    navWhy: "Why Local",
    navContrib: "Contribute",
    navStudio: "Studio Workbench",
    navStar: "★ Star Repo",
    heroBadge: "v2.1 · Zero-Dependency · < 40% Visual Uniqueness CI",
    heroTitle: "GitHub profiles that never break — and never look like clones.",
    heroSub: "Declarative YAML compiled into 22 bespoke non-rectangular local SVGs, 8 post-header page layouts, and 12 WCAG-verified themes. Zero npm install, zero remote servers.",
    heroLoadBtn: "Load @handle",
    heroStudioBtn: "Open Full Studio",
    copyLabel: "Copy",
    inspectBtn: "Inspect Template",
    copyCliBtn: "Copy Adapt CLI",
    customizeBtn: "Customize in Studio →",
    metric1: "Third-party server latency (100% local SVGs)",
    metric2: "Sculptural SVG silhouettes × Post-header layouts",
    metric3: "Max pairwise visual similarity enforced in CI",
    metric4: "WCAG 2.1 AA themes (>= 4.5:1 Light & Dark)",
    whyTitle: "Why 100% Local SVG Beats Fragile Widget Servers",
    whySub: "Built for long-term durability, visual distinction, and strict factual integrity.",
    whyBadTitle: "✕ Typical Remote Widget Generators",
    whyGoodTitle: "✓ ReadMy v2.1 — Deterministic Local Architecture",
    galleryTitle: "Explore All 22 Bespoke Architectures",
    gallerySub: "Filter by archetype, sculptural SVG silhouette, or search by persona and tech stack.",
    contribTitle: "Ship your first template PR in 5 minutes",
    contribSub: "Node >= 20 is all you need. Scaffold a starter template, customize YAML, and get instant WCAG + < 40% visual uniqueness feedback.",
    contribGuideBtn: "Contributing Guide →",
    goodFirstBtn: "Good First Issues",
  },
  fr: {
    navExplore: "Explorer (22)",
    navWhy: "Pourquoi Local",
    navContrib: "Contribuer",
    navStudio: "Studio Live",
    navStar: "★ Star GitHub",
    heroBadge: "v2.1 · Zéro Dépendance · Unicité Visuelle < 40 % en CI",
    heroTitle: "Des profils GitHub qui ne tombent jamais en panne — et ne se ressemblent jamais.",
    heroSub: "YAML déclaratif compilé en 22 bannières SVG locales non-rectangulaires, 8 mises en page post-en-tête et 12 thèmes WCAG. Zéro npm install, zéro serveur tiers.",
    heroLoadBtn: "Charger @pseudo",
    heroStudioBtn: "Studio Complet",
    copyLabel: "Copier",
    inspectBtn: "Inspecter",
    copyCliBtn: "Copier CLI",
    customizeBtn: "Personnaliser dans le Studio →",
    metric1: "Latence serveur tiers (100 % SVG locaux)",
    metric2: "Silhouettes SVG sculpturales × Mises en page",
    metric3: "Similarité visuelle maximale bloquée en CI",
    metric4: "Thèmes WCAG 2.1 AA (>= 4.5:1 Clair & Sombre)",
    whyTitle: "Pourquoi le SVG 100 % local écrase les widgets distants",
    whySub: "Conçu pour la durabilité, la distinction visuelle et la vérité factuelle stricte.",
    whyBadTitle: "✕ Générateurs de widgets distants classiques",
    whyGoodTitle: "✓ ReadMy v2.1 — Architecture locale déterministe",
    galleryTitle: "Explorer les 22 Architectures Uniques",
    gallerySub: "Filtrez par archétype, par silhouette SVG sculpturale ou recherchez par persona.",
    contribTitle: "Ouvrez votre première PR de gabarit en 5 minutes",
    contribSub: "Node >= 20 suffit. Une commande génère le squelette, compile et vérifie WCAG + unicité < 40 %.",
    contribGuideBtn: "Guide de contribution →",
    goodFirstBtn: "Good First Issues",
  },
};

// DOM References
const gridEl = document.getElementById("templates-grid");
const tableWrapperEl = document.getElementById("templates-table-wrapper");
const archetypePillsEl = document.getElementById("archetype-pills");
const silhouettePillsEl = document.getElementById("silhouette-pills");
const searchInput = document.getElementById("search-input");
const countEl = document.getElementById("results-count");
const themeToggle = document.getElementById("theme-toggle");
const langToggle = document.getElementById("lang-toggle");
const modalEl = document.getElementById("template-modal");
const studioModalEl = document.getElementById("studio-modal");
const toastEl = document.getElementById("toast");
const btnViewGrid = document.getElementById("btn-view-grid");
const btnViewTable = document.getElementById("btn-view-table");

export function initApp() {
  populateStudioTemplateSelect();
  applyTheme(currentTheme);
  applyLang(currentLang);
  renderHeroStagePills();
  renderHeroStage();
  renderArchetypePills();
  renderSilhouettePills();
  renderCatalog();
  bindEvents();
}

function populateStudioTemplateSelect() {
  const select = document.getElementById("studio-template-select");
  if (!select) return;
  select.innerHTML = TEMPLATES.map(
    (t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.id)} (${escapeHtml(t.silhouette || "svg")} · ${escapeHtml(t.layout || "zen-single")})</option>`
  ).join("");
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("readmy_theme", theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    themeToggle.setAttribute("title", theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode");
  }
  renderHeroStage();
  renderCatalog();
  if (studioModalEl?.classList.contains("open")) updateStudioWorkbench();
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang);
  localStorage.setItem("readmy_lang", lang);
  if (langToggle) langToggle.textContent = lang === "en" ? "FR" : "EN";
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

function renderHeroStagePills() {
  const container = document.getElementById("hero-stage-pills");
  if (!container) return;
  const stageTemplates = HERO_STAGE_IDS.map((id) => TEMPLATES.find((t) => t.id === id)).filter(Boolean);
  container.innerHTML = stageTemplates
    .map(
      (t) =>
        `<button class="wb-pill ${t.id === heroTemplate.id ? "active" : ""}" data-hero-tpl="${escapeHtml(t.id)}">${escapeHtml(t.silhouette)}: ${escapeHtml(t.bannerStyle)}</button>`
    )
    .join("");
  container.querySelectorAll("[data-hero-tpl]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-hero-tpl");
      heroTemplate = TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
      renderHeroStagePills();
      renderHeroStage();
    });
  });
}

function renderHeroStage() {
  const metaEl = document.getElementById("hero-stage-meta");
  const renderEl = document.getElementById("hero-stage-render");
  if (!metaEl || !renderEl) return;
  metaEl.innerHTML = `
    <span>template: <b>${escapeHtml(heroTemplate.id)}</b></span>
    <span>silhouette: <b>${escapeHtml(heroTemplate.silhouette || "svg")}</b></span>
    <span>layout: <b>${escapeHtml(heroTemplate.layout || "zen-single")}</b></span>
    <span>theme: <b>${escapeHtml(heroTemplate.theme)}</b></span>
    <span>handle: <b>@${escapeHtml(studioData.handle || "octocat")}</b></span>
  `;
  renderEl.innerHTML = renderFullReadmeHtml(heroTemplate, studioData, currentTheme);
}

function renderArchetypePills() {
  if (!archetypePillsEl) return;
  archetypePillsEl.innerHTML = ARCHETYPES.map((arch) => {
    const isActive = arch.id === activeArchetype ? "active" : "";
    return `<button class="pill-btn ${isActive}" data-archetype="${arch.id}"><span>${escapeHtml(arch.name)}</span><span class="pill-count">${arch.count}</span></button>`;
  }).join("");
  archetypePillsEl.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeArchetype = btn.getAttribute("data-archetype");
      renderArchetypePills();
      renderCatalog();
    });
  });
}

function renderSilhouettePills() {
  if (!silhouettePillsEl) return;
  const silhouettes = ["all", ...new Set(TEMPLATES.map((t) => t.silhouette).filter(Boolean))];
  silhouettePillsEl.innerHTML = silhouettes
    .map((sil) => {
      const count = sil === "all" ? TEMPLATES.length : TEMPLATES.filter((t) => t.silhouette === sil).length;
      const isActive = sil === activeSilhouette ? "active" : "";
      return `<button class="pill-btn ${isActive}" data-silhouette="${escapeHtml(sil)}"><span>${escapeHtml(sil)}</span><span class="pill-count">${count}</span></button>`;
    })
    .join("");
  silhouettePillsEl.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSilhouette = btn.getAttribute("data-silhouette");
      renderSilhouettePills();
      renderCatalog();
    });
  });
}

function getFilteredTemplates() {
  const q = searchQuery.toLowerCase().trim();
  return TEMPLATES.filter((tpl) => {
    const matchesArch = activeArchetype === "all" || tpl.archetype === activeArchetype;
    const matchesSil = activeSilhouette === "all" || tpl.silhouette === activeSilhouette;
    if (!matchesArch || !matchesSil) return false;
    if (!q) return true;
    return (
      tpl.title.toLowerCase().includes(q) ||
      tpl.summary.toLowerCase().includes(q) ||
      tpl.id.toLowerCase().includes(q) ||
      (tpl.silhouette || "").toLowerCase().includes(q) ||
      (tpl.layout || "").toLowerCase().includes(q) ||
      tpl.theme.toLowerCase().includes(q) ||
      tpl.tags.some((t) => t.toLowerCase().includes(q)) ||
      tpl.persona.toLowerCase().includes(q)
    );
  });
}

function renderCatalog() {
  const list = getFilteredTemplates();
  if (countEl) countEl.textContent = `${list.length} template${list.length > 1 ? "s" : ""}`;

  if (currentView === "grid") {
    gridEl.style.display = "grid";
    tableWrapperEl.style.display = "none";
    btnViewGrid?.classList.add("active");
    btnViewTable?.classList.remove("active");
    renderGrid(list);
  } else {
    gridEl.style.display = "none";
    tableWrapperEl.style.display = "block";
    btnViewGrid?.classList.remove("active");
    btnViewTable?.classList.add("active");
    renderTable(list);
  }
}

function renderGrid(list) {
  if (list.length === 0) {
    gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 20px;color:var(--muted)">No template matches your current filters.</div>`;
    return;
  }

  gridEl.innerHTML = list
    .map((tpl) => {
      const viewportHtml = renderDocumentViewportPreview(tpl, currentTheme);
      return `
      <article class="template-card" data-id="${escapeHtml(tpl.id)}">
        <div class="card-header-top">
          <span class="card-id-badge">${escapeHtml(tpl.id)}</span>
          <span class="card-archetype-tag">${escapeHtml(tpl.silhouette || tpl.archetypeName)} · ${escapeHtml(tpl.theme)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(tpl.title)}</h3>
        <p class="card-one-liner" title="${escapeHtml(tpl.summary)}">${escapeHtml(tpl.summary)}</p>
        ${viewportHtml}
        <div class="card-footer">
          <button class="btn-secondary-sm" data-inspect="${escapeHtml(tpl.id)}">Inspect</button>
          <button class="btn-accent-sm" data-studio="${escapeHtml(tpl.id)}">Studio Live</button>
        </div>
      </article>`;
    })
    .join("");

  gridEl.querySelectorAll("[data-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-inspect")));
  });
  gridEl.querySelectorAll("[data-studio]").forEach((btn) => {
    btn.addEventListener("click", () => openStudio(btn.getAttribute("data-studio")));
  });
}

function renderTable(list) {
  if (list.length === 0) {
    tableWrapperEl.innerHTML = `<div style="text-align:center;padding:40px;color:var(--muted)">No templates found.</div>`;
    return;
  }

  const rows = list
    .map(
      (tpl) => `
    <tr>
      <td class="schematic-td schematic-id">${escapeHtml(tpl.id)}</td>
      <td class="schematic-td">
        <div class="schematic-title-cell">
          <strong>${escapeHtml(tpl.title)}</strong>
          <span class="schematic-sub">${escapeHtml(tpl.persona)}</span>
        </div>
      </td>
      <td class="schematic-td"><span class="badge-mono">${escapeHtml(tpl.silhouette || "svg")} (${escapeHtml(tpl.bannerStyle)})</span></td>
      <td class="schematic-td"><span class="badge-mono">${escapeHtml(tpl.layout || "zen-single")}</span></td>
      <td class="schematic-td"><span class="badge-mono">${escapeHtml(tpl.theme)}</span></td>
      <td class="schematic-td" style="white-space:nowrap">
        <button class="btn-secondary-sm" data-inspect="${escapeHtml(tpl.id)}">Inspect</button>
        <button class="btn-accent-sm" data-studio="${escapeHtml(tpl.id)}">Studio</button>
      </td>
    </tr>`
    )
    .join("");

  tableWrapperEl.innerHTML = `
    <table class="schematic-table">
      <thead>
        <tr>
          <th class="schematic-th">Template ID</th>
          <th class="schematic-th">Title &amp; Persona</th>
          <th class="schematic-th">SVG Silhouette</th>
          <th class="schematic-th">Post-Header Layout</th>
          <th class="schematic-th">Theme</th>
          <th class="schematic-th">Actions</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;

  tableWrapperEl.querySelectorAll("[data-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-inspect")));
  });
  tableWrapperEl.querySelectorAll("[data-studio]").forEach((btn) => {
    btn.addEventListener("click", () => openStudio(btn.getAttribute("data-studio")));
  });
}

function openModal(templateId) {
  selectedTemplate = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];
  document.getElementById("modal-template-title").textContent = selectedTemplate.title;
  document.getElementById("modal-template-persona").textContent = `${selectedTemplate.persona} · ${selectedTemplate.silhouette} · ${selectedTemplate.layout} · ${selectedTemplate.theme}`;

  const bannerPath = currentTheme === "dark" ? selectedTemplate.bannerDark : selectedTemplate.bannerLight;
  document.getElementById("modal-banner-container").innerHTML = `<img class="viewport-banner-img" src="${escapeHtml(bannerPath)}" alt="${escapeHtml(selectedTemplate.title)} banner" />`;

  document.getElementById("modal-markdown-code").textContent = renderProfileMarkdown(selectedTemplate, studioData);
  document.getElementById("modal-cli-code").textContent = `node cli/readmy.js adapt --github ${studioData.handle || "octocat"} --template ${selectedTemplate.id} --out ./my-profile`;
  document.getElementById("modal-components-list").innerHTML = [
    `silhouette:${selectedTemplate.silhouette}`,
    `layout:${selectedTemplate.layout}`,
    `theme:${selectedTemplate.theme}`,
    ...selectedTemplate.components,
  ]
    .map((c) => `<span class="tag-item">${escapeHtml(c)}</span>`)
    .join("");

  modalEl.classList.add("open");
}

function closeModal() {
  modalEl.classList.remove("open");
  studioModalEl.classList.remove("open");
}

function openStudio(templateId) {
  selectedTemplate = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];
  const select = document.getElementById("studio-template-select");
  if (select) select.value = selectedTemplate.id;
  updateStudioWorkbench();
  studioModalEl.classList.add("open");
}

function updateStudioWorkbench() {
  document.getElementById("studio-rendered-github").innerHTML = renderFullReadmeHtml(selectedTemplate, studioData, currentTheme);
  document.getElementById("studio-markdown-output").textContent = renderProfileMarkdown(selectedTemplate, studioData);
  const handle = studioData.handle || "octocat";
  document.getElementById("studio-cli-output").textContent = `node cli/readmy.js adapt --github ${handle} --template ${selectedTemplate.id} --out ./my-profile`;
}

function applyStudioPreset(presetKey) {
  const preset = STUDIO_PRESETS[presetKey];
  if (!preset) return;
  selectedTemplate = TEMPLATES.find((t) => t.id === preset.templateId) || TEMPLATES[0];
  document.getElementById("studio-template-select").value = selectedTemplate.id;
  studioData.name = preset.name;
  studioData.role = preset.role;
  studioData.summary = preset.summary;
  studioData.projects = preset.projects;
  document.getElementById("studio-input-name").value = studioData.name;
  document.getElementById("studio-input-role").value = studioData.role;
  document.getElementById("studio-input-summary").value = studioData.summary;
  updateStudioWorkbench();
  renderHeroStage();
  showToast(`Preset '${presetKey.toUpperCase()}' applied.`);
}

async function fetchGitHubUser(username) {
  const clean = username.replace(/^@/, "").trim();
  if (!clean) return;
  showToast(`Fetching public GitHub profile @${clean}...`);
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(clean)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    studioData.name = data.name || data.login;
    studioData.role = data.bio ? data.bio.slice(0, 100) : "Open Source Developer";
    studioData.summary = data.bio || "Building deterministic software on GitHub with zero third-party widgets.";
    studioData.handle = data.login;

    try {
      const reposRes = await fetch(`https://api.github.com/users/${encodeURIComponent(clean)}/repos?sort=stars&per_page=6`);
      if (reposRes.ok) {
        const reposData = await reposRes.json();
        if (Array.isArray(reposData) && reposData.length > 0) {
          studioData.projects = reposData
            .filter((r) => !r.fork)
            .slice(0, 4)
            .map((r) => ({
              name: r.name,
              url: r.html_url,
              description: r.description || "Public repository on GitHub",
              stars: r.stargazers_count,
            }));
        }
      }
    } catch {}

    const nameInput = document.getElementById("studio-input-name");
    const roleInput = document.getElementById("studio-input-role");
    const sumInput = document.getElementById("studio-input-summary");
    const handleInput = document.getElementById("studio-input-handle");
    if (nameInput) nameInput.value = studioData.name;
    if (roleInput) roleInput.value = studioData.role;
    if (sumInput) sumInput.value = studioData.summary;
    if (handleInput) handleInput.value = studioData.handle;

    renderHeroStage();
    if (studioModalEl.classList.contains("open")) updateStudioWorkbench();
    showToast(`✓ Loaded @${studioData.handle}`);
  } catch {
    studioData.handle = clean;
    renderHeroStage();
    showToast(`GitHub API rate-limited — preview updated with @${clean}.`);
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function copyToClipboard(text, successMsg = "Copied to clipboard!") {
  navigator.clipboard.writeText(text).then(
    () => showToast(`✓ ${successMsg}`),
    () => showToast("Copy failed")
  );
}

function bindEvents() {
  themeToggle?.addEventListener("click", () => applyTheme(currentTheme === "dark" ? "light" : "dark"));
  langToggle?.addEventListener("click", () => applyLang(currentLang === "en" ? "fr" : "en"));

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  btnViewGrid?.addEventListener("click", () => {
    currentView = "grid";
    renderCatalog();
  });

  btnViewTable?.addEventListener("click", () => {
    currentView = "table";
    renderCatalog();
  });

  // Keyboard shortcuts: / focuses search, Cmd/Ctrl+K focuses Hero handle bar, Escape closes modals
  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("hero-handle-input")?.focus();
      return;
    }
    if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
      e.preventDefault();
      searchInput?.focus();
    }
    if (e.key === "Escape") closeModal();
  });

  // Hero ⌘K bar
  const heroInput = document.getElementById("hero-handle-input");
  document.getElementById("btn-hero-fetch")?.addEventListener("click", () => {
    if (heroInput?.value.trim()) fetchGitHubUser(heroInput.value.trim());
  });
  heroInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && heroInput.value.trim()) fetchGitHubUser(heroInput.value.trim());
  });

  document.getElementById("btn-hero-open-studio")?.addEventListener("click", () => openStudio(heroTemplate.id));
  document.getElementById("btn-nav-open-studio")?.addEventListener("click", () => openStudio(heroTemplate.id));
  document.getElementById("btn-hero-inspect")?.addEventListener("click", () => openModal(heroTemplate.id));
  document.getElementById("btn-hero-customize")?.addEventListener("click", () => openStudio(heroTemplate.id));
  document.getElementById("btn-hero-copy-stage-cli")?.addEventListener("click", () => {
    copyToClipboard(`node cli/readmy.js adapt --github ${studioData.handle || "octocat"} --template ${heroTemplate.id} --out ./my-profile`, "CLI command copied!");
  });

  document.getElementById("btn-copy-hero-cli")?.addEventListener("click", () => copyToClipboard("npx readmy init", "Copied 'npx readmy init'"));
  document.getElementById("btn-copy-audit-cli")?.addEventListener("click", () => copyToClipboard("node cli/readmy.js audit octocat", "Copied audit CLI"));
  document.getElementById("btn-copy-scaffold")?.addEventListener("click", () => {
    copyToClipboard(document.getElementById("scaffold-cmd-text").textContent, "Scaffold command copied!");
  });

  // Modals
  document.querySelectorAll(".btn-close-modal").forEach((btn) => btn.addEventListener("click", closeModal));
  modalEl?.addEventListener("click", (e) => { if (e.target === modalEl) closeModal(); });
  studioModalEl?.addEventListener("click", (e) => { if (e.target === studioModalEl) closeModal(); });

  document.querySelectorAll(".modal-tab-btn[data-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const target = tabBtn.getAttribute("data-tab");
      document.querySelectorAll(".modal-tab-btn[data-tab]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      tabBtn.classList.add("active");
      document.getElementById(target)?.classList.add("active");
    });
  });

  document.querySelectorAll(".modal-tab-btn[data-studio-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const target = tabBtn.getAttribute("data-studio-tab");
      document.querySelectorAll(".modal-tab-btn[data-studio-tab]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".studio-tab-pane").forEach((p) => p.classList.remove("active"));
      tabBtn.classList.add("active");
      document.getElementById(target)?.classList.add("active");
    });
  });

  document.getElementById("studio-template-select")?.addEventListener("change", (e) => {
    selectedTemplate = TEMPLATES.find((t) => t.id === e.target.value) || TEMPLATES[0];
    updateStudioWorkbench();
  });

  document.querySelectorAll(".studio-preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => applyStudioPreset(chip.getAttribute("data-preset")));
  });

  document.getElementById("studio-input-name")?.addEventListener("input", (e) => { studioData.name = e.target.value; updateStudioWorkbench(); });
  document.getElementById("studio-input-role")?.addEventListener("input", (e) => { studioData.role = e.target.value; updateStudioWorkbench(); });
  document.getElementById("studio-input-summary")?.addEventListener("input", (e) => { studioData.summary = e.target.value; updateStudioWorkbench(); });

  document.getElementById("btn-studio-fetch")?.addEventListener("click", () => {
    const h = document.getElementById("studio-input-handle").value.trim();
    if (h) fetchGitHubUser(h);
  });

  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      const u = chip.getAttribute("data-user");
      document.getElementById("studio-input-handle").value = u;
      fetchGitHubUser(u);
    });
  });

  document.getElementById("btn-copy-modal-cli")?.addEventListener("click", () => {
    copyToClipboard(document.getElementById("modal-cli-code").textContent, "CLI command copied!");
  });
  document.getElementById("btn-copy-modal-md")?.addEventListener("click", () => {
    copyToClipboard(document.getElementById("modal-markdown-code").textContent, "Markdown copied!");
  });
  document.getElementById("btn-copy-studio-md")?.addEventListener("click", () => {
    copyToClipboard(document.getElementById("studio-markdown-output").textContent, "Custom README.md copied!");
  });
  document.getElementById("btn-copy-studio-cli")?.addEventListener("click", () => {
    copyToClipboard(document.getElementById("studio-cli-output").textContent, "CLI command copied!");
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initApp);
}
