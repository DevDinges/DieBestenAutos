// ============================================================================
// AUTO DUEL — Single-Car Vehicle Stage (Hero, Powertrain, Paints & Orbit)
// ============================================================================

function closeDropdownPair(wrapId, triggerId) {
  const wrap = document.getElementById(wrapId);
  const trigger = document.getElementById(triggerId);
  if (wrap) wrap.classList.remove('open');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function syncVehicleSelectionState(base, engineId, gearboxId) {
  const sameCar = vehicleViewCarId === base.id;
  vehicleViewCarId = base.id;
  if (engineId) vehicleViewEngineId = engineId;
  else if (!sameCar || !vehicleViewEngineId) vehicleViewEngineId = base.defaultEngineId;

  if (gearboxId) vehicleViewGearboxId = gearboxId;
  else if (!sameCar) vehicleViewGearboxId = null;

  const paints = getPaintsForCar(base.id);
  const defaultPaintIdx = paints.findIndex((p) => p && p.isDefault);
  vehicleViewPaintIdx = defaultPaintIdx >= 0 ? defaultPaintIdx : 0;

  const gallery = getCarGallery(getCarById(base.id, vehicleViewEngineId, vehicleViewGearboxId));
  const fsIdx = gallery.findIndex((g) => g.src === base.image);
  vehicleViewAngleIdx = fsIdx >= 0 ? fsIdx : 0;
}

function openVehicleView(carId, engineId = null, gearboxId = null) {
  const roster = getActiveRoster();
  const fallbackId = selectedLeftId || (roster[0] && roster[0].id);
  const base = getBaseCarById(normalizeCarId(carId || vehicleViewCarId || fallbackId));
  if (!base) return;
  ensureVehiclesLoaded([base.id]);
  syncVehicleSelectionState(base, engineId, gearboxId);

  cancelDuelTransition();
  closeAllMenusAndModals(true);
  if (!isVehicleView) vehicleActiveTab = 'overview';
  isHomeView = false;
  isRankingView = false;
  isVehicleView = true;
  smashPickerForceOpen = false;
  smashDuelPickMode = false;

  const vehicleStage = document.getElementById('vehicle-stage');
  if (vehicleStage) vehicleStage.scrollTop = 0;
  updateArena();
}

function getEngineIconSvg() {
  return `<svg class="engine-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9h14v9H5z"/><path d="M2 11v5M22 10v7M5 13H2M19 13h3M8 9V6h8v3M10 6V4h4v2"/></svg>`;
}

function buildVehicleEngineDropdownHtml(baseCar, selectedEngineId) {
  const ui = t();
  const engines = baseCar.engines || [];
  const activeEng =
    engines.find((e) => e.id === selectedEngineId) ||
    engines.find((e) => e.id === baseCar.defaultEngineId) ||
    engines[0];
  const activeCat = getEngineCategory(activeEng);
  const catLabels = {
    hybrid: ui.engineCategoryHybrid,
    petrol: ui.engineCategoryPetrol,
    diesel: ui.engineCategoryDiesel
  };
  const isDef = activeEng.id === baseCar.defaultEngineId;

  const groups = { petrol: [], diesel: [], hybrid: [] };
  engines.forEach((eng) => {
    const c = getEngineCategory(eng);
    if (!groups[c]) groups[c] = [];
    groups[c].push(eng);
  });

  const crownedIds = getCrownedEngineIdsByFuel(baseCar.id, engines, baseCar.defaultEngineId);
  const menuHtml = ['petrol', 'diesel', 'hybrid']
    .filter((cat) => groups[cat] && groups[cat].length)
    .map((cat) => {
      const opts = sortEnginesByHp(groups[cat], baseCar.id)
        .map((eng) => {
          const isSel = eng.id === activeEng.id;
          const candidateCar = getCarById(baseCar.id, eng.id);
          const isCrowned = crownedIds.has(eng.id);
          const relMeta = getEngineReliabilityMeta(candidateCar, ui, isCrowned);
          const rowRiskClass = relMeta && relMeta.rowClass ? relMeta.rowClass : '';
          const innerHtml = buildEngineOptionInnerHtml(
            baseCar.id,
            baseCar.defaultEngineId,
            eng,
            candidateCar,
            ui,
            true,
            isCrowned
          );
          return `<button type="button" class="engine-custom-option ${isSel ? 'selected' : ''} ${rowRiskClass}" data-eng-opt="${eng.id}">${innerHtml}</button>`;
        })
        .join('');
      return `<div class="engine-custom-group-box fuel-${cat}"><div class="engine-custom-group">${catLabels[cat]}</div>${opts}</div>`;
    })
    .join('');

  const activeDate = getEngineDateSpan(baseCar.id, activeEng);
  const activeCandidate = getCarById(baseCar.id, activeEng.id);
  const triggerWarnHtml = buildEngineTriggerWarningHtml(
    activeCandidate,
    ui,
    crownedIds.has(activeEng.id)
  );
  return `
    <div class="engine-custom-wrap" id="vehicle-engine-dropdown">
      <button type="button" class="engine-custom-trigger" id="vehicle-engine-trigger" aria-expanded="false">
        <span class="engine-trigger-stack">
          <span class="engine-trigger-main">
            ${getEngineIconSvg()}
            <span class="engine-fuel-tag fuel-${activeCat}">${catLabels[activeCat] || activeCat}</span>
            <span class="engine-trigger-label">${formatPowerUnit(activeEng.engineBadge)}${activeDate ? `<span class="engine-date-tag">${activeDate}</span>` : ''}</span>
            ${isDef ? `<span class="engine-star-lime" title="${escapeHtmlAttr(ui.defaultEngineTitle)}">★</span>` : ''}
            ${triggerWarnHtml}
          </span>
          <span class="engine-trigger-sub">${ui.mobileTapToSwitch}</span>
        </span>
        <span class="engine-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="engine-custom-menu" role="listbox">${menuHtml}</div>
    </div>
  `;
}

function buildVehicleGearboxDropdownHtml(baseCar, resolvedCar, selectedGearboxId) {
  const ui = t();
  const gearboxes = resolvedCar.availableGearboxes || [];
  const activeGb =
    gearboxes.find((g) => g.id === selectedGearboxId) ||
    resolvedCar.selectedGearbox ||
    gearboxes[0];
  if (!activeGb) return '';

  const defaultGbId = resolvedCar.defaultGearboxId || (gearboxes[0] && gearboxes[0].id);
  const isDef = Boolean(activeGb.isDefault || activeGb.id === defaultGbId);
  const menuHtml = buildGearboxMenuGroupsHtml(
    baseCar.id,
    resolvedCar.selectedEngineId,
    gearboxes,
    activeGb.id,
    defaultGbId,
    ui,
    { optionClass: 'engine-custom-option', dataAttr: 'data-gb-opt' }
  );

  const gbStatusHtml = buildGearboxTriggerStatusHtml(resolvedCar, ui);

  return `
    <div class="engine-custom-wrap" id="vehicle-gearbox-dropdown">
      <button type="button" class="engine-custom-trigger" id="vehicle-gearbox-trigger" aria-expanded="false">
        <span class="engine-trigger-stack">
          <span class="engine-trigger-main">
            ${getGearboxIconSvg(activeGb.category)}
            <span class="engine-trigger-label">${resolveGearboxText(activeGb.label)}</span>
            ${isDef ? `<span class="engine-star-lime" title="${escapeHtmlAttr(ui.defaultGearboxTitle)}">★</span>` : ''}
            ${gbStatusHtml}
          </span>
          <span class="engine-trigger-sub">${ui.switchGearboxSub}</span>
        </span>
        <span class="engine-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="engine-custom-menu" role="listbox">${menuHtml}</div>
    </div>
  `;
}

function updateVehicleAngleOnly(carRef = null, galleryRef = null) {
  const car =
    carRef ||
    (vehicleViewCarId
      ? getCarById(vehicleViewCarId, vehicleViewEngineId, vehicleViewGearboxId)
      : null);
  if (!car) return;
  const gallery = galleryRef || getCarGallery(car);
  const slide = gallery[vehicleViewAngleIdx] || gallery[0];
  const img = document.getElementById('vehicle-turntable-img');
  if (img && slide) {
    img.src = slide.src;
    img.alt = `${car.fullName} — ${slide.label}`;
    img.classList.toggle('mirrored-car', Boolean(slide.mirrored));
  }
  document.querySelectorAll('#vehicle-angles-bar [data-angle-idx]').forEach((b) => {
    b.classList.toggle('active', Number(b.getAttribute('data-angle-idx')) === vehicleViewAngleIdx);
  });
}

function stepVehicleAngle(delta) {
  if (!isVehicleView || !vehicleViewCarId) return;
  const car = getCarById(vehicleViewCarId, vehicleViewEngineId, vehicleViewGearboxId);
  const gallery = getCarGallery(car);
  if (!gallery.length) return;
  vehicleViewAngleIdx = (vehicleViewAngleIdx + delta + gallery.length) % gallery.length;
  updateVehicleAngleOnly(car, gallery);
}

function buildEnginePickerListHtml(baseCar, carId, currentEngineId, ui) {
  const crownedIds = getCrownedEngineIdsByFuel(
    baseCar.id,
    baseCar.engines,
    baseCar.defaultEngineId
  );
  const groups = { hybrid: [], petrol: [], diesel: [] };
  (baseCar.engines || []).forEach((eng) => {
    const cat = getEngineCategory(eng);
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(eng);
  });
  const catLabels = {
    petrol: ui.engineCategoryPetrol,
    diesel: ui.engineCategoryDiesel,
    hybrid: ui.engineCategoryHybrid
  };

  return ['petrol', 'diesel', 'hybrid']
    .filter((cat) => groups[cat] && groups[cat].length)
    .map((cat) => {
      const rows = sortEnginesByHp(groups[cat], carId)
        .map((eng) => {
          const resolved = getCarById(carId, eng.id);
          const idx = calculateOverallIndex(resolved);
          const isCur = eng.id === currentEngineId;
          const isCrowned = crownedIds.has(eng.id);
          const relMeta = getEngineReliabilityMeta(resolved, ui, isCrowned);
          const rowRiskClass = relMeta && relMeta.rowClass ? relMeta.rowClass : '';
          const relTileHtml = buildEngineReliabilityTileHtml(resolved, ui, isCrowned);
          const telemetryHtml = getEngineTelemetryChipsHtml(resolved, ui);
          const dateSpan = getEngineDateSpan(carId, eng);
          const dateHtml = dateSpan ? `<span class="engine-date-tag">${dateSpan}</span>` : '';
          const sub = formatEngineSubLabelClean(eng);
          const curTag = isCur
            ? `<span class="mini-p-badge p1-badge" style="margin-left:6px;">${ui.currentEngineTag}</span>`
            : '';
          return `
            <button type="button" class="engine-picker-row ${isCur ? 'is-current' : ''} ${rowRiskClass}" data-pick-engine="${eng.id}">
              ${relTileHtml}
              <div class="engine-picker-main">
                <div class="engine-picker-name">${formatPowerUnit(eng.engineBadge)}${dateHtml} ${curTag}</div>
                ${sub ? `<div class="engine-picker-sub">${sub}</div>` : ''}
                ${telemetryHtml}
              </div>
              ${buildForzaIndexBlock(idx, true)}
            </button>
          `;
        })
        .join('');
      return `<div class="engine-picker-group-label fuel-${cat}">${catLabels[cat]}</div>${rows}`;
    })
    .join('');
}

function openEnginePickerModal(carId, currentEngineId, currentGearboxId = null) {
  const ui = t();
  const baseCar = getBaseCarById(carId);
  if (baseCar && needsVehicleHydration(baseCar.id)) {
    ensureVehiclesLoaded([baseCar.id]).then(() =>
      openEnginePickerModal(baseCar.id, currentEngineId, currentGearboxId)
    );
    return;
  }
  const kickerEl = document.getElementById('engine-picker-kicker');
  const titleEl = document.getElementById('engine-picker-title');
  if (kickerEl) kickerEl.textContent = ui.enginePickerKicker;
  if (titleEl) titleEl.textContent = `${getSmashGridLabel(baseCar)} — ${ui.enginePickerTitle}`;

  const listEl = document.getElementById('engine-picker-list');
  if (!listEl) return;
  listEl.innerHTML = buildEnginePickerListHtml(baseCar, carId, currentEngineId, ui);

  listEl.querySelectorAll('[data-pick-engine]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pickedEngId = btn.getAttribute('data-pick-engine');
      if (!pickedEngId || pickedEngId === currentEngineId) return;
      closeEnginePickerModal(true);
      selectedLeftId = carId;
      selectedLeftEngineId = currentEngineId;
      selectedLeftGearboxId = currentGearboxId;
      selectedRightId = carId;
      selectedRightEngineId = pickedEngId;
      selectedRightGearboxId = null;
      isHomeView = false;
      isVehicleView = false;
      smashPickerForceOpen = false;
      runDuelEntranceSequence({ fromSmashPicker: false });
    });
  });

  const modal = document.getElementById('engine-picker-modal');
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    pushModalHistory('engine-picker');
  }
}

