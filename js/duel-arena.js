// ============================================================================
// AUTO DUEL — Duel Viewports, Entrance Sequence & 3-Column Fused Console
// ============================================================================

const DUEL_TRANSITION_TIMING = {
  lockInMs: 800,
  clashMs: 1600,
  revealSettleMs: 1252
};

function syncDuelTransitionCssVars() {
  const root = document.documentElement;
  if (!root) return;
  root.style.setProperty('--duel-lockin-ms', `${DUEL_TRANSITION_TIMING.lockInMs}ms`);
  root.style.setProperty('--duel-clash-ms', `${DUEL_TRANSITION_TIMING.clashMs}ms`);
  root.style.setProperty('--duel-reveal-ms', `${DUEL_TRANSITION_TIMING.revealSettleMs}ms`);
}

function resetFlipCardStyles(wraps) {
  wraps.forEach((w) => {
    if (!w) return;
    w.style.transition = '';
    w.style.transform = '';
    w.style.transformOrigin = '';
  });
}

function cancelDuelTransition() {
  if (smashLockInTimer) {
    clearTimeout(smashLockInTimer);
    smashLockInTimer = null;
  }
  if (duelClashTimer) {
    clearTimeout(duelClashTimer);
    duelClashTimer = null;
  }
  if (duelSettleTimer) {
    clearTimeout(duelSettleTimer);
    duelSettleTimer = null;
  }
  resetFlipCardStyles([
    document.querySelector('#viewport-left .car-image-wrapper'),
    document.querySelector('#viewport-right .car-image-wrapper')
  ]);
  ['smash-picker-stage', 'ranking-stage'].forEach((id) => {
    document.getElementById(id)?.classList.remove('is-locking-in');
  });
  document.getElementById('versus-arena')?.classList.remove('is-duel-entering');
  document.querySelector('.duel-stage')?.classList.remove('is-duel-entering');
  const overlay = document.getElementById('duel-clash-overlay');
  if (overlay) {
    overlay.classList.remove('is-active', 'is-exiting');
    overlay.setAttribute('aria-hidden', 'true');
  }
}

