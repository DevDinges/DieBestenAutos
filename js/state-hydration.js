// ============================================================================
// AUTO DUEL — App State, Lazy Hydration, Mode Snapshots & Vehicle Resolution
// ============================================================================

function resolveSpecEntry(val) {
  if (typeof val === 'string' && val.startsWith('@') && SPEC_TOKENS[val]) {
    return SPEC_TOKENS[val];
  }
  return val;
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getSpecValueTooltip(rowKey, rawVal) {
  if (rawVal == null) return null;
  const resolved = resolveSpecEntry(rawVal);
  const canonicalEn = typeof resolved === 'string' ? resolved : resolved.en || '';
  const match = SPEC_VALUE_GLOSSARY.find(
    (entry) => entry.rows.includes(rowKey) && entry.match.test(canonicalEn)
  );
  if (match) {
    return match.tip[currentLang] || match.tip.en;
  }
  const rowFallback = SPEC_ROW_HINTS[rowKey];
  return rowFallback ? rowFallback[currentLang] || rowFallback.en : null;
}

function resolvePlainSpecText(val) {
  if (val == null) return '—';
  const resolved = resolveSpecEntry(val);
  return typeof resolved === 'string' ? resolved : resolved[currentLang] || resolved.en || '—';
}

function resolveLocalizedSpecVal(val) {
  if (val == null) return '—';
  const resolved = resolveSpecEntry(val);
  const raw = typeof resolved === 'string' ? resolved : resolved[currentLang] || resolved.en || '—';
  return raw
    .replace(/✓/g, '<span class="spec-mark spec-mark-yes">✓</span>')
    .replace(/✕/g, '<span class="spec-mark spec-mark-no">✕</span>');
}

// Maximum number of standout pros / cons displayed per car
const MAX_TRAITS_PER_GROUP = 7;

// Application State (Default: Homepage landing view, then Smash-style contender selection)
let currentMode = 'everyday'; // 'everyday' | 'enthusiast'
let isHomeView = true;
let isVehicleView = false;
let isRankingView = false;
let rankingBoard = 'overall';
let rankingBodyFilters = new Set(typeof CAR_TYPE_ORDER !== 'undefined' ? CAR_TYPE_ORDER : []);
let rankingFuelFilters = new Set();
let rankingGearboxFilter = 'all';
let rankingOriginFilter = 'all';
let rankingMaxPrice = 0;
let rankingPerModel = true;
let rankingLimit = 10;
let rankingStageMode = 'stock'; // 'stock' | 'tuned'
let vehicleViewCarId = null;
let vehicleViewEngineId = null;
let vehicleViewGearboxId = null;
let vehicleViewAngleIdx = 1;
let vehicleViewPaintIdx = 0;
let vehicleActiveTab = 'overview';
let vehicleExpandedPillars = new Set();
let vehicleReliabilityDepth = 'simple';
let vehicleAnnualKm = 15000;
let vehicleShowNaStages = false;

function isEnthusiastMode() {
  return currentMode === 'enthusiast';
}

function getActivePillars() {
  return isEnthusiastMode() && typeof ENTHUSIAST_STAT_PILLARS !== 'undefined'
    ? ENTHUSIAST_STAT_PILLARS
    : STAT_PILLARS;
}

function getActiveRoster() {
  if (isEnthusiastMode()) {
    return typeof ENTHUSIAST_ROSTER !== 'undefined' ? ENTHUSIAST_ROSTER : [];
  }
  return typeof CAR_ROSTER !== 'undefined' ? CAR_ROSTER : [];
}

function getActiveSpecRows() {
  return isEnthusiastMode() && typeof ENTHUSIAST_SPEC_ROWS !== 'undefined'
    ? ENTHUSIAST_SPEC_ROWS
    : SUB_STAT_SPEC_ROWS;
}

function getActiveCarTypeOrder() {
  return isEnthusiastMode() && typeof ENTHUSIAST_CAR_TYPE_ORDER !== 'undefined'
    ? ENTHUSIAST_CAR_TYPE_ORDER
    : CAR_TYPE_ORDER;
}

const ENTHUSIAST_INDEPTH_DATA = {};

function getCarInDepthEntry(car) {
  if (!car) return null;
  if (isEnthusiastMode()) {
    return ENTHUSIAST_INDEPTH_DATA[car.id] || null;
  }
  return (typeof CAR_INDEPTH_DATA !== 'undefined' && CAR_INDEPTH_DATA[car.id]) || null;
}

function parseGearboxFuelL100(fuelVal) {
  const raw = resolvePlainSpecText(fuelVal);
  if (!raw || /CNG|kWh/i.test(raw)) return null;
  const rangeM = raw.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)\s*L\s*\/\s*100/i);
  if (rangeM) return Math.round(((parseFloat(rangeM[1]) + parseFloat(rangeM[2])) / 2) * 10) / 10;
  const singleM = raw.match(/(\d+(?:\.\d+)?)\s*L\s*\/\s*100/i);
  return singleM ? parseFloat(singleM[1]) : null;
}

