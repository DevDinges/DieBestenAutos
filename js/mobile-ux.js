// ============================================================================
// AUTO DUEL — Mobile & Tablet Shell, Duel Dock, Bottom Sheets & Touch Gestures
// ============================================================================

let mobileTraitsExpanded = true;
let mobileTraitsActiveSide = 'left';
let mobileCompareToastTimer = null;
let mobileSheetObserver = null;
let mobileDuelScrollBound = false;
let mobileDossierSwipeBound = false;
let mobileLastViewKey = null;
let mobilePreviousBrowseView = 'catalog';

const MOBILE_SHEET_SELECTORS = [
  '#mobile-utility-sheet.open',
  '#weight-menu-popover.open',
  '#class-menu-popover.open',
  '.engine-dropdown-menu.open',
  '.vehicle-telemetry-rail .engine-custom-wrap.open',
  '#vehicle-car-jump-wrap.open',
  '.ranking-budget-wrap.open',
  '#catalog-search-help-popover.open',
  '.fused-price-anchor.is-open'
];

const MOBILE_CLOSE_SHEET_TARGETS = [
  '.engine-dropdown-menu.open',
  '.vehicle-telemetry-rail .engine-custom-wrap.open .engine-custom-menu',
  '#vehicle-car-jump-wrap.open .sort-custom-menu',
  '.ranking-budget-wrap.open .ranking-budget-menu',
  '#catalog-search-help-popover.open'
];

function applyMobileStaticTranslations(ui) {
  const map = {
    'mobile-menu-btn-label': ui.mobileMenuBtn,
    'mobile-utility-title': ui.mobileMenuTitle,
    'mobile-lang-label': ui.mobileLangLabel,
    'mobile-theme-label': ui.mobileThemeLabel,
    'mobile-theme-state-label': currentTheme === 'light' ? ui.mobileThemeLight : ui.mobileThemeDark,
    'mobile-menu-classes-label': ui.indexClassesTitle,
    'mobile-menu-request-label': ui.carRequestBtn,
    'mobile-legal-catalog': ui.footerCatalog,
    'mobile-legal-top10': ui.footerTop10,
    'mobile-legal-impressum': ui.footerImpressum,
    'mobile-legal-privacy': ui.footerPrivacy,
    'mobile-nav-catalog-label': ui.navShowroom,
    'mobile-nav-compare-label': ui.navCompare,
    'mobile-nav-ranking-label': ui.navRanking,
    'catalog-mobile-filter-label': ui.mobileFilterBtn,
    'dossier-mobile-prev-label': ui.mobileDossierPrev,
    'dossier-mobile-next-label': ui.mobileDossierNext,
    'mobile-catalog-top-label': ui.mobileScrollTop
  };
  Object.entries(map).forEach(([id, text]) => {
    const el = document.getElementById(id);
    if (el && text != null) el.textContent = text;
  });
  const countEl = document.getElementById('mobile-nav-catalog-count');
  if (countEl) countEl.textContent = String(getActiveRoster().length);
  const backBtn = document.getElementById('mobile-back-btn');
  if (backBtn) backBtn.setAttribute('aria-label', ui.mobileBackBtn || 'Back');
  const tourBtn = document.getElementById('mobile-tour-btn');
  const hasTour = typeof getActiveTourPage === 'function' && Boolean(getActiveTourPage());
  if (tourBtn) {
    tourBtn.disabled = !hasTour;
    tourBtn.setAttribute('aria-label', ui.mobileTourBtn || 'Start Page Tutorial');
  }
  const reqBtn = document.getElementById('mobile-catalog-request-btn');
  if (reqBtn) reqBtn.setAttribute('aria-label', ui.carRequestBtn || 'Request Car');
}

function showMobileCompareToast(message) {
  const toast = document.getElementById('mobile-compare-toast');
  if (!toast || !message) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add('is-visible');
  clearTimeout(mobileCompareToastTimer);
  mobileCompareToastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    toast.hidden = true;
  }, 2400);
}

function ensureMobileSheetCloseButtons() {
  if (window.innerWidth > 1080) return;
  const label = t().mobileCloseSheet || 'Close';
  MOBILE_CLOSE_SHEET_TARGETS.forEach((sel) => {
    document.querySelectorAll(sel).forEach((sheetEl) => {
      if (sheetEl.querySelector(':scope > .mobile-sheet-close-btn')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mobile-sheet-close-btn';
      btn.setAttribute('aria-label', label);
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllMenusAndModals();
      });
      sheetEl.prepend(btn);
    });
  });
}

