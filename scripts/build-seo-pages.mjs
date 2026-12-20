import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://diebestenautos.de';
const TODAY_ISO = new Date().toISOString().slice(0, 10);

const BOOT_SCRIPTS = [
  'data/manifest.js',
  'js/i18n-en.js',
  'js/i18n-de.js',
  'js/i18n-ru.js',
  'js/schema-pillars.js',
  'js/schema-specs.js',
  'js/schema-dossier-presets.js',
  'js/schema-dossier-presets-ext.js',
  'js/schema-glossary.js',
  'js/state-hydration.js',
  'js/scoring-and-format.js',
  'js/duel-dossier-data.js',
  'js/top10-data.js'
];

const BODY_TYPE_LABELS_DE = {
  subcompact: 'Kleinwagen',
  hatchback: 'Kompaktwagen',
  'hot-hatch': 'Hot Hatch',
  sedan: 'Mittelklasse / Kombi',
  suv: 'SUV',
  roadster: 'Roadster'
};

const FUEL_LABELS_DE = {
  petrol: 'Benzin',
  diesel: 'Diesel',
  hybrid: 'Hybrid'
};

const TOP10_BOARD_SPECS = [
  {
    id: 'overall',
    title: 'Gesamtsieger (Alle 5 Kategorien)',
    subtitle: 'Ausgewogene Gesamtwertung mit Standard-Gewichtung',
    metricLabel: 'Gesamt',
    format: (e) => `${e.piScore}/10`
  },
  {
    id: 'bestEngines',
    title: 'Beste & zuverlässigste Motoren',
    subtitle: 'Höchste Bewertung bei Antriebs-Haltbarkeit & Mechanik',
    metricLabel: 'Motor',
    format: (e) => `${e.engineScore.toFixed(1)}/10`
  },
  {
    id: 'lowestFuel',
    title: 'Sparsamste Autos im Alltag',
    subtitle: 'Niedrigster realer Durchschnittsverbrauch (L/100 km)',
    metricLabel: 'Verbrauch',
    format: (e) => e.fuelDisplay
  },
  {
    id: 'biggestBoot',
    title: 'Größter Kofferraum',
    subtitle: 'Maximales Ladevolumen in Litern (aufrecht)',
    metricLabel: 'Kofferraum',
    format: (e) => (e.bootDownL > 0 ? `${e.bootUpL} / ${e.bootDownL} L` : `${e.bootUpL} L`)
  },
  {
    id: 'under10k',
    boardId: 'overall',
    maxPrice: 10000,
    title: 'Top 10 unter 10.000 €',
    subtitle: 'Beste Gesamtwertung bei einem geschätzten Marktpreis bis 10.000 €',
    metricLabel: 'Gesamt · Preis',
    format: (e) => `${e.piScore}/10 · ${e.priceDisplay || '—'}`
  }
];

function escHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripMarkdownBold(text) {
  return String(text ?? '').replace(/\*\*([^*]+)\*\*/g, '$1');
}

function formatRichText(text) {
  return escHtml(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function truncateText(text, maxLen) {
  const clean = String(text ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function serializeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function loadAppContext() {
  const ctx = vm.createContext({
    console,
    Math,
    Date,
    RegExp,
    Object,
    Array,
    Number,
    String,
    Boolean,
    JSON,
    Map,
    Set,
    parseFloat,
    parseInt,
    isNaN,
    isFinite
  });
  ctx.window = ctx;
  ctx.globalThis = ctx;

  for (const rel of BOOT_SCRIPTS) {
    vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), ctx, { filename: rel });
  }

  const engineDir = path.join(ROOT_DIR, 'data/engines');
  if (fs.existsSync(engineDir)) {
    for (const file of fs.readdirSync(engineDir).filter((f) => f.endsWith('.js')).sort()) {
      const full = path.join(engineDir, file);
      vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: `data/engines/${file}` });
    }
  }

  const carDir = path.join(ROOT_DIR, 'data/cars');
  for (const file of fs
    .readdirSync(carDir)
    .filter((f) => f.endsWith('.js') && f !== '_template.js')
    .sort()) {
    const full = path.join(carDir, file);
    vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: `data/cars/${file}` });
  }

  vm.runInContext(
    `
    CAR_ROSTER.forEach((roster) => {
      applyEngineRefs(roster);
      roster._hydrated = true;
    });
    currentLang = 'de';
    `,
    ctx
  );

  return ctx;
}

