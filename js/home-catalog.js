// ============================================================================
// AUTO DUEL — Homepage Landing Stage & Smash Contender Catalog
// ============================================================================

const GITHUB_COMMIT_API_URL = 'https://api.github.com/repos/DevDinges/DieBestenAutos/commits/main';
const GITHUB_COMMITS_WEB_URL = 'https://github.com/DevDinges/DieBestenAutos/commits/main/';
const HOME_DEV_COMMIT_CACHE_KEY = 'autoduel_latest_commit_v2';
const HOME_DEV_COMMIT_CACHE_TTL_MS = 15 * 60 * 1000;
const HOME_DEV_FALLBACK_DATE_ISO = '2026-11-26T12:00:00Z';

let latestRepoCommit = null;

function formatHomeDevCommitDate(dateIso) {
  if (!dateIso) return '';
  const dt = new Date(dateIso);
  if (Number.isNaN(dt.getTime())) return '';
  const locale = currentLang === 'de' ? 'de-DE' : currentLang === 'ru' ? 'ru-RU' : 'en-US';
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(dt);
  } catch (_err) {
    return dt.toISOString().slice(0, 10);
  }
}

function renderHomeDevBanner() {
  const ui = t();
  const tooltipEl = document.getElementById('home-version-tooltip');
  if (!tooltipEl) return;
  const hasCommit = Boolean(latestRepoCommit && latestRepoCommit.title);
  const formattedDate = formatHomeDevCommitDate(
    (hasCommit && latestRepoCommit.dateIso) || HOME_DEV_FALLBACK_DATE_ISO
  );
  const metaLabel = formattedDate
    ? `${ui.homeDevLatestLabel} (${formattedDate}):`
    : `${ui.homeDevLatestLabel}:`;
  const titleHtml = hasCommit
    ? `&ldquo;${escapeHtmlAttr(latestRepoCommit.title)}&rdquo;`
    : escapeHtmlAttr(ui.homeDevChangelog);
  tooltipEl.innerHTML = `<span class="home-dev-commit-meta">${escapeHtmlAttr(metaLabel)}</span><span class="home-dev-commit-title">${titleHtml}</span>`;
}

function readCachedHomeDevCommit() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HOME_DEV_COMMIT_CACHE_KEY) || 'null');
    if (!parsed || !parsed.title) return false;
    latestRepoCommit = {
      title: String(parsed.title),
      dateIso: parsed.dateIso ? String(parsed.dateIso) : '',
      commitUrl: parsed.commitUrl ? String(parsed.commitUrl) : ''
    };
    return (
      typeof parsed.fetchedAt === 'number' &&
      Date.now() - parsed.fetchedAt < HOME_DEV_COMMIT_CACHE_TTL_MS
    );
  } catch (_err) {
    return false;
  }
}

function persistHomeDevCommitCache(commitObj) {
  try {
    localStorage.setItem(
      HOME_DEV_COMMIT_CACHE_KEY,
      JSON.stringify({ ...commitObj, fetchedAt: Date.now() })
    );
  } catch (_err) {
    /* ignore storage errors */
  }
}

