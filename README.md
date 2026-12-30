# ReadMy

**Indestructible, zero-dependency GitHub Profile READMEs — built from declarative YAML, 12 WCAG-verified themes, and 22 bespoke local SVG banners.**

> **English** · [Français](README.fr.md) · [Live Web Studio](https://monde123.github.io/ReadMy/) · [Template Gallery](docs/GALERIE.md) · [Contributing (5 min)](CONTRIBUTING.md)

ReadMy replaces fragile third-party stats cards (Vercel/Heroku cold starts, broken shields, rate-limited endpoints) with **100% local, deterministic Markdown and SVG assets** that work in GitHub's native Light and Dark modes forever — with **zero `npm install`**.

---

## Visual Diversity, Enforced in CI (`< 40%` Similarity)

Every template has its own bespoke local SVG banner architecture and passes a strict `< 40%` pairwise visual uniqueness check in CI (`node cli/readmy.js visual-audit`) alongside WCAG 2.1 AA contrast (`>= 4.5:1`).

<table>
  <tr>
    <td width="50%">
      <a href="templates/003-ai-engineer/README.md">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="templates/003-ai-engineer/assets/banner-dark.svg" />
          <img alt="003-ai-engineer neural banner" src="templates/003-ai-engineer/assets/banner-light.svg" />
        </picture>
      </a>
      <br /><strong>003-ai-engineer</strong> · <code>cobalt</code> · <code>neural</code>
    </td>
    <td width="50%">
      <a href="templates/014-neon-command-center/README.md">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="templates/014-neon-command-center/assets/banner-dark.svg" />
          <img alt="014-neon-command-center cyber-hud banner" src="templates/014-neon-command-center/assets/banner-light.svg" />
        </picture>
      </a>
      <br /><strong>014-neon-command-center</strong> · <code>emerald</code> · <code>cyber-hud</code>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="templates/033-dungeon-rpg-character-sheet/README.md">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="templates/033-dungeon-rpg-character-sheet/assets/banner-dark.svg" />
          <img alt="033-dungeon-rpg-character-sheet quest banner" src="templates/033-dungeon-rpg-character-sheet/assets/banner-light.svg" />
        </picture>
      </a>
      <br /><strong>033-dungeon-rpg-character-sheet</strong> · <code>amber</code> · <code>quest</code>
    </td>
    <td width="50%">
      <a href="templates/034-audio-synth-rack/README.md">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="templates/034-audio-synth-rack/assets/banner-dark.svg" />
          <img alt="034-audio-synth-rack waveform banner" src="templates/034-audio-synth-rack/assets/banner-light.svg" />
        </picture>
      </a>
      <br /><strong>034-audio-synth-rack</strong> · <code>amber</code> · <code>waveform</code>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="templates/013-magazine-editorial/README.md">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="templates/013-magazine-editorial/assets/banner-dark.svg" />
          <img alt="013-magazine-editorial editorial banner" src="templates/013-magazine-editorial/assets/banner-light.svg" />
        </picture>
      </a>
      <br /><strong>013-magazine-editorial</strong> · <code>paper</code> · <code>editorial</code>
    </td>
    <td width="50%">
      <a href="templates/terminal/README.md">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="templates/terminal/assets/banner-dark.svg" />
          <img alt="terminal shell banner" src="templates/terminal/assets/banner-light.svg" />
        </picture>
      </a>
      <br /><strong>terminal</strong> · <code>ink</code> · <code>terminal</code>
    </td>
  </tr>
</table>

Browse all 22 templates in [docs/GALERIE.md](docs/GALERIE.md) or interactively in the [Live Web Studio](https://monde123.github.io/ReadMy/).

---

## Why ReadMy?

| Guarantee | ReadMy v2 | Typical Remote Widget Generators |
| :--- | :--- | :--- |
| **Runtime network dependencies** | **0** (local SVGs + pure GFM) | Shields, Vercel, Heroku, skillicons |
| **Native Dark / Light mode** | `<picture>` + `prefers-color-scheme` | Manual theme URLs or broken contrast |
| **WCAG 2.1 AA Contrast (`>= 4.5:1`)** | Verified in CI across all **12 themes** | Unchecked |
| **Visual Uniqueness Guard** | Enforced `< 40%` across all 231 pairs | Cloned layouts with swapped colors |
| **Fact Integrity (No Hallucinations)** | Refuses to fabricate repos, stars, or degrees | Often fills blanks with fake stats |
| **Install footprint** | **Node >= 20, zero `npm install`** | Heavy build toolchains |

---

## 30-Second Quickstart

Requires **Node.js >= 20**. No `npm install` needed.

### 1. Interactive Web Marketplace & Live Studio (Recommended)

Try the [Live Web Studio](https://monde123.github.io/ReadMy/) or run it locally on port `3002`:

```bash
npm run web:serve
# open http://localhost:3002
```

### 2. Interactive CLI Wizard

Audits your existing GitHub README, analyzes your public repos, recommends matching templates, and generates your zero-dependency profile:

```bash
npx readmy init
```

### 3. Direct GitHub Profile Adaptation

```bash
node cli/readmy.js adapt --github <username> --template 003-ai-engineer --out ./my-profile
```

### 4. Local Render & Durability Audit

```bash
# Audit any existing GitHub profile README for fragile third-party widgets
node cli/readmy.js audit <username>

# Render a template from its example or your own YAML file
node cli/readmy.js render --template 014-neon-command-center --out ./my-profile
```

---

## Auto-Sync Without Third-Party Servers

Keep your stars and top repositories fresh automatically using your own GitHub Actions cron workflow (zero external servers):

- Ready-to-use workflow: [`examples/github-action-sync/readmy-sync.yml`](examples/github-action-sync/readmy-sync.yml)
- Runs weekly on GitHub's free Actions quota, re-runs `readmy adapt`, and commits updated local SVGs only when your public profile changes.

---

## Contribute a Template in 5 Minutes

We warmly welcome new personas, WCAG themes, and bespoke SVG banner architectures!

```bash
# 1. Scaffold a valid starter template in seconds
node cli/readmy.js scaffold my-persona --theme cobalt --banner neural --projects cards

# 2. Customize templates/my-persona/template.yml & profile.example.yml, then rebuild
node tools/build.js

# 3. Verify tests, WCAG contrast, XML validity, and < 40% visual uniqueness
node --test tests/*.test.js
node tools/validate.js
node cli/readmy.js visual-audit
```

- Read the full [Contributing Guide](CONTRIBUTING.md)
- Pick a ready-to-claim starter task in [.github/GOOD_FIRST_ISSUES.md](.github/GOOD_FIRST_ISSUES.md)

---

## Repository Map

- [web/](web/) — Zero-dependency Web Marketplace & Live Studio SPA (*v0 by Vercel — A Machinist's Blueprint*)
- [templates/](templates/) — 22 declarative templates (`template.yml`, `profile.example.yml`, generated `README.md` & local SVGs)
- [design/tokens.json](design/tokens.json) — 12 WCAG 2.1 AA-verified Light/Dark themes & spacing tokens
- [components/registry.json](components/registry.json) — 14 versioned, GitHub-safe components
- [docs/GALERIE.md](docs/GALERIE.md) — Complete table of all 22 templates, themes, and SVG banners
- [docs/visual-audit.md](docs/visual-audit.md) — `< 40%` visual uniqueness engine specification
- [docs/architecture/ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md) — Core vs. Web isolation, schema, and rendering architecture
- [docs/architecture/DECISIONS.md](docs/architecture/DECISIONS.md) — Architecture Decision Records (ADRs)
- [docs/audits/COMPETITIVE_AND_TEST_ANALYSIS.md](docs/audits/COMPETITIVE_AND_TEST_ANALYSIS.md) — Benchmarks vs. remote widget generators
- [docs/COMMUNITY_LAUNCH.md](docs/COMMUNITY_LAUNCH.md) — Open-source promotion & contributor growth playbook
- [archive/v1/](archive/v1/README.md) — Reversible v1 historical catalog

## License

MIT. Copyright (c) 2026 Moise Koudanko.
