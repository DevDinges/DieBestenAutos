# Die besten Autos — Kopf-an-Kopf-Autovergleich

**[Live-Demo starten → diebestenautos.de](https://diebestenautos.de/)**

![Die besten Autos — Vorschau](./assets/brand/og-preview.jpg)

*DieBestenAutos.de* ist eine interaktive Web-Anwendung für direkte Fahrzeugvergleiche und datengestützte Gebrauchtwagen-Analysen.   
Umgesetzt als Zero-Build-Anwendung mit Vanilla HTML, CSS und JavaScript.    
   
Ziel ist ein schneller, intuitiver und verlässlicher Vergleich zweier Fahrzeuge (oder desselben Modells mit unterschiedlichen Motorisierungen) im Duell über ein übersichtliches 5-Säulen-System mit 19 Einzelwertungen. Die **Detailansicht** liefert zudem für jedes Fahrzeug eine tiefe Einzelfahrzeug-Analyse mit technischen Daten, Ausstattungslinien, OEM-Werkslackierungen sowie Datenbasis u. a. von TÜV, ADAC und WhatCar.

---

## Kernfunktionen

- **Autohaus & Sofortsuche:** Suche nach Marke, Modell, Motorcode, Getriebeart (`Automatik` / `Schaltgetriebe` / `DSG` / `e-CVT`), PS-/Preis-/Baujahr-Bereichen und Antriebsmerkmalen — kombiniert mit Karosserie-Filtern, Sortierungen inkl. Beliebtheit, Kraftstoff, Durchschnitts-Index (`Ø`), schnellem `C1`/`C2`-Duell-Start und direkter `Detailansicht`.
- **3-Spalten-Vergleichsarena:** Gegenüberstellung (`Auto 1` | `Zentrale Vergleichskonsole` | `Auto 2`) mit getrennter Motor- und `Schaltgetriebe`/`Automatik`-Auswahl über `5` Säulen, `19` Einzelwertungen und `40` technische Kennzahlen — inklusive Motor-Duell im selben Modell.
- **Individuelle Gewichtung (`0,25×`–`3,0×`) & Index-Klassen (`LR`–`F`):** Realistische Untergewichtungen (z. B. Motor `45 %` & Getriebe `25 %` in Zuverlässigkeit; Wartung/Reparatur `35 %` & Verbrauch `30 %` in Unterhaltskosten) sowie interaktive Säulen-Regler und Voreinstellungen wie "Fahrspaß" berechnen live den gewichteten 5-Säulen-Schnitt (`0,0–10,0`) und die Index-Klasse neu.
- **Detailansicht (Einzelfahrzeug-Analyse):** Interaktive 5-Perspektiven-Studioansicht (`Front`, `Front-Seite`, `Seite`, `Heck-Seite`, `Heck`), `5–12` OEM-Werkslackierungen im Slider (WIP), Motor- & Getriebeauswahl (`244` Motorisierungen über `29` Alltagsmodelle) und **7-Tab-Details** (`Übersicht & Fazit`, `5-Säulen-Wertung`, `Technische Daten`, `Ausstattung & Interieur`, `Zuverlässigkeit & Schwachstellen`, `Unterhaltskosten`, `Markt & Preise`).
- **Top-10-Rankings & Enthusiasten-Modus:** `7` interaktive Bestenlisten (u. a. Gesamtsieger mit Live-Gewichtung, Beste Motoren, Niedrigster Verbrauch, Schnellste 0–100, Größter Kofferraum, Beste Anhängelast, Beste unter 10.000 €) sowie ein eigener **Enthusiasten-Modus** für `5` Sportmodelle mit Tuning-Stages, Viertelmeile und Leistungs-Kategorien.
- **Technik-Dossiers & Wertverlustkurven (`€`):** 4-Wege-Tastaturnavigation (`↑`/`↓` über 19 Einzelwertungen, `←`/`→` zwischen `C1`/`C2`), „Vor dem Kauf prüfen“-Checklisten, `0–250.000 km`-Wartungsfahrpläne, `Routine`-/`Kritisch`-Reparaturleitfäden, Käuferprofil-Karten und interaktive UVP-zu-Gebrauchtpreis-Kurven, mit Kaufempfehlungen.
- **Smartphone- & Tablet-Optimierung (`v1.8`):** Eigene Mobil- und Tablet-Shell (`≤ 1080 px`) mit unterer Navigationsleiste, Bottom-Sheets, 50/50-Duell-Ansicht inkl. fixierter Punkte-Leiste, einheitlichen Top-10-Mobilkarten, geführten Touren und DSGVO-konformem „Auto vorschlagen“-Funktion (`Cloudflare Worker`).
- **Dreisprachig & Zwei Studio-Themes:** Nahtloser Wechsel zwischen **Deutsch (`DE`)**, **Englisch (`EN`)** und **Russisch (`RU`)** sowie `Dunkel`- und `Hell`-Theme mit flüssiger `clamp(...)`-Skalierung.

---

## Tech-Stack & Qualitätssicherung

- **Frontend:** Zero-Build Vanilla HTML5, modulares CSS3 (Design-Tokens, Hell-/Dunkel-Themes, Mobil-/Tablet-Layouts) und Vanilla JavaScript.
- **SEO & Community-Backend:** Statisch generierte Fahrzeug- & Top-10-Seiten (`/autos/`, `/top-10/`), `JSON-LD`-Strukturdaten, `sitemap.xml`, URL-Hash-Deep-Links und ein `Cloudflare Worker` für Fahrzeugvorschläge aus der Community.
- **Qualitätssicherung & CI:** Dev- und CI-Pipeline (`npm run check` & GitHub Actions) mit `ESLint`, `Stylelint`, `Prettier`, `jscpd` (`0` Code-Duplikate), Node-Unit-Tests, `Playwright`-E2E-Tests (`http://` + `file://`) sowie eigenem Schema- & Asset-Validator (`validate.ps1`). Details zu Konventionen und Modulgrenzen in [`STANDARDS.md`](./docs/STANDARDS.md).

---

## KI-gestützter Workflow (`AGENTS.md` & `GEMINI.md`)

- **[`AGENTS.md`](./AGENTS.md) — Projekt-Invarianten & Schema:** Definiert verbindlich die statische Zero-Build-Architektur, `C1`/`C2`-Bezeichnungen, `Dunkel`/`Hell`-Token-Themes, `DE`/`EN`/`RU`-Übersetzungsregeln, DRY-Dossier-/Käuferprofil-Schemata, alle `19` Pflicht-`subStats` sowie die `5`-Winkel-WebP- und Thumbnail-Struktur.
- **[`GEMINI.md`](./GEMINI.md) — Ausführungsprotokoll & Tooling:** Erzwingt ein strukturiertes Pre-Execution-Gate vor Änderungen an mehreren Dateien, DRY-Basis-/Delta-Datenpflege, den `/add-car`-Workflow sowie die vollständige Prüfung über `./validate.ps1`.

---

## Enthaltene Fahrzeuge (33 Alltagsmodelle • 263 Motorisierungen • 6 Enthusiasten-Modelle)

<details>
<summary>Alle 33 Modelle und abgedeckte Antriebe anzeigen (165 Studio-WebPs + 33 Thumbnails)</summary>

| # | Modell | Karosserie | Abgedeckte Antriebe |
| :--- | :--- | :--- | :--- |
| **01** | **2012–2019 Toyota Auris (E180)** | Kompaktwagen | `1.33 Dual VVT-i`, `1.2 Turbo`, `1.6 Valvematic`, `1.8 Hybrid`, `1.4 / 1.6 / 2.0 D-4D` |
| **02** | **2011–2017 Honda Civic (FK)** | Kompaktwagen | `1.4 i-VTEC`, `1.8 i-VTEC`, `1.6 i-DTEC`, `2.2 i-DTEC` |
| **03** | **2015–2017 Honda Civic Type R (FK2)** | Hot-Hatch | `2.0 VTEC Turbo (310 PS)` |
| **04** | **2015–2020 Peugeot 308 GTi (T9)** | Hot-Hatch | `1.6 THP GTi (263 PS)` |
| **05** | **2007–2014 Ford Mondeo (BA7)** | Limousine | `1.6 / 2.0 / 2.3 Duratec`, `1.6 / 2.0 EcoBoost`, `2.5T`, `1.6 / 1.8 / 2.0 / 2.2 TDCi` |
| **06** | **2006–2012 Honda CR-V (RE)** | SUV | `2.0 i-VTEC`, `2.4 i-VTEC`, `2.2 i-CTDI`, `2.2 i-DTEC` |
| **07** | **2008–2015 Honda Accord (CU)** | Limousine | `2.0 i-VTEC`, `2.4 i-VTEC`, `2.2 i-DTEC` |
| **08** | **2008–2015 Honda Jazz (GE)** | Kleinwagen | `1.2 i-VTEC`, `1.3 i-VTEC`, `1.3 IMA Hybrid` |
| **09** | **2007–2015 Mercedes-Benz C-Klasse (W204)** | Limousine | `C 180–350 Kompressor/CGI/V6`, `C 180–350 CDI` |
| **10** | **2006–2013 Toyota RAV4 (XA30)** | SUV | `2.0 VVT-i`, `2.0 Valvematic`, `2.2 D-4D`, `2.2 D-CAT` |
| **11** | **2010–2015 Kia Sportage (SL)** | SUV | `1.6 GDI`, `2.0 CVVT`, `2.0 GDI`, `1.7 CRDi`, `2.0 CRDi (136/184 PS)` |
| **12** | **2008–2012 Mazda 6 (GH)** | Limousine | `1.8 / 2.0 / 2.5 MZR`, `2.0 MZR-DISI`, `2.0 / 2.2 MZR-CD` |
| **13** | **2008–2018 Toyota Avensis (T27)** | Limousine | `1.6 / 1.8 / 2.0 Valvematic`, `1.6 / 2.0 / 2.2 D-4D`, `2.2 D-CAT` |
| **14** | **2003–2013 Audi A3 Sportback (8P)** | Kompaktwagen | `1.2–2.0 TFSI / FSI`, `1.6 / 1.9 / 2.0 TDI (PD & CR)` |
| **15** | **2012–2020 Audi A3 Sportback (8V)** | Kompaktwagen | `1.0–2.0 TFSI`, `g-tron`, `e-tron PHEV`, `1.6 / 2.0 TDI` |
| **16** | **2012–2020 Volkswagen Golf VII (5G)** | Kompaktwagen | `1.0–1.8 TSI / ACT / EVO`, `1.4 / 1.5 TGI CNG`, `1.6 / 2.0 TDI` |
| **17** | **2013–2020 Volkswagen Golf VII GTI / R (Mk7/7.5)** | Hot-Hatch | `GTI / Performance / Clubsport / TCR / Clubsport S`, `Golf R / R360S`, `GTD`, `GTE PHEV` |
| **18** | **2020–2026 Škoda Octavia IV Combi (NX)** | Limousine / Kombi | `1.0 / 1.5 / 2.0 TSI (4x4)`, `1.4 TSI iV PHEV`, `2.0 TDI (115/150 PS)` |
| **19** | **2023–2026 Škoda Superb IV Combi (3Y)** | Limousine / Kombi | `1.5 TSI mHEV`, `1.5 TSI iV PHEV (204/272 PS)`, `2.0 TSI (4x4)`, `2.0 TDI (4x4)` |
| **20** | **2020–2026 Cupra Leon Sportstourer (KL)** | Limousine / Kombi | `1.5 eTSI`, `1.4 / 1.5 e-Hybrid PHEV`, `2.0 TSI / 4Drive`, `2.0 TDI` |
| **21** | **2015–2026 Mazda MX-5 (ND)** | Roadster | `1.5 SKYACTIV-G (131/132 PS)`, `2.0 SKYACTIV-G (160/184 PS)` |
| **22** | **2013–2023 Mazda 6 Kombi (GJ/GL)** | Limousine / Kombi | `2.0 SKYACTIV-G (145/165 PS)`, `2.5 SKYACTIV-G (192 PS)`, `2.2 SKYACTIV-D (150/175 PS)` |
| **23** | **2012–2018 Kia Cee’d (JD)** | Kompaktwagen | `1.4 CVVT`, `1.0 T-GDI (100/120 PS)`, `1.6 GDI`, `1.4 CRDi`, `1.6 CRDi (110/128/136 PS)` |
| **24** | **2016–2024 Renault Mégane IV (BFB)** | Kompaktwagen | `1.6 SCe`, `1.2 TCe`, `1.3 TCe (115/140/160 PS)`, `1.6 TCe 205 GT`, `1.6 E-Tech PHEV`, `1.5 dCi / Blue dCi`, `1.6 dCi (130/165 GT)` |
| **25** | **2012–2020 SEAT Leon III (5F)** | Kompaktwagen | `1.0 TSI`, `1.2 TSI`, `1.4 TSI / ACT`, `1.5 TSI EVO`, `1.8 / 2.0 TSI FR`, `1.4 / 1.5 TGI CNG`, `1.6 TDI`, `2.0 TDI (150/184 PS)` |
| **26** | **2001–2008 Honda Jazz (GD)** | Kleinwagen | `1.2 i-DSI (78 PS)`, `1.4 i-DSI (83 PS, 5-MT / CVT-7)` |
| **27** | **2016–2018 Ford Focus RS (Mk3)** | Hot-Hatch | `2.3 EcoBoost (350 PS, AWD, 6-MT)` |
| **28** | **2005–2011 BMW 3er (E90)** | Limousine | `316i–335i (N43/N46/N52/N53/N54/N55)`, `316d–335d (M47/N47/M57/N57)` |
| **29** | **2007–2013 BMW M3 (E92)** | Coupé | `4.0 V8 S65 (420 PS, 7-DKG / 6-MT)`, `4.4 V8 GTS (450 PS, 7-DKG)` |
| **30** | **2015–2020 Kia Optima (JF)** | Limousine / Kombi | `1.7 CRDi (141 PS)`, `1.6 CRDi (136 PS)`, `2.0 CVVL (163 PS)`, `1.6 T-GDI (180 PS)`, `2.0 GDI PHEV (205 PS)` |
| **31** | **2010–2021 Mitsubishi ASX (GA0)** | SUV | `1.6 MIVEC (117 PS)`, `2.0 MIVEC (150 PS)`, `1.6 DI-D (114 PS)`, `1.8 DI-D 4WD (150 PS)`, `2.2 DI-D 4WD (150 PS)` |
| **32** | **2017–2024 Hyundai i30 (PD)** | Kompaktwagen | `1.4 T-GDI (140 PS)`, `1.5 DPI (110 PS)`, `1.0 T-GDI (120 PS)`, `1.5 T-GDI 48V (160 PS)`, `1.6 CRDi (115 / 136 PS)` |
| **33** | **2017–2024 Hyundai i30 N (PD)** | Hot-Hatch | `2.0 T-GDI Base (250 PS)`, `2.0 T-GDI Perf. (275 PS)`, `2.0 T-GDI Perf. FL (280 PS, 6-MT / 8-DCT)` |

</details>

**Enthusiasten-Modus (6 Modelle):** `Honda Civic Type R (FK2)`, `Peugeot 308 GTi (T9)`, `Mazda MX-5 (ND)`, `Ford Focus RS (Mk3)`, `BMW M3 (E92)` und `Hyundai i30 N (PD)`.

---

## Lokal starten & prüfen

Kein Build-Schritt und kein Paketmanager erforderlich — `index.html` direkt in einem modernen Browser öffnen oder das Verzeichnis über einen beliebigen statischen HTTP-Server ausliefern.

**[Live-Demo starten → diebestenautos.de](https://diebestenautos.de/)**

---

## Änderungsprotokoll

Die vollständige Versionshistorie (inkl. **v1.8.1** mit Kia Optima JF, Mitsubishi ASX GA0, Hyundai i30 PD & i30 N PD) befindet sich in **[`CHANGELOG.md`](./docs/CHANGELOG.md)**.