function closeEnginePickerModal(skipHistory = false) {
  const modal = document.getElementById('engine-picker-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  popModalHistory('engine-picker', skipHistory);
}

function renderVehicleQuickSwitcher(roster, baseCar, car) {
  const switcher = document.getElementById('vehicle-quick-switcher');
  if (!switcher) return;
  const sortedRoster = roster
    .slice()
    .sort((a, b) => (a.gridOrder ?? Number(a.number)) - (b.gridOrder ?? Number(b.number)));
  const optionsHtml = sortedRoster
    .map(
      (c) =>
        `<button type="button" class="sort-custom-option ${c.id === car.id ? 'selected' : ''}" data-jump-car="${c.id}">#${c.number} ${getSmashGridLabel(c)}</button>`
    )
    .join('');

  switcher.innerHTML = `
    <div class="sort-custom-wrap vehicle-jump-wrap" id="vehicle-car-jump-wrap">
      <button type="button" class="sort-custom-trigger" id="vehicle-car-jump-trigger" aria-expanded="false">
        <span>#${baseCar.number} ${getSmashGridLabel(baseCar)}</span>
        <span class="sort-chevron">▾</span>
      </button>
      <div class="sort-custom-menu vehicle-jump-menu" role="listbox">${optionsHtml}</div>
    </div>
  `;

  const jumpWrap = document.getElementById('vehicle-car-jump-wrap');
  const jumpTrig = document.getElementById('vehicle-car-jump-trigger');
  if (!jumpWrap || !jumpTrig) return;

  jumpTrig.addEventListener('click', (e) => {
    e.stopPropagation();
    closeDropdownPair('vehicle-engine-dropdown', 'vehicle-engine-trigger');
    closeDropdownPair('vehicle-gearbox-dropdown', 'vehicle-gearbox-trigger');
    const open = jumpWrap.classList.toggle('open');
    jumpTrig.setAttribute('aria-expanded', String(open));
    if (!open) return;
    const menu = jumpWrap.querySelector('.vehicle-jump-menu');
    const selectedOpt = menu && menu.querySelector('.sort-custom-option.selected');
    if (menu && selectedOpt) {
      requestAnimationFrame(() => {
        menu.scrollTop = Math.max(
          0,
          selectedOpt.offsetTop - menu.clientHeight / 2 + selectedOpt.offsetHeight / 2
        );
      });
    }
  });
  jumpWrap.querySelectorAll('[data-jump-car]').forEach((opt) => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      openVehicleView(opt.getAttribute('data-jump-car'));
    });
  });
}

