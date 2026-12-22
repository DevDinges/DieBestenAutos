---
name: add-car
description: >-
  Deterministic single-prompt AutoDuel vehicle onboarding workflow (slot
  discovery, WebP 5-angle + thumb processing, DRY schema authoring from
  _template.js, manifest rebuild, and validate.ps1 v2 verification). Trigger
  this skill when the user invokes /add-car or asks to add a new car/vehicle
  to AutoDuel.
---

# Add Car (`/add-car`)

Onboard a new vehicle into AutoDuel's zero-build modular architecture (`15 -> 100+` cars) in one clean, deterministic flow without editing `index.html`, `css/*.css`, or `js/*.js`.

---

## Step 1 — Discover Next Slot & Schema Dictionary (Token-Lean)

Never read existing `data/cars/*.js` files just to find numbering or schema structure. Instead:

1. Run slot discovery:
   ```powershell
   powershell -ExecutionPolicy Bypass -File ./scripts/build-manifest.ps1 -NextSlot
   # For Enthusiast-Car Showdown (--enthusiast):
   powershell -ExecutionPolicy Bypass -File ./scripts/build-manifest.ps1 -NextSlot -Mode enthusiast
   ```
   Use the printed next zero-padded `number` and `gridOrder`.
2. Read [data/cars/_template.js](../../data/cars/_template.js) (or [data/enthusiast-cars/_template.js](../../data/enthusiast-cars/_template.js) for `--enthusiast`) as the canonical structural skeleton.
3. Read only the shared constant tables (`STAT_PILLARS` / `ENTHUSIAST_STAT_PILLARS`, `SUB_STAT_SPEC_ROWS` / `ENTHUSIAST_SPEC_ROWS`, `SPEC_TOKENS`, `DOSSIER_TECH_LABELS`, `SPEC_DOSSIER_PRESETS`, `SHARED_BUYER_FIT_CARDS`) in [js/i18n-schema.js](../../js/i18n-schema.js) so every `@token`, `@preset`, tech key `k`, and Buyer Fit card key reuses the single source of truth. For `--enthusiast`, author all 18 Enthusiast `subStats`, `tuningStages[]` (`stock` through realistic `stage4` with `hp`, `nm`, `sprint0100`, `sprint100200`, `quarterMile`, `estCost`, `riskTier`, `mods`, `notes`), `trackAndTuningNotes[]`, and `repairGuide` (no 0–250k km commuter roadmap).
4. **List `data/engines/*.js` before authoring any engine.** If an engine you are adding (same engine code, output and tune) already exists there, do NOT write it again: set `engineRef: '<ref>'` on the engine entry and author only the car-owned values. If the engine is already used by another car file but is not yet in `data/engines/`, create the shared engine file first (see Step 4) and switch the existing car to `engineRef` too.

---

## Step 2 — Enforce `GEMINI.md` Pre-Execution Gate (When Needed)

Confirm or clarify these inputs before writing files if anything is missing or ambiguous:
- **ID & Slot:** `<brand>-<model>-<chassis>` slug (lowercase, never `-YYYY` year suffix), body `carType` (`subcompact | hatchback | hot-hatch | sedan | suv`), European production span (`YYYY-YYYY BRAND`), and `drivetrain` (`FWD | RWD | AWD`).
- **Engine & Gearbox Lineup:** Specific European market engines, `fuelType` (`petrol | diesel | hybrid`), `hp`, `MM/YYYY–MM/YYYY` production dates, `defaultEngineId`, European `sharedGearboxes` + `gearboxes[]` (`category: 'manual' | 'automatic'`, 2-line OEM `subLabel` = `OEM Code · Architecture` with no fluff or service-interval tails, single-variant `specOverrides` without `MT/AT` dual strings), approximate original MSRP & used market values (`€`), and all authentic OEM factory paint colors (`>= 5`; `7+` triggers the horizontal slider; mark exactly one entry with `isDefault: true` matching the default `frontSide` showroom image color).
- **Popularity Rank (`data/popularity.json`):** Auto-estimate the vehicle's realistic German search & click popularity slot inside `data/popularity.json` (`standard[]` and, if `--enthusiast`, `enthusiast[]`) and state the proposed rank in the Pre-Execution Gate so the user can adjust it.
- **5-Angle Source Renders:** Check readiness with `powershell -ExecutionPolicy Bypass -File ./scripts/process-assets.ps1 -CarId <id> -CheckOnly` (looks up `<id>.{png,jpg,jpeg,webp}`, `<id>-front.*`, `<id>-side.*`, `<id>-side-rear.*`, `<id>-rear.*` in `assets/raw/` or `assets/`, plus already-valid WebPs in `assets/`, requiring each file to be `> 1 KB`).

