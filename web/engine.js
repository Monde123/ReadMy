/**
 * ReadMy Client-Side Browser Engine (ES Module)
 * Zero-dependency GFM Markdown rendering, dual-mode SVG banner synthesis,
 * and high-fidelity Document Viewport generators for the Machinist's Blueprint catalog.
 */

export const TOKENS = {
  version: "2.0.0",
  space: { xs: 4, sm: 8, md: 16, lg: 24 },
  type: {
    sans: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
  themes: {
    paper: {
      light: { bg: "#ffffff", text: "#1f2328", muted: "#59636e", accent: "#0550ae", line: "#d1d9e0" },
      dark: { bg: "#0d1117", text: "#e6edf3", muted: "#9198a1", accent: "#79c0ff", line: "#30363d" },
    },
    ink: {
      light: { bg: "#f6f8fa", text: "#24292f", muted: "#57606a", accent: "#24292f", line: "#d0d7de" },
      dark: { bg: "#010409", text: "#f0f6fc", muted: "#8b949e", accent: "#f0f6fc", line: "#30363d" },
    },
    signal: {
      light: { bg: "#fff7ed", text: "#431407", muted: "#9a3412", accent: "#9a3412", line: "#fed7aa" },
      dark: { bg: "#1c1410", text: "#ffedd5", muted: "#fdba74", accent: "#fdba74", line: "#7c2d12" },
    },
    violet: {
      light: { bg: "#faf5ff", text: "#2e1065", muted: "#6d28d9", accent: "#6d28d9", line: "#e9d5ff" },
      dark: { bg: "#1c1424", text: "#f3e8ff", muted: "#d8b4fe", accent: "#d8b4fe", line: "#4c1d95" },
    },
    emerald: {
      light: { bg: "#f0fdf4", text: "#052e16", muted: "#166534", accent: "#15803d", line: "#bbf7d0" },
      dark: { bg: "#071710", text: "#ecfdf5", muted: "#86efac", accent: "#4ade80", line: "#14532d" },
    },
    cobalt: {
      light: { bg: "#eff6ff", text: "#172554", muted: "#1e40af", accent: "#1d4ed8", line: "#bfdbfe" },
      dark: { bg: "#091326", text: "#eff6ff", muted: "#93c5fd", accent: "#60a5fa", line: "#1e3a8a" },
    },
    crimson: {
      light: { bg: "#fef2f2", text: "#450a0a", muted: "#991b1b", accent: "#b91c1c", line: "#fecaca" },
      dark: { bg: "#1a0a0d", text: "#fef2f2", muted: "#fca5a5", accent: "#f87171", line: "#7f1d1d" },
    },
    amber: {
      light: { bg: "#fffbeb", text: "#451a03", muted: "#92400e", accent: "#9a3412", line: "#fde68a" },
      dark: { bg: "#1a1308", text: "#fef3c7", muted: "#fcd34d", accent: "#fbbf24", line: "#78350f" },
    },
    slate: {
      light: { bg: "#f8fafc", text: "#0f172a", muted: "#334155", accent: "#0369a1", line: "#cbd5e1" },
      dark: { bg: "#0b1120", text: "#f1f5f9", muted: "#94a3b8", accent: "#38bdf8", line: "#334155" },
    },
    rose: {
      light: { bg: "#fff1f2", text: "#4c0519", muted: "#9f1239", accent: "#be123c", line: "#fecdd3" },
      dark: { bg: "#1c0a12", text: "#ffe4e6", muted: "#fda4af", accent: "#fb7185", line: "#881337" },
    },
    teal: {
      light: { bg: "#f0fdfa", text: "#042f2e", muted: "#115e59", accent: "#0f766e", line: "#99f6e4" },
      dark: { bg: "#06191a", text: "#f0fdfa", muted: "#5eead4", accent: "#2dd4bf", line: "#134e4a" },
    },
    indigo: {
      light: { bg: "#eef2ff", text: "#1e1b4b", muted: "#3730a3", accent: "#4338ca", line: "#c7d2fe" },
      dark: { bg: "#0d0f24", text: "#eef2ff", muted: "#a5b4fc", accent: "#818cf8", line: "#312e81" },
    },
    cyberpunk: {
      light: { bg: "#faf5ff", text: "#2e1065", muted: "#6d28d9", accent: "#6d28d9", line: "#e9d5ff" },
      dark: { bg: "#13091f", text: "#f5f3ff", muted: "#a78bfa", accent: "#06b6d4", line: "#4c1d95" },
    },
    neon: {
      light: { bg: "#f0fdf4", text: "#14532d", muted: "#16a34a", accent: "#16a34a", line: "#bbf7d0" },
      dark: { bg: "#051f14", text: "#f0fdf4", muted: "#4ade80", accent: "#22c55e", line: "#14532d" },
    },
    security: {
      light: { bg: "#f8fafc", text: "#0f172a", muted: "#475569", accent: "#0f172a", line: "#cbd5e1" },
      dark: { bg: "#020617", text: "#f8fafc", muted: "#94a3b8", accent: "#38bdf8", line: "#1e293b" },
    },
  },
};

export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fontSize(text, large, small, threshold) {
  return text && text.length > threshold ? small : large;
}

export function generateBannerSvg({ themeName = "paper", mode = "dark", style = "cyber-hud", name = "Developer", role = "Software Engineer" }) {
  const theme = TOKENS.themes[themeName]?.[mode] || TOKENS.themes.paper[mode];
  const font = style === "terminal" || style === "cyber-hud" || style === "retro-ascii" ? TOKENS.type.mono : TOKENS.type.sans;
  const hasRole = Boolean(role && role.trim() !== "");
  const title = escapeHtml(hasRole ? `${name} — ${role}` : name);
  const safeName = escapeHtml(name);
  const safeRole = escapeHtml(hasRole ? role : "");
  const safeFont = escapeHtml(font);
  const width = 880;
  const height = 140;

  let body = "";
  let defs = "";

  if (style === "rule") {
    const nameSize = fontSize(name, 32, 22, 32);
    const roleSize = fontSize(role || "", 16, 13, 70);
    defs = `
  <defs>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${theme.line}" stroke-width="0.75" opacity="0.4"/>
    </pattern>
  </defs>`;
    const roleMarkup = hasRole
      ? `<text x="36" y="94" fill="${theme.muted}" font-family="${safeFont}" font-size="${roleSize}">${safeRole}</text>`
      : "";
    const nameY = hasRole ? 60 : 76;
    body = `
  <rect width="${width}" height="${height}" fill="url(#grid)"/>
  <rect x="36" y="24" width="8" height="8" fill="${theme.accent}"/>
  <text x="54" y="32" fill="${theme.muted}" font-family="${safeFont}" font-size="11" letter-spacing="1.5">PROFILE // LOCAL SVG</text>
  <text x="36" y="${nameY}" fill="${theme.text}" font-family="${safeFont}" font-size="${nameSize}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="36" y1="116" x2="844" y2="116" stroke="${theme.accent}" stroke-width="3"/>
  <line x1="36" y1="122" x2="200" y2="122" stroke="${theme.line}" stroke-width="1.5"/>`;
  } else if (style === "terminal") {
    const roleMarkup = hasRole ? ` — ${safeRole}` : "";
    defs = `
  <defs>
    <style>
      @keyframes blink { 0%, 49% { opacity: 0.9; } 50%, 100% { opacity: 0; } }
      .cursor-blink { animation: blink 1s infinite; }
    </style>
  </defs>`;
    body = `
  <rect x="16" y="16" width="848" height="108" rx="8" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <line x1="16" y1="46" x2="864" y2="46" stroke="${theme.line}" stroke-width="1"/>
  <circle cx="36" cy="31" r="5" fill="#ff5f56"/>
  <circle cx="52" cy="31" r="5" fill="#ffbd2e"/>
  <circle cx="68" cy="31" r="5" fill="#27c93f"/>
  <text x="90" y="35" fill="${theme.muted}" font-family="${safeFont}" font-size="11">bash — 80x24</text>
  <text x="36" y="78" fill="${theme.accent}" font-family="${safeFont}" font-size="14">$</text>
  <text x="54" y="78" fill="${theme.text}" font-family="${safeFont}" font-size="14" font-weight="bold">whoami</text>
  <text x="130" y="78" fill="${theme.muted}" font-family="${safeFont}" font-size="14">--verbose</text>
  <text x="36" y="104" fill="${theme.text}" font-family="${safeFont}" font-size="13">&gt; ${safeName}${roleMarkup}</text>
  <rect x="36" y="112" width="8" height="2" fill="${theme.accent}"/>`;
  } else if (style === "masthead") {
    const nameSize = fontSize(name, 36, 26, 28);
    const roleMarkup = hasRole
      ? `<text x="440" y="98" text-anchor="middle" fill="${theme.muted}" font-family="${safeFont}" font-size="14" letter-spacing="1.2">${safeRole.toUpperCase()}</text>`
      : "";
    body = `
  <rect x="20" y="14" width="840" height="112" fill="none" stroke="${theme.line}" stroke-width="1"/>
  <rect x="24" y="18" width="832" height="104" fill="none" stroke="${theme.accent}" stroke-width="1"/>
  <line x1="24" y1="36" x2="856" y2="36" stroke="${theme.line}" stroke-width="0.75"/>
  <text x="440" y="30" text-anchor="middle" fill="${theme.muted}" font-family="${safeFont}" font-size="9" letter-spacing="2">SPECIAL EDITION · AUTONOMOUS PROFILE</text>
  <text x="440" y="74" text-anchor="middle" fill="${theme.text}" font-family="${safeFont}" font-size="${nameSize}" font-weight="bold" letter-spacing="0.5">${safeName}</text>
  ${roleMarkup}`;
  } else if (style === "cyber-hud") {
    defs = `
  <defs>
    <pattern id="dot-matrix" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${theme.accent}" opacity="0.2"/>
    </pattern>
  </defs>`;
    const roleMarkup = hasRole
      ? `<text x="36" y="98" fill="${theme.muted}" font-family="${safeFont}" font-size="13">&lt;ROLE&gt; ${safeRole} &lt;/ROLE&gt;</text>`
      : "";
    body = `
  <rect width="${width}" height="${height}" fill="url(#dot-matrix)"/>
  <rect x="16" y="16" width="848" height="108" fill="none" stroke="${theme.accent}" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 16 32 L 16 16 L 32 16 M 864 32 L 864 16 L 848 16 M 16 108 L 16 124 L 32 124 M 864 108 L 864 124 L 848 124" fill="none" stroke="${theme.accent}" stroke-width="3"/>
  <text x="36" y="36" fill="${theme.accent}" font-family="${safeFont}" font-size="10" letter-spacing="2">SYS.TELEMETRY // HUD_ACTIVE</text>
  <text x="36" y="74" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 30)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <circle cx="830" cy="36" r="4" fill="${theme.accent}"/>
  <text x="816" y="40" text-anchor="end" fill="${theme.muted}" font-family="${safeFont}" font-size="10">ONLINE</text>`;
  } else if (style === "sheet") {
    const roleMarkup = hasRole
      ? `<text x="36" y="88" fill="${theme.muted}" font-family="${safeFont}" font-size="13">${safeRole}</text>`
      : "";
    body = `
  <line x1="0" y1="0" x2="${width}" y2="0" stroke="${theme.accent}" stroke-width="4"/>
  <text x="36" y="36" fill="${theme.muted}" font-family="${safeFont}" font-size="10" letter-spacing="1.5">ENGINEERING SPECIFICATION // 2.0</text>
  <text x="36" y="66" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 26, 18, 32)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="36" y1="104" x2="844" y2="104" stroke="${theme.line}" stroke-width="1"/>`;
  } else if (style === "blueprint") {
    defs = `
  <defs>
    <pattern id="bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${theme.line}" stroke-width="0.5" opacity="0.6"/>
    </pattern>
  </defs>`;
    const roleMarkup = hasRole
      ? `<text x="36" y="94" fill="${theme.muted}" font-family="${safeFont}" font-size="13">&gt;&gt; SPEC: ${safeRole}</text>`
      : "";
    const nameY = hasRole ? 64 : 76;
    body = `
  <rect width="${width}" height="${height}" fill="url(#bp-grid)"/>
  <rect x="20" y="16" width="840" height="108" fill="none" stroke="${theme.accent}" stroke-width="1.5"/>
  <text x="36" y="34" fill="${theme.accent}" font-family="${safeFont}" font-size="10" letter-spacing="1.5">SYS ARCHITECTURE BLUEPRINT · REV 2.0</text>
  <text x="840" y="34" text-anchor="end" fill="${theme.muted}" font-family="${safeFont}" font-size="10">SCALE: 1:1</text>
  <text x="36" y="${nameY}" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 32)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <rect x="680" y="86" width="170" height="32" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1"/>
  <text x="690" y="106" fill="${theme.muted}" font-family="${safeFont}" font-size="10">APPROVED // READMY</text>`;
  } else {
    // retro-ascii
    const roleMarkup = hasRole
      ? `<text x="36" y="96" fill="${theme.accent}" font-family="${safeFont}" font-size="14">&gt;&gt; ${safeRole}</text>`
      : "";
    const nameY = hasRole ? 64 : 78;
    body = `
  <rect x="16" y="16" width="848" height="108" rx="4" fill="${theme.bg}" stroke="${theme.line}" stroke-width="2"/>
  <text x="36" y="36" fill="${theme.muted}" font-family="${safeFont}" font-size="12">╔═[ RETRO STATION 64K ]═══════════════════════════════════════════════╗</text>
  <text x="36" y="${nameY}" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 26, 18, 36)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <text x="36" y="118" fill="${theme.muted}" font-family="${safeFont}" font-size="12">╚══════════════════════════════════════════════════════════════════════╝</text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
  <title>${title}</title>${defs}
  <rect width="${width}" height="${height}" fill="${theme.bg}"/>${body}
</svg>`;
}

/**
 * Signature component generator for each of the 22 templates
 * Eliminates visual repetition by showing the distinct architecture of each profile.
 */
export function getTemplateSignatureBlock(templateId) {
  switch (templateId) {
    case "031-cyberpunk-netrunner":
      return `
        <div class="sig-block sig-cyber">
          <div class="sig-ascii">╔═══════════════════════════════════════════════════════════╗<br>║ NODE : 0xNULL // NETRUNNER          [STATUS: DECK ONLINE] ║<br>║ CLASS: OFFENSIVE SECURITY &amp; KERNEL REVERSE ENGINEERING    ║<br>╚═══════════════════════════════════════════════════════════╝</div>
          <div class="sig-pills-row">
            <span class="sig-tag">SIGNAL: 99.8%</span>
            <span class="sig-tag">ICE: BREACHED</span>
            <span class="sig-tag">Ghidra · IDA · Radare2</span>
          </div>
        </div>`;

    case "003-ai-engineer":
      return `
        <div class="sig-block sig-ai">
          <div class="sig-ascii">[PROMPT] ──▶ [Speculative Draft 1.2B] ──▶ [Target Model 70B FP8] ──▶ [vLLM Stream]<br>                     │                              │<br>               H100 SRAM Hit                  Paged KV-Cache (p99 &lt; 28ms)</div>
          <div class="sig-pills-row">
            <span class="sig-tag">vLLM</span>
            <span class="sig-tag">TensorRT-LLM</span>
            <span class="sig-tag">Triton</span>
            <span class="sig-tag">CUDA 12</span>
            <span class="sig-tag">8x H100 SXM5</span>
          </div>
        </div>`;

    case "014-neon-command-center":
      return `
        <div class="sig-block sig-sre">
          <div class="sig-metrics-grid">
            <div class="sig-metric-tile"><span class="m-val">99.998%</span><span class="m-lbl">UPTIME SLA</span></div>
            <div class="sig-metric-tile"><span class="m-val">14.2ms</span><span class="m-lbl">p99 LATENCY</span></div>
            <div class="sig-metric-tile"><span class="m-val">48,200</span><span class="m-lbl">PEAK QPS</span></div>
          </div>
          <div class="sig-pills-row">
            <span class="sig-tag">Kubernetes</span>
            <span class="sig-tag">Prometheus</span>
            <span class="sig-tag">eBPF</span>
            <span class="sig-tag">Zero-Toil</span>
          </div>
        </div>`;

    case "033-dungeon-rpg-character-sheet":
      return `
        <div class="sig-block sig-rpg">
          <div class="sig-ascii">┌─────────────────────────────────────────────────────────────────────────────┐<br>│ CLASS: LEVEL 80 ARCHMAGE                           ALIGNMENT: CHAOTIC LAWFUL│<br>│ HP:   [████████████████████░░░░] 85/100             MANA: [████████████] 100/100 │<br>└─────────────────────────────────────────────────────────────────────────────┘</div>
          <div class="sig-pills-row">
            <span class="sig-tag">SPELLS: TypeScript · Rust · Zig</span>
            <span class="sig-tag">RELICS: 14 Open Source</span>
          </div>
        </div>`;

    case "004-mobile-developer":
      return `
        <div class="sig-block sig-mobile">
          <div class="sig-matrix-row">
            <span><strong>iOS Platform:</strong> Swift 6 · SwiftUI · Metal · StoreKit 2</span>
            <span class="sig-accent-tag">★ 4.9 (140k ratings)</span>
          </div>
          <div class="sig-matrix-row">
            <span><strong>Android Core:</strong> Kotlin 2 · Jetpack Compose · Coroutines</span>
            <span class="sig-accent-tag">99.98% crash-free</span>
          </div>
        </div>`;

    case "005-frontend-developer":
      return `
        <div class="sig-block sig-frontend">
          <div class="sig-metrics-grid">
            <div class="sig-metric-tile"><span class="m-val">0.7s</span><span class="m-lbl">LCP (FAST)</span></div>
            <div class="sig-metric-tile"><span class="m-val">12ms</span><span class="m-lbl">INP (INSTANT)</span></div>
            <div class="sig-metric-tile"><span class="m-val">0.00</span><span class="m-lbl">CLS (STABLE)</span></div>
          </div>
          <div class="sig-pills-row">
            <span class="sig-tag">Bento Grid</span>
            <span class="sig-tag">Design Tokens</span>
            <span class="sig-tag">Tailwind v4</span>
            <span class="sig-tag">WebGL</span>
          </div>
        </div>`;

    case "024-pitch-deck":
      return `
        <div class="sig-block sig-startup">
          <div class="sig-pitch-row"><strong>PROBLEM:</strong> Broken SaaS badges &amp; fragile third-party profile services</div>
          <div class="sig-pitch-row"><strong>SOLUTION:</strong> 100% deterministic local SVG &amp; GFM profiles with zero dependencies</div>
          <div class="sig-metrics-grid">
            <div class="sig-metric-tile"><span class="m-val">$84,000</span><span class="m-lbl">ARR TRACTION</span></div>
            <div class="sig-metric-tile"><span class="m-val">100%</span><span class="m-lbl">BOOTSTRAPPED</span></div>
          </div>
        </div>`;

    case "036-fintech-saas-builder":
      return `
        <div class="sig-block sig-fintech">
          <div class="sig-matrix-row">
            <span><strong>DOUBLE-ENTRY LEDGER:</strong> Immutable ACID Partitioning</span>
            <span class="sig-accent-tag">SOC2 Type II</span>
          </div>
          <div class="sig-metrics-grid">
            <div class="sig-metric-tile"><span class="m-val">99.999%</span><span class="m-lbl">SETTLEMENT SLA</span></div>
            <div class="sig-metric-tile"><span class="m-val">&lt; 3.2ms</span><span class="m-lbl">CLEARING TIME</span></div>
          </div>
        </div>`;

    case "034-audio-synth-rack":
      return `
        <div class="sig-block sig-audio">
          <div class="sig-ascii">[AUDIO IN] ──▶ [Stereo Filter 24dB] ──▶ [DSP Reverb Engine] ──▶ [OUT L/R]<br>                   ▲                      ▲<br>               [LFO 1: 0.2Hz]         [Envelope Generator]</div>
          <div class="sig-pills-row">
            <span class="sig-tag">C++20</span>
            <span class="sig-tag">JUCE 7</span>
            <span class="sig-tag">SIMD NEON</span>
            <span class="sig-tag">&lt; 0.8ms DSP Latency</span>
          </div>
        </div>`;

    case "025-security-lab":
      return `
        <div class="sig-block sig-security">
          <div class="sig-matrix-row">
            <span><strong>RFC 9116:</strong> /.well-known/security.txt</span>
            <span class="sig-accent-tag">PGP: 4A89 2B10 EF83</span>
          </div>
          <div class="sig-matrix-row">
            <span><strong>CVE Disclosures:</strong> 8 Zero-Days Reported &amp; Mitigated</span>
            <span class="sig-accent-tag">Hall of Fame</span>
          </div>
        </div>`;

    case "016-data-dashboard":
      return `
        <div class="sig-block sig-data">
          <div class="sig-ascii">[Ingestion] ──▶ [Apache Kafka] ──▶ [Flink Stream] ──▶ [ClickHouse OLAP]<br>                                            │<br>                                      [Iceberg Data Lake]</div>
          <div class="sig-pills-row">
            <span class="sig-tag">2.4M events/sec</span>
            <span class="sig-tag">DuckDB</span>
            <span class="sig-tag">Apache Arrow</span>
          </div>
        </div>`;

    case "013-magazine-editorial":
      return `
        <div class="sig-block sig-editorial">
          <div class="sig-quote">« Architecture is the learned game, correct and magnificent, of forms assembled in the light. »</div>
          <div class="sig-matrix-row">
            <span><strong>Essays:</strong> On Distributed Consensus · The Death of SaaS Badges</span>
            <span class="sig-accent-tag">ACM Member</span>
          </div>
        </div>`;

    case "terminal":
      return `
        <div class="sig-block sig-terminal">
          <div class="sig-ascii">$ whoami<br>alex-vance<br>$ uptime<br>up 842 days, 0 downtime, load average: 0.02, 0.04, 0.01</div>
          <div class="sig-pills-row">
            <span class="sig-tag">Zsh</span>
            <span class="sig-tag">Neovim</span>
            <span class="sig-tag">Tmux</span>
            <span class="sig-tag">Linux Kernel</span>
          </div>
        </div>`;

    case "minimal":
      return `
        <div class="sig-block sig-minimal">
          <div class="sig-min-lead">Building deterministic, zero-dependency software. Nothing invented, nothing broken.</div>
          <div class="sig-matrix-row">
            <span><strong>Selected Works:</strong> HyperScale (★ 2.8k) · ZeroKernel (★ 1.5k)</span>
            <span class="sig-accent-tag">MIT License</span>
          </div>
        </div>`;

    case "academic":
      return `
        <div class="sig-block sig-academic">
          <div class="sig-paper-title">[NeurIPS 2025] Speculative Memory Scheduling for Sparse Mixture of Experts</div>
          <div class="sig-pills-row">
            <span class="sig-tag">Citations: 1,840</span>
            <span class="sig-tag">h-index: 18</span>
            <span class="sig-tag">arXiv: 2410.0892</span>
          </div>
        </div>`;

    case "maintainer":
      return `
        <div class="sig-block sig-maintainer">
          <div class="sig-metrics-grid">
            <div class="sig-metric-tile"><span class="m-val">&lt; 24h</span><span class="m-lbl">TRIAGE SLA</span></div>
            <div class="sig-metric-tile"><span class="m-val">42</span><span class="m-lbl">STABLE RELEASES</span></div>
            <div class="sig-metric-tile"><span class="m-val">180+</span><span class="m-lbl">CONTRIBUTORS</span></div>
          </div>
          <div class="sig-pills-row"><span class="sig-tag">LTS Governance</span><span class="sig-tag">Reproducible Builds</span></div>
        </div>`;

    case "founder":
      return `
        <div class="sig-block sig-founder">
          <div class="sig-metrics-grid">
            <div class="sig-metric-tile"><span class="m-val">Series A</span><span class="m-lbl">STAGE</span></div>
            <div class="sig-metric-tile"><span class="m-val">450k+</span><span class="m-lbl">DEVELOPERS</span></div>
            <div class="sig-metric-tile"><span class="m-val">+18% MoM</span><span class="m-lbl">GROWTH</span></div>
          </div>
          <div class="sig-pills-row"><span class="sig-tag">B2B Developer Infrastructure</span><span class="sig-tag">Enterprise SLA</span></div>
        </div>`;

    case "security":
      return `
        <div class="sig-block sig-secmatrix">
          <div class="sig-matrix-row">
            <span><strong>ZERO TRUST:</strong> Identity Federation &amp; Cryptographic Hygiene</span>
            <span class="sig-accent-tag">100% Passed</span>
          </div>
          <div class="sig-pills-row"><span class="sig-tag">STRIDE Modeling</span><span class="sig-tag">Memory Safety</span></div>
        </div>`;

    case "student":
      return `
        <div class="sig-block sig-student">
          <div class="sig-matrix-row">
            <span><strong>Curriculum:</strong> Computer Science &amp; Distributed Systems</span>
            <span class="sig-accent-tag">GPA 3.9/4.0</span>
          </div>
          <div class="sig-pills-row"><span class="sig-tag">ETHGlobal Hackathon Winner</span><span class="sig-tag">Open Source Fellow</span></div>
        </div>`;

    case "journey":
      return `
        <div class="sig-block sig-journey">
          <div class="sig-timeline-step"><span>2026: Staff Systems Architect</span> ──▶ <span>2024: Principal Engineer</span> ──▶ <span>2022: Lead Distributed Eng</span></div>
          <div class="sig-pills-row"><span class="sig-tag">10 Years Building Resilient Infrastructure</span></div>
        </div>`;

    case "engineer":
      return `
        <div class="sig-block sig-engineer">
          <div class="sig-matrix-row">
            <span><strong>SYSTEM AVAILABILITY:</strong> 99.99% Guaranteed</span>
            <span class="sig-accent-tag">10M DAU</span>
          </div>
          <div class="sig-pills-row"><span class="sig-tag">Lock-free IPC</span><span class="sig-tag">POSIX</span><span class="sig-tag">Linux</span></div>
        </div>`;

    default:
      // creator & fallback
      return `
        <div class="sig-block sig-creator">
          <div class="sig-matrix-row">
            <span><strong>DESIGN ENGINEERING:</strong> Interactive Canvas &amp; Shaders</span>
            <span class="sig-accent-tag">12 Lab Experiments</span>
          </div>
          <div class="sig-pills-row"><span class="sig-tag">WebGPU</span><span class="sig-tag">Design Systems</span><span class="sig-tag">SVG Synthesis</span></div>
        </div>`;
  }
}

/**
 * Renders the mini document viewport preview inside a template card.
 * Gives immediate proof of the unique value of each template.
 */
export function renderDocumentViewportPreview(template, currentTheme) {
  const bannerPath = currentTheme === "dark" ? template.bannerDark : template.bannerLight;
  const sigBlock = getTemplateSignatureBlock(template.id);
  const layoutBadge = template.layout ? `${template.silhouette || "svg"} · ${template.layout}` : template.contrastRatio;

  return `
    <div class="readme-viewport" data-id="${template.id}" data-layout="${escapeHtml(template.layout || "zen-single")}">
      <div class="viewport-header">
        <span class="viewport-dot"></span>
        <span class="viewport-title">${escapeHtml(template.id)}.md</span>
        <span class="viewport-wcag">${escapeHtml(layoutBadge)}</span>
      </div>
      <div class="viewport-content">
        <div class="viewport-banner">
          <img class="viewport-banner-img" src="${escapeHtml(bannerPath)}" alt="${escapeHtml(template.title)} banner" loading="lazy" />
        </div>
        <div class="viewport-body">
          <div class="viewport-identity">
            <h4 class="viewport-h1">${escapeHtml(template.title)}</h4>
            <p class="viewport-role">${escapeHtml(template.persona)}</p>
          </div>
          ${sigBlock}
        </div>
      </div>
      <div class="viewport-fade"></div>
    </div>
  `;
}

/**
 * Full live GitHub README renderer for the Studio Workbench
 * Reflects the template's exact sculptural SVG banner & post-header layout architecture.
 */
export function renderFullReadmeHtml(template, profile, currentTheme) {
  const name = profile.name || "Alex Vance";
  const role = profile.role || "Staff Infrastructure & AI Systems Architect";
  const summary = profile.summary || "Building deterministic zero-dependency developer tools and distributed engines.";
  const projects = profile.projects && profile.projects.length > 0 ? profile.projects : [
    { name: "HyperScale", url: "https://github.com/octocat/hyperscale", description: "Distributed lock-free stream processor", stars: 2840 },
    { name: "ZeroKernel", url: "https://github.com/octocat/zerokernel", description: "Minimalist RISC-V hypervisor in Rust", stars: 1530 },
  ];

  const bannerPath = currentTheme === "dark" ? template.bannerDark : template.bannerLight;
  const sigBlock = getTemplateSignatureBlock(template.id);
  const layout = template.layout || "zen-single";

  const projectsHtml = projects.map((p) => `
    <div class="gh-project-card">
      <div class="gh-project-title">
        <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.name)}</a>
        <span class="gh-stars">★ ${p.stars || 0}</span>
      </div>
      <p class="gh-project-desc">${escapeHtml(p.description)}</p>
    </div>
  `).join("");

  const identityBlock = `
    <div class="gh-identity-block">
      <h1 class="gh-name">${escapeHtml(name)}</h1>
      <p class="gh-role">${escapeHtml(role)}</p>
    </div>`;

  const overviewBlock = `
    <div class="gh-section">
      <h2 class="gh-heading">Overview</h2>
      <p class="gh-text">${escapeHtml(summary)}</p>
    </div>`;

  const projectsBlock = `
    <div class="gh-section">
      <h2 class="gh-heading">Selected Projects</h2>
      <div class="gh-projects-grid">${projectsHtml}</div>
    </div>`;

  let bodyMarkup = "";
  if (layout === "sidebar-left") {
    bodyMarkup = `
      <div class="gh-layout-grid gh-layout-sidebar-left">
        <aside class="gh-col">${identityBlock}${sigBlock}</aside>
        <div class="gh-col">${overviewBlock}${projectsBlock}</div>
      </div>`;
  } else if (layout === "sidebar-right") {
    bodyMarkup = `
      <div class="gh-layout-grid gh-layout-sidebar-right">
        <div class="gh-col">${identityBlock}${overviewBlock}${projectsBlock}</div>
        <aside class="gh-col">${sigBlock}</aside>
      </div>`;
  } else if (layout === "editorial-spread") {
    bodyMarkup = `
      <div class="gh-editorial-head">${identityBlock}<hr class="gh-editorial-rule" /></div>
      <div class="gh-layout-grid gh-layout-spread">
        <div class="gh-col">${overviewBlock}</div>
        <div class="gh-col">${sigBlock}${projectsBlock}</div>
      </div>`;
  } else if (layout === "bento-dashboard") {
    bodyMarkup = `
      ${identityBlock}
      <div class="gh-layout-grid gh-layout-bento">
        <div class="gh-col">${overviewBlock}</div>
        <div class="gh-col">${sigBlock}</div>
      </div>
      ${projectsBlock}`;
  } else if (layout === "accordion-dossier") {
    bodyMarkup = `
      ${identityBlock}
      ${overviewBlock}
      <details class="gh-drawer" open><summary><strong>Featured Projects &amp; Repositories</strong></summary>${projectsBlock}</details>
      <details class="gh-drawer"><summary><strong>Architecture, Governance &amp; Signature Telemetry</strong></summary>${sigBlock}</details>`;
  } else if (layout === "character-sheet") {
    bodyMarkup = `
      ${identityBlock}
      <div class="gh-layout-grid gh-layout-spread">
        <div class="gh-col">${sigBlock}</div>
        <div class="gh-col">${overviewBlock}</div>
      </div>
      ${projectsBlock}`;
  } else if (layout === "timeline-spine") {
    bodyMarkup = `
      ${identityBlock}
      <div class="gh-layout-grid gh-layout-timeline">
        <div class="gh-col">${sigBlock}${overviewBlock}</div>
        <div class="gh-col">${projectsBlock}</div>
      </div>`;
  } else {
    bodyMarkup = `${identityBlock}${sigBlock}${overviewBlock}${projectsBlock}`;
  }

  return `
    <article class="gh-profile-document" data-layout="${escapeHtml(layout)}">
      <div class="gh-banner-wrapper">
        <img class="viewport-banner-img" src="${escapeHtml(bannerPath)}" alt="Banner: ${escapeHtml(name)}" />
      </div>
      <div class="gh-content-wrapper">
        ${bodyMarkup}
        <div class="gh-footer">
          <p><sub>Generated by ReadMy (${escapeHtml(template.id)} · ${escapeHtml(layout)}) · 100% local GFM &amp; SVG · Zero runtime dependencies</sub></p>
        </div>
      </div>
    </article>
  `;
}

export function renderProfileMarkdown(template, profile) {
  const parts = [];
  const name = profile.name || "Developer";
  const role = profile.role || "Software Engineer";

  // Banner
  parts.push(`<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg" />
  <img alt="Banner: ${escapeHtml(name)}" src="./assets/banner-dark.svg" />
</picture>`);

  // Identity
  if (template.id === "031-cyberpunk-netrunner") {
    parts.push(`<code>╔═══════════════════════════════════════════════════════════╗</code><br/>
<code>║ NODE : ${escapeHtml(name)}            [DECK STATUS: ONLINE]   ║</code><br/>
<code>║ CLASS: ${escapeHtml(role)}    ║</code><br/>
<code>╚═══════════════════════════════════════════════════════════╝</code>
<h1>${escapeHtml(name)}</h1>
<p>${escapeHtml(role)}</p>`);
  } else if (template.id === "033-dungeon-rpg-character-sheet") {
    parts.push(`<pre><code>┌─────────────────────────────────────────────────────────────────────────────┐
│ CHARACTER: ${escapeHtml(name.toUpperCase())}              CLASS: LEVEL 80 ARCHMAGE │
│ RACE: OPEN-SOURCE GNOME                           ALIGNMENT: CHAOTIC LAWFUL │
│ HP: [████████████████████░░░░] 85/100             MANA: [████████████████████] 100/100 │
└─────────────────────────────────────────────────────────────────────────────┘</code></pre>
<h1>${escapeHtml(name)}</h1>
<p>${escapeHtml(role)}</p>`);
  } else if (template.bannerStyle === "terminal") {
    parts.push(`<pre><code>$ whoami
${escapeHtml(name)}

$ cat ~/.profile
NAME="${escapeHtml(name)}"
ROLE="${escapeHtml(role)}"</code></pre>
<h1>${escapeHtml(name)}</h1>
<p>${escapeHtml(role)}</p>`);
  } else {
    parts.push(`<h1>${escapeHtml(name)}</h1>
<p>${escapeHtml(role)}</p>`);
  }

  // Summary / Prose
  if (profile.summary || profile.focus) {
    parts.push(`<h2>Overview</h2>
<p>${escapeHtml(profile.summary || "Building high-performance software with zero runtime external dependencies.")}</p>`);
  }

  // Projects
  const projects = profile.projects && profile.projects.length > 0 ? profile.projects : [
    { name: "NexusEngine", url: "https://github.com/example/nexus", description: "Ultra-fast zero-allocation data pipeline", stars: 1420 },
    { name: "VortexDB", url: "https://github.com/example/vortex", description: "Embedded lock-free storage engine", stars: 890 },
  ];

  if (template.projects === "cards" || template.layout?.includes("cards") || template.layout?.includes("bento")) {
    const rows = [];
    for (let i = 0; i < projects.length; i += 2) {
      const p1 = projects[i];
      const p2 = projects[i + 1];
      const c1 = `    <td width="50%" valign="top">
      <h3><a href="${escapeHtml(p1.url)}">${escapeHtml(p1.name)}</a></h3>
      <p>${escapeHtml(p1.description)}</p>
      <p><sub>★ ${p1.stars || 0} stars</sub></p>
    </td>`;
      const c2 = p2
        ? `    <td width="50%" valign="top">
      <h3><a href="${escapeHtml(p2.url)}">${escapeHtml(p2.name)}</a></h3>
      <p>${escapeHtml(p2.description)}</p>
      <p><sub>★ ${p2.stars || 0} stars</sub></p>
    </td>`
        : `    <td width="50%" valign="top"></td>`;
      rows.push(`  <tr>\n${c1}\n${c2}\n  </tr>`);
    }
    parts.push(`<h2>Selected Flagship Projects</h2>\n<table width="100%">\n<tbody>\n${rows.join("\n")}\n</tbody>\n</table>`);
  } else {
    const rows = projects
      .map((p) => `  <tr><td><strong><a href="${escapeHtml(p.url)}">${escapeHtml(p.name)}</a></strong></td><td>${escapeHtml(p.description)}</td><td>★ ${p.stars || 0}</td></tr>`)
      .join("\n");
    parts.push(`<h2>Projects</h2>\n<table width="100%">\n<thead><tr><th>Project</th><th>Description</th><th>Stars</th></tr></thead>\n<tbody>\n${rows}\n</tbody>\n</table>`);
  }

  // Colophon
  parts.push(`<p><sub>Profile generated by ReadMy ${escapeHtml(template.id)} ${escapeHtml(template.version)}. 100% Local SVG assets, zero third-party services.</sub></p>`);

  return `<!-- readmy:template=${template.id};version=${template.version} -->\n\n${parts.join("\n\n")}\n`;
}
