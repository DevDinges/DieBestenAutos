// ============================================================================
// AUTO DUEL — HUD Popovers, Tooltips, Weight Equalizer & Car Request Modal
// ============================================================================

function createSpecTooltipEl() {
  const tipEl = document.createElement('div');
  tipEl.id = 'spec-hover-tooltip';
  tipEl.className = 'spec-hover-tooltip';
  tipEl.setAttribute('role', 'tooltip');
  tipEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tipEl);
  return tipEl;
}

function positionSpecTooltipEl(tipEl, el) {
  const rect = el.getBoundingClientRect();
  const tipRect = tipEl.getBoundingClientRect();
  const margin = 10;
  const gap = 8;
  const left = Math.max(
    margin,
    Math.min(
      window.innerWidth - tipRect.width - margin,
      rect.left + rect.width / 2 - tipRect.width / 2
    )
  );
  let top = rect.top - tipRect.height - gap;
  if (top < margin) top = rect.bottom + gap;
  if (top + tipRect.height > window.innerHeight - margin) {
    top = Math.max(margin, window.innerHeight - tipRect.height - margin);
  }
  tipEl.style.left = `${Math.round(left)}px`;
  tipEl.style.top = `${Math.round(top)}px`;
}

function initSpecHoverTooltip() {
  if (document.getElementById('spec-hover-tooltip')) return;
  const tipEl = createSpecTooltipEl();

  let activeTarget = null;
  let showTimer = null;

  const hideTip = () => {
    clearTimeout(showTimer);
    showTimer = null;
    activeTarget = null;
    tipEl.classList.remove('is-visible');
    tipEl.setAttribute('aria-hidden', 'true');
  };

  const showTip = (el) => {
    const title = el.getAttribute('data-tip-title') || '';
    const body = el.getAttribute('data-tip-body') || '';
    const hint = el.getAttribute('data-tip-hint') || '';
    const hintTone = el.getAttribute('data-tip-hint-tone') || '';
    if (!body) return;
    const hintClass = hintTone === 'gold' ? 'spec-tip-hint is-gold' : 'spec-tip-hint';
    tipEl.innerHTML = `
      ${title ? `<div class="spec-tip-title">${title}</div>` : ''}
      <div class="spec-tip-body">${body}</div>
      ${hint ? `<div class="${hintClass}">${hint}</div>` : ''}
    `;
    tipEl.setAttribute('aria-hidden', 'false');
    tipEl.classList.add('is-visible');
    positionSpecTooltipEl(tipEl, el);
  };

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-tip-body]');
    if (!target) {
      if (activeTarget) hideTip();
      return;
    }
    if (target === activeTarget) return;
    const wasVisible = tipEl.classList.contains('is-visible');
    activeTarget = target;
    clearTimeout(showTimer);
    if (wasVisible) showTip(target);
    else
      showTimer = setTimeout(() => {
        if (activeTarget === target) showTip(target);
      }, 130);
  });

  document.addEventListener('mouseout', (e) => {
    if (!activeTarget) return;
    const related = e.relatedTarget;
    if (related && activeTarget.contains(related)) return;
    if (related && related.closest && related.closest('[data-tip-body]')) return;
    hideTip();
  });

  const isTouchTipContext = () =>
    window.innerWidth <= 1080 ||
    Boolean(window.matchMedia && window.matchMedia('(hover: none)').matches);

  document.addEventListener('click', (e) => {
    if (!isTouchTipContext()) return;
    const target = e.target.closest('[data-tip-body]');
    if (!target || e.target.closest('[data-dossier-stat]')) {
      if (activeTarget) hideTip();
      return;
    }
    if (activeTarget === target && tipEl.classList.contains('is-visible')) return hideTip();
    e.stopPropagation();
    activeTarget = target;
    showTip(target);
  });

  document.addEventListener('mousedown', (e) => {
    if (!e.target.closest?.('[data-tip-body]')) hideTip();
  });
  document.addEventListener('scroll', hideTip, { capture: true, passive: true });
}