function writePage(relPath, html) {
  const target = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `${html}\n`, 'utf8');
}

function renderFaviconLinks(rootRel) {
  return [
    `<link rel="icon" href="${rootRel}favicon.ico" sizes="48x48" />`,
    `<link rel="icon" type="image/svg+xml" href="${rootRel}assets/brand/favicon.svg" />`,
    `<link rel="icon" type="image/png" sizes="48x48" href="${rootRel}assets/brand/favicon-48x48.png" />`,
    `<link rel="icon" type="image/png" sizes="96x96" href="${rootRel}assets/brand/favicon-96x96.png" />`,
    `<link rel="icon" type="image/png" sizes="192x192" href="${rootRel}assets/brand/favicon-192x192.png" />`,
    `<link rel="apple-touch-icon" sizes="180x180" href="${rootRel}assets/brand/apple-touch-icon.png" />`,
    `<link rel="manifest" href="${rootRel}site.webmanifest" />`
  ].join('\n  ');
}

function renderThemeIcons() {
  return `<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
}

function renderShell({
  rootRel,
  activeNav,
  title,
  description,
  canonicalUrl,
  ogImage,
  ogImageAlt,
  jsonLd,
  bodyHtml
}) {
  return `<!DOCTYPE html>
<html lang="de" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(description)}" />
  <meta name="theme-color" content="#151b24" />
  <link rel="canonical" href="${escHtml(canonicalUrl)}" />
  ${renderFaviconLinks(rootRel)}
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="de_DE" />
  <meta property="og:site_name" content="Die besten Autos" />
  <meta property="og:url" content="${escHtml(canonicalUrl)}" />
  <meta property="og:title" content="${escHtml(title)}" />
  <meta property="og:description" content="${escHtml(description)}" />
  <meta property="og:image" content="${escHtml(ogImage)}" />
  <meta property="og:image:alt" content="${escHtml(ogImageAlt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(title)}" />
  <meta name="twitter:description" content="${escHtml(description)}" />
  <meta name="twitter:image" content="${escHtml(ogImage)}" />
  <script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>
  <link rel="stylesheet" href="${rootRel}css/tokens-base.css?v=20261217v1" />
  <link rel="stylesheet" href="${rootRel}css/seo-pages.css?v=20261218v1" />
</head>
<body class="seo-body">
  <header class="seo-header">
    <div class="seo-header-bar">
      <nav class="seo-nav-group" aria-label="Hauptnavigation">
        <a href="${rootRel}autos/" class="seo-nav-link${activeNav === 'autos' ? ' is-active' : ''}">Alle Autos</a>
        <a href="${rootRel}top-10/" class="seo-nav-link${activeNav === 'top10' ? ' is-active' : ''}">Top 10</a>
        <a href="${rootRel}index.html#showroom" class="seo-nav-link">Showroom</a>
      </nav>
      <a href="${rootRel}index.html" class="seo-brand" aria-label="Die besten Autos Startseite">
        <span class="seo-brand-title">DIE <b>BESTEN</b> AUTOS<span class="seo-brand-dot">.</span>DE</span>
        <span class="seo-brand-sub">DEIN VERGLEICHSPORTAL</span>
      </a>
      <div class="seo-header-actions">
        <button type="button" class="seo-theme-switch" id="seo-theme-toggle" title="Dark / Light Theme wechseln" aria-label="Dark / Light Theme wechseln">
          ${renderThemeIcons()}
        </button>
      </div>
    </div>
  </header>
  <main class="seo-main">
${bodyHtml}
  </main>
  <footer class="seo-footer">
    <div class="seo-footer-inner">
      <span>© 2026 DIE BESTEN AUTOS</span>
      <nav class="seo-footer-links" aria-label="Footer Links">
        <a href="${rootRel}index.html">Startseite</a>
        <a href="${rootRel}autos/">Alle Autos</a>
        <a href="${rootRel}top-10/">Top 10</a>
        <a href="${rootRel}impressum.html">Impressum</a>
        <a href="${rootRel}datenschutz.html">Datenschutz</a>
      </nav>
    </div>
  </footer>
  <script>
    (function () {
      var btn = document.getElementById('seo-theme-toggle');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
      });
    })();
  </script>