function computeTankRangeFromFuel(tankRangeVal, fuelVal) {
  const rawTank = resolvePlainSpecText(tankRangeVal);
  const tankM = rawTank && rawTank.match(/(\d+(?:\.\d+)?)\s*L\b/i);
  const medianL100 = parseGearboxFuelL100(fuelVal);
  if (!tankM || !medianL100 || medianL100 <= 0) return tankRangeVal;
  const tankL = parseFloat(tankM[1]);
  if (!(tankL > 0)) return tankRangeVal;
  const km = Math.round(((tankL / medianL100) * 100) / 10) * 10;
  return `${tankL} L (~${km.toLocaleString('en-US')} km)`;
}

function resolveFirstMapEntry(mapObj, primaryKey, fallbackKey) {
  if (!mapObj) return null;
  return mapObj[primaryKey] || mapObj[fallbackKey] || Object.values(mapObj)[0] || null;
}

function getCarInDepthEngineData(car) {
  const entry = getCarInDepthEntry(car);
  if (!entry) return { entry: null, cost: null, grp: null };
  const id = car?.selectedEngineId || entry.defaultEngineId || '';
  const baseCost = resolveFirstMapEntry(entry.engineCosts, id, entry.defaultEngineId);
  const rawFuel = car?.selectedGearbox?.specOverrides?.realWorldFuel;
  const gbFuel = rawFuel ? parseGearboxFuelL100(rawFuel) : null;
  const cost = baseCost && gbFuel !== null ? { ...baseCost, avgFuelL100: gbFuel } : baseCost;
  const grpKey = cost?.group || entry.defaultGroupKey || '';
  const grp = resolveFirstMapEntry(entry.groups, grpKey, entry.defaultGroupKey);
  return { entry, cost, grp };
}

let selectedLeftId = null;
let selectedRightId = null;
let selectedLeftEngineId = null;
let selectedRightEngineId = null;
let selectedLeftGearboxId = null;
let selectedRightGearboxId = null;
let selectedLeftStageId = 'stock';
let selectedRightStageId = 'stock';
let smashPickerForceOpen = false;
let smashDuelPickMode = false;
let smashAlignmentTimer = null;
let smashLockInTimer = null;
let duelClashTimer = null;
let duelSettleTimer = null;
let activeRosterTarget = 'p1'; // 'p1' (left) or 'p2' (right)
const LANG_STORAGE_KEY = 'autoduel_lang';
let currentLang = (() => {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'de' || saved === 'ru') return saved;
  } catch (_err) {
    /* ignore storage errors */
  }
  return 'de';
})(); // 'en' | 'de' | 'ru'
let currentTheme = 'dark'; // 'dark' | 'light'
let catalogQuery = '';
let catalogBrand = 'all';
let catalogOrigin = 'all';
let catalogFilter = new Set();
let catalogSort = 'popularity';
const expandedPillars = new Set();

function formatPowerUnit(text) {
  const s = String(text || '');
  if (currentLang === 'de') return s.replace(/\bHP\b/g, 'PS');
  if (currentLang === 'ru') return s.replace(/\bHP\b/g, 'л.с.');
  return s;
}

function getEngineDateSpan(carId, eng) {
  if (!eng) return '';
  const sub = (eng.engineSubLabel && eng.engineSubLabel.en) || '';
  const m = sub.match(/\(((?:\d{2}\/)?\d{4}\s*[–-]\s*(?:\d{2}\/)?\d{4})\)/);
  if (m) return m[1].replace(/\s*-\s*/, '–');
  const fallback =
    typeof ENGINE_DATE_FALLBACKS !== 'undefined' && ENGINE_DATE_FALLBACKS[`${carId}:${eng.id}`];
  if (fallback) return fallback;
  const roster = getActiveRoster();
  const carObj =
    roster.find((c) => c.id === carId) ||
    (typeof CAR_ROSTER !== 'undefined' ? CAR_ROSTER.find((c) => c.id === carId) : null);
  const ym =
    carObj && carObj.yearMake ? String(carObj.yearMake).match(/\d{4}\s*[–-]\s*\d{4}|\d{4}/) : null;
  return ym ? ym[0].replace(/\s*[–-]\s*/, '–') : '';
}

function getPaintsForCar(carId) {
  return (
    (typeof CAR_FACTORY_PAINTS !== 'undefined' && CAR_FACTORY_PAINTS[carId]) || [
      {
        name: 'Studio Silver Metallic',
        code: 'OEM-01',
        hex: '#aeb5be',
        glow: 'rgba(216, 180, 108, 0.18)'
      }
    ]
  );
}

