import { escapeHtml } from "./xml.js";
import { fail } from "./errors.js";

export const BANNER_SILHOUETTES = {
  // 1. Bento floating multi-tile mosaic
  canvas: "bento",
  telemetry: "bento",
  device: "bento",
  // 2. Origami / diagonal chamfer prism wing
  neural: "prism",
  "cyber-hud": "prism",
  // 3. Organic Bezier wave / ribbon
  waveform: "wave",
  horizon: "wave",
  studio: "wave",
  // 4. Protruding circular / shield / wax-seal crest
  quest: "crest",
  shield: "crest",
  diploma: "crest",
  // 5. Cascading 2.5D overlapping windows
  terminal: "cascade",
  "retro-ascii": "cascade",
  vault: "cascade",
  // 6. 30-degree isometric floating slabs
  blueprint: "isometric",
  ledger: "isometric",
  // 7. Borderless Swiss / Broadsheet typography
  editorial: "typographic",
  rule: "typographic",
  masthead: "typographic",
  // 8. Physical cut artifact (ticket notches, spiral rings, folder tab)
  keynote: "artifact",
  notebook: "artifact",
  sheet: "artifact",
};

const STYLES = new Set(Object.keys(BANNER_SILHOUETTES));

function fontSize(text, large, small, threshold) {
  return text.length > threshold ? small : large;
}