function initEngineSelectorMenus() {
  const pairs = [
    ['engine-wrapper-left', 'engine-btn-left', 'engine-dropdown-left'],
    ['engine-wrapper-right', 'engine-btn-right', 'engine-dropdown-right'],
    ['gearbox-wrapper-left', 'gearbox-btn-left', 'gearbox-dropdown-left'],
    ['gearbox-wrapper-right', 'gearbox-btn-right', 'gearbox-dropdown-right']
  ].map(([wId, bId, dId]) => ({
    wrapper: document.getElementById(wId),
    btn: document.getElementById(bId),
    dropdown: document.getElementById(dId)
  }));

  const closeOthers = (exceptDropdown = null) => {
    pairs.forEach(({ btn, dropdown }) => {
      if (btn && dropdown && dropdown !== exceptDropdown) setPopupOpen(btn, dropdown, false);
    });
  };

  pairs.forEach(({ btn, dropdown }) => {
    if (!btn || !dropdown) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !dropdown.classList.contains('open');
      closeOthers(dropdown);
      setPopupOpen(btn, dropdown, open);
    });
  });

  document.addEventListener('click', (e) => {
    pairs.forEach(({ wrapper, btn, dropdown }) => {
      if (wrapper && btn && dropdown && !wrapper.contains(e.target)) {
        setPopupOpen(btn, dropdown, false);
      }
    });
  });

  const openSingleCarSwap = (targetSlot) => {
    cancelDuelTransition();
    closeAllMenusAndModals(true);
    activeRosterTarget = targetSlot;
    isHomeView = false;
    isRankingView = false;
    isVehicleView = false;
    smashPickerForceOpen = true;
    smashDuelPickMode = true;
    updateArena();
  };
  const swapLeftBtn = document.getElementById('swap-car-left-btn');
  const swapRightBtn = document.getElementById('swap-car-right-btn');
  if (swapLeftBtn) swapLeftBtn.addEventListener('click', () => openSingleCarSwap('p1'));
  if (swapRightBtn) swapRightBtn.addEventListener('click', () => openSingleCarSwap('p2'));
}

function initHudUtilityMenus() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', currentTheme);
    });
  }

  document.querySelectorAll('.lang-btn[data-lang-choice]').forEach((item) => {
    item.addEventListener('click', () => {
      const nextLang = item.getAttribute('data-lang-choice');
      if (!nextLang || nextLang === currentLang) return;
      currentLang = nextLang;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {
        /* ignore storage errors */
      }
      updateArena();
    });
  });
}

function bindHudPopoverMenu(
  toggleId,
  popoverId,
  closeId,
  wrapperId,
  otherToggleId,
  otherPopoverId
) {
  const toggleBtn = document.getElementById(toggleId);
  const popover = document.getElementById(popoverId);
  const closeBtn = document.getElementById(closeId);
  const wrapper = document.getElementById(wrapperId);
  if (!toggleBtn || !popover || !wrapper) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isCurrentlyOpen = popover.classList.contains('open');
    if (!isCurrentlyOpen) {
      setPopupOpen(
        document.getElementById(otherToggleId),
        document.getElementById(otherPopoverId),
        false
      );
    }
    setPopupOpen(toggleBtn, popover, !isCurrentlyOpen);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPopupOpen(toggleBtn, popover, false);
    });
  }

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target) && !e.target.closest('[data-open-weights-cta]')) {
      setPopupOpen(toggleBtn, popover, false);
    }
  });
}

function initClassIndexMenu() {
  bindHudPopoverMenu(
    'class-menu-toggle-btn',
    'class-menu-popover',
    'class-popover-close',
    'class-menu-wrapper',
    'weight-menu-toggle-btn',
    'weight-menu-popover'
  );
  const deskBtn = document.getElementById('desktop-menu-btn');
  const deskPop = document.getElementById('desktop-menu-popover');
  const deskWrap = document.getElementById('desktop-menu-wrapper');
  const deskClassesBtn = document.getElementById('desktop-menu-classes-btn');
  if (!deskBtn || !deskPop || !deskWrap) return;

  deskBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !deskPop.classList.contains('open');
    if (willOpen) {
      setPopupOpen(
        document.getElementById('weight-menu-toggle-btn'),
        document.getElementById('weight-menu-popover'),
        false
      );
      setPopupOpen(
        document.getElementById('class-menu-toggle-btn'),
        document.getElementById('class-menu-popover'),
        false
      );
    }
    setPopupOpen(deskBtn, deskPop, willOpen);
  });

  if (deskClassesBtn) {
    deskClassesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPopupOpen(deskBtn, deskPop, false);
      setPopupOpen(
        document.getElementById('class-menu-toggle-btn'),
        document.getElementById('class-menu-popover'),
        true
      );
    });
  }

  document.addEventListener('click', (e) => {
    if (!deskWrap.contains(e.target)) setPopupOpen(deskBtn, deskPop, false);
  });
}

const WEIGHT_EQ_PRESETS = [
  {
    id: 'balanced',
    key: 'eqPresetBalanced',
    weights: {
      performanceDynamics: 3,
      reliabilityQuality: 3,
      runningCostsTco: 3,
      comfortCabin: 3,
      spacePracticality: 3
    }
  },
  {
    id: 'reliability',
    key: 'eqPresetReliability',
    weights: {
      performanceDynamics: 2,
      reliabilityQuality: 5,
      runningCostsTco: 4,
      comfortCabin: 3,
      spacePracticality: 3
    }
  },
  {
    id: 'budget',
    key: 'eqPresetBudget',
    weights: {
      performanceDynamics: 2,
      reliabilityQuality: 4,
      runningCostsTco: 5,
      comfortCabin: 2,
      spacePracticality: 3
    }
  },
  {
    id: 'driving',
    key: 'eqPresetDriving',
    weights: {
      performanceDynamics: 5,
      reliabilityQuality: 3,
      runningCostsTco: 2,
      comfortCabin: 3,
      spacePracticality: 2
    }
  },
  {
    id: 'family',
    key: 'eqPresetFamily',
    weights: {
      performanceDynamics: 2,
      reliabilityQuality: 4,
      runningCostsTco: 3,
      comfortCabin: 4,
      spacePracticality: 5
    }
  }
];