*(If the user already provided unambiguous specs + images are staged, execute immediately; otherwise output the compact Gate block and wait for go-ahead.)*

---

## Step 2.5 — Strict Two-Phase Handoff: Google Flow Prompts FIRST, Data Work SECOND

Before Phase 1, run the read-only `5/5` readiness check:

```powershell
powershell -ExecutionPolicy Bypass -File ./scripts/process-assets.ps1 -CarId <id> -CheckOnly
```

- **If it exits `0` (`READY (5/5)`):** Skip Phase 1 (do not emit Google Flow prompts) and run data authoring → `calibrate-scores.ps1 -Apply` → `build-manifest.ps1` → `process-assets.ps1 -CarId <id>` → `validate.ps1` end-to-end without pausing.
- **If it exits non-zero (`< 5/5`):** Strictly enforce **Phase 1 → Phase 2** in order:

### Phase 1 — Emit the 5 Standalone Prompts FIRST (Visible User Message, Before Any File Edits)
1. **Trigger immediately** once `<id>`, facelift/trim, body style, and OEM factory paint color are confirmed (right away if unambiguous, or immediately after Step 2 Gate / `/grill-me` answers).
2. **Send a visible chat message to the user BEFORE calling any file-authoring tools (`write_file` / `edit_file`) or manifest/calibration scripts**, containing:
   - A concise **Google Flow Quick Tutorial** (16:9 widescreen, zero reference chaining, modern concrete-and-glass AutoDuel showroom aesthetic, white clean European license plates, **front facing RIGHT** on Shots 1, 3, and 4).
   - The exact `assets/raw/` save filenames:
     - `assets/raw/<id>.png` *(Shot 1 — Front-Side 3/4 facing right)*
     - `assets/raw/<id>-front.png` *(Shot 2 — Straight-On Front)*
     - `assets/raw/<id>-side.png` *(Shot 3 — Pure Side Profile facing right)*
     - `assets/raw/<id>-side-rear.png` *(Shot 4 — Rear-Side 3/4 facing right)*
     - `assets/raw/<id>-rear.png` *(Shot 5 — Straight-On Rear)*
   - All **5 standalone copy-paste prompts** tailored to the exact vehicle, facelift/trim, body configuration, and OEM factory color.
3. **Hard rule:** Never defer the 5 prompts to the final completion summary, never run silent tool-only authoring turns before the user has visibly received the prompts, and never leave the prompts only inside internal thoughts or plan handoffs. When planning and execution are split, emit the tutorial + 5 prompts as the **very first visible chat message** before creating `data/cars/<id>.js` (and do not repeat the prompts at the end unless asked).

