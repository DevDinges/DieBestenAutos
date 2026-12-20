# Die besten Autos Engineering Standards

## 1. Architecture & Zero-Build Invariants
- **Static Zero-Build Delivery:** The shipped site (`index.html`, `css/*.css`, `js/*.js`, `data/**`, `assets/**`) must run unchanged on **GitHub Pages** and by opening `index.html` directly via **`file://`**.
- **Classic `<script>` Globals Only:** No ES modules (`import`/`export`), no bundler, no runtime npm dependencies.
- **Dev-Only Tooling Isolation:** `package.json`, `node_modules/`, linter configs, and `tests/` are dev-only and never referenced by shipped HTML/JS/CSS.

---

## 2. Module Responsibilities & Load Order
Any file split or rename **must** update `index.html`, `validate.ps1` (`$cssModules` / `$appJsModules`), and this section in the same PR.

### CSS Load Order (`index.html`)
1. `css/tokens-base.css`, `css/topbar-hud.css`, `css/base-components.css`, `css/pillar-accordion.css` — `:root` & `html[data-theme="light"]` design tokens, typography, reset, footer, intro, topbar HUD, Forza badges, 5-pillar accordion.
2. `css/home-landing.css`, `css/home-catalog.css`, `css/home-cards.css`, `css/page-tour.css` — Homepage landing stage, marquee wings, Smash picker grid & controls, showcase cards, page tour spotlight.
3. `css/duel-arena.css`, `css/duel-clash.css`, `css/duel-console.css`, `css/duel-responsive.css` — Car viewports, traits, arcade VS clash, 3-column fused console, responsive breakpoints.
4. `css/popovers-hud.css`, `css/modal-dossier.css`, `css/modal-equalizer.css`, `css/modals-popovers.css` — Index class popover, lightbox, engineering dossier & buyer-fit modals, weight equalizer, car request modal.
5. `css/vehicle-hero.css`, `css/vehicle-tabs.css`, `css/vehicle-reliability-costs.css`, `css/vehicle-market-ratings.css`, `css/vehicle-trims-specs.css` — Single-car `#vehicle-stage` hero, paint switcher, 7-tab in-depth views, trims, specs & tuning table.
6. `css/top10-ranking.css`, `css/top10-list.css` — `#ranking-stage` podium cards, filter/budget bar, ranking table.
7. `css/mobile-shell.css`, `css/mobile-views.css` — Mobile & tablet (`<= 1080px` / `<= 768px`) scroll unlock, bottom tab bar, utility & touch bottom sheets, floating duel dock, 50/50 split duel hero, compact vehicle turntable, and narrow-screen Top 10 / Autohaus rules.
*(Standalone legal pages `impressum.html` / `datenschutz.html` load `css/tokens-base.css` + `css/legal-pages.css`; generated static SEO pages `autos/`, `autos/<id>/`, `top-10/` load `css/tokens-base.css` + `css/seo-pages.css`.)*

### JS Load Order (`index.html`)
1. `data/manifest.js` & `data/enthusiast-manifest.js` — Auto-generated lightweight `CAR_ROSTER` stubs, legacy ID maps, angle/date metadata.
2. `js/i18n-en.js`, `js/i18n-de.js`, `js/i18n-ru.js` — `UI_TRANSLATIONS`, `REPAIR_GUIDE_I18N`, `VEHICLE_TABS_I18N` (`en` / `de` / `ru`).
3. `js/schema-pillars.js` & `js/schema-enthusiast.js` — Canonical pillar weights (`STAT_PILLARS`, `ENTHUSIAST_STAT_PILLARS`), spec row schemas, `SHARED_BUYER_FIT_CARDS`, `CAR_TYPE_ORDER`.
4. `js/schema-specs.js`, `js/schema-dossier-presets.js`, `js/schema-dossier-presets-ext.js`, `js/schema-glossary.js` — `SPEC_TOKENS`, `DOSSIER_TECH_LABELS`, `SPEC_DOSSIER_PRESETS`, `SPEC_ROW_HINTS`, `SPEC_VALUE_GLOSSARY`.
5. `js/state-hydration.js` & `js/scoring-and-format.js` — App state, lazy car/engine hydration, weighted pillar & Forza Index scoring, comparison helpers, price/depreciation math.
6. `js/home-landing.js`, `js/home-catalog.js` & `js/page-tour.js` — Home landing & marquee, Smash picker grid, search/filter/sort, page tour spotlight.
7. `js/duel-dossier-data.js`, `js/duel-arena.js`, `js/duel-dossier-modal.js` — Dossier & shared depreciation/buyer-fit builders, 3-column fused console, dossier modal & 4-way arrow-key navigation.
8. `js/vehicle-hero.js`, `js/vehicle-specs-trims.js`, `js/vehicle-tabs.js` — Single-car `#vehicle-stage` hero, angle orbit, paint swatches, specs/trims/tuning & 7-tab in-depth views.
9. `js/top10-data.js` & `js/top10-ranking.js` — `#ranking-stage` board collection, budget/fuel filters, podium & list rendering.
10. `js/hud-popovers.js`, `js/mobile-ux.js` & `js/app.js` — Tooltips, HUD popovers, weight equalizer, car-request modal, mobile/tablet shell & touch sheets, view/URL routing, `initAutoDuel` boot.