function syncMobileSheetBackdrop() {
  const backdrop = document.getElementById('mobile-sheet-backdrop');
  if (!backdrop) return;
  const w = window.innerWidth;
  const hasTabletSheet =
    w <= 1080 &&
    Boolean(document.querySelector('#mobile-utility-sheet.open, #class-menu-popover.open'));
  const hasPhoneSheet =
    w <= 768 && MOBILE_SHEET_SELECTORS.some((sel) => document.querySelector(sel));
  const hasOpenSheet = hasTabletSheet || hasPhoneSheet;
  backdrop.classList.toggle('is-open', hasOpenSheet);
  backdrop.setAttribute('aria-hidden', String(!hasOpenSheet));
  if (hasOpenSheet) ensureMobileSheetCloseButtons();
}

function openMobileUtilitySheet() {
  closeAllMenusAndModals(true);
  const sheet = document.getElementById('mobile-utility-sheet');
  const trigger = document.getElementById('mobile-menu-btn');
  if (!sheet) return;
  applyMobileStaticTranslations(t());
  sheet.classList.add('open');
  sheet.setAttribute('aria-hidden', 'false');
  if (trigger) trigger.setAttribute('aria-expanded', 'true');
  syncMobileSheetBackdrop();
  pushModalHistory('mobile-menu');
}

function closeMobileUtilitySheet(skipHistory = false) {
  const sheet = document.getElementById('mobile-utility-sheet');
  const trigger = document.getElementById('mobile-menu-btn');
  if (!sheet) return;
  const wasOpen = sheet.classList.contains('open');
  sheet.classList.remove('open');
  sheet.setAttribute('aria-hidden', 'true');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
  syncMobileSheetBackdrop();
  if (wasOpen) popModalHistory('mobile-menu', skipHistory);
}

function closeMobileSheetsAndMenus(skipHistory = false) {
  closeMobileUtilitySheet(skipHistory);
  syncMobileSheetBackdrop();
}

function syncMobileFilterBadge() {
  const badge = document.getElementById('catalog-mobile-filter-badge');
  if (!badge) return;
  let count = 0;
  if (typeof catalogBrand !== 'undefined' && catalogBrand && catalogBrand !== 'all') count++;
  if (typeof catalogOrigin !== 'undefined' && catalogOrigin && catalogOrigin !== 'all') count++;
  if (typeof catalogFilter !== 'undefined' && catalogFilter && catalogFilter.size > 0) count++;
  if (typeof catalogSort !== 'undefined' && catalogSort && catalogSort !== 'popularity') count++;
  badge.hidden = count === 0;
  badge.textContent = String(count);
}

function getMobileDockCarLabel(id) {
  const base = id ? getBaseCarById(id) : null;
  if (!base) return '';
  return base.gridLabel || base.shortTitle || '';
}

function buildMobileDockHtml(ui, showCancel) {
  const leftLabel = getMobileDockCarLabel(selectedLeftId);
  const rightLabel = getMobileDockCarLabel(selectedRightId);
  const bothReady = Boolean(selectedLeftId && selectedRightId);
  const c1Chip = selectedLeftId
    ? `<span class="mobile-dock-chip is-c1"><span class="mini-p-badge p1-badge">C1</span><span class="mobile-dock-name">${leftLabel}</span><button type="button" class="mobile-dock-clear" data-dock-clear="p1" aria-label="${escapeHtmlAttr(ui.closeBtn)}">✕</button></span>`
    : `<span class="mobile-dock-prompt is-c1">${ui.mobileDockPickC1}</span>`;
  const c2Chip = selectedRightId
    ? `<span class="mobile-dock-chip is-c2"><span class="mini-p-badge p2-badge">C2</span><span class="mobile-dock-name">${rightLabel}</span><button type="button" class="mobile-dock-clear" data-dock-clear="p2" aria-label="${escapeHtmlAttr(ui.closeBtn)}">✕</button></span>`
    : `<span class="mobile-dock-prompt is-c2">${ui.mobileDockPickC2}</span>`;
  const actionBtn = bothReady
    ? `<button type="button" class="mobile-dock-cta" id="mobile-dock-launch-btn">⚔ ${ui.mobileDockStartDuel}</button>`
    : showCancel
      ? `<button type="button" class="mobile-dock-cancel" id="mobile-dock-cancel-btn">${ui.carRequestCancel || 'Abbrechen'}</button>`
      : '';
  return `<div class="mobile-dock-chips">${c1Chip}${c2Chip}</div>${actionBtn}`;
}

