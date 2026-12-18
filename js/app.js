// ============================================================================
// AUTO DUEL — Shell Orchestrator, URL Router, HUD Controls & Boot
// ============================================================================

function setElText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setElAriaLabel(id, text) {
  const el = document.getElementById(id);
  if (el) el.setAttribute('aria-label', text);
}

function applyNavTranslations(ui) {
  const brandSub = document.getElementById('brand-subtitle');
  if (brandSub) {
    brandSub.textContent = isEnthusiastMode()
      ? ui.brandSubtitleEnthusiast || ui.brandSubtitle
      : ui.brandSubtitle;
  }
  const modeSwitcher = document.getElementById('mode-switcher');
  if (modeSwitcher) modeSwitcher.title = ui.modeSwitchTitle || '';
  const modeEvBtn = document.getElementById('mode-everyday-btn');
  const modeEnBtn = document.getElementById('mode-enthusiast-btn');
  if (modeEvBtn) {
    modeEvBtn.textContent = ui.modeEveryday || 'Everyday';
    modeEvBtn.classList.toggle('active', !isEnthusiastMode());
  }
  if (modeEnBtn) {
    modeEnBtn.textContent = ui.modeEnthusiast || 'Enthusiast';
    modeEnBtn.classList.toggle('active', isEnthusiastMode());
  }

  setElText('nav-catalog-label', ui.navShowroom);
  setElText('nav-catalog-count', String(getActiveRoster().length));
  const navShowroomLabel = document.getElementById('nav-showroom-label');
  if (navShowroomLabel) {
    const activeVehicleId = getNavVehicleTargetId();
    const activeVehicleBase = activeVehicleId ? getBaseCarById(activeVehicleId) : null;
    navShowroomLabel.textContent = activeVehicleBase
      ? activeVehicleBase.gridLabel || activeVehicleBase.shortTitle
      : ui.navVehicle;
  }
  setElText('nav-compare-label', ui.navCompare);
  setElText('nav-ranking-label', ui.navRanking);

  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.title = ui.themeToggleTitle;
    themeToggleBtn.setAttribute('aria-label', ui.themeToggleTitle);
  }
  document.querySelectorAll('.lang-btn[data-lang-choice]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang-choice') === currentLang);
  });
}

function applyArenaModalTranslations(ui) {
  setElText('tag-car-1', ui.car1Tag);
  setElText('tag-opponent', ui.opponentTag);
  setElText('expand-label-left', ui.expandFullCar);
  setElText('expand-label-right', ui.expandFullCar);
  ['left', 'right'].forEach((side) => {
    setElText(`duel-indepth-label-${side}`, ui.inspectCardBtn);
    setElAriaLabel(`duel-indepth-${side}`, ui.inspectCardBtn);
    setElText(`swap-car-label-${side}`, ui.swapCarBtn);
    const swapBtnEl = document.getElementById(`swap-car-${side}-btn`);
    if (swapBtnEl) {
      swapBtnEl.title = ui.swapCarTitle;
      swapBtnEl.setAttribute('aria-label', ui.swapCarTitle);
    }
  });
  setElText('nav-compare-hint', ui.compareNeedTwoCars);
  setElText('lightbox-close-btn', ui.closeBtn);
  setElAriaLabel('dossier-nav-prev', ui.ariaPrevDossier);
  setElAriaLabel('dossier-nav-next', ui.ariaNextDossier);
  setElAriaLabel('engine-picker-close-btn', ui.closeBtn);
  setElText('footer-catalog-link', ui.footerCatalog);
  setElText('footer-top10-link', ui.footerTop10);
  setElText('footer-impressum-link', ui.footerImpressum);
  setElText('footer-privacy-link', ui.footerPrivacy);
  setElText('index-classes-btn-label', ui.indexClassesBtn);
  setElText('index-classes-popover-title', ui.indexClassesTitle);
  setElText('weight-menu-btn-label', ui.weightMenuBtn);
  setElText('weight-popover-title', ui.weightPopoverTitle);
  setElText('weight-reset-btn', ui.weightResetBtn);
}