### Phase 2 — Start the Vehicle Data Work Immediately After
Once the Phase 1 message has been visibly sent to the user (without waiting for the user to finish generating the images), proceed immediately to:
1. Author `data/cars/<id>.js` (plus any new/updated shared `data/engines/<ref>.js` and `data/enthusiast-cars/<id>.js` if requested).
2. Run `calibrate-scores.ps1 -Apply` and `build-manifest.ps1`.
3. Run the read-only `5/5` readiness check again:
   ```powershell
   powershell -ExecutionPolicy Bypass -File ./scripts/process-assets.ps1 -CarId <id> -CheckOnly
   ```
   - **If exit code is `0` (`5/5` present):** Do **not** pause — continue automatically into Step 3 (`process-assets.ps1 -CarId <id>`), Step 5 (`validate.ps1`), and completion.
   - **If exit code is non-zero (`< 5/5`, even `4/5`):** Pause immediately, report the exact `X/5` count and list the exact missing `assets/raw/<id>*.png` filename(s) reported by `-CheckOnly`, and wait for the user's command to continue before running `process-assets.ps1 -CarId <id>`, final `validate.ps1`, and doc/version bumps.

---

## Step 3 — Process 5 Showroom WebPs + Thumbnail

Generate standardized `1376×768` WebP renders (`q=0.88`) and the `600px` card thumbnail (`q=0.82`) with zero manual renaming:

```powershell
powershell -ExecutionPolicy Bypass -File ./scripts/process-assets.ps1 -CarId <id>
```

- Use `-CheckOnly` as the read-only `5/5` pre-flight check (`process-assets.ps1 -CarId <id> -CheckOnly`) called in Step 2.5; it exits `0` only when all `5` angles (`> 1 KB` each) are present and exits `1` printing exact missing `assets/raw/<id>*.png` filenames otherwise.
- Verifies all `5` angles (`assets/<id>.webp`, `-front.webp`, `-side.webp`, `-side-rear.webp`, `-rear.webp`) plus `assets/thumbs/<id>.webp` with valid `RIFF....WEBP` headers.
- Always generate `frontSide`, `side`, and `sideRear` with the **front of the car facing RIGHT** so `GOLF`/model badges and number plates read forward natively (never rely on `mirroredAngles` for generated renders). Set `mirroredAngles` or `imageFacing: 'left'` only for genuine legacy exceptions.

---

## Step 4 — Author `data/cars/<id>.js` (UTF-8 Without BOM)

Create `data/cars/<brand>-<model>-<chassis>.js` modeled on [data/cars/_template.js](../../data/cars/_template.js), strictly following all `AGENTS.md` invariants:

