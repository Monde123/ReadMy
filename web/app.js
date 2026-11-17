import { ARCHETYPES, TEMPLATES } from "./catalog.js";
import {
  generateBannerSvg,
  renderProfileMarkdown,
  renderDocumentViewportPreview,
  renderFullReadmeHtml,
  escapeHtml,
} from "./engine.js";

// State
let currentTheme = localStorage.getItem("readmy_theme") || "light";
let activeArchetype = "all";
let searchQuery = "";
let currentView = "grid"; // "grid" or "table"
let selectedTemplate = TEMPLATES[0];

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

// Preset definitions for the Studio Live Workbench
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
    summary: "Building the next generation of deterministic developer infrastructure. $84k ARR, 100% bootstrapped, 450k developers served.",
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

// DOM References
const gridEl = document.getElementById("templates-grid");
const tableWrapperEl = document.getElementById("templates-table-wrapper");
const pillsEl = document.getElementById("archetype-pills");
const searchInput = document.getElementById("search-input");
const countEl = document.getElementById("results-count");
const themeToggle = document.getElementById("theme-toggle");
const modalEl = document.getElementById("template-modal");
const studioModalEl = document.getElementById("studio-modal");
const toastEl = document.getElementById("toast");
const btnViewGrid = document.getElementById("btn-view-grid");
const btnViewTable = document.getElementById("btn-view-table");

// Initialize
export function initApp() {
  applyTheme(currentTheme);
  renderArchetypePills();
  renderCatalog();
  bindEvents();
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("readmy_theme", theme);
  const icon = theme === "dark" ? "☀️" : "🌙";
  themeToggle.textContent = icon;
  themeToggle.setAttribute("title", `Basculer vers le mode ${theme === "dark" ? "clair" : "sombre"}`);

  // Refresh visible views to match theme
  renderCatalog();
}

function renderArchetypePills() {
  pillsEl.innerHTML = ARCHETYPES.map((arch) => {
    const isActive = arch.id === activeArchetype ? "active" : "";
    return `
      <button class="pill-btn ${isActive}" data-archetype="${arch.id}">
        <span>${escapeHtml(arch.name)}</span>
        <span class="pill-count">${arch.count}</span>
      </button>
    `;
  }).join("");

  pillsEl.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeArchetype = btn.getAttribute("data-archetype");
      pillsEl.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog();
    });
  });
}

function getFilteredTemplates() {
  return TEMPLATES.filter((tpl) => {
    const matchesArch = activeArchetype === "all" || tpl.archetype === activeArchetype;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesArch;
    const matchesQuery =
      tpl.title.toLowerCase().includes(q) ||
      tpl.summary.toLowerCase().includes(q) ||
      tpl.id.toLowerCase().includes(q) ||
      tpl.tags.some((t) => t.toLowerCase().includes(q)) ||
      tpl.persona.toLowerCase().includes(q);
    return matchesArch && matchesQuery;
  });
}

function renderCatalog() {
  const list = getFilteredTemplates();
  countEl.textContent = `${list.length} gabarit${list.length > 1 ? "s" : ""}`;

  if (currentView === "grid") {
    gridEl.style.display = "grid";
    tableWrapperEl.style.display = "none";
    btnViewGrid.classList.add("active");
    btnViewTable.classList.remove("active");
    renderGrid(list);
  } else {
    gridEl.style.display = "none";
    tableWrapperEl.style.display = "block";
    btnViewGrid.classList.remove("active");
    btnViewTable.classList.add("active");
    renderTable(list);
  }
}

function renderGrid(list) {
  if (list.length === 0) {
    gridEl.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 64px 20px;">
        <p style="font-size: 18px; font-weight: 500; color: var(--color-ink); margin-bottom: 8px;">Aucun gabarit ne correspond à votre recherche</p>
        <p style="font-size: 14px; color: var(--color-subtext);">Essayez d'autres mots-clés ou sélectionnez "Tous les Gabarits".</p>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = list.map((tpl) => {
    const viewportHtml = renderDocumentViewportPreview(tpl, currentTheme);

    return `
      <article class="template-card" data-id="${tpl.id}" data-archetype="${tpl.archetype}">
        <div class="card-header-top">
          <span class="card-id-badge">${escapeHtml(tpl.id)}</span>
          <span class="card-archetype-tag">${escapeHtml(tpl.archetypeName)}</span>
        </div>

        <h3 class="card-title">${escapeHtml(tpl.title)}</h3>
        <p class="card-one-liner" title="${escapeHtml(tpl.summary)}">${escapeHtml(tpl.summary)}</p>

        <!-- Mini README Viewport: Living Preview of Document Architecture -->
        ${viewportHtml}

        <div class="card-footer">
          <button class="btn-inspect" data-inspect="${tpl.id}">Inspecter</button>
          <button class="btn-use-studio" data-studio="${tpl.id}">Studio Live</button>
        </div>
      </article>
    `;
  }).join("");

  // Attach card button listeners
  gridEl.querySelectorAll("[data-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-inspect")));
  });

  gridEl.querySelectorAll("[data-studio]").forEach((btn) => {
    btn.addEventListener("click", () => openStudio(btn.getAttribute("data-studio")));
  });
}