function applyStaticTranslations() {
  const ui = t();
  document.documentElement.lang = currentLang;
  applyNavTranslations(ui);
  applyArenaModalTranslations(ui);

  const catalogSearch = document.getElementById('catalog-search');
  if (catalogSearch) catalogSearch.placeholder = ui.searchPlaceholder;
  setElAriaLabel('catalog-brand-trigger', ui.brandLabel);
  setElText('catalog-sort-label', ui.sortLabel);
  if (typeof renderSearchHelpPopover === 'function') renderSearchHelpPopover();
  if (typeof renderBrandDropdown === 'function') renderBrandDropdown();
  if (typeof renderCatalogFilters === 'function') renderCatalogFilters();
  if (typeof renderSortDropdown === 'function') renderSortDropdown();
  if (typeof renderWeightEqualizer === 'function') renderWeightEqualizer();
  if (typeof syncTourHelpButton === 'function') syncTourHelpButton();
  applyCarRequestTranslations(ui);
  applyMobileWarningTranslations(ui);
  renderHomeLanding();
}

let compareHintTimer = null;
let compareShakeTimer = null;

function hideCompareHint() {
  clearTimeout(compareHintTimer);
  compareHintTimer = null;
  const hint = document.getElementById('nav-compare-hint');
  if (hint) {
    hint.classList.remove('is-visible');
    hint.setAttribute('aria-hidden', 'true');
  }
}

function triggerCompareGuardFeedback() {
  const btn = document.getElementById('nav-compare-btn');
  const hint = document.getElementById('nav-compare-hint');
  if (btn) {
    clearTimeout(compareShakeTimer);
    btn.classList.remove('is-shaking');
    void btn.offsetWidth;
    btn.classList.add('is-shaking');
    compareShakeTimer = setTimeout(() => {
      btn.classList.remove('is-shaking');
    }, 400);
  }
  if (hint) {
    hint.textContent = t().compareNeedTwoCars;
    hint.classList.add('is-visible');
    hint.setAttribute('aria-hidden', 'false');
    clearTimeout(compareHintTimer);
    compareHintTimer = setTimeout(() => {
      hideCompareHint();
    }, 2400);
  }
}

let isRestoringHistory = false;
let lastHistoryKey = '';

function resolveViewName() {
  if (isHomeView) return 'home';
  if (isRankingView) return 'ranking';
  if (isVehicleView) return 'vehicle';
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  return bothSelected && !smashPickerForceOpen ? 'compare' : 'showroom';
}

function getCurrentHistorySnapshot(modal = null) {
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  const view = resolveViewName();
  return {
    autoDuelHistory: true,
    view,
    rankingBoard,
    modal: modal || null,
    vehicleViewCarId,
    vehicleViewEngineId,
    vehicleViewGearboxId,
    selectedLeftId,
    selectedLeftEngineId,
    selectedLeftGearboxId,
    selectedRightId,
    selectedRightEngineId,
    selectedRightGearboxId,
    smashPickerForceOpen: view === 'showroom' && bothSelected
  };
}

function getHistoryStateKey(snap) {
  if (!snap) return '';
  let base = snap.view || 'showroom';
  if (snap.view === 'ranking') base = 'ranking';
  else if (snap.view === 'vehicle') base = `vehicle:${snap.vehicleViewCarId || ''}`;
  else if (snap.view === 'compare')
    base = `compare:${snap.selectedLeftId || ''}+${snap.selectedRightId || ''}`;
  return snap.modal ? `${base}|modal:${snap.modal}` : base;
}

function buildHistoryHash(snap) {
  if (!snap) return '#home';
  if (snap.view === 'home') return '#home';
  if (snap.view === 'ranking') return '#top10';
  if (snap.view === 'vehicle') return `#vehicle/${snap.vehicleViewCarId || ''}`;
  if (snap.view === 'compare')
    return `#compare/${snap.selectedLeftId || ''}+${snap.selectedRightId || ''}`;
  return '#showroom';
}

function syncBrowserHistory() {
  if (isRestoringHistory || !window.history || typeof window.history.pushState !== 'function')
    return;
  const snap = getCurrentHistorySnapshot(null);
  const key = getHistoryStateKey(snap);
  const hash = buildHistoryHash(snap);
  const curState = window.history.state;
  const replacingModal = Boolean(curState && curState.autoDuelHistory && curState.modal);
  try {
    if (!lastHistoryKey || key === lastHistoryKey || replacingModal) {
      window.history.replaceState(snap, '', hash);
    } else {
      window.history.pushState(snap, '', hash);
    }
    lastHistoryKey = key;
  } catch {
    /* ignore restricted history environments */
  }
}

function pushModalHistory(modalName) {
  if (isRestoringHistory || !window.history || typeof window.history.pushState !== 'function')
    return;
  const cur = window.history.state;
  if (cur && cur.autoDuelHistory && cur.modal === modalName) return;
  const snap = getCurrentHistorySnapshot(modalName);
  try {
    window.history.pushState(snap, '', buildHistoryHash(snap));
    lastHistoryKey = getHistoryStateKey(snap);
  } catch {
    /* ignore restricted history environments */
  }
}