function bindMobileDuelDockEvents(dock) {
  dock.querySelectorAll('[data-dock-clear]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const slot = btn.getAttribute('data-dock-clear');
      if (slot === 'p1') {
        selectedLeftId = null;
        selectedLeftEngineId = null;
        selectedLeftGearboxId = null;
      } else {
        selectedRightId = null;
        selectedRightEngineId = null;
        selectedRightGearboxId = null;
      }
      smashDuelPickMode = false;
      updateArena();
    });
  });
  const launchBtn = document.getElementById('mobile-dock-launch-btn');
  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      document.getElementById('nav-compare-btn')?.click();
    });
  }
  const cancelBtn = document.getElementById('mobile-dock-cancel-btn');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      smashDuelPickMode = false;
      updateArena();
    });
  }
}

function syncMobileDuelDock(flags, ui) {
  const dock = document.getElementById('mobile-duel-dock');
  if (!dock) return;
  const inBrowseView = Boolean(flags.showSmashGrid || flags.showRanking);
  const hasPick = Boolean(selectedLeftId || selectedRightId || smashDuelPickMode);
  const shouldShow = inBrowseView && hasPick;
  dock.hidden = !shouldShow;
  document.body.classList.toggle('has-mobile-duel-dock', shouldShow);
  if (!shouldShow) {
    dock.innerHTML = '';
    return;
  }
  dock.innerHTML = buildMobileDockHtml(ui, Boolean(smashDuelPickMode));
  bindMobileDuelDockEvents(dock);
}

function getMobileCurrentViewKey(flags) {
  if (flags.showVehicle) return 'vehicle';
  if (flags.showDuel) return 'duel';
  if (flags.showRanking) return 'ranking';
  if (flags.showSmashGrid) return 'catalog';
  return 'home';
}

function syncMobileTopbarHeightVar() {
  if (window.innerWidth > 1080) {
    document.documentElement.style.removeProperty('--mobile-topbar-h');
    return;
  }
  const topbar = document.getElementById('topbar');
  if (!topbar) return;
  const h = Math.round(topbar.offsetHeight);
  if (h > 0) document.documentElement.style.setProperty('--mobile-topbar-h', `${h}px`);
}

function syncMobileTopbarButtons(viewKey) {
  const backBtn = document.getElementById('mobile-back-btn');
  const tourBtn = document.getElementById('mobile-tour-btn');
  const onHome = viewKey === 'home';
  const hasTour = typeof getActiveTourPage === 'function' && Boolean(getActiveTourPage());
  if (backBtn) backBtn.hidden = onHome;
  if (tourBtn) {
    tourBtn.hidden = onHome;
    tourBtn.disabled = !hasTour;
  }
}

function syncMobileShellState() {
  const flags = getArenaViewFlags();
  const ui = t();
  const viewKey = getMobileCurrentViewKey(flags);
  if (viewKey === 'catalog' || viewKey === 'ranking') mobilePreviousBrowseView = viewKey;
  if (mobileLastViewKey !== null && mobileLastViewKey !== viewKey && window.innerWidth <= 1080) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  mobileLastViewKey = viewKey;
  syncMobileTopbarButtons(viewKey);
  syncMobileTopbarHeightVar();
  requestAnimationFrame(syncMobileTopbarHeightVar);
  const activeVehicleId = getNavVehicleTargetId();
  const activeVehicleBase = activeVehicleId ? getBaseCarById(activeVehicleId) : null;

  const setTab = (id, isActive, isDisabled = false, isLocked = false) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('active', Boolean(isActive));
    el.disabled = Boolean(isDisabled);
    el.classList.toggle('is-locked', Boolean(isLocked));
  };

  setTab('mobile-nav-catalog', flags.showSmashGrid);
  setTab('mobile-nav-showroom', flags.showVehicle, false, !activeVehicleBase);
  setTab('mobile-nav-compare', flags.showDuel, false, !flags.bothSelected);
  setTab('mobile-nav-ranking', flags.showRanking);

  const vehicleLabel = document.getElementById('mobile-nav-showroom-label');
  if (vehicleLabel) {
    vehicleLabel.textContent = activeVehicleBase
      ? activeVehicleBase.shortTitle || activeVehicleBase.gridLabel
      : ui.navVehicle;
  }
  const cmpDot = document.getElementById('mobile-nav-compare-dot');
  if (cmpDot) cmpDot.hidden = !flags.bothSelected;

  syncMobileFilterBadge();
  syncMobileDuelDock(flags, ui);
  syncMobileDuelStickyVisibility();
  syncMobileCatalogTopBtn();
  syncMobileSheetBackdrop();
}

