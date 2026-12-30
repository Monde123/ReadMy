# Contributing to ReadMy

Thank you for considering contributing to **ReadMy**! ReadMy runs on **Node.js >= 20 with zero `npm install`**. You can build, test, and validate a new template or WCAG theme in under 5 minutes.

## Before You Start

- [Architecture](docs/architecture/ARCHITECTURE.md) — Core vs. Web isolation, YAML schema, SVG renderer
- [Design Decisions](docs/architecture/DECISIONS.md) — Why zero third-party widgets and strict WCAG contrast
- [Visual Uniqueness Audit](docs/visual-audit.md) — How CI enforces `< 40%` similarity across all template pairs
- [Code of Conduct](CODE_OF_CONDUCT.md)

All people, organizations, repositories, and metrics inside `profile.example.yml` files MUST be fictional. Never copy a real person's private profile into the catalog.

---

## Add a New Template in 5 Minutes

### 1. Scaffold the template

```bash
node cli/readmy.js scaffold my-persona --theme cobalt --banner neural --projects cards
```

This creates `templates/my-persona/` with `template.yml`, `profile.example.yml`, `README.md`, and local light/dark SVG banners.

### 2. Customize and differentiate

- **Themes (12 WCAG 2.1 AA-verified in `design/tokens.json`)**: `paper`, `ink`, `signal`, `violet`, `emerald`, `cobalt`, `crimson`, `amber`, `slate`, `rose`, `teal`, `indigo`.
- **Banner styles (22 local SVG styles in `lib/svg.js`)**: `rule`, `terminal`, `masthead`, `sheet`, `cyber-hud`, `blueprint`, `retro-ascii`, `waveform`, `ledger`, `editorial`, `quest`, `horizon`, `neural`, `device`, `telemetry`, `shield`, `studio`, `diploma`, `notebook`, `canvas`, `keynote`, `vault`.
- **Components (`components/registry.json`)**: `banner`, `identity`, `metrics`, `prose`, `projects`, `stack`, `tech-badges`, `publications`, `timeline`, `checklist`, `pitch`, `principles`, `links`, `colophon`.
- Tip: To stay under the **40% visual similarity ceiling**, combine a distinct theme/banner/variant set (or propose a new bespoke SVG banner in `lib/svg.js`!).

### 3. Build, test, and validate

```bash
node tools/build.js
node --test tests/*.test.js
node tools/validate.js
node cli/readmy.js visual-audit
```

Commit the generated `README.md` and `assets/*.svg` files alongside `template.yml` and `profile.example.yml`. Never hand-edit generated files—`tools/validate.js` verifies deterministic output.

---

## Add a New WCAG Theme or Local SVG Banner

1. **Theme**: Add light & dark palettes (`bg`, `text`, `muted`, `accent`, `line`) to `design/tokens.json`. Every text role against `bg` MUST achieve **>= 4.5:1** contrast (`node --test tests/contrast.test.js`).
2. **SVG Banner**: Add a new style branch to `lib/svg.js` (`STYLES` set + `bannerSvg`), keeping it under 20 KB, valid XML (`ElementTree`), and responsive to light/dark theme tokens.

---

## What Causes a PR to Fail CI / Review

- Any remote widget or image host (`img.shields.io`, `vercel.app`, `herokuapp.com`, `skillicons.dev`, `demolab.com`, `komarev.com`, `githubusercontent.com`).
- Any fabricated statistic or credential in profile adaptation.
- Any text color below **4.5:1** WCAG contrast in light or dark mode.
- Any template pair reaching **>= 40%** visual similarity (`node cli/readmy.js visual-audit`).
- Any secret-like token (`ghp_...`, `AKIA...`, `sk-...`) even as a dummy placeholder.

---

## Pull Request Guidelines

- One clear intent per PR (one template, one theme/banner, one component, or one bug fix).
- Fill in `.github/PULL_REQUEST_TEMPLATE.md` and paste the summary of `node --test tests/*.test.js`, `node tools/validate.js`, and `node cli/readmy.js visual-audit`.
- Looking for a starter task? Check [.github/GOOD_FIRST_ISSUES.md](.github/GOOD_FIRST_ISSUES.md).