async function fetchLatestHomeDevCommit() {
  const res = await fetch(GITHUB_COMMIT_API_URL, {
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!res.ok) return null;
  const data = await res.json();
  const commit = data && data.commit ? data.commit : {};
  const title = String(commit.message || '')
    .split(/\r?\n/)[0]
    .trim();
  if (!title) return null;
  const committerDate = commit.committer ? commit.committer.date : '';
  const authorDate = commit.author ? commit.author.date : '';
  const commitUrl = data && data.html_url ? String(data.html_url) : GITHUB_COMMITS_WEB_URL;
  return { title, dateIso: committerDate || authorDate || '', commitUrl };
}

async function initHomeDevBanner() {
  const tooltipEl = document.getElementById('home-version-tooltip');
  if (!tooltipEl) return;

  const cacheFresh = readCachedHomeDevCommit();
  renderHomeDevBanner();
  if (cacheFresh) return;

  try {
    const freshCommit = await fetchLatestHomeDevCommit();
    if (!freshCommit) return;
    latestRepoCommit = freshCommit;
    persistHomeDevCommitCache(freshCommit);
    renderHomeDevBanner();
  } catch (_err) {
    /* ignore network errors */
  }
}

function setTextById(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function renderHomeCopyAndPillars(ui) {
  const carCount = Array.isArray(CAR_ROSTER) ? CAR_ROSTER.length : 0;
  const engineCount = Array.isArray(CAR_ROSTER)
    ? CAR_ROSTER.reduce((sum, c) => sum + (Array.isArray(c.engines) ? c.engines.length : 0), 0)
    : 0;
  const pillarCount = Array.isArray(STAT_PILLARS) ? STAT_PILLARS.length : 0;
  const ratingCount = Array.isArray(STAT_PILLARS)
    ? STAT_PILLARS.reduce(
        (sum, p) => sum + (Array.isArray(p.subRatings) ? p.subRatings.length : 0),
        0
      )
    : 0;
  const fmt = (str) =>
    String(str || '')
      .replace(/\{cars\}/g, carCount)
      .replace(/\{engines\}/g, engineCount)
      .replace(/\{pillars\}/g, pillarCount)
      .replace(/\{ratings\}/g, ratingCount);

  setTextById('home-kicker-label', ui.homeEarlyAccess);
  setTextById('home-kicker', fmt(ui.homeKicker));
  setTextById('home-intro', fmt(ui.homeIntro));
  setTextById('home-start-btn-text', ui.homeStartBtn);
  setTextById('home-roster-meta', fmt(ui.homeRosterMeta));
  setTextById('home-upcoming-label', ui.homeUpcomingLabel);
  setTextById('home-upcoming-enthusiast', ui.homeUpcomingEnthusiast || ui.homeEnthusiastTitle);
  setTextById('home-upcoming-ranking', ui.homeUpcomingRanking);
  setTextById('home-upcoming-ranking-sub', ui.homeUpcomingRankingSub);
  setTextById('home-upcoming-mystery', ui.homeUpcomingMystery);
  setTextById('home-upcoming-suggestion', ui.homeUpcomingSuggestion);

  const brandHomeBtn = document.getElementById('hud-brand-home-btn');
  if (brandHomeBtn) brandHomeBtn.title = ui.homeBrandTooltip;

  const pillarsStrip = document.getElementById('home-pillars-strip');
  if (pillarsStrip) {
    pillarsStrip.innerHTML = STAT_PILLARS.map(
      (p) =>
        `<div class="home-pillar-chip"><span class="home-pillar-chip-icon">${PILLAR_ICONS[p.id] || ''}</span><span class="home-pillar-chip-label">${p.number}. ${p.label[currentLang] || p.label.en}</span></div>`
    ).join('');
  }
}

function populateMarqueeWing(marqueeEl, cars, faceLeft) {
  if (!marqueeEl || marqueeEl.dataset.populated) return;
  const buildMarqueeTile = (baseCar, isPriority = false) => {
    const isLeftAsset = (baseCar.imageFacing || 'right') === 'left';
    const shouldMirror = faceLeft ? !isLeftAsset : isLeftAsset;
    const mirrorClass = shouldMirror ? 'mirrored-car' : '';
    const priorityAttr = isPriority ? ' fetchpriority="high"' : '';
    return `
      <div class="home-marquee-tile">
        <div class="home-marquee-thumb-wrap">
          <img class="home-marquee-thumb ${mirrorClass}" src="${getCarThumbSrc(baseCar.image)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${baseCar.image}';}" alt="" decoding="async"${priorityAttr} draggable="false" />
        </div>
        <div class="home-marquee-nameplate">
          <span class="home-marquee-name">${getSmashGridLabel(baseCar)}</span>
        </div>
      </div>
    `;
  };

  const firstSetHtml = cars.map((car, idx) => buildMarqueeTile(car, idx < 5)).join('');
  const repeatSetHtml = cars.map((car) => buildMarqueeTile(car, false)).join('');
  marqueeEl.innerHTML = `
    <div class="home-marquee-track is-loading">
      <div class="home-marquee-set">${firstSetHtml}</div>
      <div class="home-marquee-set">${repeatSetHtml}</div>
    </div>
  `;
  const trackEl = marqueeEl.querySelector('.home-marquee-track');
  if (trackEl) trackEl.style.animationDuration = `${Math.max(22, Math.round(cars.length * 2.6))}s`;

  let settledCount = 0;
  const targetInitial = Math.min(5, cars.length);
  const unlockTrack = () => trackEl && trackEl.classList.remove('is-loading');
  const safetyTimer = setTimeout(unlockTrack, 900);

  marqueeEl.querySelectorAll('.home-marquee-thumb').forEach((img, idx) => {
    const markLoaded = () => {
      img.classList.add('is-loaded');
      if (idx < targetInitial && ++settledCount >= targetInitial) {
        clearTimeout(safetyTimer);
        unlockTrack();
      }
    };
    if (img.complete && img.naturalWidth > 0) markLoaded();
    else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }
  });
  marqueeEl.dataset.populated = 'true';
}

function renderHomeLanding() {
  renderHomeDevBanner();
  renderHomeCopyAndPillars(t());
  const orderedCars = [...CAR_ROSTER].sort(
    (a, b) =>
      (a.popularity ?? a.gridOrder ?? Number(a.number)) -
      (b.popularity ?? b.gridOrder ?? Number(b.number))
  );
  const leftCars = orderedCars.filter((_, i) => i % 2 === 0);
  const rightCars = orderedCars.filter((_, i) => i % 2 === 1);
  populateMarqueeWing(document.getElementById('home-marquee-left'), leftCars, false);
  populateMarqueeWing(document.getElementById('home-marquee-right'), rightCars, true);
}

// Update Static HUD Text for Current Language

function getSmashGridLabel(baseCar) {
  return baseCar.gridLabel || baseCar.shortTitle || baseCar.fullName;
}

function getCarAlphabeticalSortKey(baseCar) {
  const brand = getCarBrand(baseCar);
  const label = getSmashGridLabel(baseCar);
  if (!brand) return label;
  if (label.toLowerCase().startsWith(brand.toLowerCase())) return label;
  const cleaned = label.replace(/^(?:VW|Mercedes)\s+/i, '');
  return `${brand} ${cleaned}`.trim();
}

function getCarThumbSrc(imagePath) {
  return imagePath
    ? imagePath.replace(/^assets\/([^/]+)\.(png|jpe?g|webp)$/i, 'assets/thumbs/$1.webp')
    : '';
}

function getCarTypeLabel(typeKey) {
  const ui = t();
  const map = {
    subcompact: ui.carTypeSubcompact,
    hatchback: ui.carTypeHatchback,
    'hot-hatch': ui.carTypeHotHatch,
    sedan: ui.carTypeSedan,
    suv: ui.carTypeSuv,
    roadster: ui.carTypeRoadster || 'Roadster',
    coupe: ui.carTypeCoupe || 'Coupé',
    'sports-sedan': ui.carTypeSportsSedan || 'Sports Sedan'
  };
  return map[typeKey] || typeKey;
}

function formatEngineCount(count) {
  const ui = t();
  if (currentLang === 'ru') {
    const mod100 = count % 100;
    const mod10 = count % 10;
    if (mod10 === 1 && mod100 !== 11) return `${count} ${ui.engineSingular}`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} ${ui.engineFew}`;
    return `${count} ${ui.enginesCount}`;
  }
  return `${count} ${count === 1 ? ui.engineSingular : ui.enginesCount}`;
}

function getCarPowerRange(baseCar) {
  const hps = (baseCar.engines || []).map((e) => getEngineHp(e)).filter((n) => n > 0);
  if (!hps.length) return '';
  const min = Math.min(...hps);
  const max = Math.max(...hps);
  const unit = currentLang === 'de' ? 'PS' : currentLang === 'ru' ? 'л.с.' : 'HP';
  return min === max ? `${min} ${unit}` : `${min}–${max} ${unit}`;
}

const BRAND_UPPERCASE_ACRONYMS = new Set(['BMW', 'VW', 'MG', 'BYD', 'GWM', 'GMC']);

function getCarBrand(car) {
  const raw = String((car && car.yearMake) || '')
    .replace(/^\d{4}(?:\s*[-–—]\s*\d{4})?\s+/, '')
    .trim();
  if (!raw) return '';
  return raw
    .split(/\s+/)
    .map((word) =>
      word
        .split('-')
        .map((part) => {
          const upper = part.toUpperCase();
          if (BRAND_UPPERCASE_ACRONYMS.has(upper)) return upper;
          return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
        })
        .join('-')
    )
    .join(' ');
}

function getCatalogBrands() {
  const counts = new Map();
  getActiveRoster().forEach((car) => {
    const label = getCarBrand(car);
    if (!label) return;
    const key = label.toLowerCase();
    const existing = counts.get(key);
    if (existing) existing.count += 1;
    else counts.set(key, { key, label, count: 1 });
  });
  return Array.from(counts.values()).sort((a, b) => a.label.localeCompare(b.label));
}

function renderBrandDropdown() {
  const ui = t();
  const brands = getCatalogBrands();
  const active = brands.find((b) => b.key === catalogBrand) || null;
  if (catalogBrand !== 'all' && !active) {
    catalogBrand = 'all';
  }
  const curEl = document.getElementById('catalog-brand-current');
  const menuEl = document.getElementById('catalog-brand-menu');
  if (curEl) curEl.textContent = active ? active.label : ui.brandAll;
  if (!menuEl) return;

  const options = [{ key: 'all', label: ui.brandAll, count: getActiveRoster().length }].concat(
    brands
  );
  menuEl.innerHTML = options
    .map(
      (b) =>
        `<button type="button" class="sort-custom-option brand-custom-option ${catalogBrand === b.key ? 'selected' : ''}" data-brand-val="${escapeHtmlAttr(b.key)}"><span>${escapeHtmlAttr(b.label)}</span><span class="brand-option-count">${b.count}</span></button>`
    )
    .join('');

  menuEl.querySelectorAll('[data-brand-val]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      catalogBrand = btn.getAttribute('data-brand-val') || 'all';
      toggleDropdownMenu(
        document.getElementById('catalog-brand-dropdown'),
        document.getElementById('catalog-brand-trigger'),
        false
      );
      renderBrandDropdown();
      renderSmashPicker();
    })
  );
}

function syncFilterPillsScrollFades() {
  const wrap = document.getElementById('catalog-filter-pills-wrap');
  const scroller = document.getElementById('catalog-filter-pills');
  if (!wrap || !scroller) return;
  const maxScroll = scroller.scrollWidth - scroller.clientWidth;
  const hasOverflow = maxScroll > 2;
  wrap.classList.toggle('has-scroll-left', hasOverflow && scroller.scrollLeft > 2);
  wrap.classList.toggle('has-scroll-right', hasOverflow && scroller.scrollLeft < maxScroll - 2);
}

function renderCatalogFilters() {
  const ui = t();
  const container = document.getElementById('catalog-filter-pills');
  if (!container) return;
  const types = [{ key: 'all', label: ui.filterAll }].concat(
    getActiveCarTypeOrder().map((k) => ({ key: k, label: getCarTypeLabel(k) }))
  );
  container.innerHTML = types
    .map(
      (item) =>
        `<button type="button" class="filter-pill-btn ${catalogFilter === item.key ? 'active' : ''}" data-filter="${item.key}">${item.label}</button>`
    )
    .join('');
  container.querySelectorAll('[data-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      catalogFilter = btn.getAttribute('data-filter') || 'all';
      renderCatalogFilters();
      renderSmashPicker();
    })
  );
  requestAnimationFrame(syncFilterPillsScrollFades);
}

function renderSortDropdown() {
  const ui = t();
  const options = [
    { val: 'popularity', label: ui.sortPopularity },
    { val: 'curated', label: ui.sortCurated },
    { val: 'score-desc', label: ui.sortScore },
    { val: 'price-asc', label: ui.sortPrice },
    { val: 'power-desc', label: ui.sortPower },
    { val: 'name-asc', label: ui.sortName }
  ];
  const active = options.find((o) => o.val === catalogSort) || options[0];
  setTextById('catalog-sort-current', active.label);
  const menuEl = document.getElementById('catalog-sort-menu');
  if (!menuEl) return;
  menuEl.innerHTML = options
    .map(
      (o) =>
        `<button type="button" class="sort-custom-option ${o.val === catalogSort ? 'selected' : ''}" data-sort-val="${o.val}">${o.label}</button>`
    )
    .join('');
  menuEl.querySelectorAll('[data-sort-val]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      catalogSort = btn.getAttribute('data-sort-val') || 'popularity';
      toggleDropdownMenu(
        document.getElementById('catalog-sort-dropdown'),
        document.getElementById('catalog-sort-trigger'),
        false
      );
      renderSortDropdown();
      renderSmashPicker();
    })
  );
}

let searchHelpPinned = false;
let searchHelpLeaveTimer = null;

function setSearchHelpOpen(isOpen) {
  const btn = document.getElementById('catalog-search-help-btn');
  const popover = document.getElementById('catalog-search-help-popover');
  if (!btn || !popover) return;
  btn.classList.toggle('is-open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
  popover.classList.toggle('open', isOpen);
  popover.setAttribute('aria-hidden', String(!isOpen));
}

function closeSearchHelpPopover() {
  clearTimeout(searchHelpLeaveTimer);
  searchHelpLeaveTimer = null;
  searchHelpPinned = false;
  setSearchHelpOpen(false);
}

function renderSearchHelpPopover() {
  const ui = t();
  const btn = document.getElementById('catalog-search-help-btn');
  const popover = document.getElementById('catalog-search-help-popover');
  if (btn) {
    btn.removeAttribute('title');
    btn.setAttribute('aria-label', ui.searchHelpTooltip);
  }
  if (!popover) return;

  const rows = [
    { method: ui.searchMethodBrand, examples: ['Toyota', 'Honda'] },
    { method: ui.searchMethodModel, examples: ['Auris', 'Civic'] },
    { method: ui.searchMethodEngine, examples: ['1.8', 'K20'] },
    { method: ui.searchMethodYear, examples: ['2010', '2010-2014'] },
    { method: ui.searchMethodPower, examples: [ui.searchExPower1, ui.searchExPower2] },
    { method: ui.searchMethodPrice, examples: ['<8000€', '6000-9000€'] },
    { method: ui.searchMethodFuel, examples: [ui.searchExFuel1, ui.searchExFuel2] },
    { method: ui.searchMethodDrive, examples: ['AWD', 'SUV'] },
    { method: ui.searchMethodTier, examples: [ui.searchExTier, ui.searchExCombo] }
  ];

  const rowsHtml = rows
    .map(
      (r) => `
        <div class="search-help-row">
          <span class="search-help-method">${r.method}</span>
          <div class="search-help-chips">
            ${r.examples
              .map(
                (ex) =>
                  `<button type="button" class="search-help-chip" data-search-example="${escapeHtmlAttr(ex)}">${escapeHtmlAttr(ex)}</button>`
              )
              .join('')}
          </div>
        </div>
      `
    )
    .join('');

  popover.innerHTML = `
    <div class="search-help-header">
      <span class="search-help-title">${ui.searchHelpTitle}</span>
      <span class="search-help-sub">${ui.searchHelpHint}</span>
    </div>
    <div class="search-help-list">${rowsHtml}</div>
    <div class="search-help-footer">${ui.searchHelpFooter}</div>
  `;

  popover.querySelectorAll('.search-help-chip[data-search-example]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const ex = chip.getAttribute('data-search-example') || '';
      const searchInput = document.getElementById('catalog-search');
      catalogQuery = ex;
      if (searchInput) {
        searchInput.value = ex;
        searchInput.focus();
      }
      closeSearchHelpPopover();
      renderSmashPicker();
    });
  });
}

const ENGINE_BRAND_STRIP_RE =
  /\b(?:bmw|volvo|psa|renault|mercedes(?:-benz)?|audi|toyota|honda|ford|peugeot|citro[eë]n|mazda|kia|hyundai|vw|volkswagen|skoda|škoda|seat|opel|vauxhall|nissan|subaru|suzuki|fiat|alfa(?:\s+romeo)?|porsche|lexus|mini|mitsubishi|chrysler|chevrolet|jaguar|land\s+rover|saab|dacia|\d*-?seater)\b/gi;

function escapeSearchRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesSearchWordStart(hay, tok) {
  const escaped = escapeSearchRegex(tok);
  const target = foldSearchText(hay);
  if (/^\d+\.\d+$/.test(tok)) {
    return new RegExp(`(?:^|[^a-z0-9.])${escaped}(?![0-9])`, 'i').test(target);
  }
  return new RegExp(`(?:^|[^a-z0-9])${escaped}`, 'i').test(target);
}

function normalizeCatalogQueryStr(rawQuery) {
  return foldSearchText(rawQuery)
    .trim()
    .replace(/(\d)[,.](\d{3})(?!\d)/g, '$1$2')
    .replace(/€\s*(\d)/g, '€$1')
    .replace(/(\d)\s*[–—-]\s*(€?\d)/g, '$1-$2')
    .replace(/([<>]=?)\s*(€?\d)/g, '$1$2')
    .replace(/(\d+(?:-\d+)?\+?)\s*(hp|ps|л\.с\.|лс|€|eur)(?=\s|$)/gi, '$1$2');
}

function getEngineCodeSearchText(eng, pickTxt) {
  if (eng.engineCodeSearch) return eng.engineCodeSearch;
  const specs = eng.subStats?.powertrainDurability?.specBreakdown?.engineName?.specs;
  const entry = Array.isArray(specs) ? specs.find((s) => s.k === 'engineCode') : null;
  return entry ? pickTxt(entry.v) : '';
}

function buildEngineSearchHay(baseCar, eng, fuelLabels) {
  const cat = getEngineCategory(eng);
  const subEn = (eng.engineSubLabel?.en || '').replace(ENGINE_BRAND_STRIP_RE, ' ');
  const subCur = (eng.engineSubLabel?.[currentLang] || '').replace(ENGINE_BRAND_STRIP_RE, ' ');
  const pickTxt = (v) =>
    !v ? '' : typeof v === 'string' ? v : `${v.en || ''} ${v[currentLang] || ''}`;
  const gbSearch =
    Array.isArray(eng.gearboxes) && baseCar.sharedGearboxes
      ? eng.gearboxes
          .map((g) => {
            const sg = baseCar.sharedGearboxes[g.id] || {};
            return `${g.category || sg.category || ''} ${g.id || ''} ${pickTxt(g.label || sg.label)} ${pickTxt(g.shortLabel || sg.shortLabel)} ${pickTxt(g.subLabel || sg.subLabel)}`;
          })
          .join(' ')
      : eng.gearboxSearch || '';
  const engCode = getEngineCodeSearchText(eng, pickTxt).replace(ENGINE_BRAND_STRIP_RE, ' ');
  return `${eng.engineBadge || ''} ${eng.fullName || ''} ${eng.fuelType || ''} ${fuelLabels[cat] || ''} ${eng.drivetrain || ''} ${subEn} ${subCur} ${gbSearch} ${engCode}`.toLowerCase();
}

function testNumericCmp(actual, op, val) {
  if (op === '>') return actual > val;
  if (op === '>=') return actual >= val;
  if (op === '<') return actual < val;
  if (op === '<=') return actual <= val;
  return actual === val;
}

function matchPowerSearchToken(tok, engineMatchers) {
  const powerMatch = tok.match(/^(>=|<=|>|<)?(\d{2,4})(?:-(\d{2,4}))?(\+)?(?:hp|ps|л\.с\.|лс)$/);
  if (powerMatch) {
    const [, op, v1Str, v2Str, plus] = powerMatch;
    const v1 = Number(v1Str);
    if (v2Str) {
      const [lo, hi] = [Math.min(v1, Number(v2Str)), Math.max(v1, Number(v2Str))];
      engineMatchers.push((eng) => eng.hp > 0 && eng.hp >= lo && eng.hp <= hi);
    } else if (plus) {
      engineMatchers.push((eng) => eng.hp > 0 && eng.hp >= v1);
    } else {
      engineMatchers.push((eng) => eng.hp > 0 && testNumericCmp(eng.hp, op || '=', v1));
    }
    return true;
  }
  const barePowerMatch = tok.match(/^(>=|<=|>|<)(\d{2,3})$|^(\d{2,3})\+$/);
  if (!barePowerMatch) return false;
  if (barePowerMatch[3]) {
    const v = Number(barePowerMatch[3]);
    engineMatchers.push((eng) => eng.hp > 0 && eng.hp >= v);
  } else {
    const [, op, vStr] = barePowerMatch;
    engineMatchers.push((eng) => eng.hp > 0 && testNumericCmp(eng.hp, op, Number(vStr)));
  }
  return true;
}

function matchYearToken(tok, startY, endY, carHay) {
  const yearRange = tok.match(/^(19\d{2}|20\d{2})-(19\d{2}|20\d{2})$/);
  if (yearRange) {
    if (!startY) return false;
    const [y1, y2] = [Number(yearRange[1]), Number(yearRange[2])];
    return startY <= Math.max(y1, y2) && endY >= Math.min(y1, y2);
  }
  const yearSingle = tok.match(/^(19\d{2}|20\d{2})$/);
  if (yearSingle) {
    const y = Number(yearSingle[1]);
    return (startY && startY <= y && y <= endY) || matchesSearchWordStart(carHay, tok);
  }
  const yearCmp = tok.match(/^(>=|<=|>|<)(19\d{2}|20\d{2})$/);
  if (!yearCmp) return null;
  if (!startY) return false;
  const [, op, yStr] = yearCmp;
  const targetVal = op === '>' || op === '>=' ? endY : startY;
  return testNumericCmp(targetVal, op, Number(yStr));
}

function matchYearOrPriceToken(tok, startY, endY, medianUsedNum, carHay) {
  const yearRes = matchYearToken(tok, startY, endY, carHay);
  if (yearRes !== null) return yearRes;
  const priceMatch = tok.match(
    /^(>=|<=|>|<)?€?(\d{3,6})(?:-€?(\d{3,6}))?(?:€|eur)$|^(>=|<=|>|<)€(\d{3,6})$|^(>=|<=|>|<)(\d{4,6})$/
  );
  if (!priceMatch) return null;
  const op = priceMatch[1] || priceMatch[4] || priceMatch[6] || '';
  const v1 = Number(priceMatch[2] || priceMatch[5] || priceMatch[7]);
  if (priceMatch[3]) {
    const v2 = Number(priceMatch[3]);
    return medianUsedNum >= Math.min(v1, v2) && medianUsedNum <= Math.max(v1, v2);
  }
  if (op) return testNumericCmp(medianUsedNum, op, v1);
  return Math.abs(medianUsedNum - v1) <= 500 || matchesSearchWordStart(carHay, tok);
}

function matchesCatalogToken(tok, ctx) {
  if (matchPowerSearchToken(tok, ctx.engineMatchers)) return true;
  const ypRes = matchYearOrPriceToken(tok, ctx.startY, ctx.endY, ctx.medianUsedNum, ctx.carHay);
  if (ypRes !== null) return ypRes;

  const tierMatch = tok.match(/^(s\+|s|a|b|c|d|f|а|в|с)-(?:class|klasse|класс)$/);
  if (tierMatch) {
    const tierMap = { а: 'a', в: 'b', с: 'c' };
    return ctx.idx.piClass.toLowerCase() === (tierMap[tierMatch[1]] || tierMatch[1]);
  }
  if (/^(automatic|auto|automatik|автомат|акпп)$/.test(tok)) {
    ctx.engineMatchers.push((eng) =>
      /(e-?cvt|\bcvt\b|\bdsg\b|s-?tronic|\bdct\b|powershift|multidrive|[4-9]g-?tronic|\b[4-9]-?at\b|automatik|automatic|акпп|вариатор)/i.test(
        eng.hay
      )
    );
    return true;
  }
  if (/^(manual|schalter|schaltgetriebe|механика|мкпп)$/.test(tok)) {
    ctx.engineMatchers.push((eng) =>
      /(\b[5-6]-?mt\b|manual|schaltgetriebe|schalter|мкпп)/i.test(eng.hay)
    );
    return true;
  }
  if (matchesSearchWordStart(ctx.carHay, tok)) return true;
  ctx.engineMatchers.push((eng) => matchesSearchWordStart(eng.hay, tok));
  return true;
}

function matchesCatalogQuery(item, rawQuery) {
  const tokens = normalizeCatalogQueryStr(rawQuery).split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;

  const ui = t();
  const { baseCar, idx, medianUsedNum } = item;
  const fuelLabels = {
    petrol: ui.engineCategoryPetrol,
    diesel: ui.engineCategoryDiesel,
    hybrid: ui.engineCategoryHybrid
  };
  const years = String(baseCar.yearMake || '').match(/\d{4}/g) || [];
  const startY = years.length ? Number(years[0]) : 0;
  const endY = years.length > 1 ? Number(years[years.length - 1]) : startY;
  const typeLabel = getCarTypeLabel(getCarType(baseCar));
  const carHay =
    `${baseCar.fullName} ${getSmashGridLabel(baseCar)} ${baseCar.yearMake} ${baseCar.drivetrain} ${baseCar.carType} ${typeLabel}`.toLowerCase();
  const engineEntries = (baseCar.engines || []).map((e) => ({
    hp: getEngineHp(e),
    hay: buildEngineSearchHay(baseCar, e, fuelLabels)
  }));
  const engineMatchers = [];
  const ctx = { startY, endY, medianUsedNum, carHay, idx, engineMatchers };

  if (!tokens.every((tok) => matchesCatalogToken(tok, ctx))) return false;
  if (!engineMatchers.length) return true;
  return engineEntries.some((eng) => engineMatchers.every((fn) => fn(eng)));
}

function toggleDropdownMenu(wrap, trigger, isOpen) {
  if (wrap) wrap.classList.toggle('open', isOpen);
  if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
}

function initSearchHelpControl(closeOthers) {
  const searchWrap = document.getElementById('catalog-search-wrap');
  const helpBtn = document.getElementById('catalog-search-help-btn');
  const helpPopover = document.getElementById('catalog-search-help-popover');
  if (!searchWrap || !helpBtn || !helpPopover) return;

  const cancelLeave = () => {
    clearTimeout(searchHelpLeaveTimer);
    searchHelpLeaveTimer = null;
  };
  const scheduleLeave = () => {
    if (searchHelpPinned) return;
    cancelLeave();
    searchHelpLeaveTimer = setTimeout(() => {
      if (!searchHelpPinned) setSearchHelpOpen(false);
    }, 150);
  };
  const openFromHover = () => {
    cancelLeave();
    closeOthers();
    setSearchHelpOpen(true);
  };

  helpBtn.addEventListener('mouseenter', openFromHover);
  helpPopover.addEventListener('mouseenter', openFromHover);
  helpBtn.addEventListener('mouseleave', scheduleLeave);
  helpPopover.addEventListener('mouseleave', scheduleLeave);
  helpBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cancelLeave();
    searchHelpPinned = !searchHelpPinned;
    if (searchHelpPinned) closeOthers();
    setSearchHelpOpen(searchHelpPinned);
  });
  document.addEventListener('click', (e) => {
    if (!searchWrap.contains(e.target)) closeSearchHelpPopover();
  });
}

function initCatalogDropdownControl(wrap, trigger, onBeforeOpen) {
  if (!wrap || !trigger) return;
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    onBeforeOpen();
    toggleDropdownMenu(wrap, trigger, !wrap.classList.contains('open'));
  });
  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) toggleDropdownMenu(wrap, trigger, false);
  });
}

function initCatalogControls() {
  const searchInput = document.getElementById('catalog-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      catalogQuery = e.target.value || '';
      renderSmashPicker();
    });
  }
  const brandWrap = document.getElementById('catalog-brand-dropdown');
  const brandTrigger = document.getElementById('catalog-brand-trigger');
  const sortWrap = document.getElementById('catalog-sort-dropdown');
  const sortTrigger = document.getElementById('catalog-sort-trigger');

  initSearchHelpControl(() => {
    toggleDropdownMenu(brandWrap, brandTrigger, false);
    toggleDropdownMenu(sortWrap, sortTrigger, false);
  });
  initCatalogDropdownControl(brandWrap, brandTrigger, () => {
    closeSearchHelpPopover();
    toggleDropdownMenu(sortWrap, sortTrigger, false);
  });
  initCatalogDropdownControl(sortWrap, sortTrigger, () => {
    closeSearchHelpPopover();
    toggleDropdownMenu(brandWrap, brandTrigger, false);
  });

  const pickCancelBtn = document.getElementById('smash-pick-cancel-btn');
  if (pickCancelBtn) {
    pickCancelBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      smashDuelPickMode = false;
      renderSmashPicker();
    });
  }

  const filterPills = document.getElementById('catalog-filter-pills');
  if (filterPills) {
    filterPills.addEventListener('scroll', syncFilterPillsScrollFades, { passive: true });
    filterPills.addEventListener(
      'wheel',
      (e) => {
        if (filterPills.scrollWidth <= filterPills.clientWidth) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          filterPills.scrollBy({ left: e.deltaY, behavior: 'auto' });
        }
      },
      { passive: false }
    );
    window.addEventListener('resize', syncFilterPillsScrollFades);
  }
}

function syncVehicleViewAfterSlotClear(slot, prevLeftId, prevRightId) {
  const reset =
    slot === 'both' ||
    (slot === 'p1' && vehicleViewCarId === prevLeftId) ||
    (slot === 'p2' && vehicleViewCarId === prevRightId);
  if (!reset) return;
  vehicleViewCarId = selectedLeftId || selectedRightId || null;
  vehicleViewEngineId = selectedLeftId
    ? selectedLeftEngineId
    : selectedRightId
      ? selectedRightEngineId
      : null;
  vehicleViewGearboxId = selectedLeftId
    ? selectedLeftGearboxId
    : selectedRightId
      ? selectedRightGearboxId
      : null;
}

function clearSmashSlotSelection(slot) {
  cancelDuelTransition();
  const prevLeftId = selectedLeftId;
  const prevRightId = selectedRightId;
  if (slot === 'p1' || slot === 'both') {
    selectedLeftId = null;
    selectedLeftEngineId = null;
    selectedLeftGearboxId = null;
  }
  if (slot === 'p2' || slot === 'both') {
    selectedRightId = null;
    selectedRightEngineId = null;
    selectedRightGearboxId = null;
  }
  activeRosterTarget = slot === 'p2' ? 'p2' : 'p1';
  syncVehicleViewAfterSlotClear(slot, prevLeftId, prevRightId);
  smashPickerForceOpen = false;
  updateArena();
}

function updateSmashModeHeaderCopy(ui, bothSelected) {
  const titleEl = document.getElementById('smash-title');
  const hintEl = document.getElementById('smash-hint');
  const cancelBtn = document.getElementById('smash-pick-cancel-btn');
  if (smashDuelPickMode) {
    if (titleEl) {
      titleEl.textContent = activeRosterTarget === 'p2' ? ui.smashPickC2Title : ui.smashPickC1Title;
    }
    if (hintEl) hintEl.textContent = ui.smashDirectPickHint;
    if (cancelBtn) {
      cancelBtn.textContent = ui.smashPickCancel;
      cancelBtn.hidden = false;
    }
    return;
  }
  if (titleEl) titleEl.textContent = ui.smashTitle;
  if (hintEl) hintEl.textContent = bothSelected ? ui.smashReadyHint : ui.smashPickingHint;
  if (cancelBtn) cancelBtn.hidden = true;
}

function renderSmashHeaderAndSlots(ui, slotsBar) {
  updateSmashModeHeaderCopy(ui, Boolean(selectedLeftId && selectedRightId));

  const smashWeightsBtn = document.getElementById('smash-weights-cta-btn');
  const smashWeightsTitle = document.getElementById('smash-weights-cta-title');
  const smashWeightsSub = document.getElementById('smash-weights-cta-sub');
  const isCustomW = typeof hasCustomPillarWeights === 'function' && hasCustomPillarWeights();
  if (smashWeightsBtn) smashWeightsBtn.classList.toggle('has-custom-weights', isCustomW);
  if (smashWeightsTitle) smashWeightsTitle.textContent = ui.stageWeightsTitle || 'PRIORITY WEIGHTS';
  if (smashWeightsSub) {
    smashWeightsSub.textContent = isCustomW
      ? ui.stageWeightsSubActive || 'Custom active ✓'
      : ui.stageWeightsSubDefault || 'Tailor scores to you';
  }

  const leftBase = selectedLeftId ? getBaseCarById(selectedLeftId) : null;
  const rightBase = selectedRightId ? getBaseCarById(selectedRightId) : null;
  const buildSlot = (slot, tag, base) =>
    `<div class="smash-slot-pill slot-${slot} ${activeRosterTarget === slot ? 'is-target' : ''}" data-slot="${slot}" role="button" tabindex="0"><span class="smash-slot-tag ${slot}">${tag}</span><span>${base ? getSmashGridLabel(base) : ui.chooseCarPlaceholder}</span>${base ? `<button type="button" class="smash-slot-clear" data-clear-slot="${slot}" title="${ui.smashClearSlot}">✕</button>` : ''}</div>`;
  slotsBar.innerHTML = `${buildSlot('p1', 'C1', leftBase)}${buildSlot('p2', 'C2', rightBase)}`;

  slotsBar.querySelectorAll('.smash-slot-pill').forEach((pill) => {
    const activate = (e) => {
      if (e.target.closest('[data-clear-slot]')) return;
      activeRosterTarget = pill.getAttribute('data-slot') || 'p1';
      renderSmashPicker();
    };
    pill.addEventListener('click', activate);
    pill.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(e);
      }
    });
  });
  slotsBar.querySelectorAll('[data-clear-slot]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      clearSmashSlotSelection(btn.getAttribute('data-clear-slot'));
    });
  });
}

const CATALOG_SORT_COMPARATORS = {
  popularity: (a, b) =>
    (a.baseCar.popularity ?? a.baseCar.gridOrder ?? Number(a.baseCar.number)) -
    (b.baseCar.popularity ?? b.baseCar.gridOrder ?? Number(b.baseCar.number)),
  curated: (a, b) =>
    (a.baseCar.gridOrder ?? Number(a.baseCar.number)) -
    (b.baseCar.gridOrder ?? Number(b.baseCar.number)),
  'score-desc': (a, b) => b.idx.piNum - a.idx.piNum,
  'price-asc': (a, b) =>
    a.usedPriceRange.min - b.usedPriceRange.min || a.usedPriceRange.max - b.usedPriceRange.max,
  'power-desc': (a, b) => b.maxHp - a.maxHp,
  'name-asc': (a, b) =>
    getCarAlphabeticalSortKey(a.baseCar).localeCompare(getCarAlphabeticalSortKey(b.baseCar))
};

function getFilteredSortedCatalogItems() {
  let items = getActiveRoster().map((baseCar) => ({
    baseCar,
    idx: calculateLineupAverageIndex(baseCar),
    medianUsedNum: calculateMedianUsedPrice(baseCar),
    usedPriceRange: getUsedPriceRange(baseCar),
    maxHp: Math.max(...(baseCar.engines || []).map((e) => getEngineHp(e)), 0)
  }));
  if (catalogFilter !== 'all')
    items = items.filter((it) => getCarType(it.baseCar) === catalogFilter);
  if (catalogBrand !== 'all')
    items = items.filter((it) => getCarBrand(it.baseCar).toLowerCase() === catalogBrand);
  if (catalogQuery.trim()) items = items.filter((it) => matchesCatalogQuery(it, catalogQuery));
  const cmp = CATALOG_SORT_COMPARATORS[catalogSort];
  if (cmp) items.sort(cmp);
  return items;
}

function buildSmashFuelDotsHtml(baseCar, ui) {
  const fuelLabels = {
    petrol: ui.rankingFuelPetrol || ui.engineCategoryPetrol || 'Petrol',
    diesel: ui.rankingFuelDiesel || ui.engineCategoryDiesel || 'Diesel',
    hybrid: ui.rankingFuelHybrid || ui.engineCategoryHybrid || 'Hybrid'
  };
  const availableFuels = ['petrol', 'diesel', 'hybrid'].filter((ft) =>
    (baseCar.engines || []).some((e) => (e.fuelType || 'petrol') === ft)
  );
  if (!availableFuels.length) return '';
  return `<div class="catalog-card-fuel-dots">${availableFuels
    .map((ft) => {
      const lbl = fuelLabels[ft] || ft;
      return `<span class="catalog-fuel-dot fuel-${ft}" title="${escapeHtmlAttr(lbl)}" aria-label="${escapeHtmlAttr(lbl)}"></span>`;
    })
    .join('')}</div>`;
}

function getSmashTileSelectionMeta(carId) {
  const isP1 = carId === selectedLeftId;
  const isP2 = carId === selectedRightId;
  const stateClass =
    isP1 && isP2 ? 'selected-both' : isP1 ? 'selected-p1' : isP2 ? 'selected-p2' : '';
  const clearTarget = isP1 && isP2 ? 'both' : isP1 ? 'p1' : isP2 ? 'p2' : '';
  const badgesHtml =
    isP1 || isP2
      ? `<div class="smash-car-badges">${isP1 ? '<span class="mini-p-badge p1-badge">C1</span>' : ''}${isP2 ? '<span class="mini-p-badge p2-badge">C2</span>' : ''}</div>`
      : '';
  return { stateClass, clearTarget, badgesHtml };
}

function buildSmashActionPillHtml(baseCar, label, ui) {
  if (smashDuelPickMode) {
    return `<button type="button" class="catalog-inspect-pill" data-inspect-car="${baseCar.id}" aria-label="${escapeHtmlAttr(`${ui.inspectCardBtn}: ${label}`)}"><span aria-hidden="true">⤢</span> ${ui.inspectCardBtn}</button>`;
  }
  return `<button type="button" class="catalog-inspect-pill catalog-duel-pill" data-duel-car="${baseCar.id}" aria-label="${escapeHtmlAttr(`${ui.duelCardBtn}: ${label}`)}"><span aria-hidden="true">⚔</span> ${ui.duelCardBtn}</button>`;
}

function buildSmashCarTileHtml({ baseCar, idx, medianUsedNum, usedPriceRange }, ui) {
  const { stateClass, clearTarget, badgesHtml } = getSmashTileSelectionMeta(baseCar.id);
  const mirrorClass = (baseCar.imageFacing || 'right') === 'left' ? 'mirrored-car' : '';
  const usedPriceStr =
    usedPriceRange.min > 0 && usedPriceRange.max > usedPriceRange.min
      ? `${formatEuroAmount(usedPriceRange.min)} – ${formatEuroAmount(usedPriceRange.max)}`
      : formatEuroAmount(usedPriceRange.min || medianUsedNum);
  const label = getSmashGridLabel(baseCar);

  return `
    <div role="button" tabindex="0" class="smash-car-tile ${stateClass}" data-smash-car-id="${baseCar.id}">
      <div class="smash-car-thumb-wrap">
        <img class="smash-car-thumb ${mirrorClass}" src="${getCarThumbSrc(baseCar.image)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${baseCar.image}';}" alt="${label}" draggable="false" />
        <div class="catalog-card-badges">
          <span class="catalog-type-tag">${getCarTypeLabel(getCarType(baseCar))}</span>
          ${buildForzaIndexBlock(idx, true)}
        </div>
        ${badgesHtml}
        ${clearTarget ? `<button type="button" class="smash-tile-clear" data-clear-slot="${clearTarget}" title="${ui.smashClearSlot}" aria-label="${ui.smashClearSlot}">✕</button>` : ''}
        ${buildSmashFuelDotsHtml(baseCar, ui)}
        ${buildSmashActionPillHtml(baseCar, label, ui)}
      </div>
      <div class="catalog-card-body">
        <span class="card-watermark" aria-hidden="true">#${baseCar.number}</span>
        <div>
          <div class="catalog-card-kicker">${baseCar.yearMake} · ${baseCar.drivetrain}</div>
          <h3 class="catalog-card-title">${label}</h3>
        </div>
        <div class="catalog-card-meta">
          <span title="${ui.medianUsedPriceTitle}">${ui.estUsedMarket}: <strong class="catalog-price-val">${usedPriceStr}</strong></span>
          <span>${getCarPowerRange(baseCar)} · ${formatEngineCount((baseCar.engines || []).length)}</span>
        </div>
      </div>
    </div>
  `;
}

function selectSmashTileCar(chosenId) {
  const wasBothSelected = Boolean(selectedLeftId && selectedRightId);
  const baseCar = getBaseCarById(chosenId);
  ensureVehiclesLoaded([chosenId]);

  if (activeRosterTarget === 'p1') {
    selectedLeftId = chosenId;
    selectedLeftEngineId = baseCar.defaultEngineId;
    selectedLeftGearboxId = null;
    vehicleViewCarId = chosenId;
    vehicleViewEngineId = baseCar.defaultEngineId;
    vehicleViewGearboxId = null;
    if (!selectedRightId) activeRosterTarget = 'p2';
  } else {
    selectedRightId = chosenId;
    selectedRightEngineId = baseCar.defaultEngineId;
    selectedRightGearboxId = null;
    if (!vehicleViewCarId) {
      vehicleViewCarId = chosenId;
      vehicleViewEngineId = baseCar.defaultEngineId;
      vehicleViewGearboxId = null;
    }
    if (!selectedLeftId) activeRosterTarget = 'p1';
  }

  cancelDuelTransition();
  smashDuelPickMode = false;
  if (selectedLeftId && selectedRightId) {
    if (!wasBothSelected) {
      runDuelEntranceSequence({ fromSmashPicker: true });
      return;
    }
    smashPickerForceOpen = false;
  }
  updateArena();
}

function wireSmashGridEvents(gridEl) {
  const bindAttrClick = (attr, fn) => {
    gridEl.querySelectorAll(`[${attr}]`).forEach((btn) =>
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        fn(btn.getAttribute(attr));
      })
    );
  };
  bindAttrClick('data-clear-slot', clearSmashSlotSelection);
  bindAttrClick('data-inspect-car', openVehicleView);
  bindAttrClick('data-duel-car', selectSmashTileCar);
  gridEl.querySelectorAll('.smash-car-tile').forEach((tile) => {
    const id = tile.getAttribute('data-smash-car-id');
    const isChildBtn = (target) =>
      target.closest('[data-clear-slot], [data-inspect-car], [data-duel-car]');
    const activateTile = () => (smashDuelPickMode ? selectSmashTileCar(id) : openVehicleView(id));
    tile.addEventListener('click', (e) => {
      if (!isChildBtn(e.target)) activateTile();
    });
    tile.addEventListener('keydown', (e) => {
      if (!isChildBtn(e.target) && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        activateTile();
      }
    });
  });
}

function renderSmashPicker() {
  const ui = t();
  const slotsBar = document.getElementById('smash-slots-bar');
  const gridEl = document.getElementById('smash-car-grid');
  if (!slotsBar || !gridEl) return;

  if (activeRosterTarget !== 'p1' && activeRosterTarget !== 'p2') activeRosterTarget = 'p1';
  gridEl.classList.toggle('target-p2', activeRosterTarget === 'p2');
  gridEl.classList.toggle('is-duel-pick-mode', Boolean(smashDuelPickMode));
  renderSmashHeaderAndSlots(ui, slotsBar);

  const items = getFilteredSortedCatalogItems();
  if (!items.length) {
    gridEl.innerHTML = `<div class="catalog-empty-state">${ui.noResults}</div>`;
    return;
  }
  gridEl.innerHTML = items.map((item) => buildSmashCarTileHtml(item, ui)).join('');
  wireSmashGridEvents(gridEl);
  if (!smashDuelPickMode) maybeStartShowroomTour();
}
