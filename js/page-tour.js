// ============================================================================
// AUTO DUEL — Contextual Spotlight Page Tour Engine
// ============================================================================

const PAGE_TOUR_DONE_KEYS = {
  showroom: 'autoduel_showroom_tour_done',
  ranking: 'autoduel_ranking_tour_done',
  duel: 'autoduel_duel_tour_done',
  vehicle: 'autoduel_vehicle_tour_done'
};
const TOUR_HELP_HINT_SEEN_KEY = 'autoduel_tour_help_hint_seen';
const MOBILE_TOUR_HINT_SESSION_KEY = 'autoduel_mobile_tour_hint_seen';

let activeTourPage = null;
let activeTourStep = 0;
let activeTourIncludeHelp = false;
let activeTourIsMobileHint = false;
let showroomTourActive = false;
let showroomTourWired = false;
let showroomTourTimer = null;

function getActiveTourPage() {
  if (isHomeView) return null;
  if (isVehicleView) return 'vehicle';
  if (isRankingView) return 'ranking';
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  if (!bothSelected || smashPickerForceOpen) return 'showroom';
  return 'duel';
}

function getShowroomTourSteps(ui) {
  const cards = Array.from(document.querySelectorAll('#smash-car-grid .smash-car-tile'));
  const firstCard = cards[0] || null;
  const secondCard = cards[1] || firstCard;
  if (!firstCard || cards.length < 2) return [];
  const firstDuelBtn =
    firstCard.querySelector('.catalog-duel-pill') ||
    firstCard.querySelector('.catalog-inspect-pill');
  const secondDuelBtn =
    secondCard.querySelector('.catalog-duel-pill') ||
    secondCard.querySelector('.catalog-inspect-pill');
  return [
    {
      el: firstCard,
      title: ui.tourStep1Title || 'Open In-Depth View',
      body: ui.tourStep1Body || 'Click any vehicle card to explore all details.'
    },
    {
      el: firstDuelBtn || firstCard,
      title: ui.tourStep2Title || 'Select First Car (C1)',
      body: ui.tourStep2Body || 'Click "Duel" in the bottom right to lock in C1.'
    },
    {
      el: secondDuelBtn || secondCard,
      title: ui.tourStep3Title || 'Select Opponent (C2) & Start Duel',
      body: ui.tourStep3Body || 'Click "Duel" on a second car to pick C2 and start the duel.'
    }
  ];
}

function resolveVisibleRankingWeightsTarget(boardsBar) {
  const cta = document.getElementById('ranking-weights-cta-btn');
  if (cta && cta.offsetParent !== null) {
    return { el: cta, extraEl: document.querySelector('#ranking-stage .ranking-overall-btn') };
  }
  return { el: document.getElementById('weight-menu-toggle-btn') || boardsBar, extraEl: null };
}

function getRankingTourSteps(ui) {
  const boardsBar = document.querySelector('#ranking-stage .ranking-boards-bar');
  const filtersBar = document.querySelector('#ranking-stage .ranking-filters-bar');
  const firstEntry =
    document.querySelector('#ranking-stage .ranking-podium-card') ||
    document.querySelector('#ranking-stage .ranking-list-row');
  if (!boardsBar || !firstEntry) return [];
  const weightTarget = resolveVisibleRankingWeightsTarget(boardsBar);
  return [
    {
      el: boardsBar,
      title: ui.tourRankingStep1Title || 'Ranking Boards & Budget',
      body: ui.tourRankingStep1Body || ''
    },
    {
      el: filtersBar || boardsBar,
      title: ui.tourRankingStep2Title || 'Filter Results',
      body: ui.tourRankingStep2Body || ''
    },
    {
      el: weightTarget.el,
      extraEl: weightTarget.extraEl,
      title: ui.tourRankingStep3Title || 'Priority Weights & Overall Score',
      body: ui.tourRankingStep3Body || ''
    },
    {
      el: firstEntry,
      title: ui.tourRankingStep4Title || 'Inspect or Launch a Duel',
      body: ui.tourRankingStep4Body || ''
    }
  ];
}