function popModalHistory(modalName, skipHistory = false) {
  if (skipHistory === true || isRestoringHistory || !window.history) return;
  const cur = window.history.state;
  if (cur && cur.autoDuelHistory && cur.modal === modalName) {
    try {
      window.history.back();
    } catch {
      /* ignore restricted history environments */
    }
  }
}

function applyRestoredViewFlags(st) {
  isHomeView = st.view === 'home';
  isRankingView = st.view === 'ranking';
  isVehicleView = st.view === 'vehicle';
  if (isRankingView && st.rankingBoard) rankingBoard = st.rankingBoard;
  const isCompare = st.view === 'compare' && Boolean(selectedLeftId && selectedRightId);
  smashPickerForceOpen =
    !isHomeView &&
    !isRankingView &&
    !isVehicleView &&
    !isCompare &&
    Boolean(selectedLeftId && selectedRightId);
}

function restoreHistoryState(event) {
  isRestoringHistory = true;
  try {
    const st = event && event.state;
    if (!st || !st.autoDuelHistory) {
      closeAllMenusAndModals(true);
      return;
    }

    const currentBaseKey = getHistoryStateKey(getCurrentHistorySnapshot(null));
    const targetKey = getHistoryStateKey(st);
    closeAllMenusAndModals(true);

    if (!st.modal && targetKey === currentBaseKey) {
      lastHistoryKey = targetKey;
      return;
    }

    cancelDuelTransition();
    selectedLeftId = normalizeCarId(st.selectedLeftId) || null;
    selectedLeftEngineId = st.selectedLeftEngineId || null;
    selectedLeftGearboxId = st.selectedLeftGearboxId || null;
    selectedRightId = normalizeCarId(st.selectedRightId) || null;
    selectedRightEngineId = st.selectedRightEngineId || null;
    selectedRightGearboxId = st.selectedRightGearboxId || null;
    vehicleViewCarId = normalizeCarId(st.vehicleViewCarId) || null;
    vehicleViewEngineId = st.vehicleViewEngineId || null;
    vehicleViewGearboxId = st.vehicleViewGearboxId || null;

    applyRestoredViewFlags(st);
    smashDuelPickMode = false;
    lastHistoryKey = getHistoryStateKey(getCurrentHistorySnapshot(null));
    updateArena();
  } finally {
    isRestoringHistory = false;
  }
}

function getNavVehicleTargetId() {
  return vehicleViewCarId || selectedLeftId || selectedRightId || null;
}

function openRankingView() {
  cancelDuelTransition();
  closeAllMenusAndModals(true);
  isHomeView = false;
  isVehicleView = false;
  isRankingView = true;
  smashDuelPickMode = false;
  updateArena();
}

function getArenaViewFlags() {
  const bothSelected = Boolean(selectedLeftId && selectedRightId);
  const showHome = Boolean(isHomeView);
  const showRanking = !showHome && Boolean(isRankingView);
  const showVehicle = !showHome && !showRanking && Boolean(isVehicleView);
  const showSmashGrid =
    !showHome && !showRanking && !showVehicle && (!bothSelected || smashPickerForceOpen);
  const showDuel =
    !showHome && !showRanking && !showVehicle && bothSelected && !smashPickerForceOpen;
  return { bothSelected, showHome, showRanking, showVehicle, showSmashGrid, showDuel };
}

function syncTopNavState() {
  const { bothSelected, showRanking, showVehicle, showSmashGrid, showDuel } = getArenaViewFlags();
  const navCatalog = document.getElementById('nav-catalog-btn');
  const navShowroom = document.getElementById('nav-showroom-btn');
  const navShowroomLabel = document.getElementById('nav-showroom-label');
  const navCompare = document.getElementById('nav-compare-btn');
  const navCompareDot = document.getElementById('nav-compare-dot');
  const navRanking = document.getElementById('nav-ranking-btn');

  const activeVehicleId = getNavVehicleTargetId();
  const activeVehicleBase = activeVehicleId ? getBaseCarById(activeVehicleId) : null;

  if (navCatalog) navCatalog.classList.toggle('active', showSmashGrid);
  if (navShowroom) {
    navShowroom.disabled = !activeVehicleBase;
    navShowroom.classList.toggle('active', showVehicle);
  }
  if (navShowroomLabel) {
    navShowroomLabel.textContent = activeVehicleBase
      ? activeVehicleBase.gridLabel || activeVehicleBase.shortTitle
      : t().navVehicle;
  }
  if (navCompare) {
    navCompare.disabled = false;
    navCompare.classList.toggle('active', showDuel);
    navCompare.classList.toggle('is-locked', !bothSelected);
  }
  if (navCompareDot) navCompareDot.hidden = !bothSelected;
  if (navRanking) navRanking.classList.toggle('active', showRanking);
  if (bothSelected) hideCompareHint();
}