function getNormalizedPillarShares() {
  const pillars = getActivePillars();
  const mults = pillars.map((p) => WEIGHT_LEVEL_MULTIPLIERS[pillarWeights[p.id] || 3] || 1.0);
  const sum = mults.reduce((a, b) => a + b, 0) || 1;
  const raw = mults.map((m) => (m / sum) * 100);
  const rounded = raw.map((v) => Math.floor(v));
  let remainder = 100 - rounded.reduce((a, b) => a + b, 0);
  const order = raw.map((v, i) => ({ i, frac: v - rounded[i] })).sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < order.length && remainder > 0; k++, remainder--) {
    rounded[order[k].i] += 1;
  }
  const map = {};
  pillars.forEach((p, i) => {
    map[p.id] = rounded[i];
  });
  return map;
}

function getActiveEqPresetId() {
  if (isEnthusiastMode()) return null;
  const pillars = getActivePillars();
  const match = WEIGHT_EQ_PRESETS.find((pr) =>
    pillars.every((p) => (pillarWeights[p.id] || 3) === (pr.weights[p.id] || 3))
  );
  return match ? match.id : null;
}

function getEqCurveGeometry() {
  const width = 200;
  const ys = [16, 56, 96, 136, 176];
  const pts = getActivePillars().map((p, idx) => {
    const level = pillarWeights[p.id] || 3;
    return { x: ((level - 1) / 4) * width, y: ys[idx] };
  });

  let linePath = `M ${pts[0].x.toFixed(1)} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const curr = pts[i];
    const next = pts[i + 1];
    const cy = ((curr.y + next.y) / 2).toFixed(1);
    linePath += ` C ${curr.x.toFixed(1)} ${cy}, ${next.x.toFixed(1)} ${cy}, ${next.x.toFixed(1)} ${next.y}`;
  }
  return { linePath };
}

function getEqFillSegment(level) {
  const pct = ((level - 1) / 4) * 100;
  return pct >= 50 ? { left: 50, width: pct - 50 } : { left: pct, width: 50 - pct };
}

function updateWeightEqualizerVisuals() {
  const isCustom = hasCustomPillarWeights();
  const toggleBtn = document.getElementById('weight-menu-toggle-btn');
  if (toggleBtn) toggleBtn.classList.toggle('has-custom-weights', isCustom);
  const activeDot = document.getElementById('weight-active-dot');
  if (activeDot) activeDot.hidden = !isCustom;

  const ui = t();
  document.querySelectorAll('.stage-weights-cta-btn').forEach((ctaBtn) => {
    ctaBtn.classList.toggle('has-custom-weights', isCustom);
    const titleSpan = ctaBtn.querySelector('.stage-weights-cta-title');
    const subSpan = ctaBtn.querySelector('.stage-weights-cta-sub');
    if (titleSpan) titleSpan.textContent = ui.stageWeightsTitle || 'PRIORITY WEIGHTS';
    if (subSpan) {
      subSpan.textContent = isCustom
        ? ui.stageWeightsSubActive || 'Custom active ✓'
        : ui.stageWeightsSubDefault || 'Tailor scores to you';
    }
  });
  const resetBtn = document.getElementById('weight-reset-btn');
  if (resetBtn) resetBtn.classList.toggle('has-custom-weights', isCustom);

  const lineEl = document.getElementById('eq-curve-line');
  if (lineEl) lineEl.setAttribute('d', getEqCurveGeometry().linePath);

  const shares = getNormalizedPillarShares();
  const activePresetId = getActiveEqPresetId();
  document.querySelectorAll('.eq-preset-btn[data-eq-preset]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-eq-preset') === activePresetId);
  });

  getActivePillars().forEach((p) => {
    const row = document.querySelector(`.eq-row[data-pillar-id="${p.id}"]`);
    if (!row) return;
    const level = pillarWeights[p.id] || 3;
    const pct = ((level - 1) / 4) * 100;
    const seg = getEqFillSegment(level);
    const mult = WEIGHT_LEVEL_MULTIPLIERS[level] || 1.0;

    const fill = row.querySelector('.eq-h-fill');
    const dot = row.querySelector('.eq-h-thumb');
    const multEl = row.querySelector('.eq-row-mult');
    const pctEl = row.querySelector('.eq-row-pct');
    const rangeEl = row.querySelector('.eq-h-range');
    if (fill) {
      fill.style.left = `${seg.left}%`;
      fill.style.width = `${seg.width}%`;
    }
    if (dot) dot.style.left = `${pct}%`;
    if (rangeEl) rangeEl.value = String(level);
    if (multEl) multEl.textContent = `${Number(mult.toFixed(2))}×`;
    if (pctEl) pctEl.textContent = `${shares[p.id] ?? 20}%`;
    row.classList.toggle('is-boosted', level > 3);
    row.classList.toggle('is-reduced', level < 3);
  });
}

function buildWeightEqualizerRowHtml(p, shares) {
  const level = pillarWeights[p.id] || 3;
  const pct = ((level - 1) / 4) * 100;
  const seg = getEqFillSegment(level);
  const mult = WEIGHT_LEVEL_MULTIPLIERS[level] || 1.0;
  const stateCls = level > 3 ? 'is-boosted' : level < 3 ? 'is-reduced' : '';
  const shortName = p.label[currentLang] || p.label.en;
  return `
    <div class="eq-row ${stateCls}" data-pillar-id="${p.id}">
      <div class="eq-row-label" title="${shortName}">
        <span class="eq-col-icon">${PILLAR_ICONS[p.id] || ''}</span>
        <span class="eq-col-name">${shortName}</span>
      </div>
      <div class="eq-h-track-wrap">
        <div class="eq-h-ticks" aria-hidden="true">
          <span class="eq-snap-tick"></span><span class="eq-snap-tick"></span>
          <span class="eq-snap-tick is-mid"></span>
          <span class="eq-snap-tick"></span><span class="eq-snap-tick"></span>
        </div>
        <div class="eq-h-rail" aria-hidden="true">
          <div class="eq-h-fill" style="left: ${seg.left}%; width: ${seg.width}%;"></div>
        </div>
        <div class="eq-h-thumb" style="left: ${pct}%;" aria-hidden="true"></div>
        <input type="range" min="1" max="5" step="1" value="${level}" class="eq-h-range" data-pillar-id="${p.id}" aria-label="${shortName}" />
      </div>
      <div class="eq-row-readout">
        <span class="eq-row-mult">${Number(mult.toFixed(2))}×</span>
        <span class="eq-row-pct">${shares[p.id] ?? 20}%</span>
      </div>
    </div>
  `;
}

function bindWeightTrackInteractions(trackWrap, pid) {
  const applyClientX = (clientX) => {
    const rect = trackWrap.getBoundingClientRect();
    if (!rect.width) return;
    const norm = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const val = Math.round(norm * 4) + 1;
    if (pillarWeights[pid] !== val) {
      pillarWeights[pid] = val;
      savePillarWeights();
      updateWeightEqualizerVisuals();
      updateArena();
    }
  };

  const attachDrag = (startEvt, moveName, endNames, getX) => {
    startEvt.preventDefault();
    startEvt.stopPropagation();
    applyClientX(getX(startEvt));
    const onMove = (evt) => {
      const x = getX(evt);
      if (x == null) return;
      evt.preventDefault();
      applyClientX(x);
    };
    const onEnd = () => {
      window.removeEventListener(moveName, onMove);
      endNames.forEach((n) => window.removeEventListener(n, onEnd));
    };
    window.addEventListener(moveName, onMove, { passive: false });
    endNames.forEach((n) => window.addEventListener(n, onEnd));
  };

  trackWrap.addEventListener('dragstart', (e) => e.preventDefault());
  trackWrap.addEventListener('mousedown', (e) => {
    if (e.button === 0) attachDrag(e, 'mousemove', ['mouseup', 'blur'], (ev) => ev.clientX);
  });
  trackWrap.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches && e.touches.length) {
        attachDrag(e, 'touchmove', ['touchend', 'touchcancel'], (ev) =>
          ev.touches && ev.touches.length ? ev.touches[0].clientX : null
        );
      }
    },
    { passive: false }
  );
}

function renderWeightEqualizer() {
  const board = document.getElementById('weight-eq-board');
  if (!board) return;
  if (
    board.dataset.lang === currentLang &&
    board.dataset.mode === currentMode &&
    board.querySelector('.eq-rows-wrap')
  ) {
    updateWeightEqualizerVisuals();
    return;
  }
  board.dataset.lang = currentLang;
  board.dataset.mode = currentMode;
  const ui = t();
  const { linePath } = getEqCurveGeometry();
  const shares = getNormalizedPillarShares();
  const activePresetId = getActiveEqPresetId();

  const presetsHtml = !isEnthusiastMode()
    ? `<div class="eq-presets-bar">${WEIGHT_EQ_PRESETS.map((pr) => `<button type="button" class="eq-preset-btn ${pr.id === activePresetId ? 'active' : ''}" data-eq-preset="${pr.id}">${ui[pr.key] || pr.id}</button>`).join('')}</div>`
    : '';
  const rowsHtml = getActivePillars()
    .map((p) => buildWeightEqualizerRowHtml(p, shares))
    .join('');

  board.innerHTML = `
    ${presetsHtml}
    <div class="eq-scale-header">
      <span></span>
      <div class="eq-scale-ticks" aria-hidden="true"><span></span><span class="eq-axis-mid">${ui.weightDefaultLabel}</span><span></span></div>
      <span></span>
    </div>
    <div class="eq-rows-wrap">
      <svg class="eq-vcurve-svg" viewBox="0 0 200 192" preserveAspectRatio="none" aria-hidden="true">
        <path id="eq-curve-line" class="eq-curve-line" d="${linePath}"></path>
      </svg>
      ${rowsHtml}
    </div>
    <div class="eq-hint-bar">${ui.weightHint}</div>
  `;

  board.querySelectorAll('.eq-preset-btn[data-eq-preset]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const preset = WEIGHT_EQ_PRESETS.find((pr) => pr.id === btn.getAttribute('data-eq-preset'));
      if (!preset) return;
      pillarWeights = { ...preset.weights };
      savePillarWeights();
      updateWeightEqualizerVisuals();
      updateArena();
    });
  });

  board.querySelectorAll('.eq-h-track-wrap').forEach((trackWrap) => {
    const row = trackWrap.closest('.eq-row');
    const pid = row ? row.getAttribute('data-pillar-id') : null;
    if (pid) bindWeightTrackInteractions(trackWrap, pid);
  });

  board.querySelectorAll('.eq-h-range').forEach((input) => {
    input.addEventListener('input', (e) => {
      const pid = e.target.getAttribute('data-pillar-id');
      const val = Number(e.target.value);
      if (pid && [1, 2, 3, 4, 5].includes(val) && pillarWeights[pid] !== val) {
        pillarWeights[pid] = val;
        savePillarWeights();
        updateWeightEqualizerVisuals();
        updateArena();
      }
    });
  });

  updateWeightEqualizerVisuals();
}

function initWeightEqualizerMenu() {
  if (!document.getElementById('weight-menu-toggle-btn')) return;
  renderWeightEqualizer();
  bindHudPopoverMenu(
    'weight-menu-toggle-btn',
    'weight-menu-popover',
    'weight-popover-close',
    'weight-menu-wrapper',
    'class-menu-toggle-btn',
    'class-menu-popover'
  );
  const resetBtn = document.getElementById('weight-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      pillarWeights = { ...getActiveDefaultWeights() };
      savePillarWeights();
      renderWeightEqualizer();
      updateArena();
    });
  }
}

// ============================================================================
// CAR REQUEST MODAL (DSGVO-Clean, Rate-Limited -> Cloudflare Worker)
// ============================================================================
const CAR_REQUEST_ENDPOINT = 'https://diebestenautos-car-request.dev-danieldinges.workers.dev/';
const CAR_REQUEST_RATE_KEY = 'autoduel_car_request_timestamps';
const CAR_REQUEST_MAX_PER_HOUR = 3;
const CAR_REQUEST_MIN_FILL_MS = 2500;
const CAR_REQUEST_MAX_VEHICLES = 3;

let carRequestOpenedAt = 0;

function syncCarRequestExtraUI() {
  const scrollWrap = document.getElementById('car-req-vehicles-scroll');
  const list = document.getElementById('car-req-extra-list');
  const addBtn = document.getElementById('car-req-add-btn');
  const countEl = document.getElementById('car-req-add-count');
  const v1Title = document.getElementById('car-req-vehicle1-title');
  const ui = t();
  if (v1Title) v1Title.textContent = `${ui.carRequestVehicleLabel || 'VEHICLE'} #1`;
  const cards = list ? Array.from(list.querySelectorAll('.car-request-extra-card')) : [];
  cards.forEach((card, idx) => {
    const slot = idx + 2;
    card.dataset.vehicleSlot = String(slot);
    const titleEl = card.querySelector('.car-request-extra-title');
    if (titleEl) titleEl.textContent = `${ui.carRequestVehicleLabel || 'VEHICLE'} #${slot}`;
  });
  if (scrollWrap) scrollWrap.classList.toggle('has-extra', cards.length > 0);
  const total = 1 + cards.length;
  if (countEl) countEl.textContent = `${total} / ${CAR_REQUEST_MAX_VEHICLES}`;
  if (addBtn) {
    const atMax = total >= CAR_REQUEST_MAX_VEHICLES;
    addBtn.hidden = atMax;
    addBtn.disabled = atMax;
  }
}