function buildVehiclePaintBlockHtml(paints, activePaint, ui) {
  const showArrows = paints.length > 6;
  const swatchesHtml = paints
    .map(
      (p, i) =>
        `<button type="button" class="paint-swatch-btn ${i === vehicleViewPaintIdx ? 'active' : ''}" data-paint-idx="${i}" title="${escapeHtmlAttr(`${p.name} (${p.code})`)}" aria-label="${escapeHtmlAttr(p.name)}"><span style="background:${p.hex}"></span></button>`
    )
    .join('');

  return `
    <div class="vehicle-paint-block" id="vehicle-paint-block">
      <button type="button" class="paint-mobile-toggle" id="vehicle-paint-mobile-toggle" aria-expanded="false" aria-controls="vehicle-paint-collapsible">
        <span class="paint-mobile-dot" id="vehicle-paint-mobile-dot" style="background:${activePaint.hex}" aria-hidden="true"></span>
        <span class="paint-mobile-label">${ui.paintLabel}</span>
        <span class="paint-mobile-count" id="vehicle-paint-mobile-count">${vehicleViewPaintIdx + 1}/${paints.length}</span>
        <span class="paint-mobile-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="paint-collapsible-body" id="vehicle-paint-collapsible">
        <div class="vehicle-rail-section-label">
          <span>${ui.paintLabel}</span>
          <span class="paint-code-tag" id="vehicle-paint-code">${ui.paintOemCode}: ${activePaint.code}</span>
        </div>
        <div class="paint-slider-shell">
          ${showArrows ? `<button type="button" class="paint-slider-btn" data-paint-scroll="-1" aria-label="${escapeHtmlAttr(ui.ariaScrollPaintsLeft)}">‹</button>` : ''}
          <div class="paint-swatches-row" id="vehicle-paint-swatches">${swatchesHtml}</div>
          ${showArrows ? `<button type="button" class="paint-slider-btn" data-paint-scroll="1" aria-label="${escapeHtmlAttr(ui.ariaScrollPaintsRight)}">›</button>` : ''}
        </div>
        <div class="paint-active-meta">
          <span id="vehicle-paint-name">${activePaint.name}</span>
          <span class="paint-count-pill" id="vehicle-paint-count">${vehicleViewPaintIdx + 1}/${paints.length}</span>
        </div>
      </div>
    </div>
  `;
}

