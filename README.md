# Die besten Autos — Head-to-Head Car Comparison

**[Launch Live Demo](https://diebestenautos.de/)**

An interactive head-to-head vehicle comparison and used-car ownership web application built with zero-build vanilla HTML, CSS, and JavaScript.  
Its purpose is to give the user a quick, intuitive and reliable comparison of two cars (or the same car with a different engine) in a versus/duel design style, covering all interesting categories in a simple five-pillar system with further sub-categories for thorough details. The new "In-Depth Look" provides a detailed single-car outlook on the chosen vehicle with technical specs, trims, OEM paints, institutional data from TÜV, ADAC, WhatCar and more.
---

## Core Features

- **Showroom Contender Grid:** Instant search across make, model, engine code, gearbox type (`Automatic` / `Manual` / `DSG` / `e-CVT`), HP/price/year ranges, and powertrain attributes, paired with body-type filter pills, sort modes, lineup-average (`Ø`) index badges, and quick `C1`/`C2` lock-in or single-car `Inspect`.
- **3-Column Fused Compare Arena:** Side-by-side contender viewports (`Car 1` | `Fused Center Console` | `Car 2`) with dedicated Engine and `Manual` / `Automatic` Gearbox selectors covering `5` pillars, `19` sub-ratings, and `40` technical spec rows — including same-model engine duels.
- **Priority Equalizer & Weighted Pillars (`0.25×`–`2.0×`):** Intra-pillar weights reflect real ownership stakes (e.g., Engine `45%` & Gearbox `25%` inside Reliability; Maintenance/Repair `35%` & Fuel `30%` inside Running Costs), while interactive pillar sliders dynamically recalculate the exact `1×` weighted 5-pillar average (`0.0–10.0`) and `F` to `S+` index classes.
- **Single-Car Vehicle Stage:** 5-angle interactive turntable (`Front`, `Front-Side`, `Side`, `Side-Rear`, `Rear`), `5–12` OEM factory paint slider, Engine & Gearbox selectors (`219` engines across `27` models), and a **7-Tab In-Depth Ownership Dossier** (`Overview & Verdict`, `5-Pillar Rating`, `Technical Specs`, `Trims & Interior`, `Reliability & Issues`, `Running Costs`, `Market & Pricing`).
- **Engineering Dossiers & Market Curves (`€`):** 4-way keyboard-navigable datasheets (`↑`/`↓` across 19 sub-ratings, `←`/`→` switching `C1`/`C2`), `Before You Buy` checklists, `0–250,000 km` service roadmaps, `routine`/`critical` repair guides, Buyer Fit cards, and interactive MSRP-to-used depreciation curves.
- **Trilingual & Dual Studio Themes:** Seamless switching across **English (`EN`)**, **German (`DE`)**, and **Russian (`RU`)**, styled in `Dark` and `Light` themes with fluid `clamp(...)` viewport scaling.

---

## Architecture & Lazy Data Hydration

Die besten Autos runs as a **zero-build static bundle** with strict separation between application logic and vehicle data:

```mermaid
flowchart LR
  HTML["index.html"] --> CSS["23 CSS Modules (css/*.css)"]
  HTML --> MANIFEST["data/manifest.js (CAR_ROSTER Stubs)"]
  MANIFEST --> JS["23 JS Modules (js/*.js)"]
  JS -->|On-demand script load| CAR["data/cars/<id>.js -> registerAutoDuelVehicle(...)"]
  CAR --> WEBP["5-Angle Studio WebPs & Thumbs (assets/*.webp)"]
```

- **Modular Runtime:** `index.html` loads `23` modular CSS stylesheets (`css/*.css`, plus `css/legal-pages.css` for legal pages), auto-generated catalog stubs (`data/manifest.js`, `data/enthusiast-manifest.js`), and `23` ordered `js/*.js` modules (`i18n-*.js`, `schema-*.js`, `state-hydration.js`, `scoring-and-format.js`, `home-catalog.js`, `page-tour.js`, `duel-*.js`, `vehicle-*.js`, `top10-*.js`, `hud-popovers.js`, `app.js`). See [`STANDARDS.md`](./STANDARDS.md) for module boundaries.
- **On-Demand Vehicle Hydration:** Full per-car specs, OEM paints, and 7-tab `inDepth` dossiers live in self-contained `data/cars/<id>.js` files and hydrate lazily when a vehicle is selected or inspected.
- **DRY Schema & Asset Factory:**
  - `data/cars/_template.js` + `.agents/skills/add-car/SKILL.md` standardize vehicle authoring around shared `SPEC_TOKENS`, `SPEC_DOSSIER_PRESETS`, `DOSSIER_TECH_LABELS`, and `SHARED_BUYER_FIT_CARDS`.
  - `scripts/process-assets.ps1` converts studio renders into `1376×768` WebP angle sets and `600px` WebP thumbnails (`RIFF/WEBP`).
  - `scripts/build-manifest.ps1` deterministically regenerates `data/manifest.js` (`SHA-256` content hash) and supports `-NextSlot` & `-Check`.
  - `validate.ps1` + `.github/workflows/validate.yml` enforce delimiter balance, Node `--check` JS syntax, load order, zero symbol collisions, full v2 car/engine schema (`40` specs, `19` sub-stats, `@tokens`, `BuyerFit`), valid WebP headers, manifest parity, and translation hygiene on every push and PR.

---

## Working with AI Agents (`AGENTS.md` & `GEMINI.md`)

- **[`AGENTS.md`](./AGENTS.md) — Project Invariants & Schema:** Locks down the zero-build static architecture, `C1`/`C2` labels, `Dark`/`Light` CSS-token themes, `EN`/`DE`/`RU` translation rules, DRY dossier/buyer-fit schema, `19` required `subStats`, and `5`-angle WebP + thumbnail layout.
- **[`GEMINI.md`](./GEMINI.md) — Execution Protocol & Tooling:** Enforces a structured Pre-Execution Gate before multi-file edits, DRY shared-base / delta-override authoring, `/add-car` onboarding, and full verification via `./validate.ps1`.

---

## Included Vehicle Roster (29 Models • 244 Engines • 145 Studio WebPs + 29 Thumbs)

| # | Model | Body Type | Powertrains Covered |
| :--- | :--- | :--- | :--- |
| **01** | **2012–2019 Toyota Auris (E180)** | Hatchback | `1.33 Dual VVT-i`, `1.2 Turbo`, `1.6 Valvematic`, `1.8 Hybrid`, `1.4 / 1.6 / 2.0 D-4D` |
| **02** | **2011–2017 Honda Civic (FK)** | Hatchback | `1.4 i-VTEC`, `1.8 i-VTEC`, `1.6 i-DTEC`, `2.2 i-DTEC` |
| **03** | **2015–2017 Honda Civic Type R (FK2)** | Hot-Hatch | `2.0 VTEC Turbo (310 HP)` |
| **04** | **2015–2020 Peugeot 308 GTi (T9)** | Hot-Hatch | `1.6 THP GTi (263 HP)` |
| **05** | **2007–2014 Ford Mondeo (BA7)** | Sedan | `1.6 / 2.0 / 2.3 Duratec`, `1.6 / 2.0 EcoBoost`, `2.5T`, `1.6 / 1.8 / 2.0 / 2.2 TDCi` |
| **06** | **2006–2012 Honda CR-V (RE)** | SUV | `2.0 i-VTEC`, `2.4 i-VTEC`, `2.2 i-CTDI`, `2.2 i-DTEC` |
| **07** | **2008–2015 Honda Accord (CU)** | Sedan | `2.0 i-VTEC`, `2.4 i-VTEC`, `2.2 i-DTEC` |
| **08** | **2008–2015 Honda Jazz (GE)** | Subcompact | `1.2 i-VTEC`, `1.3 i-VTEC`, `1.3 IMA Hybrid` |
| **09** | **2007–2015 Mercedes-Benz C-Class (W204)** | Sedan | `C 180–350 Kompressor/CGI/V6`, `C 180–350 CDI` |
| **10** | **2006–2013 Toyota RAV4 (XA30)** | SUV | `2.0 VVT-i`, `2.0 Valvematic`, `2.2 D-4D`, `2.2 D-CAT` |
| **11** | **2010–2015 Kia Sportage (SL)** | SUV | `1.6 GDI`, `2.0 CVVT`, `2.0 GDI`, `1.7 CRDi`, `2.0 CRDi (136/184 HP)` |
| **12** | **2008–2012 Mazda 6 (GH)** | Sedan | `1.8 / 2.0 / 2.5 MZR`, `2.0 MZR-DISI`, `2.0 / 2.2 MZR-CD` |
| **13** | **2008–2018 Toyota Avensis (T27)** | Sedan | `1.6 / 1.8 / 2.0 Valvematic`, `1.6 / 2.0 / 2.2 D-4D`, `2.2 D-CAT` |
| **14** | **2003–2013 Audi A3 Sportback (8P)** | Hatchback | `1.2–2.0 TFSI / FSI`, `1.6 / 1.9 / 2.0 TDI (PD & CR)` |
| **15** | **2012–2020 Audi A3 Sportback (8V)** | Hatchback | `1.0–2.0 TFSI`, `g-tron`, `e-tron PHEV`, `1.6 / 2.0 TDI` |
| **16** | **2012–2020 Volkswagen Golf VII (5G)** | Hatchback | `1.0–1.8 TSI / ACT / EVO`, `1.4 / 1.5 TGI CNG`, `1.6 / 2.0 TDI` |
| **17** | **2013–2020 Volkswagen Golf VII GTI / R (Mk7/7.5)** | Hot-Hatch | `GTI / Performance / Clubsport / TCR / Clubsport S`, `Golf R / R360S`, `GTD`, `GTE PHEV` |
| **18** | **2020–2026 Škoda Octavia IV Combi (NX)** | Sedan / Wagon | `1.0 / 1.5 / 2.0 TSI (4x4)`, `1.4 TSI iV PHEV`, `2.0 TDI (115/150 HP)` |
| **19** | **2023–2026 Škoda Superb IV Combi (3Y)** | Sedan / Wagon | `1.5 TSI mHEV`, `1.5 TSI iV PHEV (204/272 HP)`, `2.0 TSI (4x4)`, `2.0 TDI (4x4)` |
| **20** | **2020–2026 Cupra Leon Sportstourer (KL)** | Sedan / Wagon | `1.5 eTSI`, `1.4 / 1.5 e-Hybrid PHEV`, `2.0 TSI / 4Drive`, `2.0 TDI` |
| **21** | **2015–2026 Mazda MX-5 (ND)** | Roadster | `1.5 SKYACTIV-G (131/132 HP)`, `2.0 SKYACTIV-G (160/184 HP)` |
| **22** | **2013–2023 Mazda 6 Wagon (GJ/GL)** | Sedan / Wagon | `2.0 SKYACTIV-G (145/165 HP)`, `2.5 SKYACTIV-G (192 HP)`, `2.2 SKYACTIV-D (150/175 HP)` |
| **23** | **2012–2018 Kia Cee’d (JD)** | Hatchback | `1.4 CVVT`, `1.0 T-GDI (100/120 HP)`, `1.6 GDI`, `1.4 CRDi`, `1.6 CRDi (110/128/136 HP)` |
| **24** | **2016–2024 Renault Mégane IV (BFB)** | Hatchback | `1.6 SCe`, `1.2 TCe`, `1.3 TCe (115/140/160 HP)`, `1.6 TCe 205 GT`, `1.6 E-Tech PHEV`, `1.5 dCi / Blue dCi`, `1.6 dCi (130/165 GT)` |
| **25** | **2012–2020 SEAT Leon III (5F)** | Hatchback | `1.0 TSI`, `1.2 TSI`, `1.4 TSI / ACT`, `1.5 TSI EVO`, `1.8 / 2.0 TSI FR`, `1.4 / 1.5 TGI CNG`, `1.6 TDI`, `2.0 TDI (150/184 HP)` |
| **26** | **2001–2008 Honda Jazz (GD)** | Subcompact | `1.2 i-DSI (78 HP)`, `1.4 i-DSI (83 HP, 5-MT / CVT-7)` |
| **27** | **2016–2018 Ford Focus RS (Mk3)** | Hot-Hatch | `2.3 EcoBoost (350 HP, AWD, 6-MT)` |
| **28** | **2005–2011 BMW 3 Series (E90)** | Sedan | `316i–335i (N43/N46/N52/N53/N54/N55)`, `316d–335d (M47/N47/M57/N57)` |
| **29** | **2007–2013 BMW M3 (E92)** | Coupé | `4.0 V8 S65 (420 HP, 7-DKG / 6-MT)`, `4.4 V8 GTS (450 HP, 7-DKG)` |

---

## Running & Validating Locally

No build step or package manager required — open `index.html` directly in any modern browser or serve the folder with any static HTTP server.

For local development and CI quality checks (dev-only tooling, not shipped to the site): `npm ci && npm run check` runs ESLint, Stylelint, Prettier, `jscpd`, unit tests, Playwright E2E smoke tests (`http://` + `file://`), and `validate.ps1`.

---

## Changelog

* **v1.7.3 (18.12.2026):** Added **2005–2011 BMW 3 Series (E90)** (`#28`, full 23-engine European lineup from `316i`/`316d` to `335i`/`335d`) and **2007–2013 BMW M3 (E92)** in both Everyday Mode (`#29`, Coupé filter) and Enthusiast Mode (`#05`, `S65B40` 420 HP & `S65B44 GTS` 450 HP); centralized showroom rankings in `data/popularity.json`; fixed warning badges leaking into Reliability `+ Pluspunkte`; deduplicated `M-DKG` & `ZF 6HP` routine service items; refined E90 LCI verdict copy; and rebuilt 29-car static SEO pages + 32-URL `sitemap.xml`.
* **v1.7.2 (18.12.2026):** Major Google Search / SEO & preview upgrade — pure-vector `DBA` favicon suite (`favicon.svg`, `favicon.ico`, `48/96/192/512` PNGs, `apple-touch-icon.png`, `site.webmanifest`), `WebSite`/`Organization`/`WebApplication` JSON-LD, non-truncated German `<title>` & `<meta name="description">`, static German hero fallback copy, refreshed `og-preview.jpg`, URL hash deep-link routing (`#showroom`, `#top10`, `#vehicle/<id>`, `#duel/<id>`, `#compare/<c1>+<c2>`), auto-generated styled static pages (`/autos/`, 27 car dossiers, `/top-10/`) with 30-URL `sitemap.xml`, slim footer discovery links (`Alle Autos` · `Top 10`), and popularity-ordered homepage marquee.
* **v1.7.1 (18.12.2026):** Added **2016–2018 Ford Focus RS (Mk3 / DYB)** in both Everyday Mode (`#27`) and Enthusiast Mode (`#04`) — Nitrous Blue Metallic (`B4`), `2.3L EcoBoost • 350 HP` (`6-MT MMT6`, active torque-vectoring AWD), 5-stage Enthusiast tuning ladder (`Stock 350 HP` → `Stage 4 550 HP`), 6 OEM paints, and 3 EU trims incl. 2018 Blue & Black / Red Edition (Quaife LSD).
* **v1.7 (17.12.2026):** Added **2001–2008 Honda Jazz (GD)** (2004–2008 Facelift ES 5-door, Sirius Blue Metallic `B-528M`, 2 i-DSI engines, `5-MT` & `CVT-7` gearboxes, 8 OEM paints, 4 EU trims).
* **v1.6.6 (13.12.2026):** Added **2012–2020 SEAT Leon III (5F)** (2017–2020 Facelift Xcellence 5-door, Nevada White Metallic `2Y / LS9R`, 19 non-Cupra engines 100% backed by `data/engines/vag-*.js`, 8 OEM gearboxes, 9 OEM paints, 5 EU trims), extracted 5 more shared MQB VAG engines (`vag-1.2-tsi-86`, `vag-1.5-tsi-130`, `vag-1.6-tdi-90`, `vag-1.8-tsi-180`, `vag-2.0-tsi-190-gen3b`), and tightened `/add-car` prompt-first handoff.
* **v1.6.5 (13.12.2026):** Added **2016–2024 Renault Mégane IV (BFB)** (2020 Phase 2 Facelift Intens/Techno 5-door, Cosmos Blue `RPR`, 11 non-R.S. engines incl. GT 4Control & E-Tech PHEV, 7 OEM gearboxes, 9 OEM paints, 6 EU trims) and diacritic/apostrophe-insensitive Showroom search (`megane`, `skoda`, `ceed`).
* **v1.6.4 (13.12.2026):** Added **2012–2018 Kia Cee’d (JD)** (2015 Facelift Spirit 5-door, Casa White `WD`, 8 non-GT engines, 5 OEM gearboxes including `6-DCT`/`6-AT`/`7-DCT`, 9 OEM paints, 6 EU trims) and extracted shared `hmg-1.6-gdi-135` engine (`1.6L GDI G4FD`).
* **v1.6.3 (12.12.2026):** Added **2013–2023 Mazda 6 Wagon (GJ/GL)** (2015–2017 First Facelift, Soul Red Metallic, 5 engines, 6-MT/6-AT, 8 OEM paints, 4 EU trims) and verified clean CI quality gate (`0` `jscpd` clones).
* **v1.6.2 (06.12.2026):** Codebase maintainability overhaul — split oversized JS/CSS files into focused modules (`23 JS`, `24 CSS`), refactored functions (`≤ 80` lines, complexity `≤ 15`), eliminated JS/CSS duplication (`0` `jscpd` clones), and added ESLint, Stylelint, Prettier, unit tests, and Playwright E2E smoke tests (`npm run check`).
* **v1.6.1 (05.12.2026):** Showroom card fuel-type indicator dots, multi-car support in the Car Request modal, and UI polish.
* **v1.6 (05.12.2026):** Interactive Car Request modal backed by a Cloudflare Worker for direct community vehicle submissions.
* **v1.5 (04.12.2026):** Homepage rework, Popularity sort, Priority Equalizer presets, interactive guided tutorials (Showroom, Top 10 & Duel), overhauled Pro/Con cards, 100% WebP showroom coverage, engine search & translation fixes, and 4 new vehicles: **Škoda Octavia IV Combi (NX)**, **Škoda Superb IV Combi (3Y)**, **Cupra Leon Sportstourer (KL)**, and **Mazda MX-5 (ND)** (`Roadster` class).
* **v1.4 (02.12.2026):** Added **VW Golf VII GTI / R (Mk7/7.5)** (incl. GTD, GTE, Clubsport, TCR & R360S) and reworked the Index-Class color palette.
* **v1.3 (02.12.2026):** Official `autoduel.de` domain launch with DSGVO-compliant Privacy Policy (`datenschutz.html`) and Impressum (`impressum.html`).
* **v1.2 (01.12.2026):** New **Top 10 Ranking** stage, expanded 10-tier Index Classes (`LR`–`F`), hybrid Max Price filter, category score calibration, In-Depth layout refinement, and Homepage polish.
* **v1.1 (27.11.2026):** Added **VW Golf VII (5G)** with shared VAG engine library (`data/engines/`), expanded multi-engine combinations, color refinements, and manifest builder fix.
* **v1.0 (26.11.2026):** **Release: 1.0:** Modular zero-build CSS/JS split, per-car lazy hydration + manifest pipeline, complete 15-car / 121-engine / 192-gearbox-pairing 7-tab Vehicle Stage, dedicated Manual/Automatic gearbox selector, trim 10-tier palette + sticky comparison matrix, expanded OEM paint slider, WebP studio asset pipeline, pure 1× weighted scoring, and hardened `/add-car` + GitHub Actions CI validation.
* **v0.7 (25.11.2026):** Pre-release to V1.0: 7-Tab In-Depth Look, trims and equipment matrix, yearly cost calculation with updated value curve 
* **v0.6 (22.11.2026):** Integration of design-overhaul branch: Single-car Vehicle Stage, Additions to Showroom, Value Graph
* **v0.5 (19.11.2026):** Major Overhaul of the Duel-Site, merging of stat-boxes, info-dossier 2.0 
* **v0.4 (17.11.2026):** New Homepage, animated background marquee, various new animations, 'Buyer Fit' for quick personalized guidance, extended "i"-dossier for all categories 
* **v0.3 (15.11.2026):** Interactive Priority Equalizer sliders, high-mileage repair roadmaps (`0–250,000 km`), `Before You Buy` checklists, and expanded vehicle roster.
* **v0.2 (14.11.2026):** Comprehensive homepage redesign, Smash-style contender selection grid, and additional models.
* **v0.1 (13.11.2026):** Initial release and GitHub Pages deployment.