function getDuelTourSteps(ui) {
  const leftControls = document.querySelector('#viewport-left .viewport-caption');
  const pillarBlock =
    document.querySelector('#stats-center .fused-pillar-cluster') ||
    document.querySelector('#stats-center .fused-stats-list');
  const priceTrigger =
    document.querySelector('#stats-center .price-info-trigger') ||
    document.querySelector('#stats-center .price-info-anchor');
  if (!leftControls || !pillarBlock || !priceTrigger) return [];
  return [
    {
      el: leftControls,
      title: ui.tourDuelStep1Title || 'Engines, Gearboxes & Swap',
      body: ui.tourDuelStep1Body || ''
    },
    {
      el: pillarBlock,
      title: ui.tourDuelStep2Title || 'Score Pillars & Dossiers',
      body: ui.tourDuelStep2Body || ''
    },
    {
      el: priceTrigger,
      title: ui.tourDuelStep3Title || 'Market & Depreciation',
      body: ui.tourDuelStep3Body || ''
    }
  ];
}

function getVehicleTourSteps(ui) {
  const turntableCard = document.querySelector('#vehicle-hero .vehicle-turntable-card');
  const powertrainGroup =
    document.getElementById('vehicle-powertrain-group') ||
    document.querySelector('#vehicle-hero .vehicle-engine-block');
  const ctaStack = document.querySelector('#vehicle-hero .vehicle-rail-cta-stack');
  if (!turntableCard || !powertrainGroup || !ctaStack) return [];
  const steps = [
    {
      el: turntableCard,
      title: ui.tourVehicleStep1Title || 'Vehicle Angles & Perspectives',
      body: ui.tourVehicleStep1Body || ''
    },
    {
      el: powertrainGroup,
      title: ui.tourVehicleStep2Title || 'Engine & Gearbox Configuration',
      body: ui.tourVehicleStep2Body || ''
    },
    {
      el: ctaStack,
      title: ui.tourVehicleStep3Title || 'Launch Duel or Compare Engines',
      body: ui.tourVehicleStep3Body || ''
    }
  ];
  const tabsBar = document.getElementById('vehicle-tabs-bar');
  if (tabsBar && !tabsBar.hidden) {
    steps.push({
      el: tabsBar,
      title: ui.tourVehicleStep4Title || 'In-Depth Tabs',
      body: ui.tourVehicleStep4Body || ''
    });
  }
  return steps;
}

const TOUR_STEP_BUILDERS = {
  showroom: getShowroomTourSteps,
  ranking: getRankingTourSteps,
  duel: getDuelTourSteps,
  vehicle: getVehicleTourSteps
};

function buildMobileTourHintSteps(ui) {
  const mobileHelpBtn = document.getElementById('mobile-tour-btn');
  if (!mobileHelpBtn || mobileHelpBtn.offsetParent === null) return [];
  return [
    {
      el: mobileHelpBtn,
      title: ui.mobileTourHintTitle || 'Page Tutorial Anytime',
      body:
        ui.mobileTourHintBody ||
        'Tap the ? button in the top bar anytime to launch a quick walkthrough of this view.'
    }
  ];
}

function getPageTourSteps(page = activeTourPage, includeHelp = activeTourIncludeHelp) {
  const ui = t();
  if (activeTourIsMobileHint) return buildMobileTourHintSteps(ui);
  const builder = TOUR_STEP_BUILDERS[page];
  const steps = builder ? builder(ui) : [];
  const helpBtn =
    window.innerWidth <= 1080
      ? document.getElementById('mobile-tour-btn')
      : document.getElementById('tour-help-btn');
  if (includeHelp && steps.length && helpBtn && helpBtn.offsetParent !== null) {
    steps.push({
      el: helpBtn,
      title: ui.tourHelpStepTitle || 'Reopen Tutorial Anytime',
      body: ui.tourHelpStepBody || ''
    });
  }
  return steps;
}

function computeSpotlightRect(el, pad = 6) {
  const rect = el.getBoundingClientRect();
  return {
    left: Math.max(8, rect.left - pad),
    top: Math.max(8, rect.top - pad),
    width: Math.min(window.innerWidth - 16, rect.width + pad * 2),
    height: Math.min(window.innerHeight - 16, rect.height + pad * 2)
  };
}