function createCarRequestExtraCard(ui) {
  const card = document.createElement('div');
  card.className = 'car-request-extra-card';
  card.innerHTML = `
    <div class="car-request-extra-header">
      <span class="car-request-extra-title"></span>
      <button type="button" class="car-request-remove-btn" data-req-role="remove"></button>
    </div>
    <div class="car-request-required-box">
      <span class="car-request-group-kicker" data-req-role="requiredKicker"></span>
      <div class="car-request-grid car-request-grid-3">
        <label class="car-request-field">
          <span class="car-request-label"><span data-req-role="labelBrand"></span> <em class="car-req-star" aria-hidden="true">*</em></span>
          <input type="text" data-req-field="brand" maxlength="60" required autocomplete="off" />
        </label>
        <label class="car-request-field">
          <span class="car-request-label"><span data-req-role="labelModel"></span> <em class="car-req-star" aria-hidden="true">*</em></span>
          <input type="text" data-req-field="model" maxlength="80" required autocomplete="off" />
        </label>
        <label class="car-request-field">
          <span class="car-request-label"><span data-req-role="labelYear"></span> <em class="car-req-star" aria-hidden="true">*</em></span>
          <input type="text" data-req-field="year" maxlength="30" required autocomplete="off" />
        </label>
      </div>
    </div>
    <div class="car-request-grid">
      <label class="car-request-field">
        <span class="car-request-label"><span data-req-role="labelCode"></span> <span class="car-req-opt" data-req-role="optCode"></span></span>
        <input type="text" data-req-field="code" maxlength="40" autocomplete="off" />
      </label>
      <label class="car-request-field">
        <span class="car-request-label"><span data-req-role="labelColor"></span> <span class="car-req-opt" data-req-role="optColor"></span></span>
        <input type="text" data-req-field="oemColor" maxlength="60" autocomplete="off" />
      </label>
    </div>
  `;
  applyCarRequestExtraCardTranslations(card, ui);
  const removeBtn = card.querySelector('[data-req-role="remove"]');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      card.remove();
      syncCarRequestExtraUI();
    });
  }
  return card;
}

