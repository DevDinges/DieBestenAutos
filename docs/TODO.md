# AutoDuel — Post-V1.0 To-Do List

Roadmap after V1.0: finish items below → generous re-check → Phase B (add cars `#16` → `100` via `/add-car`).
Use the `GEMINI.md` Pre-Execution Gate (assumptions / questions / plan) before starting each item.

---

## 1. Rework "Trims & Interior" (unlimited trim levels + 10-tier color system)
- [x] Support **2–12 trims** with a 10-step Iron → Gold-Cyan Flagship color progression (`tier-1`..`tier-10`, automotive tier names only, `Bronze/Silver/Gold/Diamond` preserved for 4-trim cars), horizontal scroll strip + `‹`/`›` arrows for 5+ trims, sticky first column on the comparison matrix, updated `_template.js` + `validate.ps1` + `/add-car` skill, and expanded all multi-trim roster cars (Pass A + Pass B).

## 2. Factory Paint Palette — all OEM colors
- [x] Expanded all 15 cars from 5 swatches to their full European OEM factory paint catalogs (`5` on FK2 Type-R, `8–12` on all other models) with exact OEM paint codes, hex values, and ambient studio glow, rendered in a horizontal scrollable slider with `‹`/`›` arrows, color counter (`1/N`), and flicker-free in-place swatch selection.

## 3. BUG — Kia Sportage 2.0 CRDi 136 hp: two torque numbers inflate "Acceleration & Top Speed"
- [x] Immediate scoring fix (Milestone 1): Aligned `kia-sportage-sl.js` (`2.0-crdi-136` and cross-car sprint/torque calibration in `audi-a3-8p`, `mazda-6-gh`, `toyota-avensis-t27`) so Kia `2.0-crdi-136` (`5.1` / `7.7`) no longer outscores CR-V `2.2-idtec` (`6.0` / `8.0`).
- [x] Full MT/AT split & dual-value validator check (Milestone 2): All 15 cars migrated to `sharedGearboxes` + `gearboxes[]` with single-variant torque/sprint/top-speed/fuel/towing specs and strict `validate.ps1` enforcement.

## 4. Gearbox selection (manual vs automatic) as its own selector
- [x] Symmetrical Compare Arena `[C1] [Engine] [Gearbox] [Swap Car]` + `#vehicle-stage` gearbox selector with `AUTOMATIC` (P-R-N-D) / `MANUAL` (H-pattern) icons, compact OEM 2-line cards, DRY `sharedGearboxes` + `gearboxes[]` schema, gearbox-specific `dossier` + `repairGuideExtra`, gearbox-aware In-Depth fuel calculator, and full 15-car (`121`-engine) rollout.

---

## V1.1 Polish, Fixes & Data Refinements

- [x] **1. Home — "Enthusiast-car showdown" subtitle:** Add small grey text below `"Enthusiast-car showdown"` reading `"Different categories and lots of fun"` (plus `de` / `ru` translations).
- [x] **2. Home — "Top 10 Rankings" subtitle:** Add small grey text below `"Top 10 Rankings"` reading `"Best engines, lowest fuel economy and more"` (plus `de` / `ru` translations).
- [x] **3. Home — "Car Suggestion" subtitle:** Add small grey text below `"Car Suggestion"` reading `"Personalized way to find your car"` (plus `de` / `ru` translations).
- [x] **4. Showroom — "Est. Used Market" price order:** Display `"Est. Used Market"` as lowest price to highest price.
- [x] **5. Showroom — "Name A-Z" sorting:** Fix A–Z sorting so `"308 GTi"` (Peugeot) and `"Civic Type-R"` (Honda) sort properly by full brand/model name instead of jumping ahead of Audi etc.
- [x] **6. Vehicle In-Depth — Factory Paint Palette label:** Rename `"Factory Paint Palette"` to `"Factory Paint Palette (under development)"` (plus `de` / `ru` translations).
- [x] **7. Vehicle In-Depth — "Overview & Verdict" layout swap:**
  - [x] Remove `"5-Pillar Telemetry Overview"` from `"Overview & Verdict"` and place `"Buyer Fit — Who Is This For?"` there instead.
  - [x] In the current `"Buyer Fit — Who Is This For?"` slot, add a text box with headline `"Verdict"` containing a 3–6 sentence verdict of the car (trilingual `en` / `de` / `ru` across cars).
