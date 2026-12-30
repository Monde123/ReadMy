# ReadMy — Open-Source Growth & Contributor Launch Playbook

A concrete, repeatable plan to position **ReadMy** as the go-to zero-dependency GitHub Profile README engine and convert visitors into repeat contributors.

---

## 1. GitHub Repository Setup (High Impact, 15 Minutes)

1. **Enable GitHub Pages**:
   - Go to **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.
   - `.github/workflows/pages.yml` will automatically deploy the live Marketplace & Studio Workbench to `https://monde123.github.io/ReadMy/`.
2. **Optimize Repository "About" Section**:
   - **Description**: `Indestructible, zero-dependency GitHub Profile READMEs — 22 bespoke local SVG templates, 12 WCAG themes, live web studio, and <40% visual similarity enforced in CI.`
   - **Website**: `https://monde123.github.io/ReadMy/`
   - **Topics**: `github-profile-readme`, `readme-templates`, `svg`, `zero-dependencies`, `wcag`, `cli`, `developer-tools`, `open-source`, `good-first-issue`, `hacktoberfest`
3. **Enable GitHub Discussions**:
   - Create categories: `Show & Tell` (users share their generated ReadMy profiles!), `Template Ideas`, `Q&A`.
4. **Open 5-8 Starter Issues from [.github/GOOD_FIRST_ISSUES.md](../.github/GOOD_FIRST_ISSUES.md)**:
   - Apply labels `good first issue`, `help wanted`, and `gabarit` / `enhancement`.
   - Keep each issue atomic (30–60 min) with exact verification commands (`node cli/readmy.js scaffold`, `node tools/validate.js`, `node cli/readmy.js visual-audit`).
5. **Set a Custom Social Preview Image (1280×640)**:
   - Capture a crisp dark/light split screenshot of the Live Studio Workbench showing 4 diverse banners (`neural`, `cyber-hud`, `quest`, `editorial`) and upload under **Settings -> General -> Social preview**.

---

## 2. Core Differentiating Angle (What Makes Developers Star & Contribute)

Avoid pitching *"yet another GitHub README generator."* Lead with the **3 hard engineering guarantees** nobody else enforces in CI:

1. **Zero Broken Widgets Forever**: 100% local deterministic SVG + GFM. No Vercel cold starts, no `shields.io` outages, no dead Heroku dynos.
2. **Zero Hallucinations + WCAG >= 4.5:1**: Strict fact provenance (never fabricates repos/stars) and automated WCAG 2.1 AA contrast validation across 12 Light/Dark themes.
3. **Mathematical Visual Uniqueness (< 40% in CI)**: Automated `visual-audit` blocks copy-paste template clones—every template earns its place with a distinct SVG banner and layout.

---

## 3. High-Leverage Distribution Channels

| Channel | Action | Hook |
| :--- | :--- | :--- |
| **Awesome Lists** | Submit PRs to `awesome-github-profile-readme`, `awesome-readme`, `awesome-cli-apps` | "Zero-dependency local SVG profile generator with 22 templates & live studio" |
| **Hacker News (Show HN)** | Post `Show HN: ReadMy – Zero-dependency GitHub profile READMEs with local SVGs and <40% similarity CI` | Link directly to the live GitHub Pages Studio + explain the visual-audit algorithm |
| **Reddit (`r/github`, `r/opensource`, `r/webdev`)** | Share a before/after visual comparison + "zero `npm install`, contribute a template in 5 minutes" | Invite first-time OSS contributors with open `good first issue` links |
| **Dev.to / Hashnode** | Publish *"Why Your GitHub Profile Widgets Will Break (and How We Built a Zero-Dependency SVG Engine in Plain Node.js)"* | Embed live screenshots of the 22 templates and the weekly GitHub Action auto-sync |
| **Good First Issue Aggregators** | Tag issues cleanly so `goodfirstissue.dev`, `up-for-grabs.net`, and `firsttimersonly.com` index them automatically | Low barrier: Node >= 20 only, `readmy scaffold`, instant CI feedback |

---

## 4. Contributor Retention Loop