</body>
</html>`;
}

function collectModelSummaries(ctx) {
  return vm.runInContext(
    `(() => {
      const pickDe = (val) => {
        if (val == null) return '';
        if (typeof val === 'string') return val;
        return val.de || val.en || '';
      };
      const formatEur = (num) => {
        if (!num || num <= 0) return '—';
        return new Intl.NumberFormat('de-DE', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0
        }).format(num);
      };
      return [...CAR_ROSTER]
        .sort((a, b) => (a.gridOrder || 999) - (b.gridOrder || 999))
        .map((base) => {
          const engines = (base.engines || []).map((eng) => {
            const car = getCarById(base.id, eng.id, null);
            const idx = calculateOverallIndex(car);
            const ptScore = (car.subStats && car.subStats.powertrainDurability && car.subStats.powertrainDurability.score) || 0;
            const dossier = getSubStatDossier(car, 'powertrainDurability') || {};
            const gearboxes = getEngineGearboxes(base, eng).map((gb) => pickDe(gb.shortLabel || gb.label)).filter(Boolean);
            const priceEur = parseRankingPriceEur(car.estUsedPrice || base.estUsedPrice || '');
            return {
              id: eng.id,
              badge: formatPowerUnit(eng.engineBadge || eng.id),
              fuelType: eng.fuelType || 'petrol',
              hp: Number(eng.hp) || 0,
              gearboxes,
              piNum: idx.piNum,
              piScore: idx.piScore,
              piBadgeText: idx.piBadgeText,
              piClassCss: idx.piClassCss,
              powertrainScore: ptScore,
              headline: pickDe(dossier.headline),
              watchouts: Array.isArray(dossier.watchouts) ? dossier.watchouts.map(pickDe).filter(Boolean) : [],
              beforeYouBuy: Array.isArray(dossier.beforeYouBuy) ? dossier.beforeYouBuy.map(pickDe).filter(Boolean) : [],
              sprint: resolvePlainSpecText(car.specs && car.specs.sprint0100),
              fuel: resolvePlainSpecText(car.specs && car.specs.realWorldFuel),
              boot: resolvePlainSpecText(car.specs && car.specs.bootVolume),
              priceEur,
              priceDisplay: car.estUsedPrice || base.estUsedPrice || ''
            };
          });
          const avgPi = engines.length
            ? Math.round((engines.reduce((s, e) => s + e.piNum, 0) / engines.length) * 10) / 10
            : 0;
          const avgTier = getIndexTierForScore(avgPi);
          const hps = engines.map((e) => e.hp).filter((n) => n > 0).sort((a, b) => a - b);
          const hpRange = hps.length
            ? hps[0] === hps[hps.length - 1]
              ? hps[0] + ' PS'
              : hps[0] + '–' + hps[hps.length - 1] + ' PS'
            : '—';
          const prices = engines.map((e) => e.priceEur).filter((n) => n > 0).sort((a, b) => a - b);
          const medianPrice = prices.length ? prices[Math.floor(prices.length / 2)] : 0;
          const minPrice = prices.length ? prices[0] : 0;
          const maxPrice = prices.length ? prices[prices.length - 1] : 0;
          const defCar = getCarById(base.id, base.defaultEngineId, null);
          const pillars = STAT_PILLARS.map((p) => ({
            id: p.id,
            label: pickDe(p.label || p.title),
            score: getPillarScore(defCar, p)
          }));
          const bf = getBuyerFit(defCar) || { summary: '', idealFor: [], notIdealFor: [] };
          const rg = (defCar.subStats && defCar.subStats.maintenanceRepairCosts && defCar.subStats.maintenanceRepairCosts.repairGuide) || { routine: [], critical: [] };
          const mapRepair = (item) => ({
            when: pickDe(item.when),
            action: pickDe(item.action),
            cost: item.cost || '',
            risk: pickDe(item.risk),
            damage: item.damage || ''
          });
          const ind = CAR_INDEPTH_DATA[base.id] || {};
          return {
            id: base.id,
            number: base.number,
            carType: base.carType,
            gridLabel: base.gridLabel || base.shortTitle,
            fullName: base.fullName || base.gridLabel || base.shortTitle,
            yearMake: base.yearMake || '',
            drivetrain: base.drivetrain || '',
            image: base.image,
            engineCount: engines.length,
            hpRange,
            avgPi,
            avgPiStr: avgPi === 10 ? '10' : avgPi.toFixed(1),
            avgBadgeText: avgTier.piBadgeText,
            avgClassCss: avgTier.piClassCss,
            medianPriceEur: medianPrice,
            priceRangeStr: minPrice && maxPrice ? (minPrice === maxPrice ? formatEur(minPrice) : formatEur(minPrice) + ' – ' + formatEur(maxPrice)) : formatEur(medianPrice),
            verdictDe: pickDe(ind.verdict),
            pillars,
            buyerFit: {
              summary: pickDe(bf.summary),
              idealFor: (bf.idealFor || []).map(pickDe).filter(Boolean).slice(0, 5),
              notIdealFor: (bf.notIdealFor || []).map(pickDe).filter(Boolean).slice(0, 5)
            },
            repairs: {
              critical: (rg.critical || []).map(mapRepair).slice(0, 4),
              routine: (rg.routine || []).map(mapRepair).slice(0, 4)
            },
            engines
          };
        });
    })()`,
    ctx
  );
}

function collectTop10Boards(ctx) {
  return TOP10_BOARD_SPECS.map((spec) => {
    const boardId = spec.boardId || spec.id;
    const maxPrice = spec.maxPrice || 0;
    const rows = vm.runInContext(
      `(() => {
        rankingBoard = ${JSON.stringify(boardId)};
        rankingBodyFilters = new Set();
        rankingFuelFilters = new Set();
        rankingGearboxFilter = 'all';
        rankingMaxPrice = ${maxPrice};
        rankingPerModel = true;
        rankingLimit = 10;
        return collectRankingEntries().top10;
      })()`,
      ctx
    );
    return { ...spec, rows };
  });
}

function pickRelatedModels(model, allModels) {
  const sameType = allModels.filter((m) => m.id !== model.id && m.carType === model.carType);
  const others = allModels.filter((m) => m.id !== model.id && m.carType !== model.carType);
  const byScore = (a, b) => Math.abs(a.avgPi - model.avgPi) - Math.abs(b.avgPi - model.avgPi);
  return [...sameType.sort(byScore), ...others.sort(byScore)].slice(0, 6);
}

function buildCarTitle(model) {
  const withYears = `${model.gridLabel} (${model.yearMake}): Motoren & Schwachstellen`;
  if (withYears.length <= 60) return withYears;
  const standard = `${model.gridLabel}: Motoren & Schwachstellen`;
  if (standard.length <= 60) return standard;
  return truncateText(`${model.gridLabel} — Test & Motoren`, 60);
}

function buildCarDescription(model) {
  const engineWord = model.engineCount === 1 ? 'Motor' : 'Motoren';
  const base = `${model.fullName} im Check: ${model.engineCount} ${engineWord} (${model.hpRange}), Ø ${model.avgPiStr}/10, typische Schwachstellen, Reparaturkosten & Direktduell.`;
  return truncateText(base, 155);
}

function renderCatalogCardHtml(model, hrefPrefix, thumbPrefix) {
  const bodyLabel = BODY_TYPE_LABELS_DE[model.carType] || model.carType;
  return `<a class="seo-card" href="${hrefPrefix}${escHtml(model.id)}/">
        <div class="seo-card-img">
          <img src="${thumbPrefix}assets/thumbs/${escHtml(model.id)}.webp" alt="${escHtml(model.fullName)}" loading="lazy" width="600" height="335" />
          <span class="seo-card-type">${escHtml(bodyLabel)}</span>
          <span class="seo-card-badge"><span class="seo-grade ${escHtml(model.avgClassCss)}">${escHtml(model.avgBadgeText)}</span> Ø ${escHtml(model.avgPiStr)}</span>
        </div>
        <div class="seo-card-body">
          <span class="seo-card-meta">${escHtml(model.yearMake)} · ${escHtml(model.drivetrain)}</span>
          <h3 class="seo-card-title">${escHtml(model.gridLabel)}</h3>
          <div class="seo-card-stats">
            <span>${model.engineCount} ${model.engineCount === 1 ? 'Motor' : 'Motoren'} · ${escHtml(model.hpRange)}</span>
            <span>${escHtml(model.priceRangeStr)}</span>
          </div>
        </div>
      </a>`;
}

function renderEngineRowsHtml(engines) {
  return engines
    .map((eng) => {
      const fuel = FUEL_LABELS_DE[eng.fuelType] || eng.fuelType;
      const gbs = eng.gearboxes.length ? eng.gearboxes.join(' / ') : '—';
      const note = eng.headline
        ? `<span class="seo-eng-note">${escHtml(stripMarkdownBold(eng.headline))}</span>`
        : '';
      return `<tr>
              <td><strong>${escHtml(eng.badge)}</strong>${note}</td>
              <td>${escHtml(fuel)}</td>
              <td class="seo-num">${escHtml(gbs)}</td>
              <td class="seo-num"><span class="seo-grade ${escHtml(eng.piClassCss)}">${escHtml(eng.piBadgeText)}</span> ${escHtml(eng.piScore)}</td>
              <td class="seo-num">${eng.powertrainScore.toFixed(1)}/10</td>
              <td class="seo-num">${escHtml(eng.sprint || '—')}</td>
              <td class="seo-num">${escHtml(eng.fuel || '—')}</td>
            </tr>`;
    })
    .join('\n');
}

function renderWatchoutsAndRepairs(model) {
  const uniqueWatchouts = [];
  const seen = new Set();
  for (const eng of model.engines) {
    for (const item of [...eng.watchouts, ...eng.beforeYouBuy]) {
      const clean = stripMarkdownBold(item).trim();
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      uniqueWatchouts.push(clean);
      if (uniqueWatchouts.length >= 6) break;
    }
    if (uniqueWatchouts.length >= 6) break;
  }

  const watchoutsHtml = uniqueWatchouts.length
    ? `<ul class="seo-list">${uniqueWatchouts.map((w) => `<li>${escHtml(w)}</li>`).join('')}</ul>`
    : '<p class="seo-lead">Keine auffälligen Seriendefekte hinterlegt — prüfe Wartungsheft und Verschleißteile im interaktiven Dossier.</p>';

  const allRepairs = [...model.repairs.critical, ...model.repairs.routine].slice(0, 6);
  const repairsHtml = allRepairs.length
    ? `<div class="seo-repair-grid">
          ${allRepairs
            .map(
              (r) => `<article class="seo-repair-item">
            <div class="seo-repair-head">
              <span>${escHtml(r.action)}</span>
              <span class="seo-repair-cost">${escHtml(r.cost || '—')}</span>
            </div>
            <p class="seo-repair-desc">${escHtml(r.when)}${r.risk ? ` · Risiko: ${escHtml(r.risk)}` : ''}${r.damage ? ` (Folgeschaden ca. ${escHtml(r.damage)})` : ''}</p>
          </article>`
            )
            .join('\n          ')}
        </div>`
    : '';

  return `${watchoutsHtml}
      ${repairsHtml}`;
}

function generateCarPage(model, allModels) {
  const rootRel = '../../';
  const bodyLabel = BODY_TYPE_LABELS_DE[model.carType] || model.carType;
  const canonicalUrl = `${SITE_URL}/autos/${model.id}/`;
  const title = buildCarTitle(model);
  const description = buildCarDescription(model);
  const ogImage = `${SITE_URL}/${model.image}`;
  const related = pickRelatedModels(model, allModels);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Car',
        name: model.fullName,
        url: canonicalUrl,
        image: ogImage,
        bodyType: bodyLabel,
        modelDate: model.yearMake,
        driveWheelConfiguration: model.drivetrain,
        description,
        vehicleEngine: model.engines.map((eng) => ({
          '@type': 'EngineSpecification',
          name: eng.badge,
          fuelType: FUEL_LABELS_DE[eng.fuelType] || eng.fuelType
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Alle Autos', item: `${SITE_URL}/autos/` },
          { '@type': 'ListItem', position: 3, name: model.gridLabel, item: canonicalUrl }
        ]
      }
    ]
  };

  const pillarsHtml = model.pillars
    .map(
      (p) => `<div class="seo-pillar-box">
          <span class="seo-pillar-name">${escHtml(p.label)}</span>
          <span class="seo-pillar-score">${p.score.toFixed(1)}/10</span>
          <div class="seo-bar"><span class="seo-bar-fill" style="width:${Math.round(p.score * 10)}%"></span></div>
        </div>`
    )
    .join('\n        ');

  const idealList = model.buyerFit.idealFor
    .map((pt) => `<li>${formatRichText(pt)}</li>`)
    .join('\n            ');
  const notIdealList = model.buyerFit.notIdealFor
    .map((pt) => `<li>${formatRichText(pt)}</li>`)
    .join('\n            ');

  const verdictBlock = model.verdictDe
    ? `<p class="seo-verdict-text">${formatRichText(model.verdictDe)}</p>`
    : '';

  const bodyHtml = `    <nav class="seo-crumbs" aria-label="Breadcrumb">
      <a href="${rootRel}index.html">Startseite</a>
      <span aria-hidden="true">/</span>
      <a href="${rootRel}autos/">Alle Autos</a>
      <span aria-hidden="true">/</span>
      <span>${escHtml(model.gridLabel)}</span>
    </nav>

    <section class="seo-hero">
      <div class="seo-hero-media">
        <img src="${rootRel}${escHtml(model.image)}" alt="${escHtml(model.fullName)} Studioansicht" width="1376" height="768" />
      </div>
      <div>
        <span class="seo-kicker">${escHtml(bodyLabel)} · ${escHtml(model.yearMake)} · ${escHtml(model.drivetrain)}</span>
        <h1 class="seo-h1">${escHtml(model.fullName)}</h1>
        <p class="seo-lead">${escHtml(stripMarkdownBold(model.buyerFit.summary || description))}</p>
        <div class="seo-stat-strip">
          <div class="seo-stat-tile">
            <span class="seo-stat-label">Ø Bewertung</span>
            <span class="seo-stat-val"><span class="seo-grade ${escHtml(model.avgClassCss)}">${escHtml(model.avgBadgeText)}</span> ${escHtml(model.avgPiStr)}</span>
          </div>
          <div class="seo-stat-tile">
            <span class="seo-stat-label">Marktpreis ca.</span>
            <span class="seo-stat-val">${escHtml(model.priceRangeStr)}</span>
          </div>
          <div class="seo-stat-tile">
            <span class="seo-stat-label">Motoren</span>
            <span class="seo-stat-val">${model.engineCount} · ${escHtml(model.hpRange)}</span>
          </div>
        </div>
        <div class="seo-cta-row">
          <a href="${rootRel}index.html#vehicle/${escHtml(model.id)}" class="seo-btn-primary">Im interaktiven Showroom öffnen ➔</a>
          <a href="${rootRel}index.html#duel/${escHtml(model.id)}" class="seo-btn-secondary">Im Direktduell vergleichen ⚔</a>
        </div>
      </div>
    </section>

    <section class="seo-section">
      <h2 class="seo-h2">Fazit &amp; 5-Kategorien-Überblick <span class="seo-h2-sub">Referenz-Motorisierung</span></h2>
      ${verdictBlock}
      <div class="seo-pillars">
        ${pillarsHtml}
      </div>
    </section>

    <section class="seo-section">
      <h2 class="seo-h2">Alle Motoren &amp; Getriebe <span class="seo-h2-sub">${model.engineCount} ${model.engineCount === 1 ? 'Variante' : 'Varianten'} im Vergleich</span></h2>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead>
            <tr>
              <th>Motor / Code</th>
              <th>Kraftstoff</th>
              <th>Getriebe</th>
              <th>Gesamt</th>
              <th>Motor-Score</th>
              <th>0–100</th>
              <th>Verbrauch</th>
            </tr>
          </thead>
          <tbody>
