# Visual Uniqueness Audit (`visual-audit`)

`node cli/readmy.js visual-audit` compares every pair of templates across the catalog and fails in CI (`node tools/validate.js`) if any pair reaches or exceeds **40%** (`MAX_VISUAL_SIMILARITY = 0.40`).

## Scoring Model (Deterministic, Zero-Dependency)

Each template is fingerprinted from its normalized declaration and rendered Markdown output across **8 weighted dimensions**:

| Dimension | Weight | What it measures |
| :--- | :---: | :--- |
| `theme` | 16% | Exact WCAG theme palette match |
| `banner` | 16% | Exact local SVG banner style match |
| `silhouette` | 10% | SVG header silhouette family (`bento`, `prism`, `wave`, `crest`, `cascade`, `isometric`, `typographic`, `artifact`) |
| `layout` | 14% | Post-header page architecture (`sidebar-left`, `sidebar-right`, `bento-dashboard`, `editorial-spread`, `character-sheet`, `accordion-dossier`, `timeline-spine`, `zen-single`) |
| `variants` | 16% | Jaccard similarity of effective component variants (`projects_variant`, `identity_variant`, `prose_variant`, `stack_variant`, `metrics_variant`, etc.) |
| `components` | 8% | Jaccard similarity of enabled components |
| `componentOrder` | 8% | Jaccard similarity of adjacent component bigrams |
| `markup` | 12% | Cosine similarity of rendered HTML tag distribution |

## CLI Usage

```bash
# Default strict check (< 40%) with top 12 closest pairs and per-dimension breakdown
node cli/readmy.js visual-audit

# Show all pairs
node cli/readmy.js visual-audit --all

# Test a custom threshold (e.g. 35%)
node cli/readmy.js visual-audit --threshold 0.35

# Machine-readable JSON output
node cli/readmy.js visual-audit --json
```
