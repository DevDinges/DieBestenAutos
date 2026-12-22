// ============================================================================
// AUTO DUEL — Smash Contender Catalog
// ============================================================================

// Update Static HUD Text for Current Language

function localizeCarDisplayTitle(rawTitle) {
  const str = String(rawTitle || '');
  if (currentLang === 'de') {
    return str
      .replace(/\b([1-8])\s+SERIES\b/g, '$1ER')
      .replace(/\b([1-8])\s+Series\b/g, '$1er')
      .replace(/\b([ABCEGMRSVX])-CLASS\b/g, '$1-KLASSE')
      .replace(/\b([ABCEGMRSVX])-Class\b/g, '$1-Klasse');
  }
  if (currentLang === 'ru') {
    return str
      .replace(/\b([1-8])\s+SERIES\b/g, '$1 СЕРИИ')
      .replace(/\b([1-8])\s+Series\b/g, '$1 серии');
  }
  return str;
}

function getSmashGridLabel(baseCar) {
  return localizeCarDisplayTitle(baseCar.gridLabel || baseCar.shortTitle || baseCar.fullName);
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
    mpv: ui.carTypeMpv || 'MPV / Van',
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
    if (!matchesOriginFilter(car, catalogOrigin)) return;
    const label = getCarBrand(car);
    if (!label) return;
    const key = label.toLowerCase();
    const existing = counts.get(key);
    if (existing) existing.count += 1;
    else counts.set(key, { key, label, count: 1 });
  });
  return Array.from(counts.values()).sort((a, b) => a.label.localeCompare(b.label));
}

function renderOriginDropdown() {
  const ui = t();
  const roster = getActiveRoster();
  const curEl = document.getElementById('catalog-origin-current');
  const menuEl = document.getElementById('catalog-origin-menu');
  if (curEl) curEl.textContent = formatOriginFilterLabel(catalogOrigin, ui.originAll);
  if (!menuEl) return;

  menuEl.innerHTML = buildOriginDropdownOptionsHtml(roster, catalogOrigin, {
    optionClass: 'sort-custom-option brand-custom-option',
    continentClass: 'origin-continent-option',
    countryClass: 'origin-country-option',
    countClass: 'brand-option-count',
    selectedClass: 'selected',
    dataAttr: 'data-origin-val',
    allLabel: ui.originAll
  });

  menuEl.querySelectorAll('[data-origin-val]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      catalogOrigin = btn.getAttribute('data-origin-val') || 'all';
      toggleDropdownMenu(
        document.getElementById('catalog-origin-dropdown'),
        document.getElementById('catalog-origin-trigger'),
        false
      );
      renderOriginDropdown();
      renderBrandDropdown();
      renderCatalogFilters();
      renderSmashPicker();
    })
  );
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

  const filteredTotal = getActiveRoster().filter((c) =>
    matchesOriginFilter(c, catalogOrigin)
  ).length;
  const options = [{ key: 'all', label: ui.brandAll, count: filteredTotal }].concat(brands);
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
      renderCatalogFilters();
      renderSmashPicker();
    })
  );
}

function formatCatalogModelsLabel(ui, typeOrder) {
  if (!catalogFilter.size) return ui.rankingFilterModels;
  if (catalogFilter.size === 1) {
    const only = typeOrder.find((k) => catalogFilter.has(k));
    return only ? `${ui.rankingFilterModels}: ${getCarTypeLabel(only)}` : ui.rankingFilterModels;
  }
  return `${ui.rankingFilterModels} (${catalogFilter.size})`;
}

function renderCatalogFilters() {
  const ui = t();
  const typeOrder = getActiveCarTypeOrder();
  const curEl = document.getElementById('catalog-models-current');
  const trigEl = document.getElementById('catalog-models-trigger');
  const menuEl = document.getElementById('catalog-models-menu');
  if (curEl) curEl.textContent = formatCatalogModelsLabel(ui, typeOrder);
  if (trigEl) trigEl.classList.toggle('has-selection', catalogFilter.size > 0);
  if (!menuEl) return;

  const roster = getActiveRoster().filter(
    (c) =>
      matchesOriginFilter(c, catalogOrigin) &&
      (catalogBrand === 'all' || getCarBrand(c).toLowerCase() === catalogBrand)
  );
  const allSel = catalogFilter.size === 0;
  const rows = [
    `<button type="button" class="sort-custom-option brand-custom-option ${allSel ? 'selected' : ''}" data-model-val="all"><span>${ui.filterAll}</span><span class="models-opt-meta"><span class="brand-option-count">${roster.length}</span><span class="models-opt-check">${allSel ? '✓' : ''}</span></span></button>`
  ].concat(
    typeOrder.map((k) => {
      const sel = catalogFilter.has(k);
      const cnt = roster.filter((c) => getCarType(c) === k).length;
      return `<button type="button" class="sort-custom-option brand-custom-option ${sel ? 'selected' : ''}" data-model-val="${k}"><span>${getCarTypeLabel(k)}</span><span class="models-opt-meta"><span class="brand-option-count">${cnt}</span><span class="models-opt-check">${sel ? '✓' : ''}</span></span></button>`;
    })
  );
  menuEl.innerHTML = rows.join('');
  menuEl.querySelectorAll('[data-model-val]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = btn.getAttribute('data-model-val') || 'all';
      if (val === 'all') catalogFilter.clear();
      else if (catalogFilter.has(val)) catalogFilter.delete(val);
      else catalogFilter.add(val);
      renderCatalogFilters();
      renderSmashPicker();
    })
  );
}