function toggleStageVisibility(id, visible) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('is-hidden', !visible);
  el.setAttribute('aria-hidden', String(!visible));
}

function syncArenaStageClasses(flags, pendingCompareLoad) {
  const duelStage = document.querySelector('.duel-stage');
  const versusArena = document.getElementById('versus-arena');
  const hideStats =
    flags.showHome ||
    flags.showRanking ||
    flags.showVehicle ||
    flags.showSmashGrid ||
    pendingCompareLoad;

  document.body.classList.toggle('is-home-view', flags.showHome);
  if (duelStage) {
    duelStage.classList.toggle('no-left-car', hideStats || !selectedLeftId);
    duelStage.classList.toggle('no-right-car', hideStats || !selectedRightId);
  }
  if (versusArena) {
    versusArena.classList.toggle('awaiting-selection', hideStats);
    versusArena.classList.toggle(
      'has-left-car',
      !flags.showHome && !flags.showVehicle && Boolean(selectedLeftId)
    );
    versusArena.classList.toggle(
      'has-right-car',
      !flags.showHome && !flags.showVehicle && Boolean(selectedRightId)
    );
  }
  toggleStageVisibility('home-landing-stage', flags.showHome);
  toggleStageVisibility('smash-picker-stage', flags.showSmashGrid);
  toggleStageVisibility('ranking-stage', flags.showRanking);
  toggleStageVisibility('vehicle-stage', flags.showVehicle);
}

function renderActiveDuelMatchup() {
  const stageL = isEnthusiastMode() ? selectedLeftStageId : null;
  const stageR = isEnthusiastMode() ? selectedRightStageId : null;
  const leftCar = getCarById(selectedLeftId, selectedLeftEngineId, selectedLeftGearboxId, stageL);
  const rightCar = getCarById(
    selectedRightId,
    selectedRightEngineId,
    selectedRightGearboxId,
    stageR
  );

  updateStatColumnsOnly();

  const imgLeft = document.getElementById('img-left');
  const imgRight = document.getElementById('img-right');
  imgLeft.src = leftCar.image;
  imgLeft.alt = leftCar.fullName;
  imgLeft.classList.toggle('mirrored-car', (leftCar.imageFacing || 'right') === 'left');
  imgRight.src = rightCar.image;
  imgRight.alt = rightCar.fullName;
  imgRight.classList.toggle('mirrored-car', (rightCar.imageFacing || 'right') === 'right');

  document.getElementById('watermark-left').textContent = `#${leftCar.number}`;
  document.getElementById('watermark-right').textContent = `#${rightCar.number}`;

  renderEngineSelector('left', leftCar);
  renderEngineSelector('right', rightCar);
  renderGearboxSelector('left', leftCar);
  renderGearboxSelector('right', rightCar);
  renderStageSelector('left', leftCar);
  renderStageSelector('right', rightCar);

  renderCarTraitsTray(leftCar, 'traits-left');
  renderCarTraitsTray(rightCar, 'traits-right');
  syncCarViewportAlignment();

  if (smashAlignmentTimer) clearTimeout(smashAlignmentTimer);
  smashAlignmentTimer = setTimeout(() => syncCarViewportAlignment(), 430);
  if (typeof maybeStartPageTour === 'function') maybeStartPageTour('duel');
}