function buildMobileTraitsPanelHtml(car, side, ui) {
  const positives = (car.remarkablePositives?.[currentLang] || []).slice(0, MAX_TRAITS_PER_GROUP);
  const negatives = (car.notableNegatives?.[currentLang] || []).slice(0, MAX_TRAITS_PER_GROUP);
  const makeItems = (items, cls, icon) =>
    items
      .map(
        (tr) =>
          `<div class="trait-bar trait-bar-${cls}"><span class="trait-bar-icon" aria-hidden="true">${icon}</span><span class="trait-bar-text">${tr}</span></div>`
      )
      .join('');
  const badgeCls = side === 'right' ? 'p2-badge' : 'p1-badge';
  const tag = side === 'right' ? 'C2' : 'C1';
  const isActive = side === mobileTraitsActiveSide;
  const posHtml = positives.length
    ? `<div class="traits-section traits-section-pro">${makeItems(positives, 'pro', '+')}</div>`
    : '';
  const negHtml = negatives.length
    ? `<div class="traits-section traits-section-con">${makeItems(negatives, 'con', '−')}</div>`
    : '';
  return `
    <div class="mobile-traits-panel is-${side} ${isActive ? 'is-active' : ''}" data-mobile-traits-panel="${side}">
      <div class="mobile-traits-panel-head">
        <span class="mobile-traits-car"><span class="mini-p-badge ${badgeCls}">${tag}</span> ${car.shortTitle}</span>
        <button type="button" class="mobile-traits-fit-btn" data-mobile-buyer-fit="${side}">${ui.buyerFitBtn} ↗</button>
      </div>
      <div class="traits-card traits-card-${side}">${posHtml}${posHtml && negHtml ? '<div class="traits-divider"></div>' : ''}${negHtml}</div>
    </div>
  `;
}

function syncMobileDuelArena(leftCar, rightCar) {
  const ui = t();
  const stickyBar = document.getElementById('mobile-duel-sticky-bar');
  if (stickyBar && leftCar && rightCar) {
    const lIdx = calculateOverallIndex(leftCar);
    const rIdx = calculateOverallIndex(rightCar);
    stickyBar.innerHTML = `
      <span class="mobile-sticky-side is-c1"><span class="mini-p-badge p1-badge">C1</span><span class="mobile-sticky-name">${localizeCarDisplayTitle(leftCar.shortTitle)}</span><span class="mobile-sticky-score">${lIdx.piScore}</span></span>
      <span class="mobile-sticky-vs">VS</span>
      <span class="mobile-sticky-side is-c2"><span class="mobile-sticky-score">${rIdx.piScore}</span><span class="mobile-sticky-name">${localizeCarDisplayTitle(rightCar.shortTitle)}</span><span class="mini-p-badge p2-badge">C2</span></span>
    `;
  }

  const wrap = document.getElementById('mobile-duel-traits-wrap');
  if (!wrap || !leftCar || !rightCar) return;
  wrap.innerHTML = `
    <button type="button" class="mobile-traits-toggle" id="mobile-traits-toggle-btn" aria-expanded="${mobileTraitsExpanded}">
      <span>${ui.mobileTraitsToggle}</span>
      <span class="mobile-traits-chevron" aria-hidden="true">${mobileTraitsExpanded ? '▴' : '▾'}</span>
    </button>
    <div class="mobile-traits-drawer ${mobileTraitsExpanded ? 'is-open' : ''}" id="mobile-traits-drawer">
      <div class="mobile-traits-tabs" role="tablist">
        <button type="button" class="mobile-traits-tab is-c1 ${mobileTraitsActiveSide === 'left' ? 'active' : ''}" data-mobile-traits-tab="left" role="tab">C1 · ${leftCar.shortTitle}</button>
        <button type="button" class="mobile-traits-tab is-c2 ${mobileTraitsActiveSide === 'right' ? 'active' : ''}" data-mobile-traits-tab="right" role="tab">C2 · ${rightCar.shortTitle}</button>
      </div>
      <div class="mobile-traits-grid">
        ${buildMobileTraitsPanelHtml(leftCar, 'left', ui)}
        ${buildMobileTraitsPanelHtml(rightCar, 'right', ui)}
      </div>
    </div>
  `;
  bindMobileTraitsEvents(wrap);
}