- [x] **8. Vehicle In-Depth — "5-pillar rating" tab sizing:** Compact the `"5-pillar rating"` category tab so it doesn't stretch excessively across the tab box and use up too much space.
- [x] **9. Home — Everyday car copy update (`en` / `de` / `ru`):**
  - [x] EN: Change `"Adjust your priority weights to match what matters most and find the car that suits you best."` → `"Adjust your priority weights to match what matters most and find the everyday car that suits you best."`
  - [x] DE: Change `"Schicke zwei Autos ins direkte Duell über 5 Kategorien und 19 Einzelwertungen. Gewichte, was für dich zählt, und finde deinen persönlichen Sieger."` → `"Schicke zwei Alltagsautos ins direkte Duell über 5 Kategorien und 19 Einzelwertungen. Gewichte, was für dich zählt, und finde deinen persönlichen Favoriten."`
  - [x] RU: Translate accordingly.
- [x] **10. Engineering Dossier — "Common Repairs & Wear Guide" visibility:** Show the `"Common Repairs & Wear Guide"` box in `"Simple"` mode as well as `"Thorough"`.
- [x] **11. Roster `#x` numbering & dropdown order bug:** Investigate why `#x` numbers changed/became unsorted (e.g. dropdown showing `#06 CIVIC TYPE-R`, `#01`, `#02`, `#04`, `#05`, `#03` and Type-R shifting from `#03` to `#06`).
- [x] **12. Recalibrate Category 4 (`Running Costs & Value`) / reliability-cost balance:** Re-calculate and determine `Running Costs & Value` scoring so sporty cars with very reliable engines (e.g. K20C) aren't overly penalized by tyres/consumables relative to everyday cars with less reliable engines (e.g. Audi 1.8 TFSI).
- [x] **13. Peugeot 308 GTi (`peugeot-308-gti-t9`) typo & duplicate checks:**
  - [x] Fix typo `"19" Carbone19 forged alloys & bucket seats"`.
  - [x] Fix 3 duplicate entries between Simple and Thorough checks (points 1–3 in both): keep the Simple entries and replace the 3 duplicates in Thorough with three 308 GTi–specific checks.
- [x] **14. Trims & Interior — horizontal scrollbar styling:** Redesign the horizontal scrollbar in `"Trims & Interior"` away from Forza green to a less aggressive color (e.g. darker blue).
- [x] **15. Database-wide duplicate Simple vs. Thorough check audit:** Scan the entire car/engine database for semantically duplicate entries between Simple (`beforeYouBuy` / quick checks) and Thorough checks (e.g. CR-V tight circle turn / figure-eights AWD fluid groaning) and deduplicate/differentiate them. *(Higher effort)*
- [x] **16. "Real-World Fuel Economy & Range" — ranges across all cars:** Update all cars to display a fuel economy range rather than a single number (e.g. RAV4 currently `"8.3l/100km"` vs CR-V `"8.2-9.0l/100km"`), and use the median (middle) of the range for calculations and dependent functions.
- [x] **17. Shared-engine fuel score discrepancy (e.g. 1.4 TFSI Audi A3 8V vs. Golf VII 5G):** Both show `6.0 L/100km` and `50 L (~830 km)` in `Real-World Fuel Economy & Range`, yet A3 scores `8.2` vs Golf VII `7.6` with an identical 1:1 copied engineering dossier. Establish a clean fix (scoring alignment or dossier explanation of chassis/weight/aero/gearing differences) that also scales to future engine-shared vehicles (SEAT, Škoda, Cupra, etc.).
- [x] **18. Gearbox-level fuel efficiency & range consistency across all cars:** When comparing the same car + engine with different gearboxes (e.g. Honda Civic FK `1.8 i-VTEC` `6-MT` vs. `5-AT`), the `5-AT` consumes ~`0.7 L/100 km` more (`7.2–8.0` vs. `6.5–7.2 L/100 km`) yet currently scores higher in `Real-World Fuel Economy & Range` (`6.5` vs. `6.4`) and shows the same `~720 km` range. Audit all multi-gearbox engines across the roster so higher-consumption gearboxes always get proportionally lower `efficiencyFuel` scores and accurate tank/range figures.

---