function updateArena() {
  if (typeof syncTourHelpButton === 'function') syncTourHelpButton();
  const flags = getArenaViewFlags();
  const pendingVehicleLoad = flags.showVehicle && needsVehicleHydration(vehicleViewCarId);
  const pendingCompareLoad =
    flags.showDuel &&
    (needsVehicleHydration(selectedLeftId) || needsVehicleHydration(selectedRightId));

  syncArenaStageClasses(flags, pendingCompareLoad);
  applyStaticTranslations();
  syncTopNavState();
  syncBrowserHistory();
  renderSmashPicker();

  const statsCenter = document.getElementById('stats-center');
  if (flags.showRanking) {
    if (statsCenter) statsCenter.innerHTML = '';
    bindTop10RankingEvents();
    const pendingAll = getActiveRoster().some((c) => !isVehicleHydrated(c.id));
    if (pendingAll) {
      renderTop10RankingLoading();
      ensureAllVehiclesLoaded().then(() => {
        if (isRankingView && !isHomeView) renderTop10Ranking();
      });
    } else {
      renderTop10Ranking();
    }
    return;
  }
  if (flags.showVehicle) {
    if (statsCenter) statsCenter.innerHTML = '';
    if (pendingVehicleLoad) {
      ensureVehiclesLoaded([vehicleViewCarId]).then(() => updateArena());
      return;
    }
    renderVehicleView();
    return;
  }
  if (!flags.showDuel) {
    if (statsCenter) statsCenter.innerHTML = '';
    return;
  }
  if (pendingCompareLoad) {
    ensureVehiclesLoaded([selectedLeftId, selectedRightId]).then(() => updateArena());
    return;
  }
  renderActiveDuelMatchup();
}

function initTopNav() {
  const navCatalog = document.getElementById('nav-catalog-btn');
  const navShowroom = document.getElementById('nav-showroom-btn');
  const navCompare = document.getElementById('nav-compare-btn');
  const navRanking = document.getElementById('nav-ranking-btn');
  const compareWrap = document.getElementById('nav-compare-wrap');
  const vehicleBackBtn = document.getElementById('vehicle-back-btn');

  const openShowroom = () => {
    cancelDuelTransition();
    closeAllMenusAndModals(true);
    isHomeView = false;
    isRankingView = false;
    isVehicleView = false;
    smashPickerForceOpen = true;
    smashDuelPickMode = false;
    updateArena();
  };

  if (navCatalog) navCatalog.addEventListener('click', openShowroom);
  if (vehicleBackBtn) vehicleBackBtn.addEventListener('click', openShowroom);
  if (navShowroom) {
    navShowroom.addEventListener('click', () => {
      const targetId = getNavVehicleTargetId();
      if (targetId) openVehicleView(targetId);
    });
  }
  if (navCompare) {
    navCompare.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!(selectedLeftId && selectedRightId)) {
        triggerCompareGuardFeedback();
        return;
      }
      hideCompareHint();
      cancelDuelTransition();
      closeAllMenusAndModals(true);
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = false;
      smashDuelPickMode = false;
      updateArena();
    });
  }
  if (navRanking) navRanking.addEventListener('click', () => openRankingView());
  if (compareWrap) {
    document.addEventListener('click', (e) => {
      if (!compareWrap.contains(e.target)) hideCompareHint();
    });
  }
}

function closeAllMenusAndModals(skipHistory = false) {
  closeCarLightbox(skipHistory);
  closeStatDossier(skipHistory);
  closeEnginePickerModal(skipHistory);
  closeCarRequestModal(skipHistory);
  closeSearchHelpPopover();
  hideCompareHint();
  document
    .querySelectorAll('.price-info-anchor.is-open')
    .forEach((el) => el.classList.remove('is-open'));
  [
    ['catalog-brand-dropdown', 'catalog-brand-trigger'],
    ['catalog-sort-dropdown', 'catalog-sort-trigger'],
    ['vehicle-car-jump-wrap', 'vehicle-car-jump-trigger'],
    ['vehicle-engine-dropdown', 'vehicle-engine-trigger'],
    ['vehicle-gearbox-dropdown', 'vehicle-gearbox-trigger']
  ].forEach(([wrapId, trigId]) => closeDropdownPair(wrapId, trigId));
  [
    ['engine-btn-left', 'engine-dropdown-left'],
    ['engine-btn-right', 'engine-dropdown-right'],
    ['gearbox-btn-left', 'gearbox-dropdown-left'],
    ['gearbox-btn-right', 'gearbox-dropdown-right'],
    ['class-menu-toggle-btn', 'class-menu-popover'],
    ['weight-menu-toggle-btn', 'weight-menu-popover']
  ].forEach(([btnId, menuId]) => {
    const btn = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    if (btn && menu) setPopupOpen(btn, menu, false);
  });
}

function initGarageDoorIntro(onComplete) {
  const door = document.getElementById('garage-door-intro');
  if (!door || door.classList.contains('is-complete')) {
    if (typeof onComplete === 'function') onComplete();
    return;
  }
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    door.classList.add('is-complete');
    if (typeof onComplete === 'function') onComplete();
    return;
  }
  let finished = false;
  const finishDoor = () => {
    if (finished) return;
    finished = true;
    door.classList.add('is-complete');
    if (typeof onComplete === 'function') onComplete();
  };
  requestAnimationFrame(() => {
    door.classList.add('is-charging');
    setTimeout(() => door.classList.add('is-opening'), 680);
  });
  const leftPanel = door.querySelector('.door-panel-left');
  if (leftPanel) {
    leftPanel.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'transform') finishDoor();
    });
  }
  setTimeout(finishDoor, 2900);
}