function getVehicleCompareContext(carId) {
  if (selectedLeftId && !selectedRightId && selectedLeftId !== carId) {
    return { mode: 'fill-p2', opponent: getBaseCarById(selectedLeftId) };
  }
  if (!selectedLeftId && selectedRightId && selectedRightId !== carId) {
    return { mode: 'fill-p1', opponent: getBaseCarById(selectedRightId) };
  }
  if (!selectedLeftId && selectedRightId === carId) {
    return { mode: 'pick-p1', opponent: null };
  }
  return { mode: 'pick-p2', opponent: null };
}

function getVehicleCompareLabel(carId, ui) {
  const { opponent } = getVehicleCompareContext(carId);
  if (!opponent) return ui.compareCta;
  return (ui.compareAgainstCta || '⚔ Compare vs. {car}').replace(
    '{car}',
    getSmashGridLabel(opponent)
  );
}

function buildVehicleOriginTagsHtml(baseCar, car, ui) {
  const origin = getCarOrigin(baseCar);
  if (!origin) return '';
  const countryLabel = origin.countryMeta.label[currentLang] || origin.countryMeta.label.en;
  const continentLabel = origin.continentMeta
    ? origin.continentMeta.label[currentLang] || origin.continentMeta.label.en
    : origin.continent;
  const site = car.productionSite || baseCar.productionSite || null;
  const siteText = site ? site[currentLang] || site.en || '' : '';
  const tipParts = [`${ui.originBrandLabel}: ${countryLabel}`];
  if (siteText) tipParts.push(`${ui.originBuiltInLabel}: ${siteText}`);
  else tipParts.push(continentLabel);
  const tipAttr = escapeHtmlAttr(tipParts.join(' · '));
  return `<span class="vehicle-rail-tag vehicle-origin-tag" title="${tipAttr}">${getOriginFlagSvg(origin.country)}<span>${origin.country}</span></span><span class="vehicle-rail-tag vehicle-origin-continent-tag" title="${escapeHtmlAttr(continentLabel)}">${origin.continent}</span>`;
}