function bindMobileTraitsEvents(wrap) {
  const toggleBtn = document.getElementById('mobile-traits-toggle-btn');
  const drawer = document.getElementById('mobile-traits-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      mobileTraitsExpanded = !mobileTraitsExpanded;
      drawer.classList.toggle('is-open', mobileTraitsExpanded);
      toggleBtn.setAttribute('aria-expanded', String(mobileTraitsExpanded));
      const chev = toggleBtn.querySelector('.mobile-traits-chevron');
      if (chev) chev.textContent = mobileTraitsExpanded ? '▴' : '▾';
    });
  }
  wrap.querySelectorAll('[data-mobile-traits-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      mobileTraitsActiveSide = tab.getAttribute('data-mobile-traits-tab') || 'left';
      wrap.querySelectorAll('[data-mobile-traits-tab]').forEach((btn) => {
        btn.classList.toggle(
          'active',
          btn.getAttribute('data-mobile-traits-tab') === mobileTraitsActiveSide
        );
      });
      wrap.querySelectorAll('[data-mobile-traits-panel]').forEach((panel) => {
        panel.classList.toggle(
          'is-active',
          panel.getAttribute('data-mobile-traits-panel') === mobileTraitsActiveSide
        );
      });
    });
  });
  wrap.querySelectorAll('[data-mobile-buyer-fit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = btn.getAttribute('data-mobile-buyer-fit');
      if (typeof openBuyerFitModal === 'function' && side) openBuyerFitModal(side);
    });
  });
}

function syncMobileDuelStickyVisibility() {
  const bar = document.getElementById('mobile-duel-sticky-bar');
  const vpLeft = document.getElementById('viewport-left');
  if (!bar || !vpLeft) return;
  const flags = getArenaViewFlags();
  if (!flags.showDuel || window.innerWidth > 1080) {
    bar.classList.remove('is-stuck-visible');
    bar.setAttribute('aria-hidden', 'true');
    return;
  }
  const rect = vpLeft.getBoundingClientRect();
  const topbarH = document.getElementById('topbar')?.offsetHeight || 52;
  const stuck = rect.bottom < topbarH + 20;
  bar.classList.toggle('is-stuck-visible', stuck);
  bar.setAttribute('aria-hidden', String(!stuck));
}

function syncMobileDossierNav(idx, total) {
  const prevBtn = document.getElementById('dossier-mobile-prev');
  const nextBtn = document.getElementById('dossier-mobile-next');
  const posEl = document.getElementById('dossier-mobile-step-pos');
  if (prevBtn) prevBtn.disabled = idx <= 0;
  if (nextBtn) nextBtn.disabled = idx >= total - 1;
  if (posEl) posEl.textContent = `${idx + 1} / ${total}`;
}

function initMobileDossierControls() {
  const prevBtn = document.getElementById('dossier-mobile-prev');
  const nextBtn = document.getElementById('dossier-mobile-next');
  if (prevBtn) prevBtn.addEventListener('click', () => stepStatDossier(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepStatDossier(1));

  const body = document.getElementById('stat-dossier-body');
  if (!body || mobileDossierSwipeBound) return;
  mobileDossierSwipeBound = true;
  let startX = 0;
  let startY = 0;
  body.addEventListener(
    'touchstart',
    (e) => {
      if (!e.touches || !e.touches.length) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );
  body.addEventListener(
    'touchend',
    (e) => {
      if (window.innerWidth > 768 || !e.changedTouches || !e.changedTouches.length) return;
      if (activeDossierSide === 'vehicle' || !activeDossierStatKey) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
      const nextSide = dx < 0 ? 'right' : 'left';
      if (nextSide !== activeDossierSide) openStatDossier(activeDossierStatKey, nextSide);
    },
    { passive: true }
  );
}

function bindMobileUtilitySheetEvents() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-utility-close-btn');
  const backdrop = document.getElementById('mobile-sheet-backdrop');
  if (menuBtn) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const sheet = document.getElementById('mobile-utility-sheet');
      if (sheet && sheet.classList.contains('open')) closeMobileUtilitySheet();
      else openMobileUtilitySheet();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', () => closeMobileUtilitySheet());
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllMenusAndModals();
    });
  }
  document.getElementById('mobile-theme-toggle-btn')?.addEventListener('click', () => {
    document.getElementById('theme-toggle-btn')?.click();
    applyMobileStaticTranslations(t());
  });
  document.getElementById('mobile-menu-classes-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeMobileUtilitySheet(true);
    setPopupOpen(
      document.getElementById('class-menu-toggle-btn'),
      document.getElementById('class-menu-popover'),
      true
    );
    syncMobileSheetBackdrop();
  });
  document.getElementById('mobile-menu-request-btn')?.addEventListener('click', () => {
    closeMobileUtilitySheet(true);
    if (typeof openCarRequestModal === 'function') openCarRequestModal();
  });
  document.getElementById('mobile-back-btn')?.addEventListener('click', () => {
    const viewKey = getMobileCurrentViewKey(getArenaViewFlags());
    if (viewKey === 'vehicle' || viewKey === 'duel') {
      const targetBtnId =
        mobilePreviousBrowseView === 'ranking' ? 'nav-ranking-btn' : 'nav-catalog-btn';
      document.getElementById(targetBtnId)?.click();
    } else if (viewKey === 'catalog' || viewKey === 'ranking') {
      document.getElementById('hud-brand-home-btn')?.click();
    }
  });
  document.getElementById('mobile-tour-btn')?.addEventListener('click', () => {
    const page = typeof getActiveTourPage === 'function' ? getActiveTourPage() : null;
    if (page && typeof openPageTour === 'function') openPageTour(page, true);
  });
  document.getElementById('mobile-catalog-request-btn')?.addEventListener('click', () => {
    if (typeof openCarRequestModal === 'function') openCarRequestModal();
  });
}