export function bannerSvg({ tokens, themeName, mode, style, name, role }) {
  if (!STYLES.has(style)) fail("UNKNOWN_BANNER", String(style));
  const theme = tokens.themes[themeName]?.[mode];
  if (!theme) fail("UNKNOWN_THEME", `${themeName}/${mode}`);
  const font =
    style === "terminal" || style === "cyber-hud" || style === "retro-ascii" || style === "waveform" || style === "neural" || style === "telemetry"
      ? tokens.type.mono
      : style === "editorial" || style === "quest" || style === "diploma"
        ? (tokens.type.serif || tokens.type.sans)
        : tokens.type.sans;
  const monoFont = escapeHtml(tokens.type.mono);
  const hasRole = Boolean(role && role !== "{{role}}" && role.trim() !== "");
  const title = escapeHtml(hasRole ? `${name} — ${role}` : name);
  const safeName = escapeHtml(name);
  const safeRole = escapeHtml(hasRole ? role : "");
  const safeFont = escapeHtml(font);
  const initial = escapeHtml((name || "R").trim().charAt(0).toUpperCase() || "R");
  const width = 880;
  let height = 168;
  let body = "";
  let defs = "";

  // =========================================================================
  // FAMILY 1: BENTO FLOATING MULTI-TILE MOSAIC (canvas, telemetry, device)
  // =========================================================================
  if (style === "canvas") {
    height = 176;
    const roleMarkup = hasRole
      ? `<text x="38" y="122" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 52)}">${safeRole}</text>`
      : "";
    body = `
  <rect x="10" y="12" width="548" height="152" rx="18" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <rect x="38" y="34" width="12" height="12" rx="3" fill="${theme.accent}"/>
  <circle cx="62" cy="40" r="6" fill="none" stroke="${theme.accent}" stroke-width="1.5"/>
  <text x="78" y="44" fill="${theme.muted}" font-family="${monoFont}" font-size="10" letter-spacing="1.6">BENTO UI · DESIGN SYSTEM</text>
  <text x="38" y="92" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 30, 21, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <rect x="572" y="12" width="144" height="70" rx="16" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <text x="590" y="36" fill="${theme.muted}" font-family="${monoFont}" font-size="9" letter-spacing="1">TOKENS</text>
  <circle cx="600" cy="58" r="9" fill="${theme.accent}"/>
  <circle cx="626" cy="58" r="9" fill="${theme.text}"/>
  <circle cx="652" cy="58" r="9" fill="${theme.muted}"/>
  <circle cx="678" cy="58" r="9" fill="${theme.line}"/>
  <rect x="728" y="12" width="142" height="70" rx="16" fill="${theme.accent}"/>
  <text x="746" y="42" fill="${theme.bg}" font-family="${monoFont}" font-size="10" font-weight="bold">WCAG AA</text>
  <text x="746" y="64" fill="${theme.bg}" font-family="${safeFont}" font-size="18" font-weight="bold">4.5:1+</text>
  <rect x="572" y="94" width="298" height="70" rx="16" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="1.5" stroke-dasharray="5 4"/>
  <rect x="590" y="112" width="84" height="14" rx="7" fill="${theme.accent}" opacity="0.3"/>
  <rect x="684" y="112" width="166" height="14" rx="7" fill="${theme.line}"/>
  <rect x="590" y="136" width="180" height="12" rx="6" fill="${theme.line}" opacity="0.7"/>
  <rect x="780" y="136" width="70" height="12" rx="6" fill="${theme.accent}"/>`;
  } else if (style === "telemetry") {
    height = 176;
    const roleMarkup = hasRole
      ? `<text x="34" y="122" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 13, 11, 52)}">${safeRole}</text>`
      : "";
    body = `
  <rect x="10" y="12" width="530" height="152" rx="12" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <circle cx="38" cy="36" r="4.5" fill="${theme.accent}"/>
  <text x="52" y="40" fill="${theme.accent}" font-family="${safeFont}" font-size="10" letter-spacing="1.5">LIVE STREAM TELEMETRY // OLAP</text>
  <text x="34" y="90" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <rect x="554" y="12" width="316" height="96" rx="12" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <text x="572" y="34" fill="${theme.muted}" font-family="${safeFont}" font-size="9" letter-spacing="1">THROUGHPUT · EVENTS/SEC</text>
  <rect x="576" y="72" width="18" height="24" rx="3" fill="${theme.line}"/>
  <rect x="604" y="58" width="18" height="38" rx="3" fill="${theme.line}"/>
  <rect x="632" y="46" width="18" height="50" rx="3" fill="${theme.accent}" opacity="0.65"/>
  <rect x="660" y="64" width="18" height="32" rx="3" fill="${theme.line}"/>
  <rect x="688" y="40" width="18" height="56" rx="3" fill="${theme.accent}"/>
  <rect x="716" y="52" width="18" height="44" rx="3" fill="${theme.accent}" opacity="0.75"/>
  <rect x="744" y="36" width="18" height="60" rx="3" fill="${theme.accent}"/>
  <rect x="772" y="48" width="18" height="48" rx="3" fill="${theme.accent}" opacity="0.8"/>
  <rect x="800" y="32" width="18" height="64" rx="3" fill="${theme.accent}"/>
  <rect x="828" y="44" width="18" height="52" rx="3" fill="${theme.line}"/>
  <rect x="554" y="120" width="152" height="44" rx="10" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="1.5"/>
  <text x="630" y="146" text-anchor="middle" fill="${theme.accent}" font-family="${safeFont}" font-size="11" font-weight="bold">P99 &lt; 15ms</text>
  <rect x="718" y="120" width="152" height="44" rx="10" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <text x="794" y="146" text-anchor="middle" fill="${theme.text}" font-family="${safeFont}" font-size="11" font-weight="bold">0% DATA LOSS</text>`;
  } else if (style === "device") {
    height = 188;
    const roleMarkup = hasRole
      ? `<text x="38" y="126" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 54)}">${safeRole}</text>`
      : "";
    body = `
  <rect x="12" y="28" width="664" height="132" rx="22" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <rect x="38" y="48" width="188" height="22" rx="11" fill="${theme.accent}" opacity="0.14"/>
  <text x="132" y="63" text-anchor="middle" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="1.2">NATIVE iOS · ANDROID · KMP</text>
  <text x="38" y="102" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 30, 21, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <rect x="712" y="8" width="128" height="172" rx="24" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2.5"/>
  <rect x="752" y="18" width="48" height="8" rx="4" fill="${theme.text}"/>
  <rect x="726" y="40" width="100" height="36" rx="10" fill="${theme.accent}" opacity="0.2"/>
  <text x="776" y="62" text-anchor="middle" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold">120 FPS</text>
  <rect x="726" y="86" width="46" height="44" rx="8" fill="${theme.line}" opacity="0.8"/>
  <rect x="780" y="86" width="46" height="44" rx="8" fill="${theme.line}" opacity="0.5"/>
  <rect x="726" y="140" width="100" height="14" rx="7" fill="${theme.accent}"/>
  <rect x="756" y="164" width="40" height="4" rx="2" fill="${theme.muted}"/>`;

  // =========================================================================
  // FAMILY 2: ORIGAMI / DIAGONAL CHAMFER PRISM WING (neural, cyber-hud)
  // =========================================================================
  } else if (style === "neural") {
    height = 174;
    defs = `
  <defs>
    <style>
      @keyframes pulse-node { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      .pulse-node { animation: pulse-node 2.2s infinite ease-in-out; }
    </style>
  </defs>`;
    const roleMarkup = hasRole
      ? `<text x="42" y="122" fill="${theme.accent}" font-family="${safeFont}" font-size="${fontSize(role, 13, 11, 52)}">${safeRole}</text>`
      : "";
    body = `
  <polygon points="14,16 664,16 592,158 14,158" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <polygon points="14,16 26,16 26,158 14,158" fill="${theme.accent}"/>
  <polygon points="676,16 694,16 622,158 604,158" fill="${theme.accent}" opacity="0.28"/>
  <text x="42" y="46" fill="${theme.muted}" font-family="${safeFont}" font-size="10" letter-spacing="2">NEURAL PRISM // INFERENCE ENGINE</text>
  <text x="42" y="92" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="680" y1="42" x2="764" y2="86" stroke="${theme.line}" stroke-width="1.8"/>
  <line x1="654" y1="132" x2="764" y2="86" stroke="${theme.line}" stroke-width="1.8"/>
  <line x1="680" y1="42" x2="848" y2="38" stroke="${theme.line}" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="764" y1="86" x2="848" y2="38" stroke="${theme.accent}" stroke-width="2"/>
  <line x1="764" y1="86" x2="844" y2="136" stroke="${theme.accent}" stroke-width="2"/>
  <circle cx="680" cy="42" r="8" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2.5"/>
  <circle cx="654" cy="132" r="8" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2.5"/>
  <circle class="pulse-node" cx="764" cy="86" r="12" fill="${theme.accent}"/>
  <circle cx="848" cy="38" r="9" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2.5"/>
  <circle cx="844" cy="136" r="9" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2.5"/>`;
  } else if (style === "cyber-hud") {
    height = 176;
    defs = `
  <defs>
    <style>
      @keyframes reticle-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      .reticle-pulse { animation: reticle-pulse 2s infinite ease-in-out; }
    </style>
    <pattern id="scanlines" width="10" height="4" patternUnits="userSpaceOnUse">
      <line x1="0" y1="2" x2="10" y2="2" stroke="${theme.line}" stroke-width="0.5" opacity="0.35"/>
    </pattern>
  </defs>`;
    const roleMarkup = hasRole
      ? `<text x="48" y="118" fill="${theme.accent}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 52)}">&gt; ${safeRole}</text>`
      : "";
    body = `
  <polygon points="40,18 688,18 726,56 726,158 14,158 14,44" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <polygon points="40,18 688,18 726,56 726,158 14,158 14,44" fill="url(#scanlines)"/>
  <polygon points="44,18 190,18 176,34 30,34" fill="${theme.accent}"/>
  <text x="54" y="30" fill="${theme.bg}" font-family="${safeFont}" font-size="9" font-weight="bold" letter-spacing="1.6">SRE HUD · NODE-07</text>
  <text x="676" y="34" text-anchor="end" fill="${theme.accent}" font-family="${safeFont}" font-size="10">DEFCON 5 · ONLINE</text>
  <text x="48" y="88" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="48" y1="138" x2="690" y2="138" stroke="${theme.line}" stroke-width="1"/>
  <circle cx="796" cy="88" r="56" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <circle cx="796" cy="88" r="36" fill="none" stroke="${theme.line}" stroke-width="1.5" stroke-dasharray="6 4"/>
  <line x1="796" y1="24" x2="796" y2="152" stroke="${theme.line}" stroke-width="1"/>
  <line x1="732" y1="88" x2="860" y2="88" stroke="${theme.line}" stroke-width="1"/>
  <circle class="reticle-pulse" cx="796" cy="88" r="9" fill="${theme.accent}"/>`;

  // =========================================================================
  // FAMILY 3: ORGANIC BEZIER WAVE / ACOUSTIC RIBBON (waveform, horizon, studio)
  // =========================================================================
  } else if (style === "waveform") {
    height = 172;
    const roleMarkup = hasRole
      ? `<text x="32" y="106" fill="${theme.accent}" font-family="${safeFont}" font-size="${fontSize(role, 13, 11, 56)}">${safeRole}</text>`
      : "";
    body = `
  <path d="M 10,36 C 190,4 360,54 540,26 C 690,2 790,34 870,22 L 870,136 C 720,168 520,118 330,150 C 170,174 70,148 10,138 Z" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <text x="32" y="44" fill="${theme.muted}" font-family="${safeFont}" font-size="10" letter-spacing="1.6">ACOUSTIC DSP // 48KHZ · 24-BIT</text>
  <text x="32" y="80" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <path d="M 500,86 Q 530,36 560,86 T 620,86 T 680,86 T 740,86 T 800,86 T 856,86" fill="none" stroke="${theme.accent}" stroke-width="2.5"/>
  <path d="M 500,86 Q 520,58 540,86 T 580,86 T 620,86 T 660,86 T 700,86 T 740,86 T 780,86 T 820,86 T 856,86" fill="none" stroke="${theme.accent}" stroke-width="1.2" opacity="0.45"/>`;
  } else if (style === "horizon") {
    height = 166;
    const roleMarkup = hasRole
      ? `<text x="28" y="84" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 15, 13, 62)}">${safeRole}</text>`
      : "";
    body = `
  <text x="28" y="26" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="2">TRAJECTORY // MILESTONES</text>
  <text x="28" y="58" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 30, 22, 30)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <path d="M 28,142 C 210,142 320,96 500,118 C 660,136 740,94 852,96" fill="none" stroke="${theme.line}" stroke-width="3" stroke-linecap="round"/>
  <path d="M 28,142 C 210,142 320,96 500,118 C 580,127 625,116 668,108" fill="none" stroke="${theme.accent}" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="28" cy="142" r="7" fill="${theme.accent}"/>
  <circle cx="256" cy="116" r="7" fill="${theme.accent}"/>
  <circle cx="476" cy="116" r="7" fill="${theme.accent}"/>
  <circle cx="668" cy="108" r="10" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="3"/>
  <circle cx="852" cy="96" r="6" fill="${theme.bg}" stroke="${theme.line}" stroke-width="2.5"/>`;
  } else if (style === "studio") {
    height = 168;
    const roleMarkup = hasRole
      ? `<text x="48" y="116" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 56)}">${safeRole}</text>`
      : "";
    body = `
  <rect x="14" y="24" width="690" height="120" rx="60" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <rect x="48" y="42" width="112" height="20" rx="10" fill="${theme.accent}"/>
  <text x="104" y="55" text-anchor="middle" fill="${theme.bg}" font-family="${monoFont}" font-size="9" font-weight="bold" letter-spacing="1.6">CREATOR</text>
  <text x="48" y="92" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <path d="M 732,48 A 52,52 0 0 1 732,120" fill="none" stroke="${theme.accent}" stroke-width="3" stroke-linecap="round"/>
  <path d="M 756,30 A 74,74 0 0 1 756,138" fill="none" stroke="${theme.accent}" stroke-width="2.5" opacity="0.65" stroke-linecap="round"/>
  <path d="M 780,14 A 94,94 0 0 1 780,154" fill="none" stroke="${theme.line}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="842" cy="84" r="18" fill="${theme.accent}"/>
  <polygon points="837,75 852,84 837,93" fill="${theme.bg}"/>`;

  // =========================================================================
  // FAMILY 4: PROTRUDING HERALDIC / CIRCULAR CREST (quest, shield, diploma)
  // =========================================================================
  } else if (style === "quest") {
    height = 192;
    const roleMarkup = hasRole
      ? `<text x="208" y="122" fill="${theme.accent}" font-family="${safeFont}" font-size="${fontSize(role, 15, 13, 52)}">${safeRole}</text>`
      : "";
    body = `
  <polygon points="104,44 854,44 872,62 872,130 854,148 104,148" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <line x1="196" y1="54" x2="848" y2="54" stroke="${theme.line}" stroke-width="1"/>
  <line x1="196" y1="138" x2="848" y2="138" stroke="${theme.line}" stroke-width="1"/>
  <text x="208" y="70" fill="${theme.muted}" font-family="${monoFont}" font-size="10" letter-spacing="2">CHARACTER SHEET · GUILD CREST</text>
  <text x="208" y="100" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <polygon points="102,12 164,34 176,104 102,180 28,104 40,34" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="3"/>
  <polygon points="102,24 152,42 162,100 102,164 42,100 52,42" fill="none" stroke="${theme.line}" stroke-width="1.2"/>
  <polygon points="102,52 126,92 102,132 78,92" fill="${theme.accent}" opacity="0.22"/>
  <text x="102" y="102" text-anchor="middle" fill="${theme.accent}" font-family="${safeFont}" font-size="34" font-weight="bold">${initial}</text>`;
  } else if (style === "shield") {
    height = 192;
    const roleMarkup = hasRole
      ? `<text x="36" y="124" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 54)}">${safeRole}</text>`
      : "";
    body = `
  <polygon points="14,44 748,44 748,148 14,148 14,44" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <rect x="14" y="44" width="734" height="6" fill="${theme.accent}"/>
  <text x="36" y="70" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="1.8">OFFENSIVE &amp; DEFENSIVE LAB · RFC 9116</text>
  <text x="36" y="100" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <path d="M 786,14 L 856,38 L 856,98 C 856,140 826,164 786,180 C 746,164 716,140 716,98 L 716,38 Z" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="3"/>
  <path d="M 786,28 L 842,48 L 842,96 C 842,130 818,150 786,164 C 754,150 730,130 730,96 L 730,48 Z" fill="none" stroke="${theme.line}" stroke-width="1.2"/>
  <path d="M 762,96 L 778,112 L 814,72" fill="none" stroke="${theme.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (style === "diploma") {
    height = 192;
    const roleMarkup = hasRole
      ? `<text x="38" y="122" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 15, 13, 54)}" font-style="italic">${safeRole}</text>`
      : "";
    body = `
  <rect x="16" y="34" width="760" height="118" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <rect x="24" y="42" width="744" height="102" fill="none" stroke="${theme.line}" stroke-width="0.75"/>
  <text x="38" y="64" fill="${theme.accent}" font-family="${monoFont}" font-size="10" letter-spacing="2">RESEARCH FOLIO &amp; PUBLICATIONS</text>
  <text x="38" y="96" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <polygon points="770,116 786,184 802,166 818,184 834,116" fill="${theme.accent}" opacity="0.85"/>
  <circle cx="802" cy="88" r="56" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="3"/>
  <circle cx="802" cy="88" r="46" fill="none" stroke="${theme.accent}" stroke-width="1.2" stroke-dasharray="5 3"/>
  <text x="802" y="84" text-anchor="middle" fill="${theme.accent}" font-family="${safeFont}" font-size="16" font-weight="bold">CV</text>
  <text x="802" y="102" text-anchor="middle" fill="${theme.muted}" font-family="${monoFont}" font-size="9" letter-spacing="1">PEER REV.</text>`;

  // =========================================================================
  // FAMILY 5: CASCADING 2.5D OVERLAPPING WINDOWS (terminal, retro-ascii, vault)
  // =========================================================================
  } else if (style === "terminal") {
    height = 184;
    const roleMarkup = hasRole ? ` — ${safeRole}` : "";
    const promptText = escapeHtml(`${name}${roleMarkup}`);
    defs = `
  <defs>
    <style>
      @keyframes blink { 0%, 49% { opacity: 0.9; } 50%, 100% { opacity: 0; } }
      .cursor-blink { animation: blink 1s infinite; }
    </style>
  </defs>`;
    body = `
  <rect x="64" y="10" width="804" height="122" rx="10" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5" opacity="0.85"/>
  <line x1="64" y1="36" x2="868" y2="36" stroke="${theme.line}" stroke-width="1"/>
  <text x="850" y="27" text-anchor="end" fill="${theme.muted}" font-family="${safeFont}" font-size="10">tty2 · htop · uptime 842d</text>
  <rect x="12" y="42" width="796" height="130" rx="10" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <line x1="12" y1="72" x2="808" y2="72" stroke="${theme.line}" stroke-width="1"/>
  <circle cx="34" cy="57" r="5" fill="#ff5f56"/>
  <circle cx="50" cy="57" r="5" fill="#ffbd2e"/>
  <circle cx="66" cy="57" r="5" fill="#27c93f"/>
  <text x="410" y="61" text-anchor="middle" fill="${theme.muted}" font-family="${safeFont}" font-size="11">zsh — ~/profile — 80x24</text>
  <text x="34" y="104" fill="${theme.accent}" font-family="${safeFont}" font-size="14" font-weight="bold">$ whoami --verbose</text>
  <text x="34" y="136" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(promptText, 18, 13, 44)}" font-weight="bold">${promptText}</text>
  <rect class="cursor-blink" x="774" y="122" width="10" height="16" fill="${theme.accent}"/>`;
  } else if (style === "retro-ascii") {
    height = 184;
    const roleMarkup = hasRole
      ? `<text x="42" y="122" fill="${theme.accent}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 54)}">&gt;&gt; ${safeRole}</text>`
      : "";
    body = `
  <rect x="34" y="28" width="834" height="142" fill="${theme.accent}" opacity="0.22"/>
  <rect x="24" y="18" width="834" height="142" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <rect x="12" y="10" width="834" height="138" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <text x="42" y="38" fill="${theme.muted}" font-family="${safeFont}" font-size="11">╔═[ CYBERDECK 64K // NETRUNNER ]═══════════════════════════════════╗</text>
  <text x="42" y="84" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 32)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <text x="42" y="138" fill="${theme.muted}" font-family="${safeFont}" font-size="11">╚═[ ICE: BREACHED ]══════════════════════════════════[ SYNC: 99.8% ]╝</text>`;
  } else if (style === "vault") {
    height = 184;
    const roleMarkup = hasRole
      ? `<text x="44" y="126" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 54)}">${safeRole}</text>`
      : "";
    body = `
  <rect x="40" y="10" width="826" height="132" fill="${theme.bg}" stroke="${theme.line}" stroke-width="2" stroke-dasharray="6 4"/>
  <rect x="14" y="32" width="760" height="140" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <line x1="14" y1="60" x2="774" y2="60" stroke="${theme.line}" stroke-width="1"/>
  <text x="44" y="50" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="1.8">ZERO-TRUST VAULT // HARDENING &amp; COMPLIANCE</text>
  <text x="44" y="96" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <rect x="742" y="82" width="104" height="74" rx="10" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2.5"/>
  <path d="M 768,82 L 768,58 C 768,40 820,40 820,58 L 820,82" fill="none" stroke="${theme.accent}" stroke-width="3"/>
  <circle cx="794" cy="116" r="8" fill="${theme.accent}"/>
  <line x1="794" y1="124" x2="794" y2="138" stroke="${theme.accent}" stroke-width="3" stroke-linecap="round"/>`;

  // =========================================================================
  // FAMILY 6: 30-DEGREE ISOMETRIC FLOATING SLABS (blueprint, ledger)
  // =========================================================================
  } else if (style === "blueprint") {
    height = 188;
    const roleMarkup = hasRole
      ? `<text x="28" y="114" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 15, 13, 52)}">${safeRole}</text>`
      : "";
    body = `
  <line x1="16" y1="24" x2="560" y2="24" stroke="${theme.line}" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="16" y1="158" x2="560" y2="158" stroke="${theme.line}" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="28" y="44" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="1.8">ISOMETRIC ARCHITECTURE · REV 2.1</text>
  <text x="28" y="84" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 30, 21, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <rect x="28" y="132" width="168" height="20" rx="4" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="1.2"/>
  <text x="112" y="145" text-anchor="middle" fill="${theme.accent}" font-family="${monoFont}" font-size="9" font-weight="bold">SCALE 1:1 · ZERO DEPS</text>
  <polygon points="720,118 852,146 720,174 588,146" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.8"/>
  <polygon points="720,74 852,102 720,130 588,102" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="1.8"/>
  <polygon points="720,26 852,54 720,82 588,54" fill="${theme.accent}" opacity="0.22" stroke="${theme.accent}" stroke-width="2"/>
  <text x="720" y="58" text-anchor="middle" fill="${theme.text}" font-family="${monoFont}" font-size="10" font-weight="bold">API / EDGE</text>
  <text x="720" y="106" text-anchor="middle" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold">QUEUES</text>
  <text x="720" y="150" text-anchor="middle" fill="${theme.muted}" font-family="${monoFont}" font-size="10">KERNEL</text>`;
  } else if (style === "ledger") {
    height = 188;
    const roleMarkup = hasRole
      ? `<text x="28" y="114" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 15, 13, 52)}">${safeRole}</text>`
      : "";
    body = `
  <line x1="28" y1="22" x2="540" y2="22" stroke="${theme.accent}" stroke-width="3"/>
  <text x="28" y="44" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="1.8">IMMUTABLE LEDGER · 99.999% SLA</text>
  <text x="28" y="84" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 30, 21, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="28" y1="146" x2="540" y2="146" stroke="${theme.line}" stroke-width="1.5"/>
  <polygon points="620,104 696,74 772,104 696,134" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.8"/>
  <polygon points="620,104 696,134 696,164 620,134" fill="${theme.line}" opacity="0.5"/>
  <polygon points="772,104 696,134 696,164 772,134" fill="${theme.accent}" opacity="0.22"/>
  <polygon points="708,54 784,24 860,54 784,84" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <polygon points="708,54 784,84 784,114 708,84" fill="${theme.accent}" opacity="0.35"/>
  <polygon points="860,54 784,84 784,114 860,84" fill="${theme.accent}" opacity="0.75"/>
  <text x="784" y="58" text-anchor="middle" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold">PCI-DSS</text>`;

  // =========================================================================
  // FAMILY 7: BORDERLESS SWISS / BROADSHEET TYPOGRAPHY (editorial, rule, masthead)
  // =========================================================================
  } else if (style === "editorial") {
    height = 152;
    const roleMarkup = hasRole
      ? `<text x="440" y="114" text-anchor="middle" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 16, 13, 66)}" font-style="italic">${safeRole}</text>`
      : "";
    body = `
  <line x1="20" y1="14" x2="860" y2="14" stroke="${theme.text}" stroke-width="3"/>
  <line x1="20" y1="20" x2="860" y2="20" stroke="${theme.line}" stroke-width="1"/>
  <text x="20" y="38" fill="${theme.muted}" font-family="${monoFont}" font-size="10" letter-spacing="2">VOL. IV · TECHNICAL BROADSHEET</text>
  <text x="860" y="38" text-anchor="end" fill="${theme.accent}" font-family="${monoFont}" font-size="10" letter-spacing="2">OPEN ARCHIVE</text>
  <text x="440" y="84" text-anchor="middle" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 38, 26, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="20" y1="136" x2="416" y2="136" stroke="${theme.line}" stroke-width="1"/>
  <polygon points="440,128 448,136 440,144 432,136" fill="${theme.accent}"/>
  <line x1="464" y1="136" x2="860" y2="136" stroke="${theme.line}" stroke-width="1"/>`;
  } else if (style === "rule") {
    height = 144;
    const roleMarkup = hasRole
      ? `<text x="48" y="102" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 16, 13, 66)}">${safeRole}</text>`
      : "";
    body = `
  <rect x="20" y="18" width="6" height="106" rx="3" fill="${theme.accent}"/>
  <text x="48" y="34" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="2">MINIMAL · ZERO DEPENDENCY</text>
  <text x="48" y="74" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 34, 24, 30)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="48" y1="124" x2="848" y2="124" stroke="${theme.line}" stroke-width="1.5"/>
  <circle cx="854" cy="124" r="4.5" fill="${theme.accent}"/>`;
  } else if (style === "masthead") {
    height = 156;
    const roleMarkup = hasRole
      ? `<text x="156" y="114" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 16, 13, 58)}">${safeRole}</text>`
      : "";
    body = `
  <text x="68" y="114" text-anchor="middle" fill="${theme.accent}" font-family="${safeFont}" font-size="88" font-weight="bold">${initial}</text>
  <line x1="130" y1="20" x2="130" y2="134" stroke="${theme.line}" stroke-width="1.5"/>
  <text x="156" y="40" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="2.2">FOUNDER EDITION // BUILD &amp; SHIP</text>
  <text x="156" y="84" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 34, 24, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="156" y1="134" x2="860" y2="134" stroke="${theme.accent}" stroke-width="3"/>`;

  // =========================================================================
  // FAMILY 8: PHYSICAL CUT ARTIFACT (keynote ticket, spiral notebook, manila sheet)
  // =========================================================================
  } else if (style === "keynote") {
    height = 170;
    const roleMarkup = hasRole
      ? `<text x="58" y="120" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 50)}">${safeRole}</text>`
      : "";
    body = `
  <path d="M 18,16 L 862,16 L 862,64 A 20,20 0 0 0 862,104 L 862,154 L 18,154 L 18,104 A 20,20 0 0 0 18,64 Z" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <line x1="652" y1="24" x2="652" y2="146" stroke="${theme.line}" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="58" y="46" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="2">ADMIT ONE · PITCH DECK KEYNOTE</text>
  <text x="58" y="88" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 30, 21, 26)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <polyline fill="none" stroke="${theme.accent}" stroke-width="3" stroke-linecap="round" points="682,118 716,96 746,104 806,52"/>
  <circle cx="806" cy="52" r="5" fill="${theme.accent}"/>
  <text x="748" y="138" text-anchor="middle" fill="${theme.muted}" font-family="${monoFont}" font-size="9" letter-spacing="1.5">SERIES READY</text>`;
  } else if (style === "notebook") {
    height = 172;
    const roleMarkup = hasRole
      ? `<text x="92" y="120" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 14, 12, 54)}">${safeRole}</text>`
      : "";
    body = `
  <rect x="44" y="14" width="820" height="144" rx="10" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <line x1="76" y1="14" x2="76" y2="158" stroke="${theme.accent}" stroke-width="1.5" opacity="0.55"/>
  <line x1="76" y1="54" x2="848" y2="54" stroke="${theme.line}" stroke-width="0.75"/>
  <line x1="76" y1="98" x2="848" y2="98" stroke="${theme.line}" stroke-width="0.75"/>
  <line x1="76" y1="136" x2="848" y2="136" stroke="${theme.line}" stroke-width="0.75"/>
  <circle cx="58" cy="36" r="5" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <path d="M 14,36 C 14,24 58,24 58,36" fill="none" stroke="${theme.accent}" stroke-width="2.5"/>
  <circle cx="58" cy="68" r="5" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <path d="M 14,68 C 14,56 58,56 58,68" fill="none" stroke="${theme.accent}" stroke-width="2.5"/>
  <circle cx="58" cy="100" r="5" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <path d="M 14,100 C 14,88 58,88 58,100" fill="none" stroke="${theme.accent}" stroke-width="2.5"/>
  <circle cx="58" cy="132" r="5" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.5"/>
  <path d="M 14,132 C 14,120 58,120 58,132" fill="none" stroke="${theme.accent}" stroke-width="2.5"/>
  <text x="92" y="42" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="1.6">CURRICULUM NOTEBOOK // OPEN LEARNING</text>
  <text x="92" y="88" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 28, 20, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}`;
  } else {
    // sheet — physical manila engineering folder with protruding top-left index tab
    height = 172;
    const roleMarkup = hasRole
      ? `<text x="44" y="130" fill="${theme.muted}" font-family="${safeFont}" font-size="${fontSize(role, 15, 13, 56)}">${safeRole}</text>`
      : "";
    body = `
  <path d="M 18,46 L 18,22 Q 18,12 28,12 L 246,12 Q 258,12 266,24 L 284,46 L 852,46 Q 862,46 862,56 L 862,150 Q 862,160 852,160 L 28,160 Q 18,160 18,150 Z" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="2"/>
  <text x="44" y="34" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold" letter-spacing="1.6">MAINTAINER DOSSIER</text>
  <text x="44" y="96" fill="${theme.text}" font-family="${safeFont}" font-size="${fontSize(name, 30, 22, 28)}" font-weight="bold">${safeName}</text>
  ${roleMarkup}
  <line x1="700" y1="68" x2="836" y2="68" stroke="${theme.line}" stroke-width="1.5"/>
  <text x="836" y="90" text-anchor="end" fill="${theme.muted}" font-family="${monoFont}" font-size="10">LTS · SEMVER</text>
  <text x="836" y="112" text-anchor="end" fill="${theme.accent}" font-family="${monoFont}" font-size="10" font-weight="bold">ZERO DEPS</text>`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
  <title>${title}</title>${defs}${body}
</svg>
`;
}

// Vector icon definitions for local tech badges (16x16 view coordinate space)
const BADGE_ICONS = {
  rust: (color) => `<path d="M8 1a7 7 0 0 0-4.7 12.2l1.3-1A5.4 5.4 0 0 1 2.7 8a5.3 5.3 0 0 1 8.6-4.1l1.3-1A7 7 0 0 0 8 1zm0 3.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4z" fill="${color}"/>`,
  python: (color) => `<path d="M7.8 1.5c-2.4 0-2.2 1-2.2 1v1.1h4.5v.7H4.5S2 4.1 2 6.5s2.2 2.3 2.2 2.3h1.3v-.6c0-.8.7-1.4 1.5-1.4h4.4c.7 0 1.3-.6 1.3-1.3V3.6s.2-2.1-2.4-2.1H7.8zm-1.6 1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2zm2 12c2.4 0 2.2-1 2.2-1v-1.1H5.9v-.7h5.6s2.5.2 2.5-2.2-2.2-2.3-2.2-2.3h-1.3v.6c0 .8-.7 1.4-1.5 1.4H4.6c-.7 0-1.3.6-1.3 1.3v2.9s-.2 2.1 2.4 2.1h2.5zm1.6-1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z" fill="${color}"/>`,
  go: (color) => `<path d="M2 7.5a2.5 2.5 0 0 1 4.3-1.7l-1 .8A1.3 1.3 0 1 0 5.4 9H8V7.5H6.8v-1H9v3.7H5.4A2.5 2.5 0 0 1 2 7.5zm8 0a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0zm3.8 0a1.3 1.3 0 1 0-2.6 0 1.3 1.3 0 0 0 2.6 0z" fill="${color}"/>`,
  golang: (color) => BADGE_ICONS.go(color),
  typescript: (color) => `<rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="none" stroke="${color}" stroke-width="1.2"/><path d="M4 6.5h3.6m-1.8 0v5.5m3.7-2c.4.6 1.1 1 1.8 1 .8 0 1.3-.4 1.3-.9 0-1.2-3.1-.7-3.1-2.5 0-.8.6-1.3 1.6-1.3.7 0 1.3.3 1.7.7" fill="none" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`,
  javascript: (color) => `<rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="none" stroke="${color}" stroke-width="1.2"/><path d="M5.5 8.5v2.2c0 .8-.5 1.3-1.3 1.3-.5 0-1-.2-1.2-.5m6.5-2.7c.4.5 1 1 1.7 1 .8 0 1.3-.4 1.3-1 0-1.2-3-.7-3-2.5 0-.8.6-1.3 1.6-1.3.7 0 1.2.3 1.6.7" fill="none" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`,
  docker: (color) => `<path d="M1 9.5c.3 2.5 2.3 4.5 5 4.5 4.2 0 6.5-2.7 7.5-6.5-1-.2-2 .3-2.5.8-.8-.4-1.8-.4-2.6 0V7.5H3.6v2H1zm4.5-5h1.8v1.6H5.5V4.5zm2.4 0h1.8v1.6H7.9V4.5zm-4.8 2.2h1.8v1.6H3.1V6.7zm2.4 0h1.8v1.6H5.5V6.7zm2.4 0h1.8v1.6H7.9V6.7z" fill="${color}"/>`,
  linux: (color) => `<path d="M8 1.5c-1.8 0-2.8 1.8-2.8 3.5 0 .8.2 1.8.6 2.5C4.3 8.3 3 10.3 3 12.5c0 1.4 1 2 2.5 2 1.3 0 1.8-.7 2.5-.7s1.2.7 2.5.7c1.5 0 2.5-.6 2.5-2 0-2.2-1.3-4.2-2.8-5 .4-.7.6-1.7.6-2.5 0-1.7-1-3.5-2.8-3.5zm-1 3.5a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2zm2 0a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z" fill="${color}"/>`,
  react: (color) => `<ellipse cx="8" cy="8" rx="6.5" ry="2.5" fill="none" stroke="${color}" stroke-width="1" transform="rotate(30 8 8)"/><ellipse cx="8" cy="8" rx="6.5" ry="2.5" fill="none" stroke="${color}" stroke-width="1" transform="rotate(90 8 8)"/><ellipse cx="8" cy="8" rx="6.5" ry="2.5" fill="none" stroke="${color}" stroke-width="1" transform="rotate(150 8 8)"/><circle cx="8" cy="8" r="1.3" fill="${color}"/>`,
  kubernetes: (color) => `<polygon points="8,1.5 14,4.8 14,11.2 8,14.5 2,11.2 2,4.8" fill="none" stroke="${color}" stroke-width="1.2"/><circle cx="8" cy="8" r="2.2" fill="none" stroke="${color}" stroke-width="1"/><line x1="8" y1="5.8" x2="8" y2="2" stroke="${color}" stroke-width="1"/><line x1="9.9" y1="9.1" x2="13.2" y2="11" stroke="${color}" stroke-width="1"/><line x1="6.1" y1="9.1" x2="2.8" y2="11" stroke="${color}" stroke-width="1"/>`,
  k8s: (color) => BADGE_ICONS.kubernetes(color),
  git: (color) => `<path d="M13.5 7.2l-4.7-4.7a1.2 1.2 0 0 0-1.7 0L5.7 4l2 2a1.4 1.4 0 0 1 1.7 1.7l1.9 1.9a1.4 1.4 0 1 1-.8.8l-1.8-1.8v3.2a1.4 1.4 0 1 1-1.2 0V7.8a1.4 1.4 0 0 1-.7-1.8L4.8 4 2.5 6.3a1.2 1.2 0 0 0 0 1.7l4.7 4.7a1.2 1.2 0 0 0 1.7 0l4.6-4.6a1.2 1.2 0 0 0 0-1.7z" fill="${color}"/>`,
  postgresql: (color) => `<ellipse cx="8" cy="5" rx="5.5" ry="2" fill="none" stroke="${color}" stroke-width="1.2"/><path d="M2.5 5v3c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V5m-11 3v3c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V8" fill="none" stroke="${color}" stroke-width="1.2"/>`,
  postgres: (color) => BADGE_ICONS.postgresql(color),
  swift: (color) => `<path d="M13.5 13.5C9.5 14 5 10.5 3 6c1.5 2 3.5 3.5 6 3.5-2-1.5-3-3.5-3-5.5 3 3 7 4 8.5 3.5-1.5 1-2.5 2.5-1 6z" fill="${color}"/>`,
  cpp: (color) => `<path d="M7 5.5a3 3 0 1 0 0 5 3 3 0 0 0 0-5zm3 1.5v2m-1-1h2m3-1v2m-1-1h2" fill="none" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`,
  "c++": (color) => BADGE_ICONS.cpp(color),
  c: (color) => `<path d="M10 5a4 4 0 1 0 0 6" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>`,
  database: (color) => `<ellipse cx="8" cy="4.5" rx="5" ry="2" fill="none" stroke="${color}" stroke-width="1.2"/><path d="M3 4.5v7c0 1.1 2.2 2 5 2s5-.9 5-2v-7" fill="none" stroke="${color}" stroke-width="1.2"/>`,
  figma: (color) => `<path d="M5 1.5a2.5 2.5 0 0 1 2.5 2.5v2.5H5a2.5 2.5 0 1 1 0-5zm3.5 0H11a2.5 2.5 0 1 1 0 5H8.5v-5zm0 5H11a2.5 2.5 0 1 1 0 5H8.5v-5zm-3.5 0H7.5V9a2.5 2.5 0 1 1-2.5-2.5zm3.5 2.5H11a2.5 2.5 0 1 1-2.5 2.5V9z" fill="${color}"/>`,
  css: (color) => `<path d="M3 1.5l1 11.5 4 1.5 4-1.5 1-11.5H3zm8 3.5H6.2l.2 2h4.4l-.4 4.5-2.2.7-2.2-.7-.1-1.5h1.4l.1.5.8.2.8-.2.2-2H5.1L4.7 3.5h7.5l-.2 1.5z" fill="${color}"/>`,
  html: (color) => `<path d="M3 1.5l1 11.5 4 1.5 4-1.5 1-11.5H3zm8 3.5H6.2l.1 1.8h4.5l-.4 4.7-2.4.7-2.4-.7-.2-1.8h1.4l.1.7 1.1.3 1.1-.3.2-2.1H5l-.4-5h6.6l-.2 1.4z" fill="${color}"/>`,
  kafka: (color) => `<path d="M8 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-4.5 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm9 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill="${color}"/><path d="M7 5.5l-2.5 2.5m4-2.5l2.5 2.5m-2.5 5.5l2.5-2.5m-4 0L4.5 10.5" stroke="${color}" stroke-width="1.2" fill="none"/>`,
  redis: (color) => `<path d="M8 2l6 3.5-6 3.5-6-3.5L8 2zm-6 5.5l6 3.5 6-3.5v2l-6 3.5-6-3.5v-2zm0 3.5l6 3.5 6-3.5v2l-6 3.5-6-3.5v-2z" fill="none" stroke="${color}" stroke-width="1.2"/>`,
  pytorch: (color) => `<path d="M9.5 2.5a4.5 4.5 0 0 0-4 6.7L3.5 11.2a1 1 0 1 0 1.4 1.4l1.9-1.9A4.5 4.5 0 1 0 9.5 2.5zm1.5 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" fill="${color}"/>`,
  cuda: (color) => `<path d="M8 2.5C4.4 2.5 1.5 5.4 1.5 9c0 1.9.8 3.6 2.1 4.8l1.4-1.4A5 5 0 0 1 3.5 9c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5c0 1.4-.6 2.6-1.6 3.4l1.4 1.4A6.9 6.9 0 0 0 14.5 9c0-3.6-2.9-6.5-6.5-6.5z" fill="${color}"/>`,
  wasm: (color) => `<rect x="1.5" y="2.5" width="13" height="11" rx="2" fill="none" stroke="${color}" stroke-width="1.2"/><path d="M4 6.5l1.2 4 1-3.2 1 3.2 1.2-4m1.8 1.5c.3-.5.8-.8 1.4-.8.7 0 1.2.4 1.2 1 0 1-2 .7-2 1.8 0 .6.5 1 1.2 1 .5 0 1-.3 1.3-.7" fill="none" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`,
  neovim: (color) => `<path d="M3.5 2.5l5.5 11h2.5l-5.5-11H3.5zm5 0l4 11h-2l-4-11h2zm-4 1.5h1.8v7.5H4.5V4zm7 0h1.8v7.5h-1.8V4z" fill="${color}"/>`,
  haskell: (color) => `<path d="M2.5 2.5l3.5 5.5-3.5 5.5h2l2.5-3.9 2.5 3.9h2l-3.5-5.5 3.5-5.5h-2L6.5 6.4 4.5 2.5h-2zm7 4.5h4v1.5h-4V7zm1 3h3v1.5h-3v-1.5z" fill="${color}"/>`,
  duckdb: (color) => `<path d="M8 2.5a3 3 0 0 0-3 3c0 .8.3 1.5.8 2C4.3 8.3 3 10 3 12a1.5 1.5 0 0 0 1.5 1.5h7a3.5 3.5 0 0 0 3.5-3.5c0-1.8-1.2-3.3-2.8-3.7A3 3 0 0 0 8 2.5zm2.5 2.5a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z" fill="${color}"/>`,
  java: (color) => `<path d="M4 6h7a2 2 0 0 1 2 2v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a2 2 0 0 1 2-2zm7 1.5v2.5h1a1 1 0 0 0 1-1V8.5a1 1 0 0 0-1-1h-1zM6 2.5c.5.5.5 1.2 0 1.7m3-1.7c.5.5.5 1.2 0 1.7" fill="none" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`,
  kotlin: (color) => `<path d="M14 14H2V2h12l-6 6 6 6zM2 8l6-6H2v6z" fill="${color}"/>`,
  flutter: (color) => `<path d="M8.8 2L3 7.8l2.1 2.1L13 2H8.8zm0 5.4L5.6 10.6l3.2 3.2 4.2-4.2-4.2-4.2zm-2.1 5.3l-2.1-2.1L3 12.2 4.7 14h4.2l-2.2-2.2z" fill="${color}"/>`,
  dart: (color) => `<path d="M2.5 7.5L8.5 1.5H13v4.5L7 12 2.5 7.5zm4 4.5l-2 2.5H11l2.5-2.5H6.5z" fill="${color}"/>`,
  android: (color) => `<path d="M4.5 7a3.5 3.5 0 0 1 7 0H4.5zM3.5 8h9v4.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V8zm2.5-4l-.8-1.5m4.6 1.5l.8-1.5" stroke="${color}" stroke-width="1.2" stroke-linecap="round" fill="none"/><circle cx="6" cy="6" r=".6" fill="${color}"/><circle cx="10" cy="6" r=".6" fill="${color}"/>`,
  apple: (color) => `<path d="M10.2 1.5c0 1-.8 1.8-1.7 1.8-.1-1 .8-1.8 1.7-1.8zm2.3 8.3c-.3.7-.7 1.4-1.2 2-.7.9-1.5 1.7-2.6 1.7-1 0-1.4-.6-2.5-.6-1.2 0-1.6.6-2.5.6-1.1 0-1.9-.9-2.7-2-1.5-2.2-1.7-5.3-.2-7.3.7-1 1.9-1.7 3.1-1.7 1.1 0 1.9.6 2.6.6.7 0 1.8-.7 3.1-.6 1.2.1 2.2.7 2.8 1.6-1 .6-1.6 1.7-1.6 3 0 1.5.8 2.6 1.7 3.3z" fill="${color}"/>`,
  vue: (color) => `<path d="M1.5 2.5h3L8 8.2l3.5-5.7h3L8 13.5 1.5 2.5zm4 0L8 6.8l2.5-4.3H8L5.5 2.5z" fill="${color}"/>`,
  nextjs: (color) => `<circle cx="8" cy="8" r="6.5" fill="none" stroke="${color}" stroke-width="1.2"/><path d="M5.5 5.5v5m0-5h1.2l4.3 5m-1.5-5v3.2" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`,
  svelte: (color) => `<path d="M11.5 3.5c-1.8-1-4.2-.4-5.2 1.4L4.7 7.8c-.8 1.4-.4 3.2 1 4 1.1.6 2.4.5 3.3-.2l1.6-2.7c.3-.5 1-.7 1.5-.4.5.3.7 1 .4 1.5l-1.6 2.7c-1.5 2.5-4.7 3.4-7.2 1.9-2.5-1.5-3.4-4.7-1.9-7.2l1.6-2.9C4.9 2 8.1 1.1 10.6 2.6l.9.5-1.2 2c-.4-.7-1.2-1.1-2-1.1" fill="${color}"/>`,
  tailwind: (color) => `<path d="M4.5 8c.8-1.5 2-2 3.5-1.5 1 .3 1.7 1 2.5 1.8 1.3 1.3 2.8 1.8 4.5.7-1 1.7-2.3 2.2-3.8 1.7-1-.3-1.7-1-2.5-1.8C7.4 7.6 5.9 7 4.5 8zm-3 4c.8-1.5 2-2 3.5-1.5 1 .3 1.7 1 2.5 1.8 1.3 1.3 2.8 1.8 4.5.7-1 1.7-2.3 2.2-3.8 1.7-1-.3-1.7-1-2.5-1.8C4.4 11.6 2.9 11 1.5 12z" fill="${color}"/>`,
};