function buildVehicleHeroMarkup(baseCar, car, gallery, paints, idx, ui) {
  const compareCtaLabel = getVehicleCompareLabel(car.id, ui);
  const activeSlide = gallery[vehicleViewAngleIdx] || gallery[0];
  const activePaint = paints[vehicleViewPaintIdx] || paints[0];
  const msrpText = car.originalMsrp ? car.originalMsrp[currentLang] || car.originalMsrp.en : '—';
  const angleButtons = gallery
    .map(
      (g, i) =>
        `<button type="button" class="vehicle-angle-pill ${i === vehicleViewAngleIdx ? 'active' : ''}" data-angle-idx="${i}">${g.label}</button>`
    )
    .join('');

  return `
    <div class="vehicle-turntable-card">
      <div class="vehicle-turntable-stage" id="vehicle-turntable-stage">
        <img id="vehicle-turntable-img" src="${activeSlide.src}" alt="${escapeHtmlAttr(`${car.fullName} — ${activeSlide.label}`)}" class="${activeSlide.mirrored ? 'mirrored-car' : ''}" draggable="false" />
        <div class="vehicle-turntable-overlay-top">
          <button type="button" class="vehicle-fullscreen-btn" id="vehicle-fullscreen-btn">⤢ ${ui.fullscreenBtn}</button>
        </div>
      </div>
      <div class="vehicle-turntable-footer">
        <div class="vehicle-angles-bar" id="vehicle-angles-bar">${angleButtons}</div>
        <span class="vehicle-drag-hint">${ui.orbitHint}</span>
      </div>
    </div>
    <aside class="vehicle-telemetry-rail">
      <div class="vehicle-rail-watermark-clip" aria-hidden="true">
        <span class="vehicle-rail-watermark">#${baseCar.number}</span>
      </div>
      <div class="vehicle-rail-head">
        <div class="vehicle-rail-identity">
          <span class="vehicle-rail-kicker">${car.yearMake}</span>
          <h1 class="vehicle-rail-title">${localizeCarDisplayTitle(car.shortTitle)}</h1>
          <div class="vehicle-rail-tags">
            <span class="vehicle-rail-tag">${getCarTypeLabel(getCarType(baseCar))}</span>
            <span class="vehicle-rail-tag">${car.drivetrain}</span>
            ${buildVehicleOriginTagsHtml(baseCar, car, ui)}
          </div>
        </div>
        ${buildForzaIndexBlock(idx, false)}
      </div>
      <div class="vehicle-powertrain-group" id="vehicle-powertrain-group">
        <div class="vehicle-engine-block">
          <div class="engine-config-header">
            <span class="engine-config-title">${ui.engineLabel}</span>
            <span class="engine-config-count">${formatEngineCount((baseCar.engines || []).length)}</span>
          </div>
          ${buildVehicleEngineDropdownHtml(baseCar, car.selectedEngineId)}
        </div>
        <div class="vehicle-engine-block vehicle-gearbox-block">
          <div class="engine-config-header">
            <span class="engine-config-title">${ui.gearboxLabel}</span>
            <span class="engine-config-count">${formatGearboxCount((car.availableGearboxes || []).length)}</span>
          </div>
          ${buildVehicleGearboxDropdownHtml(baseCar, car, car.selectedGearboxId)}
        </div>
      </div>
      ${buildVehiclePaintBlockHtml(paints, activePaint, ui)}
      <div class="vehicle-rail-price-grid">
        <div>
          <span class="rail-price-label">${ui.estUsedMarket}</span>
          <span class="rail-price-value highlight">${car.estUsedPrice}</span>
        </div>
        <div>
          <span class="rail-price-label">${ui.originalMsrp}</span>
          <span class="rail-price-value">${msrpText}</span>
        </div>
      </div>
      <div class="vehicle-rail-cta-stack">
        <button type="button" class="vehicle-btn-contender" id="vehicle-compare-cta">${compareCtaLabel}</button>
        ${(baseCar.engines || []).length > 1 ? `<button type="button" class="vehicle-btn-engines" id="vehicle-compare-engines-cta">${ui.compareEnginesBtn}</button>` : ''}
      </div>
    </aside>
  `;
}