function applyCarRequestColorLabel(el, ui) {
  if (!el) return;
  const label = ui.carRequestColor || 'Favourite OEM Color';
  const tip = ui.carRequestOemTip || '';
  if (!tip) {
    el.textContent = label;
    return;
  }
  const escapedTip = tip.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const match = label.match(/(OEM|заводской)/i);
  if (!match) {
    el.textContent = label;
    return;
  }
  const idx = match.index;
  const token = match[0];
  const before = label.slice(0, idx).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const after = label
    .slice(idx + token.length)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;');
  el.innerHTML = `${before}<span class="car-req-oem-hint" tabindex="0" data-tip="${escapedTip}" aria-label="${escapedTip}">${token}</span>${after}`;
}

function applyCarRequestExtraCardTranslations(card, ui) {
  const setRoleText = (role, val) => {
    const el = card.querySelector(`[data-req-role="${role}"]`);
    if (el && val != null) el.textContent = val;
  };
  const setFieldPh = (field, val) => {
    const el = card.querySelector(`[data-req-field="${field}"]`);
    if (el && val != null) el.placeholder = val;
  };
  setRoleText('remove', ui.carRequestRemoveCar || 'Remove');
  setRoleText('requiredKicker', ui.carRequestRequiredGroup);
  setRoleText('labelBrand', ui.carRequestBrand);
  setRoleText('labelModel', ui.carRequestModel);
  setRoleText('labelYear', ui.carRequestYear);
  setRoleText('labelCode', ui.carRequestCode);
  applyCarRequestColorLabel(card.querySelector('[data-req-role="labelColor"]'), ui);
  setRoleText('optCode', ui.carRequestOptional);
  setRoleText('optColor', ui.carRequestOptional);
  setFieldPh('brand', ui.carRequestBrandPh);
  setFieldPh('model', ui.carRequestModelPh);
  setFieldPh('year', ui.carRequestYearPh);
  setFieldPh('code', ui.carRequestCodePh);
  setFieldPh('oemColor', ui.carRequestColorPh);
}

