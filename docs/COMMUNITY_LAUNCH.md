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
