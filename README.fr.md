# ReadMy

**Catalogue durable et sans dépendance de README de profil GitHub — YAML déclaratif, 12 thèmes certifiés WCAG et 22 bannières SVG locales uniques.**

> [English](README.md) · **Français** · [Studio Web Live](https://monde123.github.io/ReadMy/) · [Galerie complète](docs/GALERIE.md) · [Contribuer en 5 min](CONTRIBUTING.md)

Vingt-deux gabarits thématiques (AI, Cyberpunk, SRE, Mobile, Frontend, Audio DSP, FinTech, RPG, Sécurité, Académique, etc.) qui génèrent un README GitHub propre avec des images SVG locales clair/sombre — **sans aucun appel à Shields, Vercel, Heroku, skillicons ou Demolab**, et sans `npm install`.

---

## Démarrage rapide (Node >= 20, zéro `npm install`)

### 1. Application Web Marketplace & Studio Live (Recommandé)

Ouvrez directement le [Studio Web Live](https://monde123.github.io/ReadMy/) ou lancez le serveur natif en local :

```bash
npm run web:serve
# Ouvrez http://localhost:3002
```

### 2. Assistant interactif CLI

```bash
npx readmy init
```

### 3. Adaptation directe d'un profil GitHub public

```bash
node cli/readmy.js adapt --github <identifiant> --template 003-ai-engineer --out ./mon-profil
```

### 4. Rendu local, audit et unicité visuelle (< 40 %)

```bash
node cli/readmy.js audit <identifiant>
node cli/readmy.js render --template 014-neon-command-center --out ./mon-profil
node cli/readmy.js visual-audit
```

---

## Contribuer un nouveau gabarit en 5 minutes

```bash
# 1. Générer un squelette prêt à l'emploi
node cli/readmy.js scaffold mon-persona --theme cobalt --banner neural --projects cards

# 2. Personnaliser templates/mon-persona/template.yml et profile.example.yml, puis compiler
node tools/build.js

# 3. Valider tests, contraste WCAG >= 4.5:1 et unicité visuelle < 40 %
node --test tests/*.test.js
node tools/validate.js
node cli/readmy.js visual-audit
```

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) et la liste des issues accessibles dans [.github/GOOD_FIRST_ISSUES.md](.github/GOOD_FIRST_ISSUES.md).

---

## Automatisation hebdomadaire (Auto-Sync GitHub Action)

Gardez vos étoiles et dépôts à jour sans serveur tiers grâce au workflow prêt à l'emploi :
[`examples/github-action-sync/readmy-sync.yml`](examples/github-action-sync/readmy-sync.yml).

---

## Carte du dépôt

- [web/](web/) — Application Web Marketplace & Studio Live (SPA native, charte *v0 by Vercel — A Machinist's Blueprint*)
- [docs/GALERIE.md](docs/GALERIE.md) — Tableau complet des 22 gabarits, 12 thèmes WCAG et 22 bannières SVG
- [docs/visual-audit.md](docs/visual-audit.md) — Contrôle d'unicité visuelle (`< 40 %`) en CI
- [docs/architecture/ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md) — Architecture Core / Web, données, thèmes, composants, CLI
- [docs/architecture/DECISIONS.md](docs/architecture/DECISIONS.md) — Registre des décisions d'architecture
- [docs/architecture/POSITIONNEMENT.md](docs/architecture/POSITIONNEMENT.md) — Promesse produit et feuille de route
- [docs/audits/AUDIT_SANS_HYPOCRISIE.md](docs/audits/AUDIT_SANS_HYPOCRISIE.md) — Audit critique sans complaisance
- [docs/audits/COMPETITIVE_AND_TEST_ANALYSIS.md](docs/audits/COMPETITIVE_AND_TEST_ANALYSIS.md) — Benchmark comparatif
- [docs/COMMUNITY_LAUNCH.md](docs/COMMUNITY_LAUNCH.md) — Playbook de promotion open-source et croissance communautaire
- [design/tokens.json](design/tokens.json) — 12 thèmes WCAG clair/sombre et espacements
- [components/registry.json](components/registry.json) — 14 composants versionnés
- [archive/v1/](archive/v1/README.md) — Archive historique v1 réversible

## Licence

MIT. Copyright (c) 2026 Moise Koudanko.