function applyCarRequestTranslations(ui) {
  const btn = document.getElementById('car-request-open-btn');
  const btnLbl = document.getElementById('car-request-btn-label');
  if (btn) btn.title = ui.carRequestBtnTitle;
  if (btnLbl) btnLbl.textContent = ui.carRequestBtn;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val != null) el.textContent = val;
  };
  const setPh = (id, val) => {
    const el = document.getElementById(id);
    if (el && val != null) el.placeholder = val;
  };

  setText('car-request-kicker', ui.carRequestKicker);
  setText('car-request-title', ui.carRequestTitle);
  setText('car-req-required-kicker', ui.carRequestRequiredGroup);
  setText('car-req-label-brand', ui.carRequestBrand);
  setText('car-req-label-model', ui.carRequestModel);
  setText('car-req-label-year', ui.carRequestYear);
  setText('car-req-label-code', ui.carRequestCode);
  applyCarRequestColorLabel(document.getElementById('car-req-label-color'), ui);
  setText('car-req-label-message', ui.carRequestMessage);
  setText('car-req-opt-code', ui.carRequestOptional);
  setText('car-req-opt-color', ui.carRequestOptional);
  setText('car-req-opt-message', ui.carRequestOptional);
  setText('car-req-privacy-text', ui.carRequestPrivacyText);
  setText('car-req-privacy-link', ui.carRequestPrivacyLink);
  setText('car-req-cancel-btn', ui.carRequestCancel);

  const submitBtn = document.getElementById('car-req-submit-btn');
  if (submitBtn && !submitBtn.disabled) submitBtn.textContent = ui.carRequestSubmit;

  setPh('car-req-brand', ui.carRequestBrandPh);
  setPh('car-req-model', ui.carRequestModelPh);
  setPh('car-req-year', ui.carRequestYearPh);
  setPh('car-req-code', ui.carRequestCodePh);
  setPh('car-req-color', ui.carRequestColorPh);
  setPh('car-req-message', ui.carRequestMessagePh);
  setText('car-req-add-btn', ui.carRequestAddCar || '+ Add Another Car');

  const extraList = document.getElementById('car-req-extra-list');
  if (extraList) {
    extraList.querySelectorAll('.car-request-extra-card').forEach((card) => {
      applyCarRequestExtraCardTranslations(card, ui);
    });
  }
  syncCarRequestExtraUI();
}