---

## 3. Naming & Labeling Conventions
- **JS:** `camelCase` functions and variables; `UPPER_SNAKE_CASE` schema/config constants.
- **DOM & CSS:** `kebab-case` IDs, classes, and filenames (`<brand>-<model>-<chassis>` for car IDs).
- **Contender Labels:** Always **`C1`** / **`C2`** (never `P1` / `P2` in UI copy).
- **Score Ties:** Always **`~`**; Opponent headers: `Opp` / `Geg.` / `Соп.`.

---

## 4. CSS Variable & Theme Discipline
- All colors, surfaces, borders, accents, and fonts must use CSS custom properties defined in `:root` / `html[data-theme="light"]` inside `css/tokens-base.css` (e.g., `--font-display`, `--control-bg`, `--text-main`, `--panel-border`, `--p1-accent`, `--p2-accent`).
- Never invent unanchored aliases (`--font-heading`, `--bg-panel`, `--text-primary`).
- Every UI change must preserve both `dark` and `light` themes.

---

## 5. Trilingual (`en` / `de` / `ru`) i18n Rules
- Every UI string, tooltip, badge, trait, and dossier must be translated into `en`, `de`, and `ru`.
- **Mandatory German terminology:** `Kofferraum` (never `Boot`), `Sportfahrwerk` (never `Track`, and never leak `Sportfahrwerk` into English), `Steuer & Versicherung` (never `Typ`), `Reihenvierzylinder` (never `Inline-4`), `Sauger` (never `NA`), `hochklappbare Sitze` (never `Magic Seats`), `Kompaktwagen` (never `Kompakten`).
- **Universal insurance phrasing:** Never use country-specific acronyms (`KH/TK/VK`).

---

## 6. Automated Quality Targets & Gate
All targets are enforced automatically by `npm run check` (`lint:js`, `lint:css`, `format:check`, `dup`, `test`, `validate`):

| Metric | Threshold | Scope |
| :--- | :--- | :--- |
| ESLint | **0 errors** | `js/*.js`, `tests/**` |
| Function length | **≤ 80 lines** (excl. blanks/comments) | `js/*.js` |
| Cyclomatic complexity | **≤ 15** | `js/*.js` |
| File length | **≤ ~1,000 lines** | `js/*.js`, `css/*.css` |
| Stylelint | **0 errors** (`stylelint-config-standard`) | `css/*.css` |
| Prettier | **0 formatting diffs** | `js/*.js`, `css/*.css`, `tests/**` |
| Duplication (`jscpd`) | **0 clones > 10 lines** (`minLines: 11`) | `js/`, `css/` |
| `validate.ps1` | **Exit 0** | Schema, assets, manifest parity, load order |

**Exemptions:** `data/cars/*.js`, `data/enthusiast-cars/*.js`, `data/engines/*.js`, and auto-generated `data/*manifest.js` are exempt from ESLint/Prettier/size/duplication limits and governed by `validate.ps1`.