function normalizeIconKey(raw) {
  const key = String(raw).toLowerCase().replace(/[^a-z0-9+]/g, "");
  if (key === "c++" || key.startsWith("c++") || key.startsWith("cpp")) return "cpp";
  if (key === "golang") return "go";
  if (key === "postgres") return "postgresql";
  if (key === "k8s") return "kubernetes";
  if (key === "html5") return "html";
  if (key === "css3") return "css";
  if (key === "webassembly") return "wasm";
  if (key === "nvim") return "neovim";
  if (key.startsWith("cuda")) return "cuda";
  if (key.startsWith("python")) return "python";
  if (key === "ios") return "apple";
  if (key === "vuejs") return "vue";
  if (key === "next") return "nextjs";
  if (key === "tailwindcss") return "tailwind";
  return key;
}

export function techBadgesSvg({ tokens, themeName = "paper", mode = "light", items = [], title = "Tech Stack" }) {
  const theme = tokens.themes[themeName]?.[mode];
  if (!theme) fail("UNKNOWN_THEME", `${themeName}/${mode}`);
  const font = tokens.type.sans;
  const safeFont = escapeHtml(font);
  const width = 880;

  const badgeHeight = 28;
  const paddingX = 24;
  const paddingY = 18;
  const gapX = 8;
  const gapY = 8;

  let currentX = paddingX;
  let currentY = paddingY;
  const badgesList = [];

  for (const item of items) {
    const rawName = typeof item === "string" ? item : (item?.name || String(item));
    const label = escapeHtml(rawName.trim());
    if (!label) continue;

    const iconKey = normalizeIconKey(rawName);
    const iconRenderer = BADGE_ICONS[iconKey];
    const hasIcon = Boolean(iconRenderer);

    const textWidth = Math.round(rawName.trim().length * 7.5);
    const badgeWidth = Math.max(64, textWidth + (hasIcon ? 34 : 26));

    if (currentX + badgeWidth > width - paddingX) {
      currentX = paddingX;
      currentY += badgeHeight + gapY;
    }

    const iconMarkup = hasIcon
      ? `<g transform="translate(${currentX + 8}, ${currentY + 6})">${iconRenderer(theme.accent)}</g>`
      : `<circle cx="${currentX + 13}" cy="${currentY + 14}" r="3" fill="${theme.accent}"/>`;

    const textX = currentX + (hasIcon ? 28 : 20);
    const textY = currentY + 18;

    badgesList.push(`
    <g class="badge">
      <rect x="${currentX}" y="${currentY}" width="${badgeWidth}" height="${badgeHeight}" rx="6" fill="${theme.bg}" stroke="${theme.line}" stroke-width="1.2"/>
      ${iconMarkup}
      <text x="${textX}" y="${textY}" fill="${theme.text}" font-family="${safeFont}" font-size="11" font-weight="600">${label}</text>
    </g>`);

    currentX += badgeWidth + gapX;
  }

  const totalHeight = Math.max(76, currentY + badgeHeight + paddingY);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${totalHeight}" viewBox="0 0 ${width} ${totalHeight}" role="img">
  <title>${escapeHtml(title)}</title>
  <rect width="${width}" height="${totalHeight}" fill="${theme.bg}" rx="8"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${totalHeight - 1}" rx="7.5" fill="none" stroke="${theme.line}" stroke-width="1"/>
  ${badgesList.join("")}
</svg>
`;
}