function bindVehicleDropdowns() {
  const engWrap = document.getElementById('vehicle-engine-dropdown');
  const engTrigger = document.getElementById('vehicle-engine-trigger');
  if (engWrap && engTrigger) {
    engTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      closeDropdownPair('vehicle-car-jump-wrap', 'vehicle-car-jump-trigger');
      closeDropdownPair('vehicle-gearbox-dropdown', 'vehicle-gearbox-trigger');
      const open = engWrap.classList.toggle('open');
      engTrigger.setAttribute('aria-expanded', String(open));
    });
    engWrap.querySelectorAll('[data-eng-opt]').forEach((opt) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        vehicleViewEngineId = opt.getAttribute('data-eng-opt');
        vehicleViewGearboxId = null;
        renderVehicleView();
        flashVehiclePowertrainTrigger('vehicle-engine-trigger');
      });
    });
  }

  const gbWrap = document.getElementById('vehicle-gearbox-dropdown');
  const gbTrigger = document.getElementById('vehicle-gearbox-trigger');
  if (gbWrap && gbTrigger) {
    gbTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      closeDropdownPair('vehicle-car-jump-wrap', 'vehicle-car-jump-trigger');
      closeDropdownPair('vehicle-engine-dropdown', 'vehicle-engine-trigger');
      const open = gbWrap.classList.toggle('open');
      gbTrigger.setAttribute('aria-expanded', String(open));
    });
    gbWrap.querySelectorAll('[data-gb-opt]').forEach((opt) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        vehicleViewGearboxId = opt.getAttribute('data-gb-opt');
        renderVehicleView();
        flashVehiclePowertrainTrigger('vehicle-gearbox-trigger');
      });
    });
  }
}

function flashVehiclePowertrainTrigger(triggerId) {
  const el = document.getElementById(triggerId);
  if (!el) return;
  el.classList.remove('is-powertrain-updated');
  void el.offsetWidth;
  el.classList.add('is-powertrain-updated');
  setTimeout(() => el.classList.remove('is-powertrain-updated'), 500);
}

function bindVehiclePaintControls(paints, ui) {
  const paintBlock = document.getElementById('vehicle-paint-block');
  const mobileToggle = document.getElementById('vehicle-paint-mobile-toggle');
  if (paintBlock && mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const expanded = paintBlock.classList.toggle('is-expanded');
      mobileToggle.setAttribute('aria-expanded', String(expanded));
    });
  }
  const paintTrack = document.getElementById('vehicle-paint-swatches');
  const paintPrevBtn = document.querySelector('[data-paint-scroll="-1"]');
  const paintNextBtn = document.querySelector('[data-paint-scroll="1"]');
  const syncPaintScrollBtns = () => {
    if (!paintTrack) return;
    if (paintPrevBtn) paintPrevBtn.disabled = paintTrack.scrollLeft <= 2;
    if (paintNextBtn) {
      paintNextBtn.disabled =
        paintTrack.scrollLeft + paintTrack.clientWidth >= paintTrack.scrollWidth - 2;
    }
  };
  if (paintTrack && (paintPrevBtn || paintNextBtn)) {
    document.querySelectorAll('[data-paint-scroll]').forEach((sbtn) => {
      sbtn.addEventListener('click', () => {
        const dir = Number(sbtn.getAttribute('data-paint-scroll')) || 1;
        paintTrack.scrollBy({ left: dir * 160, behavior: 'smooth' });
      });
    });
    paintTrack.addEventListener('scroll', syncPaintScrollBtns, { passive: true });
    requestAnimationFrame(syncPaintScrollBtns);
  }
  const activeSwatch =
    paintTrack && paintTrack.querySelector(`[data-paint-idx="${vehicleViewPaintIdx}"]`);
  if (activeSwatch) {
    requestAnimationFrame(() => {
      activeSwatch.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
      syncPaintScrollBtns();
    });
  }

  document.querySelectorAll('#vehicle-paint-swatches [data-paint-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextIdx = Number(btn.getAttribute('data-paint-idx'));
      const chosen = paints[nextIdx] || paints[0];
      if (!chosen) return;
      vehicleViewPaintIdx = nextIdx;
      document.querySelectorAll('#vehicle-paint-swatches [data-paint-idx]').forEach((b) => {
        b.classList.toggle('active', Number(b.getAttribute('data-paint-idx')) === nextIdx);
      });
      const codeEl = document.getElementById('vehicle-paint-code');
      const nameEl = document.getElementById('vehicle-paint-name');
      const countEl = document.getElementById('vehicle-paint-count');
      if (codeEl) codeEl.textContent = `${ui.paintOemCode}: ${chosen.code}`;
      if (nameEl) nameEl.textContent = chosen.name;
      if (countEl) countEl.textContent = `${nextIdx + 1}/${paints.length}`;
      const mobileDotEl = document.getElementById('vehicle-paint-mobile-dot');
      const mobileCountEl = document.getElementById('vehicle-paint-mobile-count');
      if (mobileDotEl) mobileDotEl.style.background = chosen.hex;
      if (mobileCountEl) mobileCountEl.textContent = `${nextIdx + 1}/${paints.length}`;
      applyAmbientPaintGlow(chosen.glow);
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    });
  });
}