function ensureDuelClashOverlay() {
  let overlay = document.getElementById('duel-clash-overlay');
  if (overlay) return overlay;
  const versusArena = document.getElementById('versus-arena');
  if (!versusArena) return null;

  overlay = document.createElement('div');
  overlay.id = 'duel-clash-overlay';
  overlay.className = 'duel-clash-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `
    <div class="duel-clash-backdrop"></div>
    <div class="duel-clash-slash"></div>
    <div class="duel-clash-contenders">
      <div class="duel-clash-card clash-left">
        <span class="duel-clash-tag p1">C1</span>
        <img class="duel-clash-img" id="duel-clash-img-left" src="" alt="" draggable="false" />
        <span class="duel-clash-name" id="duel-clash-name-left"></span>
      </div>
      <div class="duel-clash-crest">
        <div class="duel-clash-ring"></div>
        <span class="duel-clash-vs">VS</span>
      </div>
      <div class="duel-clash-card clash-right">
        <span class="duel-clash-tag p2">C2</span>
        <img class="duel-clash-img" id="duel-clash-img-right" src="" alt="" draggable="false" />
        <span class="duel-clash-name" id="duel-clash-name-right"></span>
      </div>
    </div>
  `;
  versusArena.appendChild(overlay);
  return overlay;
}

function invertFlipWrap(wrap, fromRect) {
  if (!wrap || !fromRect || !fromRect.width) return false;
  const toRect = wrap.getBoundingClientRect();
  if (!toRect.width) return false;
  const dx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
  const dy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
  const s = fromRect.width / toRect.width;
  wrap.style.transition = 'none';
  wrap.style.transformOrigin = 'center center';
  wrap.style.transform = `translate(${dx}px, ${dy}px) scale(${s})`;
  return true;
}

function populateDuelClashOverlay(overlay, leftBase, rightBase) {
  const setCard = (imgId, nameId, base, mirrorWhen) => {
    const img = document.getElementById(imgId);
    const name = document.getElementById(nameId);
    if (img) {
      img.src = base.image;
      img.alt = getSmashGridLabel(base);
      img.className = `duel-clash-img ${(base.imageFacing || 'right') === mirrorWhen ? 'mirrored-car' : ''}`;
    }
    if (name) name.textContent = getSmashGridLabel(base);
  };
  setCard('duel-clash-img-left', 'duel-clash-name-left', leftBase, 'left');
  setCard('duel-clash-img-right', 'duel-clash-name-right', rightBase, 'right');

  document.getElementById('smash-picker-stage')?.classList.remove('is-locking-in');
  document.getElementById('ranking-stage')?.classList.remove('is-locking-in');
  overlay.classList.remove('is-active', 'is-exiting');
  void overlay.offsetWidth;
  overlay.classList.add('is-active');
  overlay.setAttribute('aria-hidden', 'false');
}

function finishDuelRevealPhase(overlay) {
  if (isHomeView || !selectedLeftId || !selectedRightId) return;
  const imgL = document.getElementById('duel-clash-img-left');
  const imgR = document.getElementById('duel-clash-img-right');
  const fromLeft = imgL ? imgL.getBoundingClientRect() : null;
  const fromRight = imgR ? imgR.getBoundingClientRect() : null;

  isRankingView = false;
  smashPickerForceOpen = false;
  window.scrollTo({ top: 0, behavior: 'auto' });
  updateArena();

  const versusArena = document.getElementById('versus-arena');
  const duelStage = document.querySelector('.duel-stage');
  if (versusArena) versusArena.classList.add('is-duel-entering');
  if (duelStage) duelStage.classList.add('is-duel-entering');

  const wrapL = document.querySelector('#viewport-left .car-image-wrapper');
  const wrapR = document.querySelector('#viewport-right .car-image-wrapper');
  const hasFlipL = invertFlipWrap(wrapL, fromLeft);
  const hasFlipR = invertFlipWrap(wrapR, fromRight);
  if (versusArena) void versusArena.offsetWidth;

  overlay.classList.add('is-exiting');
  requestAnimationFrame(() => {
    const playFlip = (wrap) => {
      if (!wrap) return;
      wrap.style.transition = 'transform var(--duel-reveal-ms) cubic-bezier(0.25, 1, 0.35, 1)';
      wrap.style.transform = 'translate(0, 0) scale(1)';
    };
    if (hasFlipL) playFlip(wrapL);
    if (hasFlipR) playFlip(wrapR);
  });

  duelSettleTimer = setTimeout(() => {
    duelSettleTimer = null;
    overlay.classList.remove('is-active', 'is-exiting');
    overlay.setAttribute('aria-hidden', 'true');
    if (versusArena) versusArena.classList.remove('is-duel-entering');
    if (duelStage) duelStage.classList.remove('is-duel-entering');
    resetFlipCardStyles([wrapL, wrapR]);
  }, DUEL_TRANSITION_TIMING.revealSettleMs);
}

function startDuelClashBeat(leftBase, rightBase) {
  const overlay = ensureDuelClashOverlay();
  if (!overlay || !leftBase || !rightBase) {
    isRankingView = false;
    smashPickerForceOpen = false;
    updateArena();
    return;
  }
  populateDuelClashOverlay(overlay, leftBase, rightBase);
  const exitLeadMs = Math.max(140, Math.round(DUEL_TRANSITION_TIMING.clashMs * 0.78));
  duelClashTimer = setTimeout(() => {
    duelClashTimer = null;
    if (isHomeView || !selectedLeftId || !selectedRightId) return;
    if (needsVehicleHydration(selectedLeftId) || needsVehicleHydration(selectedRightId)) {
      ensureVehiclesLoaded([selectedLeftId, selectedRightId]).then(() =>
        finishDuelRevealPhase(overlay)
      );
    } else {
      finishDuelRevealPhase(overlay);
    }
  }, exitLeadMs);
}

function runDuelEntranceSequence({ fromSmashPicker = true, fromRankingStage = false } = {}) {
  cancelDuelTransition();
  syncDuelTransitionCssVars();

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !selectedLeftId || !selectedRightId) {
    isRankingView = false;
    smashPickerForceOpen = false;
    updateArena();
    return;
  }

  ensureVehiclesLoaded([selectedLeftId, selectedRightId]);
  const leftBase = getBaseCarById(selectedLeftId);
  const rightBase = getBaseCarById(selectedRightId);
  const stageEl = fromSmashPicker
    ? document.getElementById('smash-picker-stage')
    : fromRankingStage
      ? document.getElementById('ranking-stage')
      : null;

  if (!stageEl) {
    startDuelClashBeat(leftBase, rightBase);
    return;
  }
  if (fromSmashPicker) smashPickerForceOpen = true;
  else isRankingView = true;
  updateArena();
  stageEl.classList.add('is-locking-in');
  smashLockInTimer = setTimeout(() => {
    smashLockInTimer = null;
    if (!isHomeView && selectedLeftId && selectedRightId) startDuelClashBeat(leftBase, rightBase);
  }, DUEL_TRANSITION_TIMING.lockInMs);
}

function renderCarTraitsTray(car, elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  const side = elementId === 'traits-left' ? 'left' : 'right';
  const positives = (car.remarkablePositives?.[currentLang] || []).slice(0, MAX_TRAITS_PER_GROUP);
  const negatives = (car.notableNegatives?.[currentLang] || []).slice(0, MAX_TRAITS_PER_GROUP);
  const makeSection = (items, cls, icon) =>
    items.length
      ? `<div class="traits-section traits-section-${cls}">${items.map((tr) => `<div class="trait-bar trait-bar-${cls}"><span class="trait-bar-icon" aria-hidden="true">${icon}</span><span class="trait-bar-text">${tr}</span></div>`).join('')}</div>`
      : '';

  const posHtml = makeSection(positives, 'pro', '+');
  const negHtml = makeSection(negatives, 'con', '−');
  const divider = posHtml && negHtml ? '<div class="traits-divider" aria-hidden="true"></div>' : '';

  container.innerHTML =
    posHtml || negHtml
      ? `<div class="traits-card traits-card-${side}">${posHtml}${divider}${negHtml}</div>`
      : '';
  container.scrollTop = 0;

  const fitBtn = container.querySelector('[data-buyer-fit-side]');
  if (fitBtn) fitBtn.addEventListener('click', () => openBuyerFitModal(side));
}

function bindFusedScrollbars() {
  const fusedShell = document.querySelector('#stats-center .fused-scroll-shell');
  const fusedList = fusedShell ? fusedShell.querySelector('.fused-stats-list') : null;
  if (!fusedShell || !fusedList) return;

  const rails = Array.from(fusedShell.querySelectorAll('.fused-scrollbar'));
  const thumbs = rails.map((r) => r.querySelector('.fused-scrollbar-thumb'));
  const updateScrollbars = () => {
    const scrollH = fusedList.scrollHeight;
    const clientH = fusedList.clientHeight;
    const maxScroll = scrollH - clientH;
    const hasOverflow = maxScroll > 2;
    rails.forEach((rail, idx) => {
      rail.classList.toggle('is-inactive', !hasOverflow);
      const thumb = thumbs[idx];
      if (!thumb || !hasOverflow) return;
      const railH = rail.clientHeight || clientH;
      const thumbH = Math.max(28, Math.round((clientH / scrollH) * railH));
      const maxTravel = Math.max(0, railH - thumbH);
      const ratio = maxScroll > 0 ? fusedList.scrollTop / maxScroll : 0;
      thumb.style.height = `${thumbH}px`;
      thumb.style.transform = `translateY(${Math.round(ratio * maxTravel)}px)`;
    });
  };

  fusedList.addEventListener('scroll', updateScrollbars, { passive: true });
  rails.forEach((rail, idx) => {
    const thumb = thumbs[idx];
    rail.addEventListener('pointerdown', (e) => {
      if (rail.classList.contains('is-inactive')) return;
      e.preventDefault();
      const railRect = rail.getBoundingClientRect();
      const maxScroll = Math.max(1, fusedList.scrollHeight - fusedList.clientHeight);
      const thumbH = thumb ? thumb.offsetHeight : 32;
      const maxTravel = Math.max(1, railRect.height - thumbH);
      if (e.target !== thumb) {
        const pos = Math.max(0, Math.min(maxTravel, e.clientY - railRect.top - thumbH / 2));
        fusedList.scrollTop = (pos / maxTravel) * maxScroll;
      }
      const startY = e.clientY;
      const startTop = fusedList.scrollTop;
      rail.classList.add('is-dragging');
      const onMove = (mv) => {
        fusedList.scrollTop = Math.max(
          0,
          Math.min(maxScroll, startTop + ((mv.clientY - startY) / maxTravel) * maxScroll)
        );
      };
      const onUp = () => {
        rail.classList.remove('is-dragging');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  });
  requestAnimationFrame(updateScrollbars);
}

function bindStatColumnEvents() {
  document.querySelectorAll('[data-pillar-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-pillar-toggle');
      if (expandedPillars.has(id)) expandedPillars.delete(id);
      else expandedPillars.add(id);
      updateStatColumnsOnly();
    });
  });

  document.querySelectorAll('[data-action="toggle-all-pillars"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pillars = getActivePillars();
      if (expandedPillars.size === pillars.length) expandedPillars.clear();
      else pillars.forEach((p) => expandedPillars.add(p.id));
      updateStatColumnsOnly();
    });
  });

  document.querySelectorAll('.price-info-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const anchor = btn.closest('.price-info-anchor');
      if (!anchor) return;
      const wasOpen = anchor.classList.contains('is-open');
      document
        .querySelectorAll('.price-info-anchor.is-open')
        .forEach((el) => el.classList.remove('is-open'));
      if (!wasOpen) anchor.classList.add('is-open');
      if (typeof syncMobileSheetBackdrop === 'function') syncMobileSheetBackdrop();
    });
  });

  document.querySelectorAll('[data-close-price-popover]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document
        .querySelectorAll('.price-info-anchor.is-open')
        .forEach((el) => el.classList.remove('is-open'));
      if (typeof syncMobileSheetBackdrop === 'function') syncMobileSheetBackdrop();
    });
  });

  bindFusedPricePopoverEvents();
  bindFusedScrollbars();

  document.querySelectorAll('[data-dossier-stat]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const statKey = el.getAttribute('data-dossier-stat');
      if (statKey) openStatDossier(statKey, el.getAttribute('data-side') || 'left');
    });
  });
}

function buildFusedMatchupBannerHtml(leftCar, rightCar, ui) {
  const buildSide = (car, side) => {
    const { piScore, piBadgeText, piClassLabel, piClassCss } = calculateOverallIndex(car);
    const piBadgeHtml = `
      <span class="pi-badge fused-matchup-pi" title="${ui.overallRating}: ${piScore}/10 (${piClassLabel})">
        <span class="pi-class ${piClassCss}">${piBadgeText}</span>
        <span class="pi-score">${piScore}</span>
      </span>
    `;
    const dtTip =
      car.drivetrain === 'AWD'
        ? ui.awdTooltip
        : car.drivetrain === 'RWD'
          ? ui.rwdTooltip
          : ui.fwdTooltip;
    const dtHtml = `<span class="drivetrain-badge fused-matchup-drive" title="${dtTip}"><span>${car.drivetrain}</span>${getDrivetrainSvg(car.drivetrain)}</span>`;
    const rarityText = car.rarityLabel?.[currentLang] || car.rarityLabel?.en || '';
    const rarityHtml = rarityText
      ? `<span class="rarity-badge fused-matchup-rarity">${rarityText}</span>`
      : '';
    const displayShortTitle = localizeCarDisplayTitle(car.shortTitle);
    const titleRow =
      side === 'left'
        ? `<div class="car-model-title">${displayShortTitle}</div>${piBadgeHtml}`
        : `${piBadgeHtml}<div class="car-model-title">${displayShortTitle}</div>`;
    const badgesRow = side === 'left' ? `${rarityHtml}${dtHtml}` : `${dtHtml}${rarityHtml}`;

    return `
      <div class="fused-matchup-side fused-matchup-${side}" data-side="${side}">
        <div class="fused-matchup-title-row">${titleRow}</div>
        <div class="car-year-make fused-matchup-year">${car.yearMake}</div>
        <div class="forza-badges-row fused-matchup-badges">${badgesRow}</div>
      </div>
    `;
  };

  return `
    <div class="forza-header-card fused-matchup-banner">
      ${buildSide(leftCar, 'left')}
      <div class="fused-matchup-vs" aria-hidden="true"><span class="fused-matchup-vs-pill">VS</span></div>
      ${buildSide(rightCar, 'right')}
    </div>
  `;
}

// Market & Depreciation popover helpers live in duel-dossier-modal.js

function buildFusedBottomSummaryHtml(leftCar, rightCar, ui) {
  const leftIdx = calculateOverallIndex(leftCar);
  const rightIdx = calculateOverallIndex(rightCar);
  return `
    <div class="forza-bottom-stack fused-bottom-summary">
      <div class="market-price-strip fused-summary-row fused-summary-msrp">
        <span class="fused-sum-val fused-sum-left price-old">${leftCar.originalMsrp[currentLang]}</span>
        <span class="msrp-label fused-sum-label">${ui.originalMsrp}</span>
        <span class="fused-sum-val fused-sum-right price-old">${rightCar.originalMsrp[currentLang]}</span>
      </div>
      <div class="forza-purchase-box fused-summary-row fused-summary-used">
        <span class="fused-sum-val fused-sum-left">${leftCar.estUsedPrice}</span>
        <span class="price-info-anchor fused-price-anchor">
          <button type="button" class="cr-badge price-info-trigger" aria-label="${ui.priceTitle}">€</button>
          <span class="fused-sum-label fused-used-label">${ui.estUsedMarket}</span>
          ${buildFusedPriceBreakdownHtml(leftCar, rightCar, ui)}
        </span>
        <span class="fused-sum-val fused-sum-right">${rightCar.estUsedPrice}</span>
      </div>
      <div class="fused-overall-bar">
        <div class="fused-overall-half fused-overall-half-left ${leftIdx.piClassCss}">
          <span class="fused-overall-score-txt">${leftIdx.piScore} / 10</span>
          <span class="fused-overall-cls-txt">(${leftIdx.piClassLabel})</span>
        </div>
        <div class="fused-overall-half fused-overall-half-right ${rightIdx.piClassCss}">
          <span class="fused-overall-cls-txt">(${rightIdx.piClassLabel})</span>
          <span class="fused-overall-score-txt">${rightIdx.piScore} / 10</span>
        </div>
        <span class="fused-overall-center-label">${ui.overallRating}</span>
      </div>
    </div>
  `;
}

function formatFusedScoreHtml(val, cmp) {
  if (cmp.isLR)
    return `<span class="stat-stock-val score-lr" title="LR (9.6–10.0)">✦ ${val.toFixed(1)}</span>`;
  if (cmp.isUR)
    return `<span class="stat-stock-val score-ur" title="UR (9.1–9.5)">✦ ${val.toFixed(1)}</span>`;
  return `<span class="stat-stock-val ${cmp.valueColorClass}">${val.toFixed(1)}</span>`;
}

function buildFusedSegmentsHtml(val, oppVal, isTopTier) {
  const segClass = isTopTier ? 'seg-s-plus' : val < oppVal ? 'seg-loss' : 'seg-win';
  return Array.from({ length: 10 }, (_, idx) => {
    const fillPct = Math.round(Math.max(0, Math.min(1, val - idx)) * 100);
    return `<div class="hud-seg"><div class="hud-seg-fill ${segClass}" style="width: ${fillPct}%"></div></div>`;
  }).join('');
}

function buildFusedSpecRowHtml(row, subKey, leftCar, rightCar, leftHasDossier, rightHasDossier) {
  const lSpecHtml = resolveLocalizedSpecVal(leftCar.specs[row.key]);
  const rSpecHtml = resolveLocalizedSpecVal(rightCar.specs[row.key]);
  const hintEntry = SPEC_ROW_HINTS[row.key];
  const rowHint = hintEntry ? hintEntry[currentLang] || hintEntry.en : '';
  const tipAttrs = rowHint
    ? `data-tip-title="${escapeHtmlAttr(row.label[currentLang])}" data-tip-body="${escapeHtmlAttr(rowHint)}"`
    : '';
  const lAttr = leftHasDossier ? `data-dossier-stat="${subKey}" data-side="left"` : '';
  const rAttr = rightHasDossier ? `data-dossier-stat="${subKey}" data-side="right"` : '';
  return `
    <div class="fused-spec-row">
      <div class="fused-spec-val fused-spec-left ${leftHasDossier ? 'has-dossier' : ''}" ${lAttr}><span class="fused-spec-text">${lSpecHtml}</span></div>
      <div class="fused-spec-label ${rowHint ? 'has-tip' : ''}" ${tipAttrs}>${row.label[currentLang]}</div>
      <div class="fused-spec-val fused-spec-right ${rightHasDossier ? 'has-dossier' : ''}" ${rAttr}><span class="fused-spec-text">${rSpecHtml}</span></div>
    </div>
  `;
}

function buildFusedSubDetailHtml(
  sub,
  leftCar,
  rightCar,
  leftSubObj,
  rightSubObj,
  leftHasDossier,
  rightHasDossier,
  activeSpecRows
) {
  const specRowDefs = activeSpecRows[sub.key] || [];
  const hasSpecs =
    Boolean(leftCar.specs && rightCar.specs) &&
    specRowDefs.some((row) => leftCar.specs[row.key] != null || rightCar.specs[row.key] != null);

  if (hasSpecs) {
    const rowsMarkup = specRowDefs
      .map((row) =>
        buildFusedSpecRowHtml(row, sub.key, leftCar, rightCar, leftHasDossier, rightHasDossier)
      )
      .join('');
    return `<div class="fused-spec-table">${rowsMarkup}</div>`;
  }

  const lList = (leftSubObj.badges && leftSubObj.badges[currentLang]) || [];
  const rList = (rightSubObj.badges && rightSubObj.badges[currentLang]) || [];
  const lBadges = lList.map((b) => `<span class="detail-badge">${b}</span>`).join('');
  const rBadges = rList.map((b) => `<span class="detail-badge">${b}</span>`).join('');
  if (!lBadges && !rBadges) return '';
  return `
    <div class="fused-sub-badges-split">
      <div class="fused-badges-half fused-badges-left ${leftHasDossier ? 'has-dossier' : ''}" ${leftHasDossier ? `data-dossier-stat="${sub.key}" data-side="left"` : ''}>${lBadges}</div>
      <div class="fused-badges-half fused-badges-right ${rightHasDossier ? 'has-dossier' : ''}" ${rightHasDossier ? `data-dossier-stat="${sub.key}" data-side="right"` : ''}>${rBadges}</div>
    </div>
  `;
}

function buildFusedSubRowHtml(sub, pillar, leftCar, rightCar, activeSpecRows, ui) {
  const leftSubObj = leftCar.subStats?.[sub.key] || { score: 0, badges: {} };
  const rightSubObj = rightCar.subStats?.[sub.key] || { score: 0, badges: {} };
  const lCmp = getComparisonState(leftSubObj.score, rightSubObj.score);
  const rCmp = getComparisonState(rightSubObj.score, leftSubObj.score);
  const leftHasDossier = Boolean(getSubStatDossier(leftCar, sub.key));
  const rightHasDossier = Boolean(getSubStatDossier(rightCar, sub.key));

  const makeInfoBtn = (side, hasDossier) =>
    hasDossier
      ? `<button type="button" class="stat-info-btn" data-dossier-stat="${sub.key}" data-side="${side}" title="${ui.dossierInspectBtn}" aria-label="${ui.dossierInspectBtn}"><svg class="stat-info-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="4.25" r="1.3" fill="currentColor" /><path d="M8 7.25V12.25" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg></button>`
      : '';

  const weightPct = Math.round(
    (typeof sub.weight === 'number' ? sub.weight : 1 / pillar.subRatings.length) * 100
  );
  const tipAttrs = `data-tip-title="${escapeHtmlAttr(sub.label[currentLang])}" data-tip-body="${escapeHtmlAttr(`${sub.unitHint[currentLang]} • ${ui.subWeightShareLabel}: ${weightPct}%`)}"`;
  const detailHtml = buildFusedSubDetailHtml(
    sub,
    leftCar,
    rightCar,
    leftSubObj,
    rightSubObj,
    leftHasDossier,
    rightHasDossier,
    activeSpecRows
  );

  return `
    <div class="sub-stat-row fused-sub-row">
      <div class="fused-sub-header">
        <div class="fused-sub-score fused-sub-score-left ${leftHasDossier ? 'has-dossier' : ''}" ${leftHasDossier ? `data-dossier-stat="${sub.key}" data-side="left"` : ''}>
          <span class="diff-arrow ${lCmp.valueColorClass}">${lCmp.indicatorSymbol}</span>${formatFusedScoreHtml(leftSubObj.score, lCmp)}${makeInfoBtn('left', leftHasDossier)}
        </div>
        <div class="fused-sub-title has-tip" ${tipAttrs}>
          <span class="stat-name">${sub.label[currentLang]}</span><span class="sub-weight-tag">${weightPct}%</span>
        </div>
        <div class="fused-sub-score fused-sub-score-right ${rightHasDossier ? 'has-dossier' : ''}" ${rightHasDossier ? `data-dossier-stat="${sub.key}" data-side="right"` : ''}>
          ${makeInfoBtn('right', rightHasDossier)}${formatFusedScoreHtml(rightSubObj.score, rCmp)}<span class="diff-arrow ${rCmp.valueColorClass}">${rCmp.indicatorSymbol}</span>
        </div>
      </div>
      ${detailHtml}
    </div>
  `;
}

