// ============================================================================
// AUTO DUEL — Weighted Scoring, Comparison, Pricing & Option Formatters
// ============================================================================

function getPillarScore(car, pillar) {
  if (!car || !pillar || !Array.isArray(pillar.subRatings) || !pillar.subRatings.length) return 0;
  const fallbackW = 1 / pillar.subRatings.length;
  let weightedSum = 0;
  let weightTotal = 0;
  pillar.subRatings.forEach((sub) => {
    const w = typeof sub.weight === 'number' ? sub.weight : fallbackW;
    const s = (car.subStats && car.subStats[sub.key] && car.subStats[sub.key].score) || 0;
    weightedSum += s * w;
    weightTotal += w;
  });
  const avg = weightTotal > 0 ? weightedSum / weightTotal : 0;
  return Math.round(avg * 10) / 10;
}

function getCarTotalPillarScore(car) {
  if (!car) return 0;
  const total = getActivePillars().reduce((acc, pillar) => acc + getPillarScore(car, pillar), 0);
  return Math.round(total * 10) / 10;
}

// Pillar & Index scoring helpers (weight state lives in state-hydration.js)

const INDEX_TIER_THRESHOLDS = [
  { min: 9.6, piClass: 'LR', piBadgeText: '✦ LR', piClassCss: 'class-lr' },
  { min: 9.1, piClass: 'UR', piBadgeText: '✦ UR', piClassCss: 'class-ur' },
  { min: 8.6, piClass: 'S+', piBadgeText: 'S+', piClassCss: 'class-s-plus' },
  { min: 8.1, piClass: 'S', piBadgeText: 'S', piClassCss: 'class-s' },
  { min: 7.6, piClass: 'A', piBadgeText: 'A', piClassCss: 'class-a' },
  { min: 7.1, piClass: 'B', piBadgeText: 'B', piClassCss: 'class-b' },
  { min: 6.6, piClass: 'C', piBadgeText: 'C', piClassCss: 'class-c' },
  { min: 6.0, piClass: 'D', piBadgeText: 'D', piClassCss: 'class-d' },
  { min: 5.0, piClass: 'E', piBadgeText: 'E', piClassCss: 'class-e' }
];

function getIndexTierForScore(piNum) {
  const r = Math.round(Number(piNum || 0) * 10) / 10;
  const hit = INDEX_TIER_THRESHOLDS.find((tEntry) => r >= tEntry.min);
  return hit
    ? { piClass: hit.piClass, piBadgeText: hit.piBadgeText, piClassCss: hit.piClassCss }
    : { piClass: 'F', piBadgeText: 'F', piClassCss: 'class-f' };
}

function calculateOverallIndex(car) {
  let weightedSum = 0;
  let totalWeight = 0;

  getActivePillars().forEach((p) => {
    const pScore = getPillarScore(car, p);
    const level = pillarWeights[p.id] || 3;
    const w = WEIGHT_LEVEL_MULTIPLIERS[level] || 1.0;
    weightedSum += pScore * w;
    totalWeight += w;
  });

  const weightedAvg = totalWeight > 0 ? weightedSum / totalWeight : 0;
  const clamped = Math.max(0, Math.min(10, weightedAvg));
  const piNum = Math.round(clamped * 10) / 10;
  const piScore = piNum === 10 ? '10' : piNum.toFixed(1);
  const { piClass, piBadgeText, piClassCss } = getIndexTierForScore(piNum);

  return {
    piNum,
    piScore,
    piClass,
    piBadgeText,
    piClassLabel: `${piClass}${t().classSuffix}`,
    piClassCss
  };
}