function applyBoxRect(el, box) {
  el.style.left = `${Math.round(box.left)}px`;
  el.style.top = `${Math.round(box.top)}px`;
  el.style.width = `${Math.round(box.width)}px`;
  el.style.height = `${Math.round(box.height)}px`;
}

function setMaskCutRect(maskEl, box) {
  maskEl.setAttribute('x', String(Math.round(box.left)));
  maskEl.setAttribute('y', String(Math.round(box.top)));
  maskEl.setAttribute('width', String(Math.round(box.width)));
  maskEl.setAttribute('height', String(Math.round(box.height)));
}

function updateSecondaryTourSpot(overlay, extraEl, primaryBox) {
  const secondarySpot = document.getElementById('showroom-tour-spotlight-secondary');
  const maskCut1 = document.getElementById('tour-mask-cut-1');
  const maskCut2 = document.getElementById('tour-mask-cut-2');
  if (!extraEl || !secondarySpot || !maskCut1 || !maskCut2) {
    overlay.classList.remove('has-secondary');
    return;
  }
  const extraBox = computeSpotlightRect(extraEl, 6);
  overlay.classList.add('has-secondary');
  applyBoxRect(secondarySpot, extraBox);
  setMaskCutRect(maskCut1, primaryBox);
  setMaskCutRect(maskCut2, extraBox);
}

function computeTourCardPlacement(box, cardW, cardH) {
  const margin = 14;
  const isPhone = window.innerWidth <= 768;
  const topSafe = isPhone ? 60 : margin;
  const bottomEdge = isPhone ? 72 : margin;
  const bottomSafe = window.innerHeight - cardH - bottomEdge;
  const spaceAbove = box.top - topSafe;
  const spaceBelow = window.innerHeight - bottomEdge - (box.top + box.height);
  const placeAbove = spaceAbove >= spaceBelow && spaceAbove > 46;
  const rawArrowTop = placeAbove ? box.top - 28 : box.top + box.height + 6;
  const rawCardTop = placeAbove ? box.top - cardH - 34 : box.top + box.height + 34;
  const centeredLeft = box.left + box.width / 2 - cardW / 2;
  return {
    arrowChar: placeAbove ? '▼' : '▲',
    arrowLeft: Math.round(box.left + box.width / 2),
    arrowTop: Math.round(Math.max(topSafe - 6, Math.min(window.innerHeight - 28, rawArrowTop))),
    cardLeft: Math.round(
      Math.max(margin, Math.min(window.innerWidth - cardW - margin, centeredLeft))
    ),
    cardTop: Math.round(Math.max(topSafe, Math.min(Math.max(topSafe, bottomSafe), rawCardTop)))
  };
}

function positionShowroomTour() {
  if (!showroomTourActive) return;
  const current = getPageTourSteps()[activeTourStep];
  const overlay = document.getElementById('showroom-tour-overlay');
  const spotlight = document.getElementById('showroom-tour-spotlight');
  const arrow = document.getElementById('showroom-tour-arrow');
  const card = document.getElementById('showroom-tour-card');
  if (!overlay || !spotlight || !arrow || !card || !current?.el) return;

  const box = computeSpotlightRect(current.el, 6);
  applyBoxRect(spotlight, box);
  updateSecondaryTourSpot(overlay, current.extraEl || null, box);

  const cardRect = card.getBoundingClientRect();
  const pos = computeTourCardPlacement(box, cardRect.width || 310, cardRect.height || 165);
  arrow.textContent = pos.arrowChar;
  arrow.style.left = `${pos.arrowLeft}px`;
  arrow.style.top = `${pos.arrowTop}px`;
  card.style.left = `${pos.cardLeft}px`;
  card.style.top = `${pos.cardTop}px`;
}

function updateTourNavigationButtons(ui, stepIdx, totalSteps) {
  const backBtn = document.getElementById('showroom-tour-back');
  const nextBtn = document.getElementById('showroom-tour-next');
  const closeBtn = document.getElementById('showroom-tour-close');
  if (backBtn) {
    if (activeTourIsMobileHint) {
      backBtn.textContent = ui.mobileTourHintStartBtn || 'Start tutorial';
      backBtn.hidden = false;
    } else {
      backBtn.textContent = ui.tourBackBtn || '← Back';
      backBtn.hidden = stepIdx === 0;
    }
  }
  if (nextBtn) {
    nextBtn.textContent =
      stepIdx >= totalSteps - 1 ? ui.tourDoneBtn || 'Got it' : ui.tourNextBtn || 'Next →';
  }
  if (closeBtn) {
    const skipTxt = ui.tourSkipTitle || 'Skip tutorial';
    closeBtn.title = skipTxt;
    closeBtn.setAttribute('aria-label', skipTxt);
  }
}