function getRecentCarRequestTimestamps() {
  const cutoff = Date.now() - 3600 * 1000;
  try {
    const raw = localStorage.getItem(CAR_REQUEST_RATE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((ts) => typeof ts === 'number' && ts > cutoff) : [];
  } catch {
    return [];
  }
}

function recordCarRequestTimestamp() {
  const recent = getRecentCarRequestTimestamps();
  recent.push(Date.now());
  try {
    localStorage.setItem(CAR_REQUEST_RATE_KEY, JSON.stringify(recent));
  } catch {
    /* ignore storage errors */
  }
}

function setCarRequestStatus(type, msg) {
  const box = document.getElementById('car-req-status');
  if (!box) return;
  if (!msg) {
    box.hidden = true;
    box.textContent = '';
    box.className = 'car-request-status';
    return;
  }
  box.hidden = false;
  box.textContent = msg;
  box.className = `car-request-status ${type === 'success' ? 'is-success' : 'is-error'}`;
}

function openCarRequestModal() {
  closeAllMenusAndModals(true);
  const modal = document.getElementById('car-request-modal');
  if (!modal) return;
  carRequestOpenedAt = Date.now();
  setCarRequestStatus(null, '');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  pushModalHistory('car-request');
  const brandInput = document.getElementById('car-req-brand');
  if (brandInput) setTimeout(() => brandInput.focus(), 40);
}

function closeCarRequestModal(skipHistory = false) {
  const modal = document.getElementById('car-request-modal');
  if (!modal) return;
  modal.querySelectorAll('.car-req-oem-hint.is-open').forEach((h) => h.classList.remove('is-open'));
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  popModalHistory('car-request', skipHistory);
}

function readTrimmedInput(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function collectCarRequestPayload(extraList) {
  const readCardField = (card, field) => {
    const el = card.querySelector(`[data-req-field="${field}"]`);
    return el ? el.value.trim() : '';
  };
  const extraVehicles = extraList
    ? Array.from(extraList.querySelectorAll('.car-request-extra-card')).map((card) => ({
        brand: readCardField(card, 'brand'),
        model: readCardField(card, 'model'),
        year: readCardField(card, 'year'),
        code: readCardField(card, 'code'),
        oemColor: readCardField(card, 'oemColor')
      }))
    : [];
  const message = readTrimmedInput('car-req-message');
  const packedMessage = extraVehicles.length
    ? (
        extraVehicles
          .map((v, idx) => {
            let line = `[+Car ${idx + 2}] ${v.brand} ${v.model} (${v.year})`;
            if (v.code) line += ` | Code: ${v.code}`;
            if (v.oemColor) line += ` | Color: ${v.oemColor}`;
            return line;
          })
          .join('\n') + (message ? `\n\n${message}` : '')
      ).slice(0, 500)
    : message;

  return {
    brand: readTrimmedInput('car-req-brand'),
    model: readTrimmedInput('car-req-model'),
    year: readTrimmedInput('car-req-year'),
    code: readTrimmedInput('car-req-code'),
    oemColor: readTrimmedInput('car-req-color'),
    website: readTrimmedInput('car-req-website'),
    extraVehicles,
    packedMessage,
    elapsedMs: Date.now() - carRequestOpenedAt
  };
}

function validateCarRequestPayload(p, ui) {
  if (!p.brand || !p.model || !p.year) return ui.carRequestErrRequired;
  if (p.extraVehicles.some((v) => !v.brand || !v.model || !v.year)) {
    return ui.carRequestErrExtraRequired || ui.carRequestErrRequired;
  }
  if (p.elapsedMs < CAR_REQUEST_MIN_FILL_MS) return ui.carRequestErrTooFast;
  if (getRecentCarRequestTimestamps().length >= CAR_REQUEST_MAX_PER_HOUR)
    return ui.carRequestErrRateLimit;
  if (!CAR_REQUEST_ENDPOINT) return ui.carRequestErrNotConfigured;
  return null;
}

function resetCarRequestForm(form, extraList, counterEl, ui) {
  form.reset();
  if (extraList) extraList.innerHTML = '';
  syncCarRequestExtraUI();
  if (counterEl) counterEl.textContent = '0 / 500';
  setCarRequestStatus('success', ui.carRequestSuccess);
}

async function handleCarRequestSubmit(form, extraList, counterEl) {
  const ui = t();
  setCarRequestStatus(null, '');
  const p = collectCarRequestPayload(extraList);
  if (p.website) {
    resetCarRequestForm(form, extraList, counterEl, ui);
    return;
  }
  const err = validateCarRequestPayload(p, ui);
  if (err) {
    setCarRequestStatus('error', err);
    return;
  }

  const submitBtn = document.getElementById('car-req-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = ui.carRequestSending;
  }
  try {
    const res = await fetch(CAR_REQUEST_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        brand: p.brand,
        model: p.model,
        year: p.year,
        code: p.code,
        oemColor: p.oemColor,
        message: p.packedMessage,
        website: p.website,
        lang: currentLang,
        elapsedMs: p.elapsedMs
      })
    });
    if (res.status === 429) {
      setCarRequestStatus('error', ui.carRequestErrRateLimit);
      return;
    }
    if (!res.ok) {
      setCarRequestStatus('error', ui.carRequestErrNetwork);
      return;
    }
    recordCarRequestTimestamp();
    resetCarRequestForm(form, extraList, counterEl, ui);
  } catch {
    setCarRequestStatus('error', ui.carRequestErrNetwork);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = t().carRequestSubmit;
    }
  }
}