function getDrivetrainSvg(drivetrain) {
  const hasFront = drivetrain === 'FWD' || drivetrain === 'AWD';
  const hasRear = drivetrain === 'RWD' || drivetrain === 'AWD';
  const fw = hasFront ? '#111' : '#777';
  const fa = hasFront ? '#111' : '#888';
  const faw = hasFront ? '2.2' : '1.6';
  const rw = hasRear ? '#111' : '#777';
  const ra = hasRear ? '#111' : '#888';
  const raw = hasRear ? '2.2' : '1.6';
  const shaft = hasRear ? '#111' : '#555';

  return `
    <svg class="chassis-svg" viewBox="0 0 36 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="1" width="6" height="3.5" rx="1" fill="${fw}"/>
      <rect x="6" y="13.5" width="6" height="3.5" rx="1" fill="${fw}"/>
      <rect x="24" y="1" width="6" height="3.5" rx="1" fill="${rw}"/>
      <rect x="24" y="13.5" width="6" height="3.5" rx="1" fill="${rw}"/>
      <line x1="9" y1="4.5" x2="9" y2="13.5" stroke="${fa}" stroke-width="${faw}"/>
      <line x1="27" y1="4.5" x2="27" y2="13.5" stroke="${ra}" stroke-width="${raw}"/>
      <line x1="9" y1="9" x2="27" y2="9" stroke="${shaft}" stroke-width="2"/>
      ${hasFront ? '<circle cx="9" cy="9" r="2.3" fill="#111"/>' : ''}
      ${hasRear ? '<circle cx="27" cy="9" r="2.3" fill="#111"/>' : ''}
    </svg>
  `;
}

function getComparisonState(val, oppVal) {
  const diff = Number((val - oppVal).toFixed(1));
  let indicatorSymbol = '~';
  let squareClass = '';
  let valueColorClass = '';
  let barColorClass = '';

  if (diff > 0) {
    indicatorSymbol = '▲';
    squareClass = 'diff-win';
    valueColorClass = 'score-win';
    barColorClass = 'fill-win';
  } else if (diff < 0) {
    indicatorSymbol = '▼';
    squareClass = 'diff-loss';
    valueColorClass = 'score-loss';
    barColorClass = 'fill-loss';
  }

  const rVal = Math.round(Number(val || 0) * 10) / 10;
  const isLR = rVal >= 9.6;
  const isUR = rVal >= 9.1 && rVal < 9.6;
  if (isLR) barColorClass = 'fill-lr';
  else if (isUR) barColorClass = 'fill-ur';

  return { indicatorSymbol, squareClass, valueColorClass, barColorClass, isLR, isUR };
}