function renderTable(list) {
  if (list.length === 0) {
    tableWrapperEl.innerHTML = `
      <div style="text-align: center; padding: 48px 20px;">
        <p style="font-size: 16px; color: var(--color-ink);">Aucun gabarit trouvé.</p>
      </div>
    `;
    return;
  }

  const rows = list.map((tpl) => `
    <tr class="schematic-tr">
      <td class="schematic-td schematic-id">${escapeHtml(tpl.id)}</td>
      <td class="schematic-td">
        <div class="schematic-title-cell">
          <span class="schematic-title">${escapeHtml(tpl.title)}</span>
          <span class="schematic-sub">${escapeHtml(tpl.persona)}</span>
        </div>
      </td>
      <td class="schematic-td"><span class="badge">${escapeHtml(tpl.archetypeName)}</span></td>
      <td class="schematic-td"><span class="badge badge-mono">${escapeHtml(tpl.layoutName || tpl.layout)}</span></td>
      <td class="schematic-td"><span class="badge badge-mono">${tpl.contrastRatio}</span></td>
      <td class="schematic-td schematic-actions">
        <button class="btn-secondary" style="padding: 4px 8px; font-size: 12px;" data-inspect="${tpl.id}">Inspecter</button>
        <button class="btn-primary" style="padding: 4px 8px; font-size: 12px;" data-studio="${tpl.id}">Studio</button>
      </td>
    </tr>
  `).join("");

  tableWrapperEl.innerHTML = `
    <table class="schematic-table">
      <thead>
        <tr>
          <th class="schematic-th">ID Gabarit</th>
          <th class="schematic-th">Titre &amp; Persona</th>
          <th class="schematic-th">Archétype</th>
          <th class="schematic-th">Layout GFM</th>
          <th class="schematic-th">Contraste</th>
          <th class="schematic-th">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;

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
  document.getElementById("modal-template-persona").textContent = `${selectedTemplate.persona} · ID: ${selectedTemplate.id}`;

  // Live banner preview in modal
  const bannerContainer = document.getElementById("modal-banner-container");
  bannerContainer.innerHTML = generateBannerSvg({
    themeName: selectedTemplate.theme,
    mode: currentTheme,
    style: selectedTemplate.bannerStyle,
    name: selectedTemplate.title,
    role: selectedTemplate.persona,
  });

  // Render sample markdown
  const markdown = renderProfileMarkdown(selectedTemplate, studioData);
  document.getElementById("modal-markdown-code").textContent = markdown;

  // Render CLI command
  document.getElementById("modal-cli-code").textContent = `node cli/readmy.js adapt --github octocat --template ${selectedTemplate.id} --out ./mon-profil`;

  // Render components list
  document.getElementById("modal-components-list").innerHTML = selectedTemplate.components
    .map((c) => `<span class="tag-item"><code>${escapeHtml(c)}</code></span>`)
    .join(" ");

  modalEl.classList.add("open");
}

function closeModal() {
  modalEl.classList.remove("open");
  studioModalEl.classList.remove("open");
}

function openStudio(templateId) {
  selectedTemplate = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];
  document.getElementById("studio-template-select").value = selectedTemplate.id;
  updateStudioWorkbench();
  studioModalEl.classList.add("open");
}

function updateStudioWorkbench() {
  // Update live GitHub document preview
  const livePreviewContainer = document.getElementById("studio-rendered-github");
  livePreviewContainer.innerHTML = renderFullReadmeHtml(selectedTemplate, studioData, currentTheme);

  // Update markdown output code
  const markdown = renderProfileMarkdown(selectedTemplate, studioData);
  document.getElementById("studio-markdown-output").textContent = markdown;

  // Update CLI command output
  const handle = studioData.handle || "octocat";
  document.getElementById("studio-cli-output").textContent = `node cli/readmy.js adapt --github ${handle} --template ${selectedTemplate.id} --out ./mon-profil`;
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
  showToast(`Preset '${presetKey.toUpperCase()}' appliqué au Studio !`);
}

async function fetchGitHubUser(username) {
  showToast(`Interrogation de l'API GitHub pour @${username}...`);
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    studioData.name = data.name || data.login;
    studioData.role = data.bio ? data.bio.slice(0, 100) : "Open Source Contributor";
    studioData.summary = data.bio || "Building robust software on GitHub with zero runtime dependencies.";
    studioData.handle = data.login;

    // Fetch user repos
    try {
      const reposRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=stars&per_page=6`);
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

    document.getElementById("studio-input-name").value = studioData.name;
    document.getElementById("studio-input-role").value = studioData.role;
    document.getElementById("studio-input-summary").value = studioData.summary;
    updateStudioWorkbench();
    showToast(`Profil @${username} chargé avec succès !`);
  } catch (err) {
    showToast(`Note: API GitHub rate-limitée ou indisponible. Utilisation des données locales.`);
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

function copyToClipboard(text, successMsg = "Copié dans le presse-papier !") {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✓ ${successMsg}`);
  }).catch(() => {
    showToast("Erreur lors de la copie");
  });
}