function applyAmbientPaintGlow(glowValue) {
  document.documentElement.style.setProperty(
    '--paint-glow',
    glowValue || 'rgba(0, 180, 255, 0.14)'
  );
}

function attachOrbitDrag(el, onStep) {
  if (!el) return;
  let startX = null;
  let pointerId = null;

  el.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    startX = e.clientX;
    pointerId = e.pointerId;
    el.classList.add('dragging');
    try {
      el.setPointerCapture(pointerId);
    } catch (_err) {
      /* pointer capture optional */
    }
  });

  el.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) >= 52) {
      onStep(dx > 0 ? -1 : 1);
      startX = e.clientX;
    }
  });

  const endDrag = () => {
    startX = null;
    if (pointerId !== null) {
      try {
        el.releasePointerCapture(pointerId);
      } catch (_err) {
        /* pointer capture optional */
      }
      pointerId = null;
    }
    el.classList.remove('dragging');
  };

  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);
}

function t() {
  return UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;
}

// Vehicle Data Hydration & Legacy-ID Registry
const _vehicleLoadPromises = new Map();
const _vehicleLoadFailed = new Set();

function getVehicleLoadKey(id, mode = currentMode) {
  return `${mode}:${id}`;
}

function normalizeCarId(id) {
  if (!id) return id;
  if (typeof LEGACY_CAR_ID_MAP !== 'undefined' && LEGACY_CAR_ID_MAP[id]) {
    return LEGACY_CAR_ID_MAP[id];
  }
  return id;
}

function isVehicleHydrated(id) {
  const normId = normalizeCarId(id);
  const roster = getActiveRoster();
  if (!normId || !roster.length) return false;
  const entry = roster.find((car) => car.id === normId);
  return Boolean(entry && entry._hydrated !== false);
}

function needsVehicleHydration(id) {
  const normId = normalizeCarId(id);
  return (
    Boolean(normId) &&
    !isVehicleHydrated(normId) &&
    !_vehicleLoadFailed.has(getVehicleLoadKey(normId))
  );
}

// Shared Engine Library (data/engines/<ref>.js)
const ENGINE_LIBRARY = {};
const _engineLoadPromises = new Map();

window.registerAutoDuelEngine = function registerAutoDuelEngine(def) {
  const eng =
    def && def.definition && Array.isArray(def.definition.engines)
      ? def.definition.engines[0]
      : null;
  if (!def || !def.id || !eng) return;
  ENGINE_LIBRARY[def.id] = eng;
};

function collectEngineRefs(roster) {
  const refs = ((roster && roster.engines) || [])
    .map((eng) => eng && eng.engineRef)
    .filter(Boolean);
  return Array.from(new Set(refs));
}

function applyEngineRefs(roster) {
  if (!roster || !Array.isArray(roster.engines)) return;
  roster.engines = roster.engines.map((eng) => {
    if (!eng || !eng.engineRef) return eng;
    const shared = ENGINE_LIBRARY[eng.engineRef];
    if (!shared) return eng;
    const mergedSpecOverrides = {
      ...(eng.specOverrides || {}),
      ...(shared.specOverrides || {})
    };
    const mergedSubStats = {
      ...(eng.subStats || {}),
      ...(shared.subStats || {})
    };
    return {
      ...eng,
      specOverrides: mergedSpecOverrides,
      subStats: mergedSubStats
    };
  });
}