function handleDossierKeyNav(e) {
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    stepStatDossier(-1);
    return true;
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    stepStatDossier(1);
    return true;
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    if (activeDossierSide !== 'vehicle' && activeDossierStatKey && activeDossierSide !== 'left') {
      openStatDossier(activeDossierStatKey, 'left');
    }
    return true;
  }
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    if (activeDossierSide !== 'vehicle' && activeDossierStatKey && activeDossierSide !== 'right') {
      openStatDossier(activeDossierStatKey, 'right');
    }
    return true;
  }
  return false;
}

function isElementOpen(id) {
  const el = document.getElementById(id);
  return Boolean(el && el.classList.contains('open'));
}

function handleGlobalKeydown(e) {
  const arrowDelta = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
  if (isElementOpen('car-lightbox') && arrowDelta) {
    e.preventDefault();
    stepLightbox(arrowDelta);
    return;
  }
  const dossierModal = document.getElementById('stat-dossier-modal');
  if (isElementOpen('stat-dossier-modal') && !dossierModal.classList.contains('buyer-fit-mode')) {
    if (handleDossierKeyNav(e)) return;
  }
  const isInput = e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName);
  const anyModalOpen = [
    'stat-dossier-modal',
    'engine-picker-modal',
    'car-request-modal',
    'mobile-warning-modal'
  ].some(isElementOpen);
  if (isVehicleView && !isInput && !anyModalOpen && arrowDelta) {
    e.preventDefault();
    stepVehicleAngle(arrowDelta);
    return;
  }
  if (e.key === 'Escape') {
    if (isElementOpen('mobile-warning-modal')) {
      dismissMobileWarningModal(true);
      return;
    }
    closeAllMenusAndModals();
  }
}

function bindHomeAndBrandHandlers() {
  const homeStartBtn = document.getElementById('home-start-btn');
  if (homeStartBtn) {
    homeStartBtn.addEventListener('click', () => {
      isHomeView = false;
      isRankingView = false;
      isVehicleView = false;
      smashPickerForceOpen = false;
      smashDuelPickMode = false;
      updateArena();
    });
  }
  const tourHelpBtn = document.getElementById('tour-help-btn');
  if (tourHelpBtn) {
    tourHelpBtn.addEventListener('click', () => {
      if (tourHelpBtn.disabled) return;
      if (typeof openPageTour === 'function' && typeof getActiveTourPage === 'function') {
        openPageTour(getActiveTourPage(), true);
      } else if (typeof openShowroomTour === 'function') {
        openShowroomTour(true);
      }
    });
  }
  const homeOpenRankingBtn = document.getElementById('home-open-ranking-btn');
  if (homeOpenRankingBtn) homeOpenRankingBtn.addEventListener('click', () => openRankingView());
  const homeOpenEnthusiastBtn = document.getElementById('home-open-enthusiast-btn');
  if (homeOpenEnthusiastBtn && homeOpenEnthusiastBtn.getAttribute('aria-disabled') !== 'true') {
    homeOpenEnthusiastBtn.addEventListener('click', () =>
      switchAppMode('enthusiast', { enterShowroom: true })
    );
  }
  document.querySelectorAll('.mode-switch-btn[data-mode-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
      switchAppMode(btn.getAttribute('data-mode-choice') || 'everyday');
    });
  });

  const brandHomeBtn = document.getElementById('hud-brand-home-btn');
  if (!brandHomeBtn) return;
  const goHome = () => {
    if (isHomeView) return;
    cancelDuelTransition();
    isHomeView = true;
    isRankingView = false;
    isVehicleView = false;
    selectedLeftId = null;
    selectedRightId = null;
    selectedLeftEngineId = null;
    selectedRightEngineId = null;
    selectedLeftGearboxId = null;
    selectedRightGearboxId = null;
    smashPickerForceOpen = false;
    smashDuelPickMode = false;
    activeRosterTarget = 'p1';
    const smashStage = document.getElementById('smash-picker-stage');
    if (smashStage) smashStage.scrollTop = 0;
    closeAllMenusAndModals(true);
    updateArena();
  };
  brandHomeBtn.addEventListener('click', goHome);
  brandHomeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goHome();
    }
  });
}

