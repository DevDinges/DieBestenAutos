// ============================================================================
// AUTO DUEL — Top 10 Ranking Boards, Parsers, Collection & Sorting
// ============================================================================

const RANKING_BOARDS = [
  {
    id: 'overall',
    labelKey: 'rankingBoardOverall',
    subKey: 'rankingBoardOverallSub',
    metricKey: 'rankingMetricOverall',
    usesWeights: true
  },
  {
    id: 'bestEngines',
    labelKey: 'rankingBoardBestEngines',
    subKey: 'rankingBoardBestEnginesSub',
    metricKey: 'rankingMetricEngine',
    usesWeights: false
  },
  {
    id: 'lowestFuel',
    labelKey: 'rankingBoardLowestFuel',
    subKey: 'rankingBoardLowestFuelSub',
    metricKey: 'rankingMetricFuel',
    usesWeights: false
  },
  {
    id: 'bestComfort',
    labelKey: 'rankingBoardBestComfort',
    subKey: 'rankingBoardBestComfortSub',
    metricKey: 'rankingMetricComfort',
    usesWeights: false
  },
  {
    id: 'fastestSprint',
    labelKey: 'rankingBoardFastestSprint',
    subKey: 'rankingBoardFastestSprintSub',
    metricKey: 'rankingMetricSprint',
    usesWeights: false
  },
  {
    id: 'highestPower',
    labelKey: 'rankingBoardHighestPower',
    subKey: 'rankingBoardHighestPowerSub',
    metricKey: 'rankingMetricPower',
    usesWeights: false
  },
  {
    id: 'biggestBoot',
    labelKey: 'rankingBoardBiggestBoot',
    subKey: 'rankingBoardBiggestBootSub',
    metricKey: 'rankingMetricBoot',
    usesWeights: false
  },
  {
    id: 'bestTowing',
    labelKey: 'rankingBoardBestTowing',
    subKey: 'rankingBoardBestTowingSub',
    metricKey: 'rankingMetricTowing',
    usesWeights: false
  }
];

const ENTHUSIAST_RANKING_BOARDS = [
  {
    id: 'overall',
    labelKey: 'rankingBoardOverall',
    subKey: 'rankingBoardOverallSub',
    metricKey: 'rankingMetricOverall',
    usesWeights: true
  },
  {
    id: 'driversCar',
    labelKey: 'rankingBoardDriversCar',
    subKey: 'rankingBoardDriversCarSub',
    metricKey: 'rankingMetricDrivers',
    usesWeights: false
  },
  {
    id: 'bestTrack',
    labelKey: 'rankingBoardBestTrack',
    subKey: 'rankingBoardBestTrackSub',
    metricKey: 'rankingMetricTrack',
    usesWeights: false
  },
  {
    id: 'bestTuning',
    labelKey: 'rankingBoardBestTuning',
    subKey: 'rankingBoardBestTuningSub',
    metricKey: 'rankingMetricTuning',
    usesWeights: false
  },
  {
    id: 'fastestSprint',
    labelKey: 'rankingBoardFastestSprint',
    subKey: 'rankingBoardFastestSprintSub',
    metricKey: 'rankingMetricSprint',
    usesWeights: false,
    supportsStageToggle: true
  },
  {
    id: 'fastestQuarterMile',
    labelKey: 'rankingBoardQuarterMile',
    subKey: 'rankingBoardQuarterMileSub',
    metricKey: 'rankingMetricQuarterMile',
    usesWeights: false,
    supportsStageToggle: true
  },
  {
    id: 'bestPowerToWeight',
    labelKey: 'rankingBoardPowerToWeight',
    subKey: 'rankingBoardPowerToWeightSub',
    metricKey: 'rankingMetricPtw',
    usesWeights: false,
    supportsStageToggle: true
  },
  {
    id: 'engineSound',
    labelKey: 'rankingBoardEngineSound',
    subKey: 'rankingBoardEngineSoundSub',
    metricKey: 'rankingMetricSound',
    usesWeights: false
  },
  {
    id: 'under30k',
    labelKey: 'rankingBoardUnder30k',
    subKey: 'rankingBoardUnder30kSub',
    metricKey: 'rankingMetricOverall',
    usesWeights: true
  }
];

function getActiveRankingBoards() {
  return isEnthusiastMode() ? ENTHUSIAST_RANKING_BOARDS : RANKING_BOARDS;
}