function renderShowroomTourStep() {
  const ui = t();
  const steps = getPageTourSteps();
  const stepObj = steps[activeTourStep];
  if (!stepObj || !stepObj.el) {
    closeShowroomTour(false);
    return;
  }
  stepObj.el.scrollIntoView({ behavior: 'auto', block: 'center', inline: 'nearest' });

  const stepLabel = document.getElementById('showroom-tour-step');
  const titleEl = document.getElementById('showroom-tour-title');
  const bodyEl = document.getElementById('showroom-tour-body');
  const dotsEl = document.getElementById('showroom-tour-dots');

  if (stepLabel) {
    stepLabel.textContent = activeTourIsMobileHint
      ? ui.mobileTourHintBadge || 'TIP'
      : (ui.tourStepLabel || 'STEP {n} OF {total}')
          .replace('{n}', String(activeTourStep + 1))
          .replace('{total}', String(steps.length));
  }
  if (titleEl) titleEl.textContent = stepObj.title;
  if (bodyEl) bodyEl.textContent = stepObj.body;
  updateTourNavigationButtons(ui, activeTourStep, steps.length);
  if (dotsEl) {
    dotsEl.innerHTML = steps
      .map(
        (_, i) => `<span class="showroom-tour-dot ${i === activeTourStep ? 'active' : ''}"></span>`
      )
      .join('');
  }
  requestAnimationFrame(() => requestAnimationFrame(positionShowroomTour));
  setTimeout(() => {
    if (showroomTourActive) positionShowroomTour();
  }, 120);
}

function closeShowroomTour(markDone = true) {
  clearTimeout(showroomTourTimer);
  const finishedPage = activeTourPage;
  const hadHelpStep = activeTourIncludeHelp;
  const wasMobileHint = activeTourIsMobileHint;
  showroomTourActive = false;
  activeTourPage = null;
  activeTourIncludeHelp = false;
  activeTourIsMobileHint = false;
  const overlay = document.getElementById('showroom-tour-overlay');
  if (overlay) {
    overlay.classList.remove('is-open', 'has-secondary');
    overlay.setAttribute('aria-hidden', 'true');
  }
  if (markDone) {
    try {
      if (wasMobileHint) {
        sessionStorage.setItem(MOBILE_TOUR_HINT_SESSION_KEY, '1');
      } else {
        const doneKey = PAGE_TOUR_DONE_KEYS[finishedPage];
        if (doneKey) localStorage.setItem(doneKey, '1');
        if (hadHelpStep) localStorage.setItem(TOUR_HELP_HINT_SEEN_KEY, '1');
      }
    } catch (_err) {
      /* ignore storage errors */
    }
  }
}

function syncTourHelpButton() {
  const btn = document.getElementById('tour-help-btn');
  const ui = t();
  const page = getActiveTourPage();
  const hasTour = Boolean(page);
  if (showroomTourActive && activeTourPage !== page) {
    closeShowroomTour(false);
  }
  if (!btn) return;
  btn.disabled = !hasTour;
  btn.setAttribute('aria-disabled', String(!hasTour));
  const tip = hasTour
    ? ui.tourHelpOpen || 'Replay page tutorial'
    : ui.tourHelpComingSoon || 'Tutorial coming soon for this view';
  btn.title = tip;
  btn.setAttribute('aria-label', tip);
}