function bindModalAndLightboxEvents() {
  document.addEventListener('click', (e) => {
    const weightsCta = e.target.closest('[data-open-weights-cta]');
    if (weightsCta) {
      e.stopPropagation();
      const wBtn = document.getElementById('weight-menu-toggle-btn');
      if (wBtn) wBtn.click();
      return;
    }
    if (!e.target.closest('.price-info-anchor')) {
      document
        .querySelectorAll('.price-info-anchor.is-open')
        .forEach((el) => el.classList.remove('is-open'));
    }
    [
      ['vehicle-car-jump-wrap', 'vehicle-car-jump-trigger'],
      ['vehicle-engine-dropdown', 'vehicle-engine-trigger'],
      ['vehicle-gearbox-dropdown', 'vehicle-gearbox-trigger']
    ].forEach(([wrapId, trigId]) => {
      const w = document.getElementById(wrapId);
      if (w && !w.contains(e.target)) closeDropdownPair(wrapId, trigId);
    });
  });

  document.querySelectorAll('.car-image-wrapper').forEach((wrapper) => {
    wrapper.addEventListener('click', (e) => {
      if (!e.target.closest('.duel-indepth-pill'))
        openCarLightbox(wrapper.getAttribute('data-side'));
    });
  });
  document.querySelectorAll('[data-indepth-side]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const side = btn.getAttribute('data-indepth-side');
      if (side === 'left' && selectedLeftId)
        openVehicleView(selectedLeftId, selectedLeftEngineId, selectedLeftGearboxId);
      else if (side === 'right' && selectedRightId)
        openVehicleView(selectedRightId, selectedRightEngineId, selectedRightGearboxId);
    });
  });

  document.getElementById('lightbox-close-btn').addEventListener('click', () => closeCarLightbox());
  document.getElementById('lightbox-backdrop').addEventListener('click', () => closeCarLightbox());
  document.getElementById('lightbox-prev-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(-1);
  });
  document.getElementById('lightbox-next-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(1);
  });

  const dossierCloseBtn = document.getElementById('dossier-close-btn');
  const dossierBackdrop = document.getElementById('stat-dossier-backdrop');
  if (dossierCloseBtn) dossierCloseBtn.addEventListener('click', () => closeStatDossier());
  if (dossierBackdrop) dossierBackdrop.addEventListener('click', () => closeStatDossier());
  const engPickerCloseBtn = document.getElementById('engine-picker-close-btn');
  const engPickerBackdrop = document.getElementById('engine-picker-backdrop');
  if (engPickerCloseBtn)
    engPickerCloseBtn.addEventListener('click', () => closeEnginePickerModal());
  if (engPickerBackdrop)
    engPickerBackdrop.addEventListener('click', () => closeEnginePickerModal());

  const dossierPrevBtn = document.getElementById('dossier-nav-prev');
  const dossierNextBtn = document.getElementById('dossier-nav-next');
  if (dossierPrevBtn) {
    dossierPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepStatDossier(-1);
    });
  }
  if (dossierNextBtn) {
    dossierNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepStatDossier(1);
    });
  }
}

let mobileWarningBarClosed = false;

function isMobileOrTabletVisitor() {
  if (window.innerWidth <= 1024) return true;
  if (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches)
    return true;
  const ua = navigator.userAgent || '';
  if (/Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Tablet|Mobile/i.test(ua)) return true;
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
}

function applyMobileWarningTranslations(ui) {
  setElText('mobile-warning-badge', ui.mobileWarnBadge);
  setElText('mobile-warning-title', ui.mobileWarnTitle);
  setElText('mobile-warning-text', ui.mobileWarnBody);
  setElText('mobile-warning-cta-btn', ui.mobileWarnCta);
  setElText('mobile-warning-bar-text', ui.mobileWarnBar);
  setElAriaLabel('mobile-warning-close-btn', ui.mobileWarnClose);
  setElAriaLabel('mobile-warning-bar-close-btn', ui.mobileWarnClose);
}

function openMobileWarningModal() {
  const modal = document.getElementById('mobile-warning-modal');
  const bar = document.getElementById('mobile-warning-bar');
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  if (bar) bar.hidden = true;
}