const RANKING_BUDGET_PRESETS = [5000, 10000, 15000, 20000, 25000, 30000, 50000, 100000];
let rankingOpenDropdown = null;

function getRankingOverallIconSvg() {
  return `<svg class="ranking-overall-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
}

function getRankingPriceCeiling() {
  const roster = getActiveRoster();
  let maxEur = 0;
  roster.forEach((baseCar) => {
    const baseP = parseRankingPriceEur(baseCar.estUsedPrice);
    if (baseP > maxEur) maxEur = baseP;
    (baseCar.engines || []).forEach((eng) => {
      const p = parseRankingPriceEur(eng.marketValueUsed);
      if (p > maxEur) maxEur = p;
    });
  });
  return Math.max(30000, Math.ceil(maxEur / 5000) * 5000);
}

function getRankingOriginIconSvg() {
  return `<svg class="ranking-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`;
}

function getRankingModelsIconSvg() {
  return `<svg class="ranking-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14l2-5.5A2 2 0 0 1 6.9 7h8.2a2 2 0 0 1 1.8 1.2L19 12h1.5A1.5 1.5 0 0 1 22 13.5V16h-2"/><path d="M5 16H3v-2"/><path d="M9.5 16h5"/><circle cx="7.2" cy="16.2" r="2.1"/><circle cx="16.8" cy="16.2" r="2.1"/></svg>`;
}

function getRankingFuelIconSvg() {
  return `<svg class="ranking-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15"/><path d="M3 20h13"/><rect x="6.5" y="6" width="6" height="4" rx="0.5"/><path d="M15 9h1.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V9.5l-2-2"/></svg>`;
}

function getRankingGearbox5IconSvg() {
  return `<svg class="ranking-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="5.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="5.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="18" cy="5.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="6" cy="18.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.7" fill="currentColor" stroke="none"/><path d="M6 7v10M12 7v10M18 7v5H6"/></svg>`;
}

function formatRankingFilterTriggerLabel(baseLabel, selectedLabels) {
  if (!selectedLabels || selectedLabels.length === 0) return baseLabel;
  if (selectedLabels.length === 1) return `${baseLabel}: ${selectedLabels[0]}`;
  return `${baseLabel} (${selectedLabels.length})`;
}

function parseRankingFuelMedian(str) {
  const txt = String(str || '').replace(/,/g, '.');
  const rangeM = txt.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)\s*L/i);
  if (rangeM) return (parseFloat(rangeM[1]) + parseFloat(rangeM[2])) / 2;
  const singleM = txt.match(/(\d+(?:\.\d+)?)\s*L/i);
  if (singleM) return parseFloat(singleM[1]);
  const cngM = txt.match(/(\d+(?:\.\d+)?)\s*kg/i);
  return cngM ? parseFloat(cngM[1]) : null;
}

function parseRankingSprint(str) {
  const m = String(str || '')
    .replace(/,/g, '.')
    .match(/(\d+(?:\.\d+)?)\s*s\b/i);
  return m ? parseFloat(m[1]) : null;
}

function parseRankingBootLiters(str) {
  const txt = String(str || '');
  const m = txt.match(/(\d[\d,.]*)\s*L\s*\/\s*(\d[\d,.]*)\s*L/i);
  if (m) {
    return {
      upL: parseInt(m[1].replace(/[,.]/g, ''), 10) || 0,
      downL: parseInt(m[2].replace(/[,.]/g, ''), 10) || 0
    };
  }
  const single = txt.match(/(\d[\d,.]*)\s*L/i);
  return { upL: single ? parseInt(single[1].replace(/[,.]/g, ''), 10) || 0 : 0, downL: 0 };
}

function parseRankingTowingKg(str) {
  const txt = String(str || '');
  if (/^\s*0\s*kg/i.test(txt)) return 0;
  const m = txt.match(/(\d[\d,.]*)\s*kg/i);
  return m ? parseInt(m[1].replace(/[,.]/g, ''), 10) || 0 : 0;
}

function parseRankingTorqueNm(str) {
  const m = String(str || '')
    .replace(/,/g, '.')
    .match(/(\d+(?:\.\d+)?)\s*Nm/i);
  return m ? Math.round(parseFloat(m[1])) : 0;
}