${renderEngineRowsHtml(model.engines)}
          </tbody>
        </table>
      </div>
    </section>

    <section class="seo-section">
      <h2 class="seo-h2">Für wen lohnt sich der ${escHtml(model.gridLabel)}?</h2>
      <div class="seo-two-col">
        <div class="seo-subpanel is-good">
          <h3>Passt gut zu dir, wenn…</h3>
          <ul class="seo-list">
            ${idealList}
          </ul>
        </div>
        <div class="seo-subpanel is-warn">
          <h3>Eher nicht ideal, wenn…</h3>
          <ul class="seo-list">
            ${notIdealList}
          </ul>
        </div>
      </div>
    </section>

    <section class="seo-section">
      <h2 class="seo-h2">Typische Schwachstellen &amp; Reparaturkosten</h2>
      ${renderWatchoutsAndRepairs(model)}
    </section>

    <section class="seo-section">
      <h2 class="seo-h2">Ähnliche Modelle vergleichen</h2>
      <div class="seo-card-grid">
        ${related.map((m) => renderCatalogCardHtml(m, '../', rootRel)).join('\n        ')}
      </div>
      <div class="seo-cta-row" style="margin-top:1.25rem">
        <a href="${rootRel}index.html#vehicle/${escHtml(model.id)}" class="seo-btn-primary">Alle Details &amp; Ausstattung im Showroom ➔</a>
        <a href="${rootRel}autos/" class="seo-btn-secondary">Alle ${allModels.length} Modelle ansehen</a>
      </div>
    </section>`;

  const html = renderShell({
    rootRel,
    activeNav: 'autos',
    title,
    description,
    canonicalUrl,
    ogImage,
    ogImageAlt: `${model.fullName} — Bewertung, Motoren & Schwachstellen`,
    jsonLd,
    bodyHtml
  });

  writePage(`autos/${model.id}/index.html`, html);
}

function generateCatalogPage(models) {
  const rootRel = '../';
  const canonicalUrl = `${SITE_URL}/autos/`;
  const title = `Alle ${models.length} Gebrauchtwagen im Vergleich | Die besten Autos`;
  const description = truncateText(
    `Alle ${models.length} Gebrauchtwagen-Modelle mit Motoren, Getrieben, Gesamtbewertung, Stärken, Schwachstellen & Direktduell im Überblick.`,
    155
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: title,
        url: canonicalUrl,
        description,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: models.length,
          itemListElement: models.map((m, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_URL}/autos/${m.id}/`,
            name: m.fullName
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Alle Autos', item: canonicalUrl }
        ]
      }
    ]
  };

  const totalEngines = models.reduce((sum, m) => sum + m.engineCount, 0);
  const bodyHtml = `    <nav class="seo-crumbs" aria-label="Breadcrumb">
      <a href="${rootRel}index.html">Startseite</a>
      <span aria-hidden="true">/</span>
      <span>Alle Autos</span>
    </nav>

    <section class="seo-hero-simple">
      <span class="seo-kicker">Fahrzeug-Übersicht · ${models.length} Modelle · ${totalEngines} Motoren</span>
      <h1 class="seo-h1">Alle Gebrauchtwagen im Vergleich</h1>
      <p class="seo-lead">Wähle ein Modell für Motoren, Getriebe, Stärken, typische Schwachstellen und Reparaturkosten — oder starte direkt den interaktiven Showroom mit Filter &amp; Direktduell.</p>
      <div class="seo-cta-row">
        <a href="${rootRel}index.html#showroom" class="seo-btn-primary">Interaktiven Showroom öffnen ➔</a>
        <a href="${rootRel}top-10/" class="seo-btn-secondary">Top-10-Rankings ansehen</a>
      </div>
    </section>

    <section class="seo-section">
      <div class="seo-card-grid">
        ${models.map((m) => renderCatalogCardHtml(m, './', rootRel)).join('\n        ')}
      </div>
    </section>`;

  const html = renderShell({
    rootRel,
    activeNav: 'autos',
    title,
    description,
    canonicalUrl,
    ogImage: `${SITE_URL}/assets/brand/og-preview.jpg`,
    ogImageAlt: 'Die besten Autos — Alle Gebrauchtwagen im Vergleich',
    jsonLd,
    bodyHtml
  });

  writePage('autos/index.html', html);
}