function dismissMobileWarningModal(showBar = true) {
  const modal = document.getElementById('mobile-warning-modal');
  if (!modal || !modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  const bar = document.getElementById('mobile-warning-bar');
  if (showBar && bar && !mobileWarningBarClosed) bar.hidden = false;
}

function initMobileWarning() {
  const ctaBtn = document.getElementById('mobile-warning-cta-btn');
  const closeBtn = document.getElementById('mobile-warning-close-btn');
  const backdrop = document.getElementById('mobile-warning-backdrop');
  const barCloseBtn = document.getElementById('mobile-warning-bar-close-btn');

  if (ctaBtn) ctaBtn.addEventListener('click', () => dismissMobileWarningModal(true));
  if (closeBtn) closeBtn.addEventListener('click', () => dismissMobileWarningModal(true));
  if (backdrop) backdrop.addEventListener('click', () => dismissMobileWarningModal(true));
  if (barCloseBtn) {
    barCloseBtn.addEventListener('click', () => {
      mobileWarningBarClosed = true;
      const bar = document.getElementById('mobile-warning-bar');
      if (bar) bar.hidden = true;
    });
  }
}

function resolveHashCar(rawId) {
  try {
    return getBaseCarById(normalizeCarId(decodeURIComponent(String(rawId || '').trim())));
  } catch {
    return null;
  }
}

function dismissIntroImmediately() {
  const door = document.getElementById('garage-door-intro');
  if (door) door.classList.add('is-complete');
}

function applyHashEntityRoute(rawHash) {
  if (rawHash.startsWith('vehicle/')) {
    const base = resolveHashCar(rawHash.slice(8));
    if (!base) return false;
    ensureVehiclesLoaded([base.id]);
    syncVehicleSelectionState(base, null, null);
    isHomeView = isRankingView = smashPickerForceOpen = false;
    isVehicleView = true;
    return true;
  }
  if (rawHash.startsWith('duel/')) {
    const base = resolveHashCar(rawHash.slice(5));
    if (!base) return false;
    ensureVehiclesLoaded([base.id]);
    selectedLeftId = base.id;
    selectedLeftEngineId = base.defaultEngineId || null;
    selectedLeftGearboxId = null;
    isHomeView = isVehicleView = isRankingView = false;
    smashPickerForceOpen = true;
    return true;
  }
  if (rawHash.startsWith('compare/')) {
    const [rawA, rawB] = rawHash.slice(8).split('+');
    const c1 = resolveHashCar(rawA);
    const c2 = resolveHashCar(rawB);
    if (!c1 || !c2 || c1.id === c2.id) return false;
    ensureVehiclesLoaded([c1.id, c2.id]);
    selectedLeftId = c1.id;
    selectedLeftEngineId = c1.defaultEngineId || null;
    selectedRightId = c2.id;
    selectedRightEngineId = c2.defaultEngineId || null;
    selectedLeftGearboxId = selectedRightGearboxId = null;
    isHomeView = isVehicleView = isRankingView = smashPickerForceOpen = false;
    return true;
  }
  return false;
}

function applyInitialHashRoute() {
  const rawHash = String(window.location.hash || '')
    .replace(/^#/, '')
    .trim();
  if (!rawHash || rawHash === 'home') return;
  let matched = false;
  if (rawHash === 'showroom') {
    isHomeView = false;
    smashPickerForceOpen = matched = true;
  } else if (rawHash === 'top10') {
    isHomeView = false;
    isRankingView = matched = true;
  } else {
    matched = applyHashEntityRoute(rawHash);
  }
  if (matched) dismissIntroImmediately();
}

function initAutoDuel() {
  initMobileWarning();
  applyInitialHashRoute();
  initGarageDoorIntro(() => {
    if (isMobileOrTabletVisitor()) openMobileWarningModal();
  });
  initTopNav();
  initCatalogControls();
  initHudUtilityMenus();
  initEngineSelectorMenus();
  initClassIndexMenu();
  initWeightEqualizerMenu();
  bindHomeAndBrandHandlers();
  bindModalAndLightboxEvents();

  document.addEventListener('keydown', handleGlobalKeydown);
  window.addEventListener('resize', syncCarViewportAlignment);
  window.addEventListener('popstate', restoreHistoryState);

  initSpecHoverTooltip();
  initHomeDevBanner();
  initCarRequestModal();
  try {
    const modeParam = new URLSearchParams(window.location.search).get('mode');
    if (modeParam === 'enthusiast') {
      currentMode = 'enthusiast';
      restoreModeSnapshot('enthusiast');
      applyModeBodyClass();
      isHomeView = false;
      smashPickerForceOpen = true;
    }
  } catch {
    /* ignore URL parsing errors */
  }
  updateArena();
}

document.addEventListener('DOMContentLoaded', initAutoDuel);