function buildFusedPillarClusterHtml(pillar, leftCar, rightCar, activeSpecRows, ui) {
  const leftVal = getPillarScore(leftCar, pillar);
  const rightVal = getPillarScore(rightCar, pillar);
  const isExpanded = expandedPillars.has(pillar.id);
  const leftCmp = getComparisonState(leftVal, rightVal);
  const rightCmp = getComparisonState(rightVal, leftVal);
  const subRowsHtml = pillar.subRatings
    .map((sub) => buildFusedSubRowHtml(sub, pillar, leftCar, rightCar, activeSpecRows, ui))
    .join('');
  const pillarNum = String(pillar.number).padStart(2, '0');
  const subTags = pillar.subtitle[currentLang]
    .split(/\s*[,&•]\s*/)
    .filter(Boolean)
    .map((tag) => `<span class="pillar-sub-tag">${tag.trim()}</span>`)
    .join('');

  return `
    <div class="pillar-cluster fused-pillar-cluster ${isExpanded ? 'expanded' : ''}" data-pillar-id="${pillar.id}">
      <button type="button" class="pillar-cluster-header fused-pillar-header" data-pillar-toggle="${pillar.id}" aria-expanded="${isExpanded}">
        <div class="fused-pillar-main">
          <div class="fused-score-cell fused-score-left"><span class="diff-arrow ${leftCmp.valueColorClass}">${leftCmp.indicatorSymbol}</span>${formatFusedScoreHtml(leftVal, leftCmp)}</div>
          <div class="fused-pillar-center">
            <div class="fused-pillar-title-row">
              <span class="pillar-icon-plain fused-pillar-icon">${PILLAR_ICONS[pillar.id] || ''}</span>
              <span class="stat-name"><span class="pillar-num-accent fused-total-tip-trigger" data-tip-title="${escapeHtmlAttr(`${pillarNum} // ${pillar.label[currentLang]}`)}" data-tip-body="${escapeHtmlAttr(pillar.unitHint[currentLang])}">${pillarNum} //</span> ${pillar.label[currentLang]}</span>
              <span class="accordion-chevron">▸</span>
            </div>
            <span class="stat-realworld fused-pillar-subtags">${subTags}</span>
          </div>
          <div class="fused-score-cell fused-score-right">${formatFusedScoreHtml(rightVal, rightCmp)}<span class="diff-arrow ${rightCmp.valueColorClass}">${rightCmp.indicatorSymbol}</span></div>
        </div>
        <div class="fused-twin-bars">
          <div class="hud-seg-bar fused-bar-left" title="${leftCar.shortTitle}: ${leftVal.toFixed(1)}">${buildFusedSegmentsHtml(leftVal, rightVal, leftCmp.isLR || leftCmp.isUR)}</div>
          <span class="fused-bar-center-pin" aria-hidden="true"></span>
          <div class="hud-seg-bar fused-bar-right" title="${rightCar.shortTitle}: ${rightVal.toFixed(1)}">${buildFusedSegmentsHtml(rightVal, leftVal, rightCmp.isLR || rightCmp.isUR)}</div>
        </div>
      </button>
      <div class="pillar-sub-list fused-sub-list">${subRowsHtml}</div>
    </div>
  `;
}

function buildFusedTotalScoreCardHtml(pillars, leftCar, rightCar) {
  const leftTotal = getCarTotalPillarScore(leftCar);
  const rightTotal = getCarTotalPillarScore(rightCar);
  let leftWins = 0;
  let rightWins = 0;
  let ties = 0;
  pillars.forEach((p) => {
    const lv = getPillarScore(leftCar, p);
    const rv = getPillarScore(rightCar, p);
    if (lv > rv) leftWins++;
    else if (rv > lv) rightWins++;
    else ties++;
  });
  const leftCmp = getComparisonState(leftTotal, rightTotal);
  const rightCmp = getComparisonState(rightTotal, leftTotal);
  const totalLabels = {
    en: {
      title: 'TOTAL SCORE',
      pillars: 'PILLARS',
      tie: 'TIE',
      tipBody:
        'Pure unweighted sum of all 5 category scores (max 50.0). Independent of your personal Priority Weights — used as the objective baseline for global & category rankings.'
    },
    de: {
      title: 'GESAMTPUNKTE',
      pillars: 'SÄULEN',
      tie: 'REMIS',
      tipBody:
        'Reine ungewichtete Summe aller 5 Kategorie-Wertungen (max. 50,0). Unabhängig von deiner Gewichtung — dient als objektive Basis für Gesamt- & Kategorie-Rankings.'
    },
    ru: {
      title: 'ИТОГО БАЛЛОВ',
      pillars: 'КАТЕГОРИИ',
      tie: 'НИЧЬЯ',
      tipBody:
        'Чистая невзвешенная сумма всех 5 категорий (макс. 50.0). Не зависит от ползунков весов — служит объективной базой для общего и категорийного рейтинга.'
    }
  };
  const tl = totalLabels[currentLang] || totalLabels.en;
  const tally =
    ties > 0
      ? `${leftWins}–${rightWins} ${tl.pillars} · ${ties} ${tl.tie}`
      : `${leftWins}–${rightWins} ${tl.pillars}`;

  return `
    <hr class="fused-total-divider" aria-hidden="true" />
    <div class="pillar-cluster fused-total-card">
      <div class="fused-total-inner">
        <div class="fused-pillar-main fused-total-main">
          <div class="fused-score-cell fused-score-left"><span class="diff-arrow ${leftCmp.valueColorClass}">${leftCmp.indicatorSymbol}</span><span class="stat-stock-val fused-total-num ${leftCmp.valueColorClass}">${leftTotal.toFixed(1)}<span class="fused-total-denom">/50</span></span></div>
          <div class="fused-pillar-center">
            <div class="fused-pillar-title-row"><span class="stat-name"><span class="pillar-num-accent fused-total-tip-trigger" data-tip-title="${escapeHtmlAttr(tl.title)} ( / 50 )" data-tip-body="${escapeHtmlAttr(tl.tipBody)}">Σ //</span> ${tl.title}</span></div>
            <span class="stat-realworld fused-total-tally">${tally}</span>
          </div>
          <div class="fused-score-cell fused-score-right"><span class="stat-stock-val fused-total-num ${rightCmp.valueColorClass}">${rightTotal.toFixed(1)}<span class="fused-total-denom">/50</span></span><span class="diff-arrow ${rightCmp.valueColorClass}">${rightCmp.indicatorSymbol}</span></div>
        </div>
        <div class="fused-twin-bars">
          <div class="hud-seg-bar fused-bar-left" title="${leftCar.shortTitle}: ${leftTotal.toFixed(1)} / 50">${buildFusedSegmentsHtml(leftTotal / pillars.length, rightTotal / pillars.length, leftTotal >= 48.0)}</div>
          <span class="fused-bar-center-pin" aria-hidden="true"></span>
          <div class="hud-seg-bar fused-bar-right" title="${rightCar.shortTitle}: ${rightTotal.toFixed(1)} / 50">${buildFusedSegmentsHtml(rightTotal / pillars.length, leftTotal / pillars.length, rightTotal >= 48.0)}</div>
        </div>
      </div>
    </div>
  `;
}

function buildFusedStatConsoleHtml(leftCar, rightCar) {
  const ui = t();
  const pillars = getActivePillars();
  const activeSpecRows = getActiveSpecRows();
  const allExpanded = expandedPillars.size === pillars.length;
  const pillarsHtml = pillars
    .map((p) => buildFusedPillarClusterHtml(p, leftCar, rightCar, activeSpecRows, ui))
    .join('');
  const totalCardHtml = buildFusedTotalScoreCardHtml(pillars, leftCar, rightCar);

  return `
    ${buildFusedMatchupBannerHtml(leftCar, rightCar, ui)}
    <div class="forza-stats-card fused-stats-card">
      <div class="stats-table-header fused-stats-header">
        <span class="fused-side-pill fused-side-c1">C1</span>
        <div class="fused-header-center">
          <span>${ui.statsHeader}</span>
          <button type="button" class="expand-all-btn" data-action="toggle-all-pillars">${allExpanded ? ui.collapseAll : ui.expandAll}</button>
        </div>
        <span class="fused-side-pill fused-side-c2">C2</span>
      </div>
      <div class="fused-scroll-shell">
        <div class="fused-scrollbar fused-scrollbar-left" data-scroll-rail="left" aria-hidden="true"><div class="fused-scrollbar-thumb"></div></div>
        <div class="stats-rows-list fused-stats-list">${pillarsHtml}${totalCardHtml}</div>
        <div class="fused-scrollbar fused-scrollbar-right" data-scroll-rail="right" aria-hidden="true"><div class="fused-scrollbar-thumb"></div></div>
      </div>
    </div>
    ${buildFusedBottomSummaryHtml(leftCar, rightCar, ui)}
  `;
}

function updateStatColumnsOnly() {
  const statsCenterEl = document.getElementById('stats-center');
  if (!statsCenterEl) return;
  if (!selectedLeftId || !selectedRightId) {
    statsCenterEl.innerHTML = '';
    return;
  }
  const leftCar = getCarById(
    selectedLeftId,
    selectedLeftEngineId,
    selectedLeftGearboxId,
    isEnthusiastMode() ? selectedLeftStageId : null
  );
  const rightCar = getCarById(
    selectedRightId,
    selectedRightEngineId,
    selectedRightGearboxId,
    isEnthusiastMode() ? selectedRightStageId : null
  );
  const prevList = statsCenterEl.querySelector('.stats-rows-list');
  const prevScrollTop = prevList ? prevList.scrollTop : 0;

  statsCenterEl.innerHTML = buildFusedStatConsoleHtml(leftCar, rightCar);
  const nextList = statsCenterEl.querySelector('.stats-rows-list');
  if (nextList) nextList.scrollTop = prevScrollTop;
  bindStatColumnEvents();
}

function renderEngineSelector(side, resolvedCar) {
  const ui = t();
  const pillSpan = document.getElementById(side === 'left' ? 'spec-pill-left' : 'spec-pill-right');
  const dropdown = document.getElementById(
    side === 'left' ? 'engine-dropdown-left' : 'engine-dropdown-right'
  );
  const btn = document.getElementById(side === 'left' ? 'engine-btn-left' : 'engine-btn-right');
  if (!pillSpan || !dropdown || !btn) return;

  const crownedIds = getCrownedEngineIdsByFuel(
    resolvedCar.id,
    resolvedCar.engines,
    resolvedCar.defaultEngineId
  );
  const triggerWarnHtml = buildEngineTriggerWarningHtml(
    resolvedCar,
    ui,
    crownedIds.has(resolvedCar.selectedEngineId)
  );
  pillSpan.innerHTML = `<span>${formatPowerUnit(resolvedCar.engineBadge)}</span>${triggerWarnHtml}`;
  const categories = [
    { key: 'petrol', label: ui.engineCategoryPetrol },
    { key: 'diesel', label: ui.engineCategoryDiesel },
    { key: 'hybrid', label: ui.engineCategoryHybrid }
  ];

  const groupsHtml = categories
    .map((cat) => {
      const list = sortEnginesByHp(
        resolvedCar.engines.filter((eng) => getEngineCategory(eng) === cat.key),
        resolvedCar.id
      );
      if (!list.length) return '';
      const itemsHtml = list
        .map((eng) => {
          const cand = getCarById(resolvedCar.id, eng.id);
          const isCrowned = crownedIds.has(eng.id);
          const relMeta = getEngineReliabilityMeta(cand, ui, isCrowned);
          const rowRiskClass = relMeta && relMeta.rowClass ? relMeta.rowClass : '';
          const inner = buildEngineOptionInnerHtml(
            resolvedCar.id,
            resolvedCar.defaultEngineId,
            eng,
            cand,
            ui,
            true,
            isCrowned
          );
          return `<button type="button" class="engine-option-btn ${eng.id === resolvedCar.selectedEngineId ? 'active' : ''} ${rowRiskClass}" data-engine-id="${eng.id}">${inner}</button>`;
        })
        .join('');
      return `<div class="engine-custom-group-box fuel-${cat.key}"><div class="engine-custom-group">${cat.label}</div>${itemsHtml}</div>`;
    })
    .join('');

  dropdown.innerHTML = `<div class="engine-dropdown-header">${ui.selectEngineHeader}</div>${groupsHtml}`;
  dropdown.querySelectorAll('[data-engine-id]').forEach((optBtn) => {
    optBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const chosenId = optBtn.getAttribute('data-engine-id');
      if (side === 'left') {
        selectedLeftEngineId = chosenId;
        selectedLeftGearboxId = null;
      } else {
        selectedRightEngineId = chosenId;
        selectedRightGearboxId = null;
      }
      if (selectedLeftId && selectedRightId) smashPickerForceOpen = false;
      setPopupOpen(btn, dropdown, false);
      updateArena();
    });
  });
}

function renderGearboxSelector(side, resolvedCar) {
  const ui = t();
  const iconSlot = document.getElementById(
    side === 'left' ? 'gearbox-icon-left' : 'gearbox-icon-right'
  );
  const pillSpan = document.getElementById(
    side === 'left' ? 'gearbox-pill-left' : 'gearbox-pill-right'
  );
  const dropdown = document.getElementById(
    side === 'left' ? 'gearbox-dropdown-left' : 'gearbox-dropdown-right'
  );
  const btn = document.getElementById(side === 'left' ? 'gearbox-btn-left' : 'gearbox-btn-right');
  if (!pillSpan || !dropdown || !btn) return;

  const gearboxes = resolvedCar.availableGearboxes || [];
  const activeGb = resolvedCar.selectedGearbox || gearboxes[0];
  if (!activeGb) return;
  if (iconSlot) iconSlot.innerHTML = getGearboxIconSvg(activeGb.category);
  pillSpan.textContent = resolveGearboxText(activeGb.shortLabel || activeGb.label);

  const defaultGbId = resolvedCar.defaultGearboxId || gearboxes[0]?.id;
  const groupsHtml = buildGearboxMenuGroupsHtml(
    resolvedCar.id,
    resolvedCar.selectedEngineId,
    gearboxes,
    resolvedCar.selectedGearboxId,
    defaultGbId,
    ui,
    { optionClass: 'engine-option-btn', dataAttr: 'data-gearbox-id' }
  );
  dropdown.innerHTML = `<div class="engine-dropdown-header">${ui.selectGearboxHeader}</div>${groupsHtml}`;

  dropdown.querySelectorAll('[data-gearbox-id]').forEach((optBtn) => {
    optBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const chosenGbId = optBtn.getAttribute('data-gearbox-id');
      if (side === 'left') selectedLeftGearboxId = chosenGbId;
      else selectedRightGearboxId = chosenGbId;
      setPopupOpen(btn, dropdown, false);
      updateArena();
    });
  });
}

function renderStageSelector(side, resolvedCar) {
  const gbBtn = document.getElementById(side === 'left' ? 'gearbox-btn-left' : 'gearbox-btn-right');
  const hostRow = gbBtn?.parentElement?.parentElement;
  if (!hostRow) return;

  const barId = side === 'left' ? 'duel-stage-bar-left' : 'duel-stage-bar-right';
  let bar = document.getElementById(barId);
  const stages = resolvedCar?.availableStages || [];
  if (!isEnthusiastMode() || stages.length <= 1) {
    if (bar) bar.remove();
    return;
  }

  const ui = t();
  if (!bar) {
    bar = document.createElement('div');
    bar.id = barId;
    bar.className = 'duel-stage-bar';
    hostRow.appendChild(bar);
  }
  const activeStageId = resolvedCar.selectedStageId || 'stock';
  const stageLabels = {};
  if (typeof TUNING_STAGE_ORDER !== 'undefined') {
    TUNING_STAGE_ORDER.forEach((st) => {
      stageLabels[st.id] = st.label[currentLang] || st.label.en;
    });
  }

  bar.innerHTML = `<span class="duel-stage-kicker">${ui.tuningStageLabel || 'Stage'}:</span>${stages
    .map((st) => {
      const lbl = st.label?.[currentLang] || st.label?.en || stageLabels[st.id] || st.id;
      return `<button type="button" class="duel-stage-pill ${st.id === activeStageId ? 'active' : ''}" data-duel-stage="${st.id}" title="${escapeHtmlAttr(`${lbl} — ${formatPowerUnit(`${st.hp} HP`)}`)}">${lbl}</button>`;
    })
    .join('')}`;

  bar.querySelectorAll('[data-duel-stage]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const chosen = btn.getAttribute('data-duel-stage') || 'stock';
      if (side === 'left') selectedLeftStageId = chosen;
      else selectedRightStageId = chosen;
      updateArena();
    });
  });
}

let activeTraitsScrollDriver = null;
let traitsScrollResetTimer = null;

function bindTraitsScrollSync() {
  const traitsLeft = document.getElementById('traits-left');
  const traitsRight = document.getElementById('traits-right');
  if (!traitsLeft || !traitsRight || traitsLeft.dataset.scrollSyncBound === '1') return;

  traitsLeft.dataset.scrollSyncBound = '1';
  traitsRight.dataset.scrollSyncBound = '1';
  const markDriver = (side) => {
    activeTraitsScrollDriver = side;
    if (traitsScrollResetTimer) clearTimeout(traitsScrollResetTimer);
    traitsScrollResetTimer = setTimeout(() => {
      activeTraitsScrollDriver = null;
    }, 140);
  };
  ['wheel', 'touchstart', 'pointerdown'].forEach((evt) => {
    traitsLeft.addEventListener(evt, () => markDriver('left'), { passive: true });
    traitsRight.addEventListener(evt, () => markDriver('right'), { passive: true });
  });
  const syncPair = (src, dst, side) => {
    if (activeTraitsScrollDriver && activeTraitsScrollDriver !== side) return;
    const srcMax = src.scrollHeight - src.clientHeight;
    const dstMax = dst.scrollHeight - dst.clientHeight;
    if (srcMax <= 0 || dstMax <= 0) return;
    markDriver(side);
    const nextTop = (src.scrollTop / srcMax) * dstMax;
    if (Math.abs(dst.scrollTop - nextTop) >= 1) dst.scrollTop = nextTop;
  };
  traitsLeft.addEventListener('scroll', () => syncPair(traitsLeft, traitsRight, 'left'), {
    passive: true
  });
  traitsRight.addEventListener('scroll', () => syncPair(traitsRight, traitsLeft, 'right'), {
    passive: true
  });
}

function syncCarViewportAlignment() {
  bindTraitsScrollSync();
  const traitsLeft = document.getElementById('traits-left');
  const traitsRight = document.getElementById('traits-right');
  const viewportLeft = document.querySelector('.viewport-left');
  const viewportRight = document.querySelector('.viewport-right');
  if (!traitsLeft || !traitsRight) return;

  if (viewportLeft && viewportRight) {
    viewportLeft.style.paddingTop = '';
    viewportRight.style.paddingTop = '';
  }

  if (window.innerWidth <= 1080) {
    [traitsLeft, traitsRight].forEach((el) => {
      el.style.height = '';
      el.style.minHeight = '';
      el.style.maxHeight = '';
      el.style.overflowY = '';
    });
    return;
  }

  let maxH = 240;
  if (viewportLeft) {
    const vpRect = viewportLeft.getBoundingClientRect();
    const imgWrap = viewportLeft.querySelector('.car-image-wrapper');
    const imgBottom = imgWrap ? imgWrap.getBoundingClientRect().bottom : vpRect.top;
    maxH = Math.max(240, Math.floor(vpRect.bottom - 78 - imgBottom));
  }

  [traitsLeft, traitsRight].forEach((el) => {
    el.style.overflowY = 'hidden';
    el.style.height = 'auto';
    el.style.minHeight = '0px';
    el.style.maxHeight = `${maxH}px`;
  });
  const leftScroll = traitsLeft.scrollHeight;
  const rightScroll = traitsRight.scrollHeight;
  const targetH = Math.min(Math.max(leftScroll, rightScroll), maxH);
  const applyBox = (el, scrollH) => {
    el.style.height = scrollH > maxH ? `${targetH}px` : 'auto';
    el.style.minHeight = `${targetH}px`;
    el.style.overflowY = scrollH > maxH ? 'auto' : 'visible';
  };
  applyBox(traitsLeft, leftScroll);
  applyBox(traitsRight, rightScroll);
}