## Deferred / Revisit Later
- [ ] **Dynamic Car Body Recoloring (Item 2a):** Deferred/scrapped for 2D studio photos (using plain OEM Factory Paint Palette + ambient studio glow).
- [ ] **Interior View (`≥ 2` pictures per car, Front/Rear):** Add an Interior gallery/toggle in `#vehicle-stage` (`assets/<id>-interior-front.webp`, `assets/<id>-interior-rear.webp` via `scripts/process-assets.ps1`) once interior photos are ready.

---

## Upcoming Roadmap & Homepage Modes
- [x] **Version 1.2: Top 10 Ranking** — Interactive leaderboard with 7 boards (`Overall` with live Priority Weights, `Best Engines`, `Lowest Fuel`, `Fastest 0–100`, `Biggest Boot`, `Best Towing`, `Best Under €10k`), Podium Top 3 + `#4–#10` rows, body/fuel/`Best per Model` filters, In-Depth click, and `+ Duel` quick-assign.
- [x] **Version 1.6: In-Depth Tutorial, Tab Reorder & Car Request Form** — 4-step In-Depth View spotlight tutorial, reordered 7-tab bar, German „Auto tauschen“ tutorial fix, and DSGVO-compliant Car Request modal + Cloudflare Worker.
- [x] **Version 1.6.1: Showroom Fuel Dots, Multi-Car Request & UI Polish** — Fuel-type indicator dots with hover tooltips on showroom cards, C2 orange showroom hover, 5px Forza-lime filter scrollbar, brand-prefixed `Peugeot 308 GTi` / `Honda Civic Type-R` / `VW Golf VII GTI / R` labels, Top 10 center `GEWICHTUNG` spotlight sync, German equalizer copy updates, and scrollable up-to-3-car Request a Vehicle modal with OEM tooltip.
- [ ] **Version 1.9: Car Suggestion** — Interactive personality / psychology test with 1–5 priority sliders (e.g., *"How important is reliability for you?"*) and cascading branching questions (e.g., *"Will you be towing stuff?"* → *"Yes, a lot"* / *"Maybe"* / *"No"* → *"How much and how heavy of stuff will you tow?"*) to match users to their ideal car within minutes.
- [ ] **Vehicle In-Depth — "Motor & Getriebe" ("Engine & Gearbox") Tab:** Add a dedicated `"Motor & Getriebe"` (`"Engine & Gearbox"`) tab in In-Depth View with deep details on the selected engine and gearbox: strengths & weaknesses, known factory risks, estimated durability in km (e.g., `400,000 km`), and more.
- [x] **Country & Continent Filters + In-Depth Origin Tags:** Add a clickable Country & Continent filter box in Autohaus and Top 10, add short country (`DE`, `FR`, `UK`, `USA`, etc.) and continent (`EU`, `NA`, etc.) tags/pills in In-Depth View for all cars, and test whether colored flags for country & continent look good.
- [ ] **Top 10 Instant-Load (Lightweight Ranking Index):** Pre-generate a compact `data/ranking-index.js` (~40 KB) in `scripts/build-manifest.ps1` so opening Top 10 on remote connections is instant instead of downloading all ~8.2 MB of full `data/cars/*.js` files on first click.
- [ ] **Dropdown Scrollbar Always-Visible Fix:** Investigate why the Forza-lime scrollbar in `ALLE LÄNDER`, `ALLE MARKEN`, and Top 10 `HERKUNFT` is still not always visible on the target browser/OS.
- [ ] **Homepage Split Vehicle Stages:** Rework the Homepage box to split into separate vehicle stages — one for used cars, one for new cars, and one for enthusiasts (per new box).
- [ ] **Used vs. New Car 5-Category Lists:** List the 5 categories on the used-car stage selection (right) and design a modified set of 5 categories for the new-car stage (left).
- [ ] **Enthusiast-Car Showdown:** Dedicated enthusiast/performance car duel mode (left racing-red homepage box).
- [x] **Homepage Marquee — Popularity Ordering:** Tweak the marquee so it uses the most popular cars from top to bottom, keeping odd-ranked cars on the left and even-ranked cars on the right to avoid duplications.

---

## Status
- **V1.8 Ready:** `29` everyday cars (`244` engines) + `5` enthusiast cars, mobile UX polish pass (`dvh`/safe-area, unified Top 10 cards, flush Duel sticky bar, collapsible paints, 2-line powertrain triggers, session `?` hint, Forza lime add button & tap-friendly `OEM` tooltip), passing `./validate.ps1` with exit `0` and `0` warnings.