function parseRankingPriceEur(str) {
  const digits = String(str || '').replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

function parseRankingQuarterMile(str) {
  const raw = String(str || '');
  const m = raw.match(/(\d+(?:[.,]\d+)?)\s*s\b/i);
  if (!m) return null;
  const sec = parseFloat(m[1].replace(',', '.'));
  const trapM = raw.match(/@\s*(\d+(?:[.,]\d+)?)\s*km\/h/i);
  const trap = trapM ? parseFloat(trapM[1].replace(',', '.')) : 0;
  return { sec, trap, display: raw };
}

function parseRankingKerbKg(str) {
  const m = String(str || '').match(/(\d[\d,.]*)\s*kg/i);
  return m ? parseFloat(m[1].replace(/,/g, '')) : 0;
}

const RANKING_METRIC_FORMATTERS = {
  bestEngines: (e, hpUnit) => ({
    primary: `${e.engineScore.toFixed(1)}/10`,
    secondary: `${e.hp} ${hpUnit}`
  }),
  lowestFuel: (e) => ({ primary: e.fuelDisplay, secondary: `${e.fuelScore.toFixed(1)}/10` }),
  fastestSprint: (e, hpUnit) => {
    const tag = e.activeStageLabel ? ` · ${e.activeStageLabel}` : '';
    return {
      primary: `${e.activeSprintSec.toFixed(1)} s`,
      secondary: `${e.activeHp} ${hpUnit}${tag}`
    };
  },
  fastestQuarterMile: (e, hpUnit) => {
    const tag = e.activeStageLabel ? ` · ${e.activeStageLabel}` : '';
    const trapStr = e.activeQmTrap ? ` @ ${e.activeQmTrap} km/h` : '';
    return {
      primary: `${e.activeQmSec.toFixed(1)} s${trapStr}`,
      secondary: `${e.activeHp} ${hpUnit}${tag}`
    };
  },
  bestPowerToWeight: (e, hpUnit) => {
    const tag = e.activeStageLabel ? ` · ${e.activeStageLabel}` : '';
    return {
      primary: `${e.activePtw.toFixed(2)} kg/${hpUnit}`,
      secondary: `${e.activeHp} ${hpUnit}${tag}`
    };
  },
  driversCar: (e, hpUnit) => ({
    primary: `${e.driversScore.toFixed(1)}/10`,
    secondary: `${e.hp} ${hpUnit}`
  }),
  bestTrack: (e, hpUnit) => ({
    primary: `${e.trackScore.toFixed(1)}/10`,
    secondary: `${e.hp} ${hpUnit}`
  }),
  bestTuning: (e, hpUnit) => ({
    primary: `${e.tuningScore.toFixed(1)}/10`,
    secondary: e.maxStageHp > e.hp ? `Max ${e.maxStageHp} ${hpUnit}` : `${e.hp} ${hpUnit}`
  }),
  engineSound: (e, hpUnit) => ({
    primary: `${e.soundScore.toFixed(1)}/10`,
    secondary: `${e.hp} ${hpUnit}`
  }),
  biggestBoot: (e) => ({
    primary: `${e.bootUpL.toLocaleString('en-US')} L`,
    secondary: e.bootDownL ? `/ ${e.bootDownL.toLocaleString('en-US')} L` : ''
  }),
  bestTowing: (e, hpUnit) => ({
    primary: `${e.towingKg.toLocaleString('en-US')} kg`,
    secondary: `${e.hp} ${hpUnit}`
  }),
  bestComfort: (e) => ({
    primary: `${e.comfortScore.toFixed(1)}/10`,
    secondary: `${t().rankingRidePrefix} ${e.rideScore.toFixed(1)}/10`
  }),
  highestPower: (e, hpUnit) => ({
    primary: `${e.hp} ${hpUnit}`,
    secondary: e.torqueNm ? `${e.torqueNm} Nm` : ''
  })
};

function formatRankingMetricDisplay(entry, boardId) {
  const hpUnit = currentLang === 'de' ? 'PS' : currentLang === 'ru' ? 'л.с.' : 'HP';
  const formatter = RANKING_METRIC_FORMATTERS[boardId];
  return formatter
    ? formatter(entry, hpUnit)
    : { primary: `${entry.piScore}/10`, secondary: entry.priceDisplay || '' };
}

function formatRankingBudgetOptionLabel(amount, ui) {
  if (!amount) return ui.rankingBudgetAll;
  return ui.rankingBudgetUnder.replace('{k}', String(Math.round(amount / 1000)));
}

function hasActiveRankingFilters() {
  return (
    rankingBodyFilters.size > 0 ||
    rankingFuelFilters.size > 0 ||
    rankingGearboxFilter !== 'all' ||
    rankingOriginFilter !== 'all' ||
    rankingMaxPrice > 0 ||
    !rankingPerModel
  );
}

function getSubStatScore(car, key) {
  return (car.subStats && car.subStats[key] && car.subStats[key].score) || 0;
}

function getPillarScoreById(car, pillars, pillarId) {
  const p = pillars.find((item) => item.id === pillarId);
  return p ? getPillarScore(car, p) : 0;
}

function applyTunedStageToMetrics(topStage, base) {
  if (typeof topStage.hp === 'number' && topStage.hp > 0) base.activeHp = topStage.hp;
  const tSprint = parseRankingSprint(topStage.sprint0100);
  if (tSprint != null) base.activeSprintSec = tSprint;
  const tQm = parseRankingQuarterMile(topStage.quarterMile);
  if (tQm) {
    base.activeQmSec = tQm.sec;
    base.activeQmTrap = tQm.trap;
  }
  const lbl = topStage.label;
  base.activeStageLabel = (lbl && (lbl[currentLang] || lbl.en)) || topStage.id;
}

function resolveActiveStageMetrics(eng, specs, sprintSec, useTuned) {
  const qmStock = parseRankingQuarterMile(resolvePlainSpecText(specs.quarterMile));
  const stages = getEngineTuningStages(eng);
  const topStage = stages.length ? stages[stages.length - 1] : null;
  const maxStageHp =
    topStage && typeof topStage.hp === 'number' ? topStage.hp : Number(eng.hp) || 0;

  const metrics = {
    maxStageHp,
    activeHp: Number(eng.hp) || 0,
    activeSprintSec: sprintSec,
    activeQmSec: qmStock ? qmStock.sec : null,
    activeQmTrap: qmStock ? qmStock.trap : 0,
    activeStageLabel: ''
  };

  if (useTuned && topStage && topStage.id !== 'stock') {
    applyTunedStageToMetrics(topStage, metrics);
  }
  return metrics;
}

const BOARD_ELIGIBILITY_CHECKS = {
  under30k: (e) => e.priceEur > 0 && e.priceEur <= 30000,
  fastestSprint: (e) => e.activeSprintSec != null,
  fastestQuarterMile: (e) => e.activeQmSec != null,
  bestPowerToWeight: (e, kerbKg) => kerbKg > 0 && e.activeHp > 0,
  biggestBoot: (e) => e.bootUpL > 0,
  bestTowing: (e) => e.towingKg > 0
};

function isRankingEntryEligible(entry, kerbKg) {
  if (rankingMaxPrice > 0 && (entry.priceEur <= 0 || entry.priceEur > rankingMaxPrice)) {
    return false;
  }
  const boardCheck = BOARD_ELIGIBILITY_CHECKS[rankingBoard];
  return boardCheck ? boardCheck(entry, kerbKg) : true;
}

function buildRankingScores(car, pillars) {
  const trackScore = getPillarScoreById(car, pillars, 'enthChassisTrack');
  const engageScore = getPillarScoreById(car, pillars, 'enthEngagement');
  const soundAvg =
    (getSubStatScore(car, 'throttlePowerband') + getSubStatScore(car, 'exhaustSoundCharacter')) / 2;
  return {
    engineScore: getSubStatScore(car, 'powertrainDurability'),
    fuelScore: getSubStatScore(car, 'efficiencyFuel'),
    comfortScore: getPillarScoreById(car, pillars, 'comfortCabin'),
    rideScore: getSubStatScore(car, 'rideNoiseComfort'),
    driversScore: Math.round(((trackScore + engageScore) / 2) * 10) / 10,
    trackScore,
    tuningScore: getPillarScoreById(car, pillars, 'enthTuning'),
    soundScore: Math.round(soundAvg * 10) / 10
  };
}

function buildRankingSpecFields(car, baseCar, eng, gb, useTuned) {
  const gbCat = gb.category || 'manual';
  const specs = car.specs || {};
  const fuelDisplay = resolvePlainSpecText(specs.realWorldFuel);
  const fuelMed = parseRankingFuelMedian(fuelDisplay);
  const sprintSec = parseRankingSprint(resolvePlainSpecText(specs.sprint0100));
  const boot = parseRankingBootLiters(resolvePlainSpecText(specs.bootVolume));
  const towingKg = parseRankingTowingKg(resolvePlainSpecText(specs.towingBraked));
  const priceDisplay = car.estUsedPrice || baseCar.estUsedPrice || '';
  const kerbKg = parseRankingKerbKg(resolvePlainSpecText(specs.kerbWeight));
  const stageM = resolveActiveStageMetrics(eng, specs, sprintSec, useTuned);
  const activePtw = kerbKg > 0 && stageM.activeHp > 0 ? kerbKg / stageM.activeHp : 99;
  const gbLabel =
    resolveGearboxText(gb.shortLabel || gb.label) || (gbCat === 'automatic' ? 'AT' : 'MT');

  return {
    kerbKg,
    fields: {
      gbId: gb.id || null,
      gbCategory: gbCat,
      gbLabel,
      hp: Number(eng.hp) || 0,
      ...stageM,
      torqueNm: parseRankingTorqueNm(resolvePlainSpecText(specs.peakTorque)),
      fuelDisplay,
      fuelMed: fuelMed != null ? fuelMed : 99,
      sprintSec,
      activePtw,
      bootUpL: boot.upL,
      bootDownL: boot.downL,
      towingKg,
      priceEur: parseRankingPriceEur(priceDisplay),
      priceDisplay
    }
  };
}

function buildRankingEntry(baseCar, eng, gb, fuelCat, pillars, useTuned) {
  const car = getCarById(baseCar.id, eng.id, gb.id);
  if (!car) return null;
  const idx = calculateOverallIndex(car);
  const { kerbKg, fields } = buildRankingSpecFields(car, baseCar, eng, gb, useTuned);

  const entry = {
    carId: baseCar.id,
    number: baseCar.number,
    gridLabel:
      typeof getSmashGridLabel === 'function'
        ? getSmashGridLabel(baseCar)
        : baseCar.gridLabel || baseCar.shortTitle,
    yearMake: baseCar.yearMake,
    originShort: typeof formatCarOriginShort === 'function' ? formatCarOriginShort(baseCar) : '',
    carType: baseCar.carType,
    imageFacing: baseCar.imageFacing || 'right',
    thumb: `assets/thumbs/${baseCar.id}.webp`,
    engineId: eng.id,
    engineBadge: formatPowerUnit(eng.engineBadge),
    fuelCat,
    piScore: idx.piScore,
    piNum: idx.piNum,
    piBadgeText: idx.piBadgeText,
    piClassCss: idx.piClassCss,
    ...buildRankingScores(car, pillars),
    ...fields
  };

  return isRankingEntryEligible(entry, kerbKg) ? entry : null;
}

const RANKING_SORT_COMPARATORS = {
  bestEngines: (a, b) => b.engineScore - a.engineScore || b.piNum - a.piNum,
  lowestFuel: (a, b) => b.fuelScore - a.fuelScore || a.fuelMed - b.fuelMed || b.piNum - a.piNum,
  fastestSprint: (a, b) =>
    a.activeSprintSec - b.activeSprintSec || b.activeHp - a.activeHp || b.piNum - a.piNum,
  fastestQuarterMile: (a, b) =>
    a.activeQmSec - b.activeQmSec || b.activeQmTrap - a.activeQmTrap || b.piNum - a.piNum,
  bestPowerToWeight: (a, b) =>
    a.activePtw - b.activePtw || b.activeHp - a.activeHp || b.piNum - a.piNum,
  driversCar: (a, b) =>
    b.driversScore - a.driversScore || b.trackScore - a.trackScore || b.piNum - a.piNum,
  bestTrack: (a, b) => b.trackScore - a.trackScore || b.piNum - a.piNum,
  bestTuning: (a, b) =>
    b.tuningScore - a.tuningScore || b.maxStageHp - a.maxStageHp || b.piNum - a.piNum,
  engineSound: (a, b) => b.soundScore - a.soundScore || b.piNum - a.piNum,
  biggestBoot: (a, b) => b.bootUpL - a.bootUpL || b.bootDownL - a.bootDownL || b.piNum - a.piNum,
  bestTowing: (a, b) => b.towingKg - a.towingKg || b.piNum - a.piNum,
  bestComfort: (a, b) =>
    b.comfortScore - a.comfortScore || b.rideScore - a.rideScore || b.piNum - a.piNum,
  highestPower: (a, b) =>
    b.hp - a.hp ||
    b.torqueNm - a.torqueNm ||
    (a.sprintSec ?? 99) - (b.sprintSec ?? 99) ||
    b.piNum - a.piNum
};

function collectCarRankingEntries(baseCar, pillars, useTuned, entries) {
  (baseCar.engines || []).forEach((eng) => {
    const fuelCat = getEngineCategory(eng);
    if (rankingFuelFilters.size > 0 && !rankingFuelFilters.has(fuelCat)) return;
    const gearboxes = getEngineGearboxes(baseCar, eng);
    const gbList =
      gearboxes.length > 0 ? gearboxes : [{ id: null, category: 'manual', label: '6-MT' }];
    gbList.forEach((gb) => {
      const gbCat = gb.category || 'manual';
      if (rankingGearboxFilter !== 'all' && gbCat !== rankingGearboxFilter) return;
      const entry = buildRankingEntry(baseCar, eng, gb, fuelCat, pillars, useTuned);
      if (entry) entries.push(entry);
    });
  });
}

function collectRankingEntries() {
  const entries = [];
  const pillars = getActivePillars();
  const boards = getActiveRankingBoards();
  const activeBoardObj = boards.find((b) => b.id === rankingBoard) || boards[0];
  const useTuned = Boolean(
    isEnthusiastMode() &&
    activeBoardObj &&
    activeBoardObj.supportsStageToggle &&
    rankingStageMode === 'tuned'
  );

  getActiveRoster().forEach((baseCar) => {
    if (!isVehicleHydrated(baseCar.id)) return;
    if (rankingBodyFilters.size > 0 && !rankingBodyFilters.has(baseCar.carType)) return;
    if (rankingOriginFilter !== 'all' && !matchesOriginFilter(baseCar, rankingOriginFilter)) return;
    collectCarRankingEntries(baseCar, pillars, useTuned, entries);
  });

  const cmp =
    RANKING_SORT_COMPARATORS[rankingBoard] ||
    ((a, b) => b.piNum - a.piNum || b.engineScore - a.engineScore);
  entries.sort(cmp);

  const seenKeys = new Set();
  const finalList = entries.filter((item) => {
    const key = rankingPerModel ? item.carId : `${item.carId}:${item.engineId}`;
    if (seenKeys.has(key)) return false;
    seenKeys.add(key);
    return true;
  });

  return {
    top10: finalList.slice(0, Math.min(100, rankingLimit)),
    totalEligible: finalList.length
  };
}

function isRankingSlotSelected(slotCarId, slotEngId, slotGbId, carId, engId, gbId) {
  return (
    slotCarId === carId &&
    (!slotEngId || slotEngId === engId) &&
    (!slotGbId || !gbId || slotGbId === gbId)
  );
}

function sendRankingEntryToDuel(carId, engineId, gearboxId) {
  const normId = normalizeCarId(carId);
  if (!normId) return;
  const normEng = engineId || null;
  const normGb = gearboxId || null;

  if (
    isRankingSlotSelected(
      selectedLeftId,
      selectedLeftEngineId,
      selectedLeftGearboxId,
      normId,
      normEng,
      normGb
    )
  ) {
    selectedLeftId = null;
    selectedLeftEngineId = null;
    selectedLeftGearboxId = null;
    updateArena();
    return;
  }
  if (
    isRankingSlotSelected(
      selectedRightId,
      selectedRightEngineId,
      selectedRightGearboxId,
      normId,
      normEng,
      normGb
    )
  ) {
    selectedRightId = null;
    selectedRightEngineId = null;
    selectedRightGearboxId = null;
    updateArena();
    return;
  }

  if (!selectedLeftId) {
    selectedLeftId = normId;
    selectedLeftEngineId = normEng;
    selectedLeftGearboxId = normGb;
  } else {
    selectedRightId = normId;
    selectedRightEngineId = normEng;
    selectedRightGearboxId = normGb;
  }

  isHomeView = false;
  isVehicleView = false;
  isRankingView = true;
  updateArena();

  if (selectedLeftId && selectedRightId) {
    runDuelEntranceSequence({ fromSmashPicker: false, fromRankingStage: true });
  }
}