function launchVehicleDuelFromContext(car, mode) {
  if (mode === 'fill-p2') {
    selectedRightId = car.id;
    selectedRightEngineId = car.selectedEngineId;
    selectedRightGearboxId = car.selectedGearboxId;
  } else {
    selectedLeftId = car.id;
    selectedLeftEngineId = car.selectedEngineId;
    selectedLeftGearboxId = car.selectedGearboxId;
  }
  isHomeView = false;
  isVehicleView = false;
  isRankingView = false;
  smashPickerForceOpen = false;
  smashDuelPickMode = false;
  runDuelEntranceSequence({ fromSmashPicker: false });
}

function openVehicleDirectPick(car, mode) {
  if (mode === 'pick-p1') {
    selectedRightEngineId = car.selectedEngineId;
    selectedRightGearboxId = car.selectedGearboxId;
    activeRosterTarget = 'p1';
  } else {
    selectedLeftId = car.id;
    selectedLeftEngineId = car.selectedEngineId;
    selectedLeftGearboxId = car.selectedGearboxId;
    selectedRightId = null;
    selectedRightEngineId = null;
    selectedRightGearboxId = null;
    activeRosterTarget = 'p2';
  }
  isHomeView = false;
  isVehicleView = false;
  isRankingView = false;
  smashPickerForceOpen = true;
  smashDuelPickMode = true;
  const smashStage = document.getElementById('smash-picker-stage');
  if (smashStage) smashStage.scrollTop = 0;
  updateArena();
}

function bindVehicleCtaButtons(car) {
  const compareBtn = document.getElementById('vehicle-compare-cta');
  if (compareBtn) {
    compareBtn.addEventListener('click', () => {
      const { mode } = getVehicleCompareContext(car.id);
      cancelDuelTransition();
      closeAllMenusAndModals(true);
      if (mode === 'fill-p2' || mode === 'fill-p1') {
        launchVehicleDuelFromContext(car, mode);
      } else {
        openVehicleDirectPick(car, mode);
      }
    });
  }

  const cmpEngBtn = document.getElementById('vehicle-compare-engines-cta');
  if (cmpEngBtn) {
    cmpEngBtn.addEventListener('click', () => {
      openEnginePickerModal(car.id, car.selectedEngineId, car.selectedGearboxId);
    });
  }
}

function resolveActiveVehicleViewCar(roster) {
  const fallbackId = selectedLeftId || (roster[0] && roster[0].id);
  const baseCar = getBaseCarById(vehicleViewCarId || fallbackId);
  if (!baseCar) return null;
  vehicleViewCarId = baseCar.id;
  const engines = baseCar.engines || [];
  if (!vehicleViewEngineId || !engines.some((e) => e.id === vehicleViewEngineId)) {
    vehicleViewEngineId = baseCar.defaultEngineId;
    vehicleViewGearboxId = null;
  }
  const car = getCarById(baseCar.id, vehicleViewEngineId, vehicleViewGearboxId);
  vehicleViewGearboxId = car.selectedGearboxId;
  return { baseCar, car };
}

function renderVehicleView() {
  const ui = t();
  const roster = getActiveRoster();
  const resolved = resolveActiveVehicleViewCar(roster);
  if (!resolved) return;
  const { baseCar, car } = resolved;

  const idx = calculateOverallIndex(car);
  const gallery = getCarGallery(car);
  const paints = getPaintsForCar(car.id);
  if (vehicleViewAngleIdx >= gallery.length) vehicleViewAngleIdx = 0;
  if (vehicleViewPaintIdx >= paints.length) vehicleViewPaintIdx = 0;

  applyAmbientPaintGlow((paints[vehicleViewPaintIdx] || paints[0]).glow);
  const backLabel = document.getElementById('vehicle-back-label');
  const titleEl = document.getElementById('vehicle-indepth-title');
  if (backLabel) backLabel.textContent = ui.backToCatalog;
  if (titleEl) titleEl.textContent = ui.inDepthTitle;

  renderVehicleQuickSwitcher(roster, baseCar, car);
  const hero = document.getElementById('vehicle-hero');
  if (!hero) return;
  hero.innerHTML = buildVehicleHeroMarkup(baseCar, car, gallery, paints, idx, ui);

  attachOrbitDrag(document.getElementById('vehicle-turntable-stage'), (delta) =>
    stepVehicleAngle(delta)
  );
  document.querySelectorAll('#vehicle-angles-bar [data-angle-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vehicleViewAngleIdx = Number(btn.getAttribute('data-angle-idx'));
      updateVehicleAngleOnly(car, gallery);
    });
  });
  const fullBtn = document.getElementById('vehicle-fullscreen-btn');
  if (fullBtn)
    fullBtn.addEventListener('click', () => openCarLightbox('vehicle', car, vehicleViewAngleIdx));

  bindVehicleDropdowns();
  bindVehiclePaintControls(paints, ui);
  bindVehicleCtaButtons(car);
  renderVehicleInDepthTabs(car);
  if (typeof syncMobileSheetBackdrop === 'function') syncMobileSheetBackdrop();
  if (typeof maybeStartPageTour === 'function') maybeStartPageTour('vehicle');
}