function ensureEngineLoaded(ref) {
  if (!ref || ENGINE_LIBRARY[ref]) return Promise.resolve();
  if (_engineLoadPromises.has(ref)) return _engineLoadPromises.get(ref);
  const ver = typeof CAR_DATA_VERSION !== 'undefined' ? CAR_DATA_VERSION : '1';
  const p = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = `data/engines/${encodeURIComponent(ref)}.js?v=${encodeURIComponent(ver)}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      console.error('Failed to load shared engine:', ref);
      resolve();
    };
    document.head.appendChild(script);
  });
  _engineLoadPromises.set(ref, p);
  return p;
}

function applyRosterAndMetadata(def, targetRoster, preserveExistingPaints) {
  const id = def.roster.id;
  if (Array.isArray(targetRoster)) {
    const idx = targetRoster.findIndex((car) => car.id === id);
    if (idx >= 0) {
      if (
        def.roster.popularity == null &&
        targetRoster[idx] &&
        targetRoster[idx].popularity != null
      ) {
        def.roster.popularity = targetRoster[idx].popularity;
      }
      targetRoster[idx] = def.roster;
    } else {
      targetRoster.push(def.roster);
    }
  }
  if (typeof CAR_AVAILABLE_ANGLES !== 'undefined' && def.angles)
    CAR_AVAILABLE_ANGLES[id] = def.angles;
  if (typeof CAR_MIRRORED_ANGLES !== 'undefined' && def.mirroredAngles)
    CAR_MIRRORED_ANGLES[id] = def.mirroredAngles;
  if (typeof CAR_FACTORY_PAINTS !== 'undefined' && Array.isArray(def.paints)) {
    if (!preserveExistingPaints || !CAR_FACTORY_PAINTS[id]) CAR_FACTORY_PAINTS[id] = def.paints;
  }
}

function registerVehicleToRoster(def, targetRoster, inDepthMap, preserveExistingPaints) {
  if (!def || !def.roster || !def.roster.id) return;
  const id = def.roster.id;
  def.roster._hydrated = collectEngineRefs(def.roster).length === 0;
  applyRosterAndMetadata(def, targetRoster, preserveExistingPaints);
  if (typeof ENGINE_DATE_FALLBACKS !== 'undefined' && def.engineDates) {
    Object.keys(def.engineDates).forEach((engId) => {
      ENGINE_DATE_FALLBACKS[`${id}:${engId}`] = def.engineDates[engId];
    });
  }
  if (inDepthMap && def.inDepth) inDepthMap[id] = def.inDepth;
}

window.registerAutoDuelVehicle = function registerAutoDuelVehicle(def) {
  registerVehicleToRoster(
    def,
    typeof CAR_ROSTER !== 'undefined' ? CAR_ROSTER : null,
    typeof CAR_INDEPTH_DATA !== 'undefined' ? CAR_INDEPTH_DATA : null,
    false
  );
};

window.registerAutoDuelEnthusiastVehicle = function registerAutoDuelEnthusiastVehicle(def) {
  registerVehicleToRoster(
    def,
    typeof ENTHUSIAST_ROSTER !== 'undefined' ? ENTHUSIAST_ROSTER : null,
    ENTHUSIAST_INDEPTH_DATA,
    true
  );
};

function ensureVehicleLoaded(id) {
  const normId = normalizeCarId(id);
  const modeAtCall = currentMode;
  const loadKey = getVehicleLoadKey(normId, modeAtCall);
  if (!normId || isVehicleHydrated(normId) || _vehicleLoadFailed.has(loadKey))
    return Promise.resolve();
  if (_vehicleLoadPromises.has(loadKey)) return _vehicleLoadPromises.get(loadKey);

  const isEnth = modeAtCall === 'enthusiast';
  const targetRoster = isEnth
    ? typeof ENTHUSIAST_ROSTER !== 'undefined'
      ? ENTHUSIAST_ROSTER
      : []
    : typeof CAR_ROSTER !== 'undefined'
      ? CAR_ROSTER
      : [];
  const ver = isEnth
    ? typeof ENTHUSIAST_DATA_VERSION !== 'undefined'
      ? ENTHUSIAST_DATA_VERSION
      : '1'
    : typeof CAR_DATA_VERSION !== 'undefined'
      ? CAR_DATA_VERSION
      : '1';
  const folder = isEnth ? 'data/enthusiast-cars' : 'data/cars';

  const p = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = `${folder}/${encodeURIComponent(normId)}.js?v=${encodeURIComponent(ver)}`;
    script.async = true;
    script.onload = () => {
      const entry = targetRoster.find((car) => car.id === normId);
      const refs = entry ? collectEngineRefs(entry) : [];
      Promise.all(refs.map(ensureEngineLoaded)).then(() => {
        if (entry && entry._hydrated === false) {
          applyEngineRefs(entry);
          entry._hydrated = true;
        }
        if (!entry || entry._hydrated === false) {
          _vehicleLoadFailed.add(loadKey);
          _vehicleLoadPromises.delete(loadKey);
          console.error('Failed to hydrate vehicle:', loadKey);
        }
        resolve();
      });
    };
    script.onerror = () => {
      _vehicleLoadFailed.add(loadKey);
      _vehicleLoadPromises.delete(loadKey);
      resolve();
    };
    document.head.appendChild(script);
  });

  _vehicleLoadPromises.set(loadKey, p);
  return p;
}

function ensureAllVehiclesLoaded() {
  const roster = getActiveRoster();
  return Promise.all(roster.map((car) => ensureVehicleLoaded(car.id)));
}

function ensureVehiclesLoaded(ids) {
  const unique = Array.from(new Set((ids || []).filter(Boolean).map((id) => normalizeCarId(id))));
  if (!unique.length) return Promise.resolve();
  return Promise.all(unique.map((id) => ensureVehicleLoaded(id)));
}

function getBaseCarById(id) {
  const normId = normalizeCarId(id);
  const roster = getActiveRoster();
  return roster.find((car) => car.id === normId) || roster[0];
}

function mergeGearboxEntry(catalog, entry) {
  const baseGb = catalog[entry.id] || {};
  return {
    ...baseGb,
    ...entry,
    specOverrides: { ...(baseGb.specOverrides || {}), ...(entry.specOverrides || {}) },
    dossierBreakdowns:
      baseGb.dossierBreakdowns || entry.dossierBreakdowns
        ? { ...(baseGb.dossierBreakdowns || {}), ...(entry.dossierBreakdowns || {}) }
        : null,
    subStatDeltas:
      baseGb.subStatDeltas || entry.subStatDeltas
        ? { ...(baseGb.subStatDeltas || {}), ...(entry.subStatDeltas || {}) }
        : null
  };
}

function toTrilingualObj(resolved, fallbackStr = '') {
  if (resolved && typeof resolved === 'object') return resolved;
  const text = resolved ? String(resolved) : fallbackStr;
  return { en: text, de: text, ru: text };
}

function buildFallbackGearbox(baseCar, engineObj) {
  const engSpecs = engineObj.specOverrides || {};
  const sharedSpecs = baseCar?.sharedSpecs || {};
  const rawGb = engSpecs.gearbox || sharedSpecs.gearbox;
  const rawClutch = engSpecs.clutchDmf || sharedSpecs.clutchDmf;
  const resolvedGb = rawGb ? resolveSpecEntry(rawGb) : null;
  const gbEn = typeof resolvedGb === 'string' ? resolvedGb : resolvedGb?.en || '6-Speed Manual';
  const isAuto = /auto|cvt|dsg|tronic|tiptronic|steptronic|powershift/i.test(gbEn);
  const labelObj = toTrilingualObj(resolvedGb, gbEn);
  const subObj = toTrilingualObj(rawClutch ? resolveSpecEntry(rawClutch) : null, '');
  return [
    {
      id: isAuto ? 'auto' : 'manual',
      category: isAuto ? 'automatic' : 'manual',
      label: labelObj,
      shortLabel: labelObj,
      subLabel: subObj
    }
  ];
}

function getEngineGearboxes(baseCar, engineObj) {
  if (!engineObj) return [];
  const catalog = baseCar?.sharedGearboxes || {};
  if (Array.isArray(engineObj.gearboxes) && engineObj.gearboxes.length > 0) {
    return engineObj.gearboxes.map((entry) => mergeGearboxEntry(catalog, entry));
  }
  return buildFallbackGearbox(baseCar, engineObj);
}

function getEngineTuningStages(engineObj) {
  if (!engineObj || !Array.isArray(engineObj.tuningStages)) return [];
  return engineObj.tuningStages;
}

function computePowerToWeightStr(kerbWeightVal, hpNum) {
  const kwStr = resolvePlainSpecText(kerbWeightVal);
  const kgM = kwStr && kwStr.match(/(\d[\d,.]*)\s*kg/i);
  const kg = kgM ? parseFloat(kgM[1].replace(/,/g, '')) : 0;
  if (!(kg > 0) || !(hpNum > 0)) return null;
  const ratio = (kg / hpNum).toFixed(2);
  if (currentLang === 'de') return `${ratio.replace('.', ',')} kg/PS`;
  if (currentLang === 'ru') return `${ratio} кг/л.с.`;
  return `${ratio} kg/HP`;
}

function applyStageSpecOverrides(resolvedSpecs, engineHp, stageObj) {
  let effectiveHp = engineHp;
  if (!resolvedSpecs || !stageObj || stageObj.id === 'stock') return effectiveHp;
  if (typeof stageObj.hp === 'number' && stageObj.hp > 0) effectiveHp = stageObj.hp;
  if (typeof stageObj.nm === 'number' && stageObj.nm > 0)
    resolvedSpecs.peakTorque = `${stageObj.nm} Nm`;
  ['sprint0100', 'sprint100200', 'quarterMile'].forEach((k) => {
    if (stageObj[k]) resolvedSpecs[k] = stageObj[k];
  });
  const ptw = computePowerToWeightStr(resolvedSpecs.kerbWeight, effectiveHp);
  if (ptw) resolvedSpecs.powerToWeight = ptw;
  return effectiveHp;
}

function resolveMergedCarSpecs(baseCar, engineObj, gbObj, stageObj) {
  const gbSpecs = gbObj?.specOverrides || {};
  const hasAny = baseCar.sharedSpecs || engineObj.specOverrides || gbObj?.specOverrides;
  const resolvedSpecs = hasAny
    ? { ...(baseCar.sharedSpecs || {}), ...(engineObj.specOverrides || {}), ...gbSpecs }
    : null;

  if (resolvedSpecs && gbSpecs.realWorldFuel && !gbSpecs.tankRange && resolvedSpecs.tankRange) {
    resolvedSpecs.tankRange = computeTankRangeFromFuel(
      resolvedSpecs.tankRange,
      resolvedSpecs.realWorldFuel
    );
  }

  const effectiveHp = applyStageSpecOverrides(resolvedSpecs, engineObj.hp, stageObj);
  return { resolvedSpecs, effectiveHp };
}

function mergeUniqueGuideRows(baseRows = [], extraRows = []) {
  const getKey = (r) =>
    String((r && r.action && r.action.en) || '')
      .trim()
      .toLowerCase();
  const seen = new Set(baseRows.map(getKey).filter(Boolean));
  const filteredExtra = extraRows.filter((r) => {
    const key = getKey(r);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return [...baseRows, ...filteredExtra];
}

function mergeGearboxRepairGuide(cloned, extra) {
  const maint = cloned.maintenanceRepairCosts;
  if (!extra || !maint?.repairGuide) return;
  const prevGuide = maint.repairGuide;
  cloned.maintenanceRepairCosts = {
    ...maint,
    repairGuide: {
      ...prevGuide,
      routine: extra.routine
        ? mergeUniqueGuideRows(prevGuide.routine || [], extra.routine)
        : prevGuide.routine,
      critical: extra.critical
        ? mergeUniqueGuideRows(prevGuide.critical || [], extra.critical)
        : prevGuide.critical
    }
  };
}

function resolveCarSubStatsWithGearbox(baseSubStats, gbObj) {
  if (!gbObj || !baseSubStats) return baseSubStats;
  if (!gbObj.subStatDeltas && !gbObj.dossier && !gbObj.repairGuideExtra) return baseSubStats;
  const cloned = { ...baseSubStats };
  if (gbObj.subStatDeltas) {
    Object.keys(gbObj.subStatDeltas).forEach((statKey) => {
      const prev = cloned[statKey] || {};
      const delta = gbObj.subStatDeltas[statKey] || {};
      cloned[statKey] = { ...prev, ...delta, badges: delta.badges || prev.badges };
    });
  }
  if (gbObj.dossier && cloned.transmissionDriveline) {
    cloned.transmissionDriveline = { ...cloned.transmissionDriveline, dossier: gbObj.dossier };
  }
  mergeGearboxRepairGuide(cloned, gbObj.repairGuideExtra);
  return cloned;
}

function resolveCarBreakdownsWithGearbox(sharedBreakdowns, gbObj) {
  if (!gbObj || !gbObj.dossierBreakdowns || !sharedBreakdowns) return sharedBreakdowns;
  const resolved = { ...sharedBreakdowns };
  Object.keys(gbObj.dossierBreakdowns).forEach((statKey) => {
    resolved[statKey] = { ...(resolved[statKey] || {}), ...gbObj.dossierBreakdowns[statKey] };
  });
  return resolved;
}

function resolveEngineStageSelection(baseCar, engineId, gearboxId, stageId) {
  const targetEngineId = engineId || baseCar.defaultEngineId;
  const engineObj =
    baseCar.engines.find((eng) => eng.id === targetEngineId) ||
    baseCar.engines.find((eng) => eng.id === baseCar.defaultEngineId) ||
    baseCar.engines[0];
  const gearboxes = getEngineGearboxes(baseCar, engineObj);
  const targetGbId = gearboxId || engineObj.defaultGearboxId || gearboxes[0]?.id;
  const gbObj = gearboxes.find((g) => g.id === targetGbId) || gearboxes[0] || null;
  const stages = getEngineTuningStages(engineObj);
  const targetStageId = stageId || 'stock';
  const stageObj =
    stages.find((st) => st.id === targetStageId) ||
    stages.find((st) => st.id === 'stock') ||
    stages[0] ||
    null;
  return { engineObj, gearboxes, gbObj, stages, stageObj };
}

function getCarById(id, engineId, gearboxId = null, stageId = null) {
  const baseCar = getBaseCarById(id);
  if (!baseCar) return null;
  const { engineObj, gearboxes, gbObj, stages, stageObj } = resolveEngineStageSelection(
    baseCar,
    engineId,
    gearboxId,
    stageId
  );
  const { resolvedSpecs, effectiveHp } = resolveMergedCarSpecs(baseCar, engineObj, gbObj, stageObj);
  const resolvedSubStats = resolveCarSubStatsWithGearbox(engineObj.subStats, gbObj);
  const resolvedBreakdowns = resolveCarBreakdownsWithGearbox(
    baseCar.sharedDossierBreakdowns,
    gbObj
  );

  return {
    ...baseCar,
    ...engineObj,
    id: baseCar.id,
    hp: effectiveHp,
    stockHp: engineObj.hp,
    shortTitle: baseCar.shortTitle || engineObj.shortTitle,
    fullName: baseCar.fullName || engineObj.fullName,
    selectedEngineId: engineObj.id,
    selectedGearboxId: gbObj?.id ?? null,
    selectedGearbox: gbObj,
    availableGearboxes: gearboxes,
    availableStages: stages,
    selectedStageId: stageObj?.id ?? 'stock',
    selectedStage: stageObj,
    drivetrain: gbObj?.drivetrain || engineObj.drivetrain || baseCar.drivetrain,
    estUsedPrice: gbObj?.estUsedPrice || engineObj.estUsedPrice,
    specs: resolvedSpecs,
    subStats: resolvedSubStats,
    sharedDossierBreakdowns: resolvedBreakdowns
  };
}

const WEIGHT_LEVEL_MULTIPLIERS = { 1: 0.25, 2: 0.6, 3: 1.0, 4: 2.0, 5: 3.0 };

const DEFAULT_PILLAR_WEIGHTS = {
  reliabilityQuality: 3,
  comfortCabin: 3,
  spacePracticality: 3,
  performanceDynamics: 3,
  runningCostsTco: 3
};

const DEFAULT_ENTHUSIAST_PILLAR_WEIGHTS = {
  enthPowertrain: 3,
  enthChassisTrack: 3,
  enthEngagement: 3,
  enthTuning: 3,
  enthOwnership: 3
};

function getActiveDefaultWeights() {
  return isEnthusiastMode() ? DEFAULT_ENTHUSIAST_PILLAR_WEIGHTS : DEFAULT_PILLAR_WEIGHTS;
}

function loadPillarWeights() {
  try {
    localStorage.removeItem('autoduel_pillar_weights');
  } catch (_err) {
    /* ignore storage errors */
  }
  return { ...getActiveDefaultWeights() };
}

let pillarWeights = loadPillarWeights();

function savePillarWeights() {
  // Weights reset to default (3/5) on page reload
}

function hasCustomPillarWeights() {
  const defaults = getActiveDefaultWeights();
  return Object.keys(defaults).some((k) => pillarWeights[k] !== 3);
}

// Per-Mode Isolated State Snapshots & Mode Switcher
function createInitialModeSnapshot(defaultWeights) {
  return {
    selectedLeftId: null,
    selectedRightId: null,
    selectedLeftEngineId: null,
    selectedRightEngineId: null,
    selectedLeftGearboxId: null,
    selectedRightGearboxId: null,
    selectedLeftStageId: 'stock',
    selectedRightStageId: 'stock',
    vehicleViewCarId: null,
    vehicleViewEngineId: null,
    vehicleViewGearboxId: null,
    catalogQuery: '',
    catalogBrand: 'all',
    catalogOrigin: 'all',
    catalogFilter: new Set(),
    catalogSort: 'popularity',
    rankingBoard: 'overall',
    rankingStageMode: 'stock',
    pillarWeights: { ...defaultWeights }
  };
}

const modeState = {
  everyday: createInitialModeSnapshot(DEFAULT_PILLAR_WEIGHTS),
  enthusiast: createInitialModeSnapshot(DEFAULT_ENTHUSIAST_PILLAR_WEIGHTS)
};

function saveCurrentModeSnapshot() {
  modeState[currentMode] = {
    selectedLeftId,
    selectedRightId,
    selectedLeftEngineId,
    selectedRightEngineId,
    selectedLeftGearboxId,
    selectedRightGearboxId,
    selectedLeftStageId,
    selectedRightStageId,
    vehicleViewCarId,
    vehicleViewEngineId,
    vehicleViewGearboxId,
    catalogQuery,
    catalogBrand,
    catalogOrigin,
    catalogFilter: new Set(catalogFilter),
    catalogSort,
    rankingBoard,
    rankingStageMode,
    pillarWeights: { ...pillarWeights }
  };
}

function restoreModeSnapshot(targetMode) {
  const snap = modeState[targetMode];
  if (!snap) return;
  selectedLeftId = snap.selectedLeftId;
  selectedRightId = snap.selectedRightId;
  selectedLeftEngineId = snap.selectedLeftEngineId;
  selectedRightEngineId = snap.selectedRightEngineId;
  selectedLeftGearboxId = snap.selectedLeftGearboxId;
  selectedRightGearboxId = snap.selectedRightGearboxId;
  selectedLeftStageId = snap.selectedLeftStageId || 'stock';
  selectedRightStageId = snap.selectedRightStageId || 'stock';
  vehicleViewCarId = snap.vehicleViewCarId;
  vehicleViewEngineId = snap.vehicleViewEngineId;
  vehicleViewGearboxId = snap.vehicleViewGearboxId;
  catalogQuery = snap.catalogQuery || '';
  catalogBrand = snap.catalogBrand || 'all';
  catalogOrigin = snap.catalogOrigin || 'all';
  catalogFilter = new Set(snap.catalogFilter || []);
  catalogSort = snap.catalogSort || 'popularity';
  rankingBoard = snap.rankingBoard || 'overall';
  rankingStageMode = snap.rankingStageMode || 'stock';
  const baseDefaults =
    targetMode === 'enthusiast' ? DEFAULT_ENTHUSIAST_PILLAR_WEIGHTS : DEFAULT_PILLAR_WEIGHTS;
  pillarWeights = { ...baseDefaults, ...(snap.pillarWeights || {}) };
}

function syncModeUrlParam(skipUrlUpdate = false) {
  if (
    skipUrlUpdate ||
    typeof window === 'undefined' ||
    !window.history ||
    !window.history.replaceState
  )
    return;
  try {
    const url = new URL(window.location.href);
    if (isEnthusiastMode()) {
      url.searchParams.set('mode', 'enthusiast');
    } else {
      url.searchParams.delete('mode');
    }
    window.history.replaceState(null, '', url.toString());
  } catch (_err) {
    /* ignore URL update errors */
  }
}

function applyModeBodyClass() {
  if (typeof document !== 'undefined' && document.body) {
    document.body.classList.toggle('is-enthusiast-mode', isEnthusiastMode());
  }
}

function resetModeViewFilters() {
  if (typeof closeAllMenusAndModals === 'function') closeAllMenusAndModals(true);
  if (expandedPillars.clear) expandedPillars.clear();
  if (vehicleExpandedPillars.clear) vehicleExpandedPillars.clear();
  if (rankingBodyFilters.clear) {
    rankingBodyFilters.clear();
    getActiveCarTypeOrder().forEach((bt) => rankingBodyFilters.add(bt));
  }
  if (rankingFuelFilters.clear) rankingFuelFilters.clear();
}

function enterShowroomAfterModeSwitch() {
  isHomeView = false;
  isVehicleView = false;
  isRankingView = false;
  smashPickerForceOpen = true;
  smashDuelPickMode = false;
  const smashStage = document.getElementById('smash-picker-stage');
  if (smashStage) smashStage.scrollTop = 0;
}

function restoreVehicleAfterModeSwitch(carryVehicleId, hasCar) {
  if (!hasCar(carryVehicleId)) {
    enterShowroomAfterModeSwitch();
    return;
  }
  vehicleViewCarId = carryVehicleId;
  const base = getBaseCarById(carryVehicleId);
  vehicleViewEngineId = base ? base.defaultEngineId : null;
  vehicleViewGearboxId = null;
  isHomeView = false;
  isVehicleView = true;
  isRankingView = false;
  ensureVehiclesLoaded([carryVehicleId]);
}

function restoreDuelAfterModeSwitch(carryLeftId, carryRightId, hasCar) {
  if (hasCar(carryLeftId) && hasCar(carryRightId)) {
    selectedLeftId = carryLeftId;
    selectedRightId = carryRightId;
    const bL = getBaseCarById(carryLeftId);
    const bR = getBaseCarById(carryRightId);
    selectedLeftEngineId = bL ? bL.defaultEngineId : null;
    selectedRightEngineId = bR ? bR.defaultEngineId : null;
    selectedLeftGearboxId = null;
    selectedRightGearboxId = null;
    selectedLeftStageId = 'stock';
    selectedRightStageId = 'stock';
  } else if (!(hasCar(selectedLeftId) && hasCar(selectedRightId))) {
    enterShowroomAfterModeSwitch();
    return;
  }
  isHomeView = false;
  isVehicleView = false;
  isRankingView = false;
  smashPickerForceOpen = false;
  smashDuelPickMode = false;
  ensureVehiclesLoaded([selectedLeftId, selectedRightId]);
}

function applyModeViewCarryover(
  opts,
  wasVehicle,
  wasDuel,
  carryVehicleId,
  carryLeftId,
  carryRightId
) {
  const targetRoster = getActiveRoster();
  const hasCar = (cid) => Boolean(cid && targetRoster.some((c) => c.id === cid));
  if (opts.enterShowroom) enterShowroomAfterModeSwitch();
  else if (wasVehicle) restoreVehicleAfterModeSwitch(carryVehicleId, hasCar);
  else if (wasDuel) restoreDuelAfterModeSwitch(carryLeftId, carryRightId, hasCar);
}

function switchAppMode(nextMode, opts = {}) {
  const target = nextMode === 'enthusiast' ? 'enthusiast' : 'everyday';
  const wasVehicle = isVehicleView;
  const inDuel = !isHomeView && !isVehicleView && !isRankingView && !smashPickerForceOpen;
  const wasDuel = inDuel && Boolean(selectedLeftId && selectedRightId);
  const carryVehicleId = wasVehicle ? vehicleViewCarId : null;
  const carryLeftId = wasDuel ? selectedLeftId : null;
  const carryRightId = wasDuel ? selectedRightId : null;

  if (target !== currentMode) {
    saveCurrentModeSnapshot();
    currentMode = target;
    restoreModeSnapshot(target);
  }

  applyModeBodyClass();
  syncModeUrlParam(opts.skipUrlUpdate);
  resetModeViewFilters();
  applyModeViewCarryover(opts, wasVehicle, wasDuel, carryVehicleId, carryLeftId, carryRightId);

  if (typeof renderWeightEqualizer === 'function') renderWeightEqualizer();
  if (typeof updateArena === 'function') updateArena();
}