function initCarRequestModal() {
  const openBtn = document.getElementById('car-request-open-btn');
  const closeBtn = document.getElementById('car-request-close-btn');
  const backdrop = document.getElementById('car-request-backdrop');
  const cancelBtn = document.getElementById('car-req-cancel-btn');
  const form = document.getElementById('car-request-form');
  const msgInput = document.getElementById('car-req-message');
  const counterEl = document.getElementById('car-req-counter');
  const addBtn = document.getElementById('car-req-add-btn');
  const extraList = document.getElementById('car-req-extra-list');

  if (openBtn) openBtn.addEventListener('click', () => openCarRequestModal());
  if (closeBtn) closeBtn.addEventListener('click', () => closeCarRequestModal());
  if (backdrop) backdrop.addEventListener('click', () => closeCarRequestModal());
  if (cancelBtn) cancelBtn.addEventListener('click', () => closeCarRequestModal());

  if (addBtn && extraList) {
    addBtn.addEventListener('click', () => {
      if (
        1 + extraList.querySelectorAll('.car-request-extra-card').length >=
        CAR_REQUEST_MAX_VEHICLES
      )
        return;
      const card = createCarRequestExtraCard(t());
      extraList.appendChild(card);
      syncCarRequestExtraUI();
      const scrollWrap = document.getElementById('car-req-vehicles-scroll');
      if (scrollWrap) scrollWrap.scrollTo({ top: scrollWrap.scrollHeight, behavior: 'smooth' });
      const brandInput = card.querySelector('[data-req-field="brand"]');
      if (brandInput) brandInput.focus();
    });
  }
  syncCarRequestExtraUI();

  if (msgInput && counterEl) {
    const syncCounter = () => {
      counterEl.textContent = `${msgInput.value.length} / 500`;
    };
    msgInput.addEventListener('input', syncCounter);
    syncCounter();
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleCarRequestSubmit(form, extraList, counterEl);
    });
  }

  const modal = document.getElementById('car-request-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      const hint = e.target.closest('.car-req-oem-hint');
      if (hint) {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !hint.classList.contains('is-open');
        modal
          .querySelectorAll('.car-req-oem-hint.is-open')
          .forEach((h) => h.classList.remove('is-open'));
        if (willOpen) hint.classList.add('is-open');
        return;
      }
      modal
        .querySelectorAll('.car-req-oem-hint.is-open')
        .forEach((h) => h.classList.remove('is-open'));
    });
  }
}
