# Good First Issues — Ready to Open on GitHub

Curated starter issues designed to welcome first-time contributors with clear acceptance criteria and zero `npm install` friction. Apply the `good first issue` and `help wanted` labels defined in [labels.yml](labels.yml).

## 1. Add a `devrel` (Developer Relations) Template

- **Goal**: Add `templates/devrel/` showcasing talks, workshops, community guides, and OSS demos using `node cli/readmy.js scaffold devrel`.
- **Acceptance**: Fictional `profile.example.yml`, passes `node tools/build.js`, `node --test tests/*.test.js`, `node tools/validate.js`, and stays `< 40%` in `node cli/readmy.js visual-audit`.

## 2. Add an `embedded-hardware` (Firmware & IoT) Template

- **Goal**: Add `templates/embedded-hardware/` with a custom local SVG banner (e.g., `pcb-trace` in `lib/svg.js`) for microcontroller, FPGA, and RTOS engineers.
- **Acceptance**: Valid ElementTree SVG under 20 KB, WCAG `>= 4.5:1`, `< 40%` pairwise similarity.

## 3. Add an `educator` (Teacher & Course Author) Template

- **Goal**: Add `templates/educator/` focused on open courseware, syllabi, office hours, and student projects.
- **Acceptance**: Reuses existing components (`banner`, `identity`, `prose`, `publications`, `checklist`, `links`, `colophon`), passes full CI.

## 4. Add a Total SVG Footprint Guard Test

- **File**: `tests/catalog.test.js`
- **Goal**: Assert that every generated SVG stays well under 15 KB and that total catalog SVG weight does not regress unexpectedly (preventing accidental embedded raster data).
- **Acceptance**: Test fails cleanly if an oversized SVG is introduced.

## 5. Add 360px Mobile Viewport Audit Report

- **File**: `docs/audits/QUALITE.md`
- **Goal**: Inspect all 22 templates at 360px width (e.g., using `.design/projects/templates-audit/canvas.html` or `npm run web:serve`) and verify zero horizontal overflow on SVG banners and HTML tables.
- **Acceptance**: Reproducible table of observed behavior across all 22 templates.

## 6. Add New One-Click Presets to Live Studio Workbench

- **File**: `web/app.js`
- **Goal**: Add 3 diverse developer persona presets (e.g., Mobile Engineer, Audio DSP Hacker, Open-Source Maintainer) to the Studio Workbench quick-load bar.
- **Acceptance**: All presets render cleanly in both Light and Dark mode in `npm run web:serve`.

## 7. Expand `tech-badges` Vector Icons Set

- **File**: `lib/svg.js`
- **Goal**: Add clean, minimal vector glyphs for 5 popular languages/tools currently falling back to text-only badges (e.g., Zig, Elixir, Swift, Kotlin, Nix) with unit tests in `tests/render.test.js`.
- **Acceptance**: Valid XML, zero external URLs, passes `node --test tests/*.test.js`.

## 8. Document `SECTION_NON_AFFICHEE` and YAML Subset Errors

- **File**: `docs/architecture/ARCHITECTURE.md`
- **Goal**: Add minimal copy-pasteable YAML error examples so contributors understand exact error codes without reading `lib/yaml.js` or `lib/render.js`.
- **Acceptance**: Links pass `node tools/validate.js`.