function generateTop10Page(boards) {
  const rootRel = '../';
  const canonicalUrl = `${SITE_URL}/top-10/`;
  const title = 'Top 10 Gebrauchtwagen-Ranking | Die besten Autos';
  const description =
    'Die besten Gebrauchtwagen im Ranking: Gesamtsieger, zuverlässigste Motoren, sparsamste Modelle, größter Kofferraum & Top-Tipps unter 10.000 €.';

  const overallRows = boards[0] ? boards[0].rows : [];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: title,
        url: canonicalUrl,
        description,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: overallRows.length,
          itemListElement: overallRows.map((entry, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_URL}/autos/${entry.carId}/`,
            name: `${entry.gridLabel} (${entry.engineBadge})`
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Top 10', item: canonicalUrl }
        ]
      }
    ]
  };

  const boardsHtml = boards
    .map((board) => {
      const rowsHtml = board.rows
        .map(
          (entry, idx) => `<tr>
              <td class="seo-num"><strong>#${idx + 1}</strong></td>
              <td><a href="${rootRel}autos/${escHtml(entry.carId)}/">${escHtml(entry.gridLabel)}</a><span class="seo-eng-note">${escHtml(entry.yearMake)}</span></td>
              <td>${escHtml(entry.engineBadge)}</td>
              <td class="seo-num">${escHtml(entry.gbLabel || '—')}</td>
              <td class="seo-num"><span class="seo-grade ${escHtml(entry.piClassCss)}">${escHtml(entry.piBadgeText)}</span> ${escHtml(board.format(entry))}</td>
            </tr>`
        )
        .join('\n');
      return `<section class="seo-section">
      <h2 class="seo-h2">${escHtml(board.title)} <span class="seo-h2-sub">${escHtml(board.subtitle)}</span></h2>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead>
            <tr>
              <th>Platz</th>
              <th>Modell</th>
              <th>Motor</th>
              <th>Getriebe</th>
              <th>${escHtml(board.metricLabel)}</th>
            </tr>
          </thead>
          <tbody>
${rowsHtml}
          </tbody>
        </table>
      </div>
    </section>`;
    })
    .join('\n\n');

  const bodyHtml = `    <nav class="seo-crumbs" aria-label="Breadcrumb">
      <a href="${rootRel}index.html">Startseite</a>
      <span aria-hidden="true">/</span>
      <span>Top 10</span>
    </nav>

    <section class="seo-hero-simple">
      <span class="seo-kicker">Bestenlisten · Stand ${TODAY_ISO}</span>
      <h1 class="seo-h1">Top 10 Gebrauchtwagen-Ranking</h1>
      <p class="seo-lead">Ausgewählte Bestenlisten aus unserer Datenbank — von der Gesamtwertung über die zuverlässigsten Motoren bis zu sparsamen Alltagsautos und Empfehlungen unter 10.000 €.</p>
      <div class="seo-cta-row">
        <a href="${rootRel}index.html#top10" class="seo-btn-primary">Interaktives Top-10-Ranking mit Preisfilter öffnen ➔</a>
        <a href="${rootRel}autos/" class="seo-btn-secondary">Alle Modelle ansehen</a>
      </div>
    </section>

${boardsHtml}`;

  const html = renderShell({
    rootRel,
    activeNav: 'top10',
    title,
    description,
    canonicalUrl,
    ogImage: `${SITE_URL}/assets/brand/og-preview.jpg`,
    ogImageAlt: 'Die besten Autos — Top 10 Gebrauchtwagen-Ranking',
    jsonLd,
    bodyHtml
  });

  writePage('top-10/index.html', html);
}

function generateSitemap(models) {
  const entries = [
    { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/autos/`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE_URL}/top-10/`, changefreq: 'weekly', priority: '0.9' },
    ...models.map((m) => ({
      loc: `${SITE_URL}/autos/${m.id}/`,
      changefreq: 'monthly',
      priority: '0.8'
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (item) => `  <url>
    <loc>${escHtml(item.loc)}</loc>
    <lastmod>${TODAY_ISO}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  writePage('sitemap.xml', xml);
  return entries.length;
}

function main() {
  const ctx = loadAppContext();
  const models = collectModelSummaries(ctx);
  const boards = collectTop10Boards(ctx);

  generateCatalogPage(models);
  for (const model of models) {
    generateCarPage(model, models);
  }
  generateTop10Page(boards);
  const urlCount = generateSitemap(models);

  console.log(
    `Generated autos/index.html, ${models.length} car pages, top-10/index.html, and sitemap.xml (${urlCount} URLs).`
  );
}

main();