- **Fast first PR merge**: Respond to template PRs within 24–48h; CI already verifies WCAG contrast, XML/ElementTree validity, zero forbidden hosts, and `< 40%` visual uniqueness automatically.
- **Show & Tell wall**: Feature community-contributed profiles and template authors in `docs/GALERIE.md` and GitHub Releases.
- **Publish CLI on npm (optional milestone)**: Once `v2.1.0` stabilizes, publishing `readmy` makes `npx readmy init` work globally without cloning the repo.

---

## 5. Ready-to-Post Discord Launch Messages

Attach a clean screenshot showing 4 distinct sculptural SVG banners (`neural`, `cyber-hud`, `quest`, `editorial`) alongside the message for 3–5× higher click-through.

### `#showcase` / `#projets` (Français)

```markdown
J'en avais marre de voir mes cartes de profil GitHub afficher des erreurs 503 (Vercel/Heroku) ou ressembler à 10 000 autres profils.

Alors j'ai construit **ReadMy** — un moteur open-source (MIT, Node >= 20, **zéro `npm install`**) qui génère des profils GitHub **100 % locaux et indestructibles** (GFM + SVG clair/sombre natifs, zéro serveur tiers).

Ce qui change :
- **22 gabarits** avec **8 familles de silhouettes SVG non-rectangulaires** (bento, prisme, isométrique 30°, médaillon débordant, vague, cascade 2.5D…)
- **8 vraies mises en page post-en-tête** (sidebar, bento dashboard, double colonne éditoriale, fiche RPG, tiroirs `<details>`, timeline…)
- **12 thèmes vérifiés WCAG >= 4.5:1** en Light & Dark
- **Un auditeur d'unicité visuelle en CI** qui bloque automatiquement deux gabarits ayant **>= 40 % de similarité**

Démo live : https://monde123.github.io/ReadMy/
Dépôt GitHub : https://github.com/Monde123/ReadMy

Curieux d'avoir vos retours — quel métier ou style de profil mériterait son propre gabarit selon vous ?
```

### `#showcase` / `#show-and-tell` (English)

```markdown
Got tired of GitHub profile widgets throwing 503s or looking like copy-pasted clones — so I built a zero-dependency local SVG profile engine.

**ReadMy** (MIT, Node >= 20, **zero `npm install`**) compiles declarative YAML into deterministic GitHub Markdown + native Light/Dark local SVGs. No Shields, no Vercel/Heroku dynos, no broken badges ever.

Highlights:
- **22 bespoke templates** across **8 non-rectangular SVG header silhouettes** (bento, diagonal prism, 30° isometric, protruding crests, Bezier waves, cascading windows, cut artifacts)
- **8 distinct post-header GitHub-safe page layouts** (sidebars, bento dashboard, editorial spread, interactive `<details>` dossier, timeline spine)
- **12 WCAG 2.1 AA themes** (`>= 4.5:1`) + **strict `< 40%` pairwise visual uniqueness enforced in CI**
- Weekly zero-server GitHub Action auto-sync included

Live Studio: https://monde123.github.io/ReadMy/
GitHub: https://github.com/Monde123/ReadMy

Would love feedback on the designs — and if you want to contribute a new persona/theme, `node cli/readmy.js scaffold <id>` gets a PR ready in ~5 minutes!
```

### `#open-source` / `#good-first-issues` (Contributors)

```markdown
Looking for beginner-friendly OSS contributors (JS / SVG / Design) — zero `npm install`, 5-minute PR loop!

On **ReadMy** (https://github.com/Monde123/ReadMy), we're building a catalog of indestructible, zero-third-party GitHub Profile READMEs.

We just added a **one-command scaffolder** (`node cli/readmy.js scaffold <id>`) and curated starter issues (`devrel`, `embedded-hardware`, `educator`, new WCAG themes, SVG vector icons, mobile 360px audits). Every PR gets instant feedback from CI (WCAG contrast, ElementTree SVG validation, and `< 40%` visual uniqueness check).

Guide: https://github.com/Monde123/ReadMy/blob/main/CONTRIBUTING.md
Drop a message here or claim an issue if you'd like to ship a template or SVG banner!
```