function parseEuroPrice(priceStr) {
  const digits = String(priceStr || '').replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

function formatEuroAmount(amount) {
  const rounded = Math.round(Number(amount || 0));
  return `€${rounded.toLocaleString('en-US')}`;
}

function getAvgModelYear(yearMake) {
  const years = String(yearMake || '').match(/\d{4}/g);
  if (years && years.length >= 2) return Math.round((Number(years[0]) + Number(years[1])) / 2);
  if (years && years.length === 1) return Number(years[0]);
  return 2016;
}

function resolveResaleOutlook(depPctNum, ageYears, used, resaleScore, retainedPctNum, ui) {
  if (depPctNum >= 68 || (ageYears >= 14 && used <= 7500)) return ui.outlookFloor;
  if (ageYears <= 3) {
    return resaleScore >= 8.0
      ? ui.outlookEarlyStrong || ui.outlookSteady
      : ui.outlookEarlySteep || ui.outlookSteady;
  }
  if (ageYears <= 6) {
    return resaleScore >= 8.2
      ? ui.outlookMidStrong || ui.outlookSteady
      : ui.outlookMidSteady || ui.outlookSteady;
  }
  if (resaleScore >= 8.2 || (resaleScore >= 7.8 && retainedPctNum >= 45)) return ui.outlookStrong;
  return ui.outlookSteady;
}

function getPriceBreakdownMetrics(car, ui) {
  const msrp = parseEuroPrice(car.originalMsrp && car.originalMsrp.en);
  const used = parseEuroPrice(car.estUsedPrice);
  const depTotal = Math.max(0, msrp - used);
  const depPctNum = msrp > 0 ? (depTotal / msrp) * 100 : 0;
  const retainedPctNum = msrp > 0 ? (used / msrp) * 100 : 100;
  const ageYears = Math.max(1, 2026 - getAvgModelYear(car.yearMake));
  const annualLoss = depTotal / ageYears;
  const depSub = car.subStats && car.subStats.depreciationResale;
  const resaleScore = (depSub && Number(depSub.score)) || 7.0;
  const outlook = resolveResaleOutlook(depPctNum, ageYears, used, resaleScore, retainedPctNum, ui);

  return {
    msrp,
    used,
    depTotal,
    depPct: depPctNum.toFixed(1),
    retainedPct: retainedPctNum.toFixed(1),
    retainedPctNum,
    annualLoss,
    outlook
  };
}

function computeDepreciationCurveModel(car, m) {
  const years = String(car.yearMake || '').match(/\d{4}/g);
  const startYr =
    years && years.length
      ? Math.round((Number(years[0]) + Number(years[years.length - 1])) / 2)
      : 2015;
  const todayYr = 2026;
  const age = Math.max(2, todayYr - startYr);
  const msrp = Math.max(1000, m.msrp);
  const used = Math.max(500, m.used);
  const maxVal = Math.ceil((msrp * 1.08) / 5000) * 5000;

  const isBottomed = Number(m.depPct) >= 72;
  const isStrong = !isBottomed && m.retainedPctNum >= 40;
  const k = isBottomed ? 3.5 : isStrong ? 2.2 : 2.8;
  const valueAt = (tFrac) => {
    const ek = Math.exp(-k);
    const norm = (Math.exp(-k * tFrac) - ek) / (1 - ek);
    return used + (msrp - used) * norm;
  };

  const floorRatio = isBottomed ? 0.14 : isStrong ? 0.18 : 0.15;
  const floorVal = Math.min(used * 0.78, msrp * floorRatio);
  const annualRate = 1 - Math.pow(Math.max(0.15, used / msrp), 1 / age);
  const forwardAnnualRate = Math.min(
    0.085,
    Math.max(0.025, annualRate * (isBottomed ? 0.45 : isStrong ? 0.78 : 0.72))
  );
  const futureVal = Math.round(floorVal + (used - floorVal) * Math.pow(1 - forwardAnnualRate, 3));

  return { startYr, todayYr, age, msrp, used, maxVal, valueAt, futureVal };
}

function setPopupOpen(btn, menu, isOpen) {
  if (!btn || !menu) return;
  btn.classList.toggle('active', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
  menu.classList.toggle('open', isOpen);
  menu.setAttribute('aria-hidden', String(!isOpen));
}

function getCarType(baseCar) {
  return (baseCar && baseCar.carType) || 'hatchback';
}

function getEngineCategory(eng) {
  if (eng.fuelType) return eng.fuelType;
  const descriptor = `${eng.id} ${eng.engineBadge} ${(eng.engineSubLabel && eng.engineSubLabel.en) || ''}`;
  if (/hybrid|hsd/i.test(descriptor)) return 'hybrid';
  if (/\b(?:diesel|d-4d|i-dtec|tdi|tdci|hdi|cdi)\b/i.test(descriptor)) return 'diesel';
  return 'petrol';
}

function getEngineHp(eng) {
  if (typeof eng.hp === 'number') return eng.hp;
  const match = String(eng.engineBadge || '').match(/(\d+)\s*HP/i);
  return match ? Number(match[1]) : 0;
}

function getWltpDisplacement(badge) {
  const wltp = String(badge || '').match(/\b(30|35|40)\s+(TFSI|TDI|g-tron|e-tron)/i);
  if (!wltp) return null;
  const code = Number(wltp[1]);
  const kind = wltp[2].toLowerCase();
  if (kind === 'tdi') return code === 30 ? 1.6 : 2.0;
  if (kind === 'e-tron') return 1.4;
  if (kind === 'g-tron') return 1.5;
  return code === 30 ? 1.0 : code === 35 ? 1.5 : 2.0;
}

function getEngineDisplacement(eng) {
  if (!eng) return 99;
  const specEngine = eng.specOverrides && eng.specOverrides.engine;
  const specStr = typeof specEngine === 'string' ? specEngine : (specEngine && specEngine.en) || '';
  const sources = [eng.engineBadge, eng.id, eng.engineSubLabel && eng.engineSubLabel.en, specStr];
  for (const src of sources) {
    if (!src) continue;
    const m = String(src).match(/(\d+\.\d{1,2})\s*L?\b/i);
    if (m) return parseFloat(m[1]);
  }
  const wltpDisp = getWltpDisplacement(eng.engineBadge);
  return wltpDisp !== null ? wltpDisp : 99;
}

function getEngineStartDateSortKey(eng, carId) {
  const raw =
    typeof getEngineDateSpan === 'function'
      ? getEngineDateSpan(carId, eng)
      : (eng && eng.engineSubLabel && eng.engineSubLabel.en) || '';
  const mMonthYear = String(raw).match(/(\d{2})\/(\d{4})/);
  if (mMonthYear) return Number(mMonthYear[2]) * 100 + Number(mMonthYear[1]);
  const mYear = String(raw).match(/(\d{4})/);
  if (mYear) return Number(mYear[1]) * 100;
  return 999999;
}

function sortEnginesByHp(engines, carId) {
  return [...(engines || [])].sort((a, b) => {
    const hpDiff = getEngineHp(a) - getEngineHp(b);
    if (hpDiff !== 0) return hpDiff;
    const dateDiff = getEngineStartDateSortKey(a, carId) - getEngineStartDateSortKey(b, carId);
    if (dateDiff !== 0) return dateDiff;
    const dispDiff = getEngineDisplacement(a) - getEngineDisplacement(b);
    if (Math.abs(dispDiff) > 0.001) return dispDiff;
    return String(a.engineBadge || '').localeCompare(String(b.engineBadge || ''));
  });
}

function formatEngineSubLabelClean(eng) {
  const raw =
    (eng && eng.engineSubLabel && (eng.engineSubLabel[currentLang] || eng.engineSubLabel.en)) || '';
  return raw
    .replace(/\s*\((?:\d{2}\/)?\d{4}\s*[–-]\s*(?:\d{2}\/)?\d{4}\)/g, '')
    .replace(/((?:Nm|Нм))\s+(?:Torque|Drehmoment|крутящего\s+момента|момента)\b/gi, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function getEngineTelemetryChipsHtml(candidateCar, ui) {
  const specs = (candidateCar && candidateCar.specs) || {};
  const sprint = specs.sprint0100 ? resolveLocalizedSpecVal(specs.sprint0100) : '';
  const fuel = specs.realWorldFuel ? resolveLocalizedSpecVal(specs.realWorldFuel) : '';
  const used = getPriceBreakdownMetrics(candidateCar, ui).used;
  const chips = [];
  if (sprint && sprint !== '—') chips.push(`<span class="engine-opt-chip">0–100: ${sprint}</span>`);
  if (fuel && fuel !== '—') chips.push(`<span class="engine-opt-chip">${fuel}</span>`);
  if (used > 0)
    chips.push(`<span class="engine-opt-chip is-price">~${formatEuroAmount(used)}</span>`);
  return chips.length ? `<div class="engine-opt-telemetry">${chips.join('')}</div>` : '';
}

function getGearboxIconSvg(category) {
  if (category === 'automatic') {
    return `
      <svg class="gearbox-icon-svg is-automatic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="6" y="4" width="6" height="16" rx="3" />
        <rect x="4" y="10" width="10" height="4" rx="1.5" fill="currentColor" />
        <line x1="2.5" y1="12" x2="4" y2="12" />
        <circle cx="18.5" cy="5.5" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="18.5" cy="9.8" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="18.5" cy="14.2" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="18.5" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    `;
  }
  return `
    <svg class="gearbox-icon-svg is-manual" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="5" y1="6.5" x2="5" y2="17.5" />
      <line x1="12" y1="6.5" x2="12" y2="17.5" />
      <line x1="19" y1="6.5" x2="19" y2="12" />
      <line x1="5" y1="12" x2="19" y2="12" />
      <circle cx="5" cy="5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="19" cy="5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="5" cy="19" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="19" cy="19" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  `;
}

function formatGearboxCount(count) {
  const ui = t();
  if (count === 1) return ui.gearboxCountSingular || '1 gearbox';
  return (ui.gearboxCountPlural || '{n} gearboxes').replace('{n}', String(count));
}

function resolveGearboxText(val) {
  if (!val) return '';
  return typeof val === 'string' ? val : val[currentLang] || val.en || '';
}

const GEARBOX_TIP_KEYS = {
  engineRelTooltipTop: 'gearboxRelTooltipTop',
  engineRelTooltipStrong: 'gearboxRelTooltipStrong',
  engineRelTooltipHealthy: 'gearboxRelTooltipHealthy',
  engineRelTooltipCaution: 'gearboxRelTooltipCaution',
  engineRelTooltipRisky: 'gearboxRelTooltipRisky'
};

function getGearboxReliabilityMeta(candidateCar, ui = {}) {
  const raw = Number(candidateCar?.subStats?.transmissionDriveline?.score);
  if (Number.isNaN(raw)) return null;

  const score = Math.round(raw * 10) / 10;
  const scoreText = score.toFixed(score === 10 ? 0 : 1);
  const entry = ENGINE_REL_TIERS.find((item) => score >= item.min);
  const isHealthy = entry.tier === 'healthy';
  const label =
    ui[isHealthy ? 'gearboxRelTileLabel' : entry.labelKey] ||
    (isHealthy ? 'GEARBOX' : entry.fallbackLabel);
  const gbTipKey = GEARBOX_TIP_KEYS[entry.tipKey] || 'gearboxRelTooltipHealthy';

  return {
    score,
    scoreText,
    barPct: Math.max(0, Math.min(100, Math.round(score * 10))),
    tier: entry.tier,
    tileClass: entry.tileClass,
    rowClass: entry.rowClass,
    label,
    tipTitle: ui.gearboxRelTooltipTitle || 'Transmission, Clutch & Driveline',
    tipBody: (ui[gbTipKey] || '')
      .replace('{score}', scoreText)
      .replace(': ', `:${String.fromCharCode(10)}`),
    tipHint: ''
  };
}

function buildGearboxReliabilityTileHtml(candidateCar, ui) {
  const meta = getGearboxReliabilityMeta(candidateCar, ui);
  if (!meta) return '';
  return `
    <div class="engine-rel-tile ${meta.tileClass}" ${buildEngineTipAttrs(meta)}>
      <span class="engine-rel-label">${meta.label}</span>
      <span class="engine-rel-score">${meta.scoreText}<span class="engine-rel-max">/10</span></span>
      <span class="engine-rel-bar" aria-hidden="true"><span class="engine-rel-bar-fill" style="width: ${meta.barPct}%"></span></span>
    </div>
  `;
}

function buildGearboxTriggerStatusHtml(candidateCar, ui) {
  const meta = getGearboxReliabilityMeta(candidateCar, ui);
  if (!meta) return '';
  if (meta.tier === 'risky' || meta.tier === 'caution') {
    return `<span class="engine-trigger-warn ${meta.tileClass}" ${buildEngineTipAttrs(meta)}>⚠ ${meta.scoreText}</span>`;
  }
  if (meta.tier === 'gold') {
    return `<span class="engine-trigger-warn is-gold" ${buildEngineTipAttrs(meta)}>✦ ${meta.scoreText}</span>`;
  }
  return '';
}

function buildGearboxOptionInnerHtml(defaultGearboxId, gb, candidateCar, ui) {
  const { piBadgeText, piScore, piClassCss } = calculateOverallIndex(candidateCar);
  const isDefault = Boolean(gb.isDefault || gb.id === defaultGearboxId);
  const label = resolveGearboxText(gb.label);
  const subText = resolveGearboxText(gb.subLabel);
  const starHtml = isDefault
    ? `<span class="engine-star-lime" title="${escapeHtmlAttr(ui.defaultGearboxTitle)}">★</span>`
    : '';
  const subHtml = subText ? `<div class="engine-option-sub">${subText}</div>` : '';
  const relTileHtml = buildGearboxReliabilityTileHtml(candidateCar, ui);

  return `
    ${relTileHtml}
    <div class="engine-option-main">
      <div class="engine-option-title">
        ${getGearboxIconSvg(gb.category)}
        <span>${label}</span>
        ${starHtml}
      </div>
      ${subHtml}
    </div>
    <span class="roster-class-pill ${piClassCss} engine-option-pi">${piBadgeText} ${piScore}/10</span>
  `;
}

function buildGearboxMenuGroupsHtml(
  carId,
  engineId,
  gearboxes,
  activeGbId,
  defaultGbId,
  ui,
  opts = {}
) {
  const optionClass = opts.optionClass || 'engine-option-btn';
  const dataAttr = opts.dataAttr || 'data-gearbox-id';
  const categories = [
    { key: 'automatic', label: ui.gearboxCategoryAutomatic },
    { key: 'manual', label: ui.gearboxCategoryManual }
  ];

  return categories
    .map((cat) => {
      const gbsInCat = (gearboxes || []).filter((gb) => (gb.category || 'manual') === cat.key);
      if (gbsInCat.length === 0) return '';

      const itemsHtml = gbsInCat
        .map((gb) => {
          const candidateCar = getCarById(carId, engineId, gb.id);
          const isSelected = gb.id === activeGbId;
          const activeClass = isSelected
            ? optionClass === 'engine-custom-option'
              ? 'selected'
              : 'active'
            : '';
          const relMeta = getGearboxReliabilityMeta(candidateCar, ui);
          const rowRiskClass = relMeta && relMeta.rowClass ? relMeta.rowClass : '';
          const innerHtml = buildGearboxOptionInnerHtml(defaultGbId, gb, candidateCar, ui);
          return `
            <button type="button" class="${optionClass} ${activeClass} ${rowRiskClass}" ${dataAttr}="${gb.id}">
              ${innerHtml}
            </button>
          `;
        })
        .join('');

      return `
        <div class="engine-custom-group-box gb-${cat.key}">
          <div class="engine-custom-group">${cat.label}</div>
          ${itemsHtml}
        </div>
      `;
    })
    .join('');
}

const ENGINE_REL_TIERS = [
  {
    min: 9.0,
    tier: 'gold',
    tileClass: 'is-gold',
    rowClass: 'is-engine-gold',
    labelKey: 'engineRelTopLabel',
    fallbackLabel: '✦ TOP',
    tipKey: 'engineRelTooltipTop'
  },
  {
    min: 8.0,
    tier: 'strong',
    tileClass: 'is-strong',
    rowClass: '',
    labelKey: 'engineRelStrongLabel',
    fallbackLabel: '✓ SOLID',
    tipKey: 'engineRelTooltipStrong'
  },
  {
    min: 6.0,
    tier: 'healthy',
    tileClass: 'is-healthy',
    rowClass: '',
    labelKey: 'engineRelTileLabel',
    fallbackLabel: 'ENGINE',
    tipKey: 'engineRelTooltipHealthy'
  },
  {
    min: 5.0,
    tier: 'caution',
    tileClass: 'is-caution',
    rowClass: 'is-engine-caution',
    labelKey: 'engineRelCautionLabel',
    fallbackLabel: '⚠ CAUTION',
    tipKey: 'engineRelTooltipCaution'
  },
  {
    min: -1,
    tier: 'risky',
    tileClass: 'is-risky',
    rowClass: 'is-engine-risky',
    labelKey: 'engineRelRiskyLabel',
    fallbackLabel: '⚠ RISKY',
    tipKey: 'engineRelTooltipRisky'
  }
];

function isBetterCrownCandidate(candMeta, bestMeta) {
  if (!bestMeta) return true;
  if (Math.abs(candMeta.relScore - bestMeta.relScore) > 0.001) {
    return candMeta.relScore > bestMeta.relScore;
  }
  if (Math.abs(candMeta.piNum - bestMeta.piNum) > 0.001) {
    return candMeta.piNum > bestMeta.piNum;
  }
  return candMeta.isDefault && !bestMeta.isDefault;
}

function getCrownedEngineIdsByFuel(baseCarId, engines, defaultEngineId) {
  const bestByFuel = {};
  for (const eng of engines || []) {
    const cand = getCarById(baseCarId, eng.id);
    const raw = cand?.subStats?.powertrainDurability?.score;
    if (typeof raw !== 'number' || Number.isNaN(raw)) continue;
    const relScore = Math.round(raw * 10) / 10;
    if (relScore < 7.5) continue;
    const piNum = calculateOverallIndex(cand).piNum;
    const isDefault = Boolean(eng.isDefault || eng.id === defaultEngineId);
    const cat = getEngineCategory(eng);
    const meta = { id: eng.id, relScore, piNum, isDefault };
    if (isBetterCrownCandidate(meta, bestByFuel[cat])) {
      bestByFuel[cat] = meta;
    }
  }
  return new Set(Object.values(bestByFuel).map((b) => b.id));
}

function buildEngineTipAttrs(meta) {
  const hintAttr = meta.tipHint
    ? ` data-tip-hint="${escapeHtmlAttr(meta.tipHint)}" data-tip-hint-tone="gold"`
    : '';
  return `data-tip-title="${escapeHtmlAttr(meta.tipTitle)}" data-tip-body="${escapeHtmlAttr(meta.tipBody)}"${hintAttr}`;
}

const ENGINE_CROWN_HINT_KEYS = {
  petrol: 'engineRelCrownPetrol',
  diesel: 'engineRelCrownDiesel',
  hybrid: 'engineRelCrownHybrid'
};

function resolveEngineCrownHint(candidateCar, ui) {
  const eng =
    (candidateCar?.engines || []).find((e) => e.id === candidateCar.selectedEngineId) ||
    candidateCar;
  const cat = eng ? getEngineCategory(eng) : 'petrol';
  const key = ENGINE_CROWN_HINT_KEYS[cat];
  return (key && ui[key]) || ui.engineRelCrownSuffix || '';
}

function getEngineReliabilityMeta(candidateCar, ui = {}, isCrowned = false) {
  const raw = Number(candidateCar?.subStats?.powertrainDurability?.score);
  if (Number.isNaN(raw)) return null;

  const score = Math.round(raw * 10) / 10;
  const scoreText = score.toFixed(score === 10 ? 0 : 1);
  const entry = ENGINE_REL_TIERS.find((item) => score >= item.min);
  const crowned = Boolean(isCrowned);

  return {
    score,
    scoreText,
    barPct: Math.max(0, Math.min(100, Math.round(score * 10))),
    tier: entry.tier,
    tileClass: entry.tileClass,
    rowClass: entry.rowClass || (crowned ? 'is-engine-gold' : ''),
    isCrowned: crowned,
    label: ui[entry.labelKey] || entry.fallbackLabel,
    tipTitle: ui.engineRelTooltipTitle || 'Engine & Turbo/Injection',
    tipBody: (ui[entry.tipKey] || '')
      .replace('{score}', scoreText)
      .replace(': ', `:${String.fromCharCode(10)}`),
    tipHint: crowned ? resolveEngineCrownHint(candidateCar, ui) : ''
  };
}

function buildEngineReliabilityTileHtml(candidateCar, ui, isCrowned = false) {
  const meta = getEngineReliabilityMeta(candidateCar, ui, isCrowned);
  if (!meta) return '';
  return `
    <div class="engine-rel-tile ${meta.tileClass}${meta.isCrowned ? ' is-crowned' : ''}" ${buildEngineTipAttrs(meta)}>
      ${meta.isCrowned ? '<span class="engine-rel-crown" aria-hidden="true">♛</span>' : ''}
      <span class="engine-rel-label">${meta.label}</span>
      <span class="engine-rel-score">${meta.scoreText}<span class="engine-rel-max">/10</span></span>
      <span class="engine-rel-bar" aria-hidden="true"><span class="engine-rel-bar-fill" style="width: ${meta.barPct}%"></span></span>
    </div>
  `;
}

function buildEngineTriggerWarningHtml(candidateCar, ui, isCrowned = false) {
  const meta = getEngineReliabilityMeta(candidateCar, ui, isCrowned);
  if (!meta) return '';
  if (meta.tier === 'risky' || meta.tier === 'caution') {
    return `<span class="engine-trigger-warn ${meta.tileClass}" ${buildEngineTipAttrs(meta)}>⚠ ${meta.scoreText}</span>`;
  }
  if (meta.isCrowned || meta.tier === 'gold') {
    const icon = meta.isCrowned ? '♛' : '✦';
    return `<span class="engine-trigger-warn is-gold" ${buildEngineTipAttrs(meta)}>${icon} ${meta.scoreText}</span>`;
  }
  return '';
}

function buildEngineOptionInnerHtml(
  baseCarId,
  defaultEngineId,
  eng,
  candidateCar,
  ui,
  includeTelemetry = false,
  isCrowned = false
) {
  const { piBadgeText, piScore, piClassCss } = calculateOverallIndex(candidateCar);
  const isDefault = Boolean(eng.isDefault || eng.id === defaultEngineId);
  const dateSpan = getEngineDateSpan(baseCarId, eng);
  const dateHtml = dateSpan ? `<div class="engine-date-tag">${dateSpan}</div>` : '';
  const starHtml = isDefault
    ? `<span class="engine-star-lime" title="${escapeHtmlAttr(ui.defaultEngineTitle)}">★</span>`
    : '';
  const subText = formatEngineSubLabelClean(eng);
  const subHtml = subText ? `<div class="engine-option-sub">${subText}</div>` : '';
  const telemetryHtml = includeTelemetry ? getEngineTelemetryChipsHtml(candidateCar, ui) : '';
  const relTileHtml = buildEngineReliabilityTileHtml(candidateCar, ui, isCrowned);

  return `
    ${relTileHtml}
    <div class="engine-option-main">
      <div class="engine-option-title">
        <span>${formatPowerUnit(eng.engineBadge)}</span>
        ${starHtml}
      </div>
      ${dateHtml}
      ${subHtml}
      ${telemetryHtml}
    </div>
    <span class="roster-class-pill ${piClassCss} engine-option-pi">${piBadgeText} ${piScore}/10</span>
  `;
}

function resolveBuyerFitCardList(keys, cards, globalCards) {
  return (keys || [])
    .map((key) => {
      const entry = cards[key] || globalCards[key];
      return entry ? entry[currentLang] || entry.en : null;
    })
    .filter(Boolean);
}

function pickBuyerFitSummary(summaryObj) {
  if (!summaryObj) return '';
  return summaryObj[currentLang] || summaryObj.en || '';
}

function resolveBuyerFitFromGroup(car) {
  const cards = (car.sharedBuyerFit && car.sharedBuyerFit.cards) || {};
  const globalCards = typeof SHARED_BUYER_FIT_CARDS !== 'undefined' ? SHARED_BUYER_FIT_CARDS : {};
  const group =
    car.buyerFitGroup && car.buyerFitGroups ? car.buyerFitGroups[car.buyerFitGroup] : null;
  if (!group) return null;

  const overrides = car.buyerFitOverrides || {};
  const summary = pickBuyerFitSummary(overrides.summary || group.summary);
  const idealFor = resolveBuyerFitCardList(overrides.ideal || group.ideal, cards, globalCards);
  const notIdealFor = resolveBuyerFitCardList(overrides.skip || group.skip, cards, globalCards);

  if (!summary && idealFor.length === 0 && notIdealFor.length === 0) return null;
  return { summary, idealFor, notIdealFor };
}

function getBuyerFit(car) {
  if (!car) return null;
  if (car.buyerFit && car.buyerFit[currentLang]) return car.buyerFit[currentLang];
  return resolveBuyerFitFromGroup(car);
}

function splitBuyerFitPoint(text) {
  const idx = String(text || '').indexOf(':');
  if (idx === -1) return { title: String(text || '').trim(), desc: '' };
  return { title: text.slice(0, idx).trim(), desc: text.slice(idx + 1).trim() };
}

function calculateLineupAverageIndex(baseCar) {
  const engines = baseCar.engines || [];
  if (engines.length <= 1) {
    const single = calculateOverallIndex(getCarById(baseCar.id, baseCar.defaultEngineId));
    return { ...single, isAverage: false };
  }
  const scores = engines.map((eng) => calculateOverallIndex(getCarById(baseCar.id, eng.id)).piNum);
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const piNum = Math.round(avg * 10) / 10;
  const piScore = piNum === 10 ? '10' : piNum.toFixed(1);
  const { piClass, piClassCss } = getIndexTierForScore(piNum);

  return { piNum, piScore, piClass, piClassCss, isAverage: true };
}

function getSortedEnginePrices(baseCar) {
  return (baseCar.engines || [])
    .map((e) => parseEuroPrice(e.estUsedPrice))
    .filter((n) => n > 0)
    .sort((a, b) => a - b);
}

function calculateMedianUsedPrice(baseCar) {
  const prices = getSortedEnginePrices(baseCar);
  if (!prices.length) {
    const fallback = getCarById(baseCar.id, baseCar.defaultEngineId);
    return parseEuroPrice(fallback && fallback.estUsedPrice);
  }
  const mid = Math.floor(prices.length / 2);
  if (prices.length % 2 === 1) return prices[mid];
  return Math.round((prices[mid - 1] + prices[mid]) / 2);
}

function getUsedPriceRange(baseCar) {
  const prices = getSortedEnginePrices(baseCar);
  if (!prices.length) {
    const fallback = getCarById(baseCar.id, baseCar.defaultEngineId);
    const val = parseEuroPrice(fallback && fallback.estUsedPrice);
    return { min: val, max: val };
  }
  return { min: prices[0], max: prices[prices.length - 1] };
}

function buildForzaIndexBlock(idx, compact = true) {
  const ui = t();
  const avgTag = idx.isAverage
    ? `<span class="fib-avg-tag" title="${ui.lineupAvgTitle}">Ø</span>`
    : '';
  return `
    <div class="forza-index-block ${compact ? 'compact' : ''}" data-tier="${idx.piClassCss}">
      <span class="fib-class">${idx.piClass}</span>
      <span class="fib-score">${avgTag}${idx.piScore}</span>
    </div>
  `;
}

function foldSearchText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .toLowerCase();
}