- **DRY 3-Tier Architecture:** Put chassis-wide specs in `sharedSpecs`, chassis breakdowns in `sharedDossierBreakdowns`, shared non-powertrain dossiers in `sharedDossiers` + `dossierGroups`, and reusable Buyer Fit bullet cards in `sharedBuyerFit.cards` + `buyerFitGroups` + `SHARED_BUYER_FIT_CARDS`. Only override engine-specific deltas in `engines[]`.
- **Shared Engine Library (same engine in several cars = one file):** Engines used by 2+ cars live in `data/engines/<ref>.js` (`window.registerAutoDuelEngine({ id, definition: { engines: [ {...} ] } })`, same indentation as a car's `engines[]` so `calibrate-scores.ps1` can parse it; copy any existing file as the template). The shared file owns only: `fuelType`, `hp`, `specOverrides.{forcedInduction, injection, timingDrive, peakTorque, passingPunch}`, `subStats.powertrainDurability` (score, badges, `specBreakdown`, `dossier`, brand-neutral wording, no model/platform names) and `subStats.midRangeTorquePassing`. The car engine entry gets `engineRef: '<ref>'` right after `id` and must NOT repeat those keys (validator error). Car-owned values stay in the car file: `sprint0100`, `topSpeed`, `braking1000`, handling, ride, space, `towingBraked`, `payloadRoof`, `realWorldFuel`, `tankRange`, prices, tax, resale, `engineName`, `engineBadge`, `engineSubLabel`, dates, buyer fit. Scores such as `accelerationOvertaking` or `efficiencyFuel` stay car-owned because weight and gearing change them; only engine-intrinsic facts are shared. Never share an engine with conflicting torque/output between cars: first fix the facts, then share.
- **Mandatory Roster & Gearbox Hygiene:** Always format `gridLabel` as `Make Model [PerformanceSubmodel] (ChassisCode)` (no Roman numeral generation numbers `I`–`VIII` in `gridLabel`/`shortTitle`, no body-style tails like `Sports Tourer`; performance badges like `OPC`/`GTI`/`RS`/`N` go before `(Code)`), always use full canonical uppercase brand names in `yearMake` (`YYYY-YYYY VOLKSWAGEN`, `YYYY-YYYY MERCEDES-BENZ`, `YYYY-YYYY BMW`, `YYYY-YYYY OPEL` — never `VW` or `MERCEDES-AMG` / `BMW M`), and rely on `localizeCarDisplayTitle()` in `js/home-catalog.js` for `de` `Series`/`Class` localization (`<N>er` / `<X>-Klasse`). Always include trilingual `rarityLabel` (`{ en, de, ru }`) on `roster`. Never write `popularity:` inside `data/cars/<id>.js` — insert `<id>` at its true German-market rank inside `data/popularity.json` (`standard[]` / `enthusiast[]`) before running `build-manifest.ps1`. Always verify `mirroredAngles` (`null` when `frontSide`, `side`, and `sideRear` natively face right). Always use language-neutral OEM engine designations in `engineBadge` (e.g., `'2.0L SKYACTIV-G • 184 HP'`, `'1.4L TFSI • 125 HP'`) — never put `'Petrol'`, `'Gasoline'`, or `'NA'` inside `engineBadge`. Never reuse brand-specific gearbox presets (`@gbManual6Toyota`, `@gbManual6Honda`, `@gbManual6Ford`, `@gbManual6Psa`) on unrelated makes — write OEM-accurate `gearbox` breakdowns on `sharedDossierBreakdowns` and wrap `sharedGearboxes` overrides under `dossierBreakdowns: { transmissionDriveline: { gearbox: ... } }`. Never put `accelerationOvertaking` or `efficiencyFuel` inside `sharedGearboxes` (only `transmissionDriveline` belongs in `sharedGearboxes`; sprint/fuel deltas go on per-engine `gearboxes[]`). Never append `(~€.../100km)` inside `realWorldFuel`, never append `Real`/`real` after `L/100km` in `efficiencyFuel` badges, always format `originalMsrp` as a single clean Euro figure (`'€XX,XXX New'`), keep `engines: [` on its own 4-space-indented line (never `},    engines: [`), and use `'@suspSport'` for hot-hatch `suspensionWear`.
- **40/40 Spec Rows, 19/19 Sub-Stats & Calibrated Scoring:** Every engine must resolve all `40` `SUB_STAT_SPEC_ROWS` keys (`sharedSpecs ∪ specOverrides`) and all `19` `subStats` keys (`0.0–10.0` + **2 crisp `{ en, de, ru }` `badges[]`** per sub-rating, using explicit fuel range units like `'5.6–6.4 L/100km'` — never `'6.0 Real'` or single liquid-fuel numbers in `realWorldFuel`). Always write liquid-fuel `realWorldFuel` as a symmetric `X.X–Y.Y L/100km` range (and matching `X.X–Y.Y L/100km` / `X,X–Y,Y L/100km` / `X,X–Y,Y л/100 км` badge), and keep multi-gearbox `subStatDeltas.efficiencyFuel.score` aligned with the deterministic formula (`Clamp(13.6 - medianL100, 2.5, 9.8)`). Give each engine **`5–6` `remarkablePositives`** and **`5–6` `notableNegatives`** in `en`, `de`, and `ru` (covering all 5 scoring pillars with at least 1 Pro or 1 Con each, ordered Reliability → Performance → Space → Comfort → Running Costs, written as punchy 5–9 word single-line facts; for Enthusiast files cover Performance, Handling/Track, Tuning, Reliability/Maintenance, Practicality/Costs). Run `powershell -ExecutionPolicy Bypass -File ./scripts/calibrate-scores.ps1 -Apply` so all 8 objective metrics match the site-wide formula (7 metrics within `<= 0.2`, plus `maintenanceRepairCosts` via 65% reliability / 35% `serviceWear` within `<= 0.5`). Never embed hardcoded `(X.X/10)` text in headlines or invent unknown `@tokens`/`@presets`/`DOSSIER_TECH_LABELS` `k` keys.
- **Thorough Dossiers, Repair Guide & Buyer Fit Depth:**
  - `powertrainDurability.dossier` (`en` / `de` / `ru`): `headline`, `strengths[]` (`>= 2`), `watchouts[]` (`>= 2`), `beforeYouBuy[]` (`>= 3` plain-language physical buyer checks — no OBD/engine codes), and `6` `highMileage` milestones (`yellow | orange | red`).
  - `maintenanceRepairCosts.repairGuide`: `>= 2` `routine[]` (must explicitly include timing belt kit replacement if `timingDrive` is `@belt`) + `>= 2` `critical[]` model-specific weak spots, excluding generic engine oil/filters/pads/tyres.
  - `buyerFit`: `>= 3` `ideal` + `>= 3` `skip` cards per group in personal `"you"` tone (`Title: explanation`).
  - `inDepth.groups`: `>= 3` `extendedChecks` + `>= 2` `watchoutExtra` per group.
  - Never include `"Nm Torque"` wording in `engineSubLabel`, never include `KH/TK/VK`, and use German **`Kofferraum`** (never `Boot`), **`Sportfahrwerk` / `Rennstrecken-`** (never `Track`), **`Steuer & Versicherung`**, **`Reihenvierzylinder`** (never `Inline-4`), **`Sauger`** (never `NA`), **`hochklappbare Sitze`** (never `Magic Seats`), and **`Kompaktwagen`** (never `Kompakten`).
- **Complete 7-Tab `inDepth`:** Populate `paints` (all authentic OEM factory colors, `>= 5`; `7+` triggers the horizontal paint slider; mark exactly one entry with `isDefault: true` matching the default `frontSide` showroom image color), `inDepth.verdict` (2+ paragraphs separated by `\n\n` with `**bold**` key phrases in `en`/`de`/`ru`), `engineCosts`, group `stats` (3 cards per language: TÜV / ADAC / WhatCar? or equivalent), `extendedChecks`, `savingsNote`, `market` (`supplyDemand`, `sweetSpot`, `outlook3to5yr`), `watchoutExtra`, and `trimsData` (`2–12` `trims` using `id`, `tierClass` `tier-1..tier-10`, automotive-only `tier` `{ en, de, ru }`, `name`, `delta`, `isSweetSpot`, `summary`, `highlights`; plus `>=6` `matrix` rows using `feature` — never `label` — and `'std' | 'opt' | 'no'` `vals` matching trim count, `interiorNotes` arrays, `cabinByPowertrain` keyed by powertrain/`default`, and `faceliftUpgrades` arrays) in `en`/`de`/`ru`.

---

## Step 5 — Rebuild Manifest & Run Deep Schema Verification (`/verify-loop`)

Run manifest generation and deep validation (`validate.ps1` v2):

```powershell
powershell -ExecutionPolicy Bypass -File ./scripts/calibrate-scores.ps1 -Apply
powershell -ExecutionPolicy Bypass -File ./scripts/build-manifest.ps1
powershell -ExecutionPolicy Bypass -File ./validate.ps1
```

Fix any reported schema, translation, or asset issues (max 3 attempts per `/verify-loop`) until `validate.ps1` exits `0`, and spot-check the new card in Showroom, Compare Arena, and `#vehicle-stage` if the local preview server is active.