function initMobileBottomNav() {
  document.querySelectorAll('#mobile-bottom-nav [data-mobile-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-mobile-nav');
      if (target === 'showroom' && !getNavVehicleTargetId()) {
        showMobileCompareToast(t().vehicleNeedOneCar);
        return;
      }
      if (target === 'compare' && !(selectedLeftId && selectedRightId)) {
        showMobileCompareToast(t().compareNeedTwoCars);
        return;
      }
      const desktopBtnMap = {
        catalog: 'nav-catalog-btn',
        showroom: 'nav-showroom-btn',
        compare: 'nav-compare-btn',
        ranking: 'nav-ranking-btn'
      };
      document.getElementById(desktopBtnMap[target])?.click();
    });
  });
}

function initMobileFilterDrawer() {
  const filterBtn = document.getElementById('catalog-mobile-filter-btn');
  const controlsBar = document.getElementById('catalog-controls-bar');
  if (!filterBtn || !controlsBar) return;
  filterBtn.addEventListener('click', () => {
    const open = controlsBar.classList.toggle('is-drawer-open');
    filterBtn.setAttribute('aria-expanded', String(open));
  });
}

function syncMobileCatalogTopBtn() {
  const btn = document.getElementById('mobile-catalog-top-btn');
  if (!btn) return;
  const flags = getArenaViewFlags();
  const shouldShow = window.innerWidth <= 1080 && flags.showSmashGrid && window.scrollY > 280;
  btn.hidden = !shouldShow;
  btn.classList.toggle('is-visible', shouldShow);
}

function initMobileSheetObserver() {
  if (mobileSheetObserver || typeof MutationObserver !== 'function') return;
  mobileSheetObserver = new MutationObserver(() => syncMobileSheetBackdrop());
  ['topbar', 'versus-arena', 'vehicle-stage', 'ranking-stage', 'catalog-controls-bar'].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el)
        mobileSheetObserver.observe(el, {
          subtree: true,
          childList: true,
          attributes: true,
          attributeFilter: ['class']
        });
    }
  );
}

function initMobileShell() {
  bindMobileUtilitySheetEvents();
  initMobileBottomNav();
  initMobileFilterDrawer();
  initMobileDossierControls();
  initMobileSheetObserver();

  const stickyBar = document.getElementById('mobile-duel-sticky-bar');
  if (stickyBar) {
    stickyBar.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  const topBtn = document.getElementById('mobile-catalog-top-btn');
  if (topBtn) {
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  if (!mobileDuelScrollBound) {
    mobileDuelScrollBound = true;
    const onScroll = () => {
      syncMobileDuelStickyVisibility();
      syncMobileCatalogTopBtn();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      syncMobileTopbarHeightVar();
      onScroll();
      syncMobileSheetBackdrop();
    });
    window.addEventListener('orientationchange', () => {
      requestAnimationFrame(() => {
        syncMobileTopbarHeightVar();
        onScroll();
      });
    });
  }
}