function syncCatalogResetButton() {
  const btn = document.getElementById('catalog-reset-all-btn');
  if (!btn) return;
  const active =
    catalogFilter.size > 0 ||
    catalogOrigin !== 'all' ||
    catalogBrand !== 'all' ||
    Boolean(catalogQuery.trim());
  btn.textContent = t().rankingResetAll;
  btn.classList.toggle('is-active', active);
  btn.disabled = !active;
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
    { method: ui.searchMethodBrand, examples: ['Volkswagen', 'BMW'] },
    { method: ui.searchMethodModel, examples: ['Golf', ui.searchExModel2] },
    { method: ui.searchMethodEngine, examples: ['2.0 TDI', 'EA888'] },
    { method: ui.searchMethodYear, examples: ['2010', '2010-2014'] },
    { method: ui.searchMethodPower, examples: [ui.searchExPower1, ui.searchExPower2] },
    { method: ui.searchMethodPrice, examples: ['<8000€', '6000-9000€'] },
    { method: ui.searchMethodFuel, examples: [ui.searchExFuel1, ui.searchExFuel2] },
    { method: ui.searchMethodDrive, examples: ['AWD', 'SUV'] },
    { method: ui.searchMethodOrigin, examples: [ui.searchExOrigin1, ui.searchExOrigin2] },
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
    <div class="search-help-footer search-help-combos">
      <span class="search-help-combos-label">${ui.searchHelpCombosTitle}</span>
      <div class="search-help-combos-list">
        <button type="button" class="search-help-chip search-help-combo-chip" data-search-example="${escapeHtmlAttr(ui.searchExCombo1)}">${escapeHtmlAttr(ui.searchExCombo1)}</button>
        <button type="button" class="search-help-chip search-help-combo-chip" data-search-example="${escapeHtmlAttr(ui.searchExCombo2)}">${escapeHtmlAttr(ui.searchExCombo2)}</button>
      </div>
    </div>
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
  /\b(?:bmw|volvo|psa|renault|mercedes(?:-benz)?|audi|toyota|honda|ford|peugeot|citro[eë]n|mazda|kia|hyundai|vw|volkswagen|skoda|škoda|seat|opel|vauxhall|nissan|subaru|suzuki|fiat|abarth|alfa(?:\s+romeo)?|porsche|lexus|mini|mitsubishi|chrysler|chevrolet|jaguar|land\s+rover|saab|dacia|\d*-?seater)\b/gi;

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
  if (tok === 'benz') {
    return matchesSearchWordStart(ctx.carHay, 'mercedes');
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
  const originSearch = getCarOriginSearchText(baseCar);
  const carHay =
    `${baseCar.fullName} ${getSmashGridLabel(baseCar)} ${baseCar.yearMake} ${baseCar.drivetrain} ${baseCar.carType} ${typeLabel} ${originSearch}`.toLowerCase();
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
  const ddIds = [
    ['catalog-brand-dropdown', 'catalog-brand-trigger'],
    ['catalog-origin-dropdown', 'catalog-origin-trigger'],
    ['catalog-models-dropdown', 'catalog-models-trigger'],
    ['catalog-sort-dropdown', 'catalog-sort-trigger']
  ];
  const ddPairs = ddIds.map(([wId, tId]) => [
    document.getElementById(wId),
    document.getElementById(tId)
  ]);
  const closeOthers = (keepWrap) => {
    ddPairs.forEach(([w, tr]) => {
      if (w !== keepWrap) toggleDropdownMenu(w, tr, false);
    });
  };
  initSearchHelpControl(() => closeOthers(null));
  ddPairs.forEach(([w, tr]) =>
    initCatalogDropdownControl(w, tr, () => {
      closeSearchHelpPopover();
      closeOthers(w);
    })
  );

  const resetBtn = document.getElementById('catalog-reset-all-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      catalogFilter.clear();
      catalogOrigin = 'all';
      catalogBrand = 'all';
      catalogQuery = '';
      if (searchInput) searchInput.value = '';
      closeOthers(null);
      renderOriginDropdown();
      renderBrandDropdown();
      renderCatalogFilters();
      renderSmashPicker();
    });
  }

  const pickCancelBtn = document.getElementById('smash-pick-cancel-btn');
  if (pickCancelBtn) {
    pickCancelBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      smashDuelPickMode = false;
      renderSmashPicker();
    });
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
  popularity: (a, b) => compareCarsByPopularity(a.baseCar, b.baseCar),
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
  if (catalogFilter.size > 0)
    items = items.filter((it) => catalogFilter.has(getCarType(it.baseCar)));
  if (catalogOrigin !== 'all')
    items = items.filter((it) => matchesOriginFilter(it.baseCar, catalogOrigin));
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
          <div class="catalog-card-kicker">${baseCar.yearMake} · ${formatCarOriginShort(baseCar) || baseCar.drivetrain}</div>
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
  syncCatalogResetButton();

  const items = getFilteredSortedCatalogItems();
  if (!items.length) {
    gridEl.innerHTML = `<div class="catalog-empty-state">${ui.noResults}</div>`;
    return;
  }
  gridEl.innerHTML = items.map((item) => buildSmashCarTileHtml(item, ui)).join('');
  wireSmashGridEvents(gridEl);
  if (!smashDuelPickMode) maybeStartShowroomTour();
}