function bindEvents() {
  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  // View toggle buttons
  btnViewGrid?.addEventListener("click", () => {
    currentView = "grid";
    renderCatalog();
  });

  btnViewTable?.addEventListener("click", () => {
    currentView = "table";
    renderCatalog();
  });

  // Global search keyboard shortcut ('/')
  window.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput && !modalEl.classList.contains("open") && !studioModalEl.classList.contains("open")) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === "Escape") {
      closeModal();
    }
  });

  // Modal close buttons
  document.querySelectorAll(".btn-close-modal").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });

  studioModalEl.addEventListener("click", (e) => {
    if (e.target === studioModalEl) closeModal();
  });

  // Nav open studio
  document.getElementById("btn-nav-open-studio")?.addEventListener("click", () => {
    openStudio(TEMPLATES[0].id);
  });

  // Hero Quick Copy
  document.getElementById("btn-copy-hero-cli")?.addEventListener("click", () => {
    copyToClipboard("npx readmy init", "Commande 'npx readmy init' copiée !");
  });

  document.getElementById("btn-hero-open-studio")?.addEventListener("click", () => {
    openStudio(TEMPLATES[0].id);
  });

  // Skill copy CLI button
  document.getElementById("btn-copy-skill-cli")?.addEventListener("click", () => {
    copyToClipboard("node cli/readmy.js audit octocat", "Commande 'node cli/readmy.js audit octocat' copiée !");
  });

  // Hero Suggestion Chips Interaction
  document.querySelectorAll(".chip-suggestion").forEach((chip) => {
    chip.addEventListener("click", () => {
      const chipVal = chip.getAttribute("data-chip");
      if (chipVal === "npx readmy init") {
        copyToClipboard("npx readmy init", "Commande 'npx readmy init' copiée !");
      } else if (chipVal === "octocat") {
        openStudio("minimal");
        fetchGitHubUser("octocat");
      } else {
        searchQuery = chipVal;
        searchInput.value = chipVal;
        renderCatalog();
        document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Modal Tabs (Inspector)
  document.querySelectorAll(".modal-tab-btn[data-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const tabTarget = tabBtn.getAttribute("data-tab");
      document.querySelectorAll(".modal-tab-btn[data-tab]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      tabBtn.classList.add("active");
      document.getElementById(tabTarget)?.classList.add("active");
    });
  });

  // Studio Workbench Tabs
  document.querySelectorAll(".modal-tab-btn[data-studio-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const tabTarget = tabBtn.getAttribute("data-studio-tab");
      document.querySelectorAll(".modal-tab-btn[data-studio-tab]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".studio-tab-pane").forEach((p) => p.classList.remove("active"));
      tabBtn.classList.add("active");
      document.getElementById(tabTarget)?.classList.add("active");
    });
  });

  // Studio Template Select
  document.getElementById("studio-template-select")?.addEventListener("change", (e) => {
    selectedTemplate = TEMPLATES.find((t) => t.id === e.target.value) || TEMPLATES[0];
    updateStudioWorkbench();
  });

  // Studio Presets
  document.querySelectorAll(".studio-preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      applyStudioPreset(chip.getAttribute("data-preset"));
    });
  });

  // Studio Form Inputs
  document.getElementById("studio-input-name")?.addEventListener("input", (e) => {
    studioData.name = e.target.value;
    updateStudioWorkbench();
  });

  document.getElementById("studio-input-role")?.addEventListener("input", (e) => {
    studioData.role = e.target.value;
    updateStudioWorkbench();
  });

  document.getElementById("studio-input-summary")?.addEventListener("input", (e) => {
    studioData.summary = e.target.value;
    updateStudioWorkbench();
  });

  // Studio GitHub Fetch Button
  document.getElementById("btn-studio-fetch")?.addEventListener("click", () => {
    const handle = document.getElementById("studio-input-handle").value.trim();
    if (handle) fetchGitHubUser(handle);
  });

  // Studio Demo Chips
  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      const user = chip.getAttribute("data-user");
      document.getElementById("studio-input-handle").value = user;
      fetchGitHubUser(user);
    });
  });

  // Studio Copy Markdown Button
  document.getElementById("btn-copy-studio-md")?.addEventListener("click", () => {
    const md = document.getElementById("studio-markdown-output").textContent;
    copyToClipboard(md, "README.md personnalisé copié !");
  });

  // Studio Copy CLI Command
  document.getElementById("btn-copy-studio-cli")?.addEventListener("click", () => {
    const cli = document.getElementById("studio-cli-output").textContent;
    copyToClipboard(cli, "Commande CLI copiée !");
  });
}

// Auto-run on load
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initApp);
}