function wireShowroomTourEvents(overlay) {
  if (showroomTourWired) return;
  showroomTourWired = true;
  const closeBtn = document.getElementById('showroom-tour-close');
  const backBtn = document.getElementById('showroom-tour-back');
  const nextBtn = document.getElementById('showroom-tour-next');

  const advanceStep = () => {
    const steps = getPageTourSteps();
    if (activeTourStep >= steps.length - 1) closeShowroomTour(true);
    else {
      activeTourStep += 1;
      renderShowroomTourStep();
    }
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeShowroomTour(true);
    });
  }
  if (backBtn) {
    backBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeTourIsMobileHint) {
        const page = activeTourPage;
        closeShowroomTour(true);
        if (page) openPageTour(page, true);
        return;
      }
      if (activeTourStep > 0) {
        activeTourStep -= 1;
        renderShowroomTourStep();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      advanceStep();
    });
  }
  overlay.addEventListener('click', (e) => {
    if (e.target.closest('#showroom-tour-close, #showroom-tour-back, #showroom-tour-next')) return;
    advanceStep();
  });
  document.addEventListener('keydown', (e) => {
    if (showroomTourActive && e.key === 'Escape') closeShowroomTour(true);
  });
  window.addEventListener('resize', () => {
    if (showroomTourActive) positionShowroomTour();
  });
  window.addEventListener(
    'scroll',
    () => {
      if (showroomTourActive) positionShowroomTour();
    },
    { passive: true }
  );
}

function preparePageTourLaunch(page, force = false) {
  if (!page || getActiveTourPage() !== page) return null;
  const doneKey = PAGE_TOUR_DONE_KEYS[page];
  if (!doneKey) return null;

  if (!force) {
    try {
      if (localStorage.getItem(doneKey) === '1') return null;
    } catch (_err) {
      /* ignore storage errors */
    }
  }

  let includeHelp = false;
  try {
    includeHelp = localStorage.getItem(TOUR_HELP_HINT_SEEN_KEY) !== '1';
  } catch (_err) {
    /* ignore storage errors */
  }

  const steps = getPageTourSteps(page, includeHelp);
  const overlay = document.getElementById('showroom-tour-overlay');
  if (!steps.length || !overlay) return null;

  wireShowroomTourEvents(overlay);
  return { overlay, includeHelp };
}

function openPageTour(page, force = false) {
  activeTourIsMobileHint = false;
  const prep = preparePageTourLaunch(page, force);
  if (!prep) return;
  clearTimeout(showroomTourTimer);
  activeTourPage = page;
  activeTourStep = 0;
  activeTourIncludeHelp = prep.includeHelp;
  activeTourIsMobileHint = false;
  showroomTourActive = true;
  prep.overlay.classList.add('is-open');
  prep.overlay.setAttribute('aria-hidden', 'false');
  renderShowroomTourStep();
}

function maybeStartMobileTourHint(page) {
  if (!page || getActiveTourPage() !== page) return;
  try {
    if (sessionStorage.getItem(MOBILE_TOUR_HINT_SESSION_KEY) === '1') return;
  } catch (_err) {
    return;
  }
  const mobileHelpBtn = document.getElementById('mobile-tour-btn');
  const overlay = document.getElementById('showroom-tour-overlay');
  if (!mobileHelpBtn || mobileHelpBtn.offsetParent === null || !overlay) return;
  clearTimeout(showroomTourTimer);
  showroomTourTimer = setTimeout(() => {
    if (window.innerWidth > 768 || getActiveTourPage() !== page || showroomTourActive) return;
    try {
      if (sessionStorage.getItem(MOBILE_TOUR_HINT_SESSION_KEY) === '1') return;
    } catch (_err) {
      return;
    }
    wireShowroomTourEvents(overlay);
    activeTourPage = page;
    activeTourStep = 0;
    activeTourIncludeHelp = false;
    activeTourIsMobileHint = true;
    showroomTourActive = true;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    renderShowroomTourStep();
  }, 440);
}

function maybeStartPageTour(page) {
  if (window.innerWidth <= 768) {
    maybeStartMobileTourHint(page);
    return;
  }
  const prep = preparePageTourLaunch(page, false);
  if (!prep) return;
  if (showroomTourActive && activeTourPage === page) {
    renderShowroomTourStep();
    return;
  }
  clearTimeout(showroomTourTimer);
  showroomTourTimer = setTimeout(() => {
    openPageTour(page, false);
  }, 440);
}

function openShowroomTour(force = false) {
  openPageTour('showroom', force);
}

function maybeStartShowroomTour() {
  maybeStartPageTour('showroom');
}