function buildVehiclePipBar(score, { variant = 'lime', compact = false } = {}) {
  const s = Math.max(0, Math.min(10, Number(score) || 0));
  const variantMap = { win: 'is-win', c1: 'is-c1', warn: 'is-warn', tier: 'is-tier' };
  const segClass = variantMap[variant] || 'is-lime';
  const pips = Array.from({ length: 10 }, (_, idx) => {
    const pct = Math.round(Math.max(0, Math.min(1, s - idx)) * 100);
    return `<span class="v-pip"><span class="v-pip-fill ${segClass}" style="width:${pct}%"></span></span>`;
  }).join('');
  return `<div class="v-pip-bar ${compact ? 'compact' : ''}">${pips}</div>`;
}

function buildEnthusiastMissionRoles(sub, clamp, vt) {
  return [
    {
      key: 'broad',
      label: vt.missionBroad || 'B-Road / Canyon',
      score: clamp(
        sub('corneringBalanceGrip') * 0.4 +
          sub('steeringFeedback') * 0.35 +
          sub('rawnessAnalogFeel') * 0.25
      )
    },
    {
      key: 'track',
      label: vt.missionTrack || 'Trackday',
      score: clamp(
        sub('brakingTrackFade') * 0.35 +
          sub('trackHardwareCooling') * 0.35 +
          sub('corneringBalanceGrip') * 0.3
      )
    },
    {
      key: 'autobahn',
      label: vt.missionAutobahn || 'Autobahn / GT',
      score: clamp(
        sub('accelerationSpeed') * 0.45 +
          sub('throttlePowerband') * 0.3 +
          sub('weekendDailyUsability') * 0.25
      )
    },
    {
      key: 'weekend',
      label: vt.missionWeekend || 'Weekend / Daily',
      score: clamp(
        sub('weekendDailyUsability') * 0.45 +
          sub('enthusiastReliability') * 0.35 +
          sub('consumablesPartsCost') * 0.2
      )
    },
    {
      key: 'tuning',
      label: vt.missionTuning || 'Tuning / Project',
      score: clamp(
        sub('powerGainsPotential') * 0.4 +
          sub('internalsHeadroom') * 0.35 +
          sub('aftermarketEcosystem') * 0.25
      )
    }
  ];
}

function buildMainstreamMissionRoles(car, sub, clamp, vt) {
  const fuel = getEngineCategory(car);
  const cityAdj = fuel === 'diesel' ? -1.6 : fuel === 'hybrid' ? 0.45 : 0;
  const hwyAdj = fuel === 'diesel' ? 0.45 : fuel === 'hybrid' ? -0.15 : 0;
  return [
    {
      key: 'city',
      label: vt.missionCity,
      score: clamp(
        sub('visibilityManeuverability') * 0.45 +
          sub('efficiencyFuel') * 0.35 +
          sub('rideNoiseComfort') * 0.2 +
          cityAdj
      )
    },
    {
      key: 'highway',
      label: vt.missionHighway,
      score: clamp(
        sub('rideNoiseComfort') * 0.4 +
          sub('midRangeTorquePassing') * 0.35 +
          sub('safetyProtection') * 0.25 +
          hwyAdj
      )
    },
    {
      key: 'family',
      label: vt.missionFamily,
      score: clamp(
        sub('interiorBootSpace') * 0.4 +
          sub('passengerSpaceErgonomics') * 0.35 +
          sub('payloadTowing') * 0.25
      )
    },
    {
      key: 'fun',
      label: vt.missionFun,
      score: clamp(
        sub('handlingAgility') * 0.4 +
          sub('accelerationOvertaking') * 0.35 +
          sub('brakingPerformance') * 0.25
      )
    },
    {
      key: 'budget',
      label: vt.missionBudget,
      score: clamp(
        sub('powertrainDurability') * 0.35 +
          sub('maintenanceRepairCosts') * 0.35 +
          sub('depreciationResale') * 0.3
      )
    }
  ];
}

function computeVehicleMissionProfile(car, vt) {
  const sub = (k) => (car.subStats && car.subStats[k] ? Number(car.subStats[k].score) : 7.0);
  const clamp = (v) => Math.max(1.0, Math.min(9.9, Math.round(v * 10) / 10));
  const roles = isEnthusiastMode()
    ? buildEnthusiastMissionRoles(sub, clamp, vt)
    : buildMainstreamMissionRoles(car, sub, clamp, vt);
  const best = roles.reduce((a, b) => (b.score > a.score ? b : a), roles[0]);
  return { roles, best };
}

function getScoreTierMeta(score, includeTierLetter = false) {
  const val = Number(score || 0);
  const r = Math.round(val * 10) / 10;
  const numStr = val.toFixed(1);
  if (r >= 9.6) {
    return { cls: 'score-lr', text: includeTierLetter ? `✦ LR · ${numStr}` : `✦ ${numStr}` };
  }
  if (r >= 9.1) {
    return { cls: 'score-ur', text: includeTierLetter ? `✦ UR · ${numStr}` : `✦ ${numStr}` };
  }
  return { cls: '', text: numStr };
}
