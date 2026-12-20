// ============================================================================
// AUTO DUEL — Top 10 Ranking Leaderboard Rendering & Events
// ============================================================================

function renderTop10RankingLoading() {
  const stage = document.getElementById('ranking-stage');
  if (!stage) return;
  const ui = t();
  stage.innerHTML = `
    <div class="ranking-shell">
      <div class="ranking-loading-box">
        <span class="ranking-loading-spinner" aria-hidden="true"></span>
        <span>${ui.rankingLoading}</span>
      </div>
    </div>
  `;
}

function getRankingItemPresentation(item, activeBoard, ui) {
  const metric = formatRankingMetricDisplay(item, activeBoard.id);
  const mirrorCls = item.imageFacing === 'left' ? 'is-mirrored' : '';
  const isC1 = isRankingSlotSelected(
    selectedLeftId,
    selectedLeftEngineId,
    selectedLeftGearboxId,
    item.carId,
    item.engineId,
    item.gbId
  );
  const isC2 = isRankingSlotSelected(
    selectedRightId,
    selectedRightEngineId,
    selectedRightGearboxId,
    item.carId,
    item.engineId,
    item.gbId
  );
  const selCls = isC1 ? 'is-c1-selected' : isC2 ? 'is-c2-selected' : '';
  const duelCls = isC1 ? 'is-c1' : isC2 ? 'is-c2' : '';
  const duelLabel = isC1
    ? `<span class="ranking-duel-default">${ui.car1Tag} ✓</span><span class="ranking-duel-hover">${ui.car1Tag} ✕</span>`
    : isC2
      ? `<span class="ranking-duel-default">${ui.opponentTag} ✓</span><span class="ranking-duel-hover">${ui.opponentTag} ✕</span>`
      : ui.rankingDuelBtn;
  const gbAttr = item.gbId ? `data-ranking-gb="${escapeHtmlAttr(item.gbId)}"` : '';
  const secHtml = metric.secondary
    ? `<span class="ranking-metric-sub ${activeBoard.id === 'overall' ? 'ranking-price-val' : ''}">${metric.secondary}</span>`
    : '';
  return { metric, mirrorCls, selCls, duelCls, duelLabel, gbAttr, secHtml };
}

function buildRankingPodiumCardHtml(item, rank, activeBoard, ui) {
  const tierCls =
    rank === 1 ? 'is-gold' : rank === 2 ? 'is-silver' : rank === 3 ? 'is-bronze' : 'is-standard';
  const { metric, mirrorCls, selCls, duelCls, duelLabel, gbAttr, secHtml } =
    getRankingItemPresentation(item, activeBoard, ui);
  const originMetaHtml = item.originShort ? ` · ${item.originShort}` : '';
  const priceMetaHtml = item.priceDisplay
    ? ` · <span class="ranking-price-val">${item.priceDisplay}</span>`
    : '';
  return `
    <article class="ranking-podium-card ${tierCls} ${selCls}" data-ranking-open="${item.carId}" data-ranking-eng="${escapeHtmlAttr(item.engineId)}" ${gbAttr}>
      <div class="ranking-podium-top">
        <span class="ranking-medal-badge ${tierCls}">#${rank}</span>
        <span class="ranking-card-num">#${item.number} · ${getCarTypeLabel(item.carType)}</span>
        <span class="roster-class-pill ${item.piClassCss}">${item.piBadgeText} ${item.piScore}</span>
      </div>
      <div class="ranking-podium-img-wrap">
        <img class="ranking-podium-img ${mirrorCls}" src="${item.thumb}" alt="${escapeHtmlAttr(item.gridLabel)}" loading="lazy" />
      </div>
      <div class="ranking-podium-body">
        <div class="ranking-podium-body-main">
          <h3 class="ranking-podium-title">${item.gridLabel}</h3>
          <div class="ranking-podium-eng">${item.engineBadge}</div>
          <div class="ranking-podium-meta">${item.yearMake}${originMetaHtml}${priceMetaHtml}</div>
        </div>
        <span class="ranking-podium-gb-pill ${item.gbCategory === 'automatic' ? 'is-automatic' : 'is-manual'}">
          ${getGearboxIconSvg(item.gbCategory)}
          <span>${item.gbLabel}</span>
        </span>
      </div>
      <div class="ranking-podium-footer">
        <div class="ranking-metric-readout">
          <span class="ranking-metric-kicker">${ui[activeBoard.metricKey]}</span>
          <span class="ranking-metric-val">${metric.primary}</span>
          ${secHtml}
        </div>
        <button type="button" class="ranking-duel-btn ${duelCls}" data-ranking-duel="${item.carId}" data-ranking-eng="${escapeHtmlAttr(item.engineId)}" ${gbAttr}>${duelLabel}</button>
      </div>
    </article>
  `;
}

function buildRankingListRowHtml(item, rank, activeBoard, ui) {
  const { metric, mirrorCls, selCls, duelCls, duelLabel, gbAttr, secHtml } =
    getRankingItemPresentation(item, activeBoard, ui);
  return `
    <div class="ranking-list-row ${selCls}" data-ranking-open="${item.carId}" data-ranking-eng="${escapeHtmlAttr(item.engineId)}" ${gbAttr}>
      <div class="ranking-row-rank">#${rank}</div>
      <div class="ranking-row-thumb-wrap">
        <img class="ranking-row-thumb ${mirrorCls}" src="${item.thumb}" alt="${escapeHtmlAttr(item.gridLabel)}" loading="lazy" />
      </div>
      <div class="ranking-row-main">
        <div class="ranking-row-title-line">
          <span class="ranking-row-title">${item.gridLabel}</span>
          <span class="ranking-row-year">${item.yearMake}${item.originShort ? ` · ${item.originShort}` : ''}</span>
          <span class="ranking-row-type">${getCarTypeLabel(item.carType)}</span>
        </div>
        <div class="ranking-row-eng">${item.engineBadge} • ${item.gbLabel}</div>
      </div>
      <div class="ranking-row-metric">
        <span class="ranking-metric-kicker">${ui[activeBoard.metricKey]}</span>
        <span class="ranking-metric-val">${metric.primary}</span>
        ${secHtml}
      </div>
      <div class="ranking-row-actions">
        <span class="roster-class-pill ${item.piClassCss}">${item.piBadgeText} ${item.piScore}</span>
        <button type="button" class="ranking-duel-btn ${duelCls}" data-ranking-duel="${item.carId}" data-ranking-eng="${escapeHtmlAttr(item.engineId)}" ${gbAttr}>${duelLabel}</button>
      </div>
    </div>
  `;
}

function buildRankingResultsHtml(top10, totalEligible, activeBoard, ui) {
  if (top10.length === 0) return `<div class="ranking-empty-box">${ui.rankingEmpty}</div>`;
  const cardsHtml = top10
    .map((item, idx) => buildRankingPodiumCardHtml(item, idx + 1, activeBoard, ui))
    .join('');

  const showMoreFrom = top10.length + 1;
  const showMoreTo = Math.min(100, totalEligible, top10.length + 5);
  const showMoreLabel =
    showMoreFrom === showMoreTo
      ? ui.rankingShowMore.replace('–#{to}', '').replace('{from}', String(showMoreFrom))
      : ui.rankingShowMore
          .replace('{from}', String(showMoreFrom))
          .replace('{to}', String(showMoreTo));
  const showMoreHtml =
    totalEligible > top10.length && top10.length < 100
      ? `<div class="ranking-more-wrap"><button type="button" class="ranking-more-btn" data-ranking-show-more="true">${showMoreLabel}</button></div>`
      : '';

  return `
    <div class="ranking-podium">${cardsHtml}</div>
    ${showMoreHtml}
  `;
}

function refreshRankingResultsLive() {
  const ui = t();
  const activeBoard = RANKING_BOARDS.find((b) => b.id === rankingBoard) || RANKING_BOARDS[0];
  const { top10, totalEligible } = collectRankingEntries();
  const filtersActive = hasActiveRankingFilters();
  const ceiling = getRankingPriceCeiling();

  const resultsEl = document.getElementById('ranking-results-container');
  if (resultsEl)
    resultsEl.innerHTML = buildRankingResultsHtml(top10, totalEligible, activeBoard, ui);

  setTextById('ranking-count-pill', ui.rankingCountLabel.replace('{n}', String(totalEligible)));
  setTextById(
    'ranking-budget-btn-label',
    rankingMaxPrice > 0
      ? formatRankingBudgetOptionLabel(rankingMaxPrice, ui)
      : ui.rankingBudgetLabel
  );
  setTextById('ranking-budget-readout', formatRankingBudgetOptionLabel(rankingMaxPrice, ui));

  const budgetTrig = document.getElementById('ranking-budget-trigger');
  if (budgetTrig) budgetTrig.classList.toggle('has-budget', rankingMaxPrice > 0);
  const resetBtn = document.getElementById('ranking-reset-all-btn');
  if (resetBtn) {
    resetBtn.classList.toggle('is-active', filtersActive);
    resetBtn.disabled = !filtersActive;
  }
  const clearBtn = document.getElementById('ranking-budget-clear-btn');
  if (clearBtn) clearBtn.disabled = rankingMaxPrice === 0;

  const sliderEl = document.getElementById('ranking-budget-slider');
  if (sliderEl && document.activeElement !== sliderEl) {
    sliderEl.value = String(
      rankingMaxPrice > 0 ? Math.min(ceiling, Math.max(3000, rankingMaxPrice)) : ceiling + 1000
    );
  }
  const inputEl = document.getElementById('ranking-budget-input');
  if (inputEl && document.activeElement !== inputEl) {
    inputEl.value = rankingMaxPrice > 0 ? String(rankingMaxPrice) : '';
  }
  document.querySelectorAll('#ranking-budget-menu .ranking-budget-preset').forEach((btn) => {
    const amt = parseInt(btn.dataset.rankingBudgetOpt, 10) || 0;
    btn.classList.toggle('active', amt === rankingMaxPrice);
  });
}

function buildRankingContenderChipHtml(carId, engId, tagLabel, chipCls, clearAttr, ui) {
  if (!carId) return '';
  const base = getBaseCarById(carId);
  const engObj = base && (base.engines || []).find((e) => e.id === (engId || base.defaultEngineId));
  const label = base ? base.gridLabel || base.shortTitle : carId;
  const engTxt = engObj ? ` · ${formatPowerUnit(engObj.engineBadge)}` : '';
  return `
    <span class="${chipCls}">
      <span class="${chipCls === 'ranking-c1-chip' ? 'ranking-c1-tag' : 'ranking-c2-tag'}">${tagLabel}</span>
      <span class="ranking-c1-name">${label}${engTxt}</span>
      <button type="button" class="ranking-c1-clear" ${clearAttr}="true" title="${escapeHtmlAttr(ui.closeBtn)}">✕</button>
    </span>
  `;
}

function buildRankingHeaderHtml(activeBoard, totalEligible, customWeights, ui) {
  let subtitleHtml = ui[activeBoard.subKey] || '';
  if (activeBoard.id === 'overall' && subtitleHtml.includes('{weights}')) {
    const linkBtn = `<button type="button" class="ranking-weights-hint-link" data-ranking-weights-hint="true">${ui.rankingWeightsLinkText}</button>`;
    subtitleHtml = subtitleHtml.replace('{weights}', linkBtn);
  }
  const c1Chip = buildRankingContenderChipHtml(
    selectedLeftId,
    selectedLeftEngineId,
    ui.car1Tag,
    'ranking-c1-chip',
    'data-ranking-clear-c1',
    ui
  );
  const c2Chip = buildRankingContenderChipHtml(
    selectedRightId,
    selectedRightEngineId,
    ui.opponentTag,
    'ranking-c2-chip',
    'data-ranking-clear-c2',
    ui
  );
  const weightsPill =
    activeBoard.usesWeights && customWeights
      ? `<button type="button" class="ranking-weights-pill" data-ranking-reset-weights="true" title="${escapeHtmlAttr(ui.rankingWeightsReset)}"><span>${ui.rankingWeightsActive}</span><span class="ranking-weights-clear" aria-hidden="true">✕</span></button>`
      : '';
  const stageToggle =
    isEnthusiastMode() && activeBoard.supportsStageToggle
      ? `<div class="ranking-stage-toggle" role="group" aria-label="${escapeHtmlAttr(ui.tuningStageLabel)}">
          <button type="button" class="ranking-stage-btn ${rankingStageMode === 'stock' ? 'active' : ''}" data-ranking-stage-mode="stock">${ui.rankingStageStock}</button>
          <button type="button" class="ranking-stage-btn ${rankingStageMode === 'tuned' ? 'active' : ''}" data-ranking-stage-mode="tuned">${ui.rankingStageTuned}</button>
        </div>`
      : '';
  const weightsSub = customWeights
    ? ui.stageWeightsSubActive || 'Custom active ✓'
    : ui.stageWeightsSubDefault || 'Tailor scores to you';

  return `
    <div class="ranking-header">
      <div class="ranking-header-copy">
        <h2 class="ranking-title">${ui.rankingTitle}</h2>
        <p class="ranking-subtitle">${subtitleHtml}</p>
      </div>
      <button type="button" class="stage-weights-cta-btn ${customWeights ? 'has-custom-weights' : ''}" id="ranking-weights-cta-btn" data-open-weights-cta="true">
        <svg class="stage-weights-cta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line>
          <line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line>
          <line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>
        </svg>
        <span class="stage-weights-cta-copy">
          <span class="stage-weights-cta-title">${ui.stageWeightsTitle || 'PRIORITY WEIGHTS'}</span>
          <span class="stage-weights-cta-sub">${weightsSub}</span>
        </span>
        <span class="stage-weights-cta-dot" aria-hidden="true"></span>
      </button>
      <div class="ranking-header-right">
        ${stageToggle}
        <div class="ranking-contenders-slot">${c1Chip}${c2Chip}</div>
        <div class="ranking-header-meta">
          ${weightsPill}
          <span class="ranking-count-pill" id="ranking-count-pill">${ui.rankingCountLabel.replace('{n}', String(totalEligible))}</span>
        </div>
      </div>
    </div>
  `;
}

function buildRankingBoardsBarHtml(boards, activeBoard, ui) {
  const overallBoard = boards[0];
  const boardTabsHtml = boards
    .slice(1)
    .map(
      (b) =>
        `<button type="button" class="ranking-board-tab ${b.id === activeBoard.id ? 'active' : ''}" data-ranking-board="${b.id}">${ui[b.labelKey]}</button>`
    )
    .join('');

  const ceiling = getRankingPriceCeiling();
  const sliderMax = ceiling + 1000;
  const sliderVal =
    rankingMaxPrice > 0 ? Math.min(ceiling, Math.max(3000, rankingMaxPrice)) : sliderMax;
  const activeBudgetLabel =
    rankingMaxPrice > 0
      ? formatRankingBudgetOptionLabel(rankingMaxPrice, ui)
      : ui.rankingBudgetLabel;
  const presetsHtml = RANKING_BUDGET_PRESETS.map(
    (amt) =>
      `<button type="button" class="ranking-budget-preset ${rankingMaxPrice === amt ? 'active' : ''}" data-ranking-budget-opt="${amt}">€${Math.round(amt / 1000)}k</button>`
  ).join('');

  return `
    <div class="ranking-boards-bar" role="tablist" aria-label="${escapeHtmlAttr(ui.rankingTitle)}">
      <button type="button" class="ranking-overall-btn ${activeBoard.id === 'overall' ? 'active' : ''}" data-ranking-board="overall">
        ${getRankingOverallIconSvg()}<span>${ui[overallBoard.labelKey]}</span>
      </button>
      <span class="ranking-boards-divider" aria-hidden="true"></span>
      <div class="ranking-boards-slider">
        <button type="button" class="ranking-boards-arrow is-hidden" id="ranking-boards-prev" data-ranking-scroll="-1" aria-label="Scroll left" disabled>‹</button>
        <div class="ranking-boards-tabs" id="ranking-boards-tabs">${boardTabsHtml}</div>
        <button type="button" class="ranking-boards-arrow is-hidden" id="ranking-boards-next" data-ranking-scroll="1" aria-label="Scroll right" disabled>›</button>
      </div>
      <span class="ranking-boards-divider" aria-hidden="true"></span>
      <div class="ranking-budget-wrap ${rankingOpenDropdown === 'budget' ? 'open' : ''}" id="ranking-budget-wrap">
        <button type="button" class="ranking-budget-btn ${rankingMaxPrice > 0 ? 'has-budget' : ''}" id="ranking-budget-trigger" data-ranking-budget-trigger="true" aria-expanded="${rankingOpenDropdown === 'budget'}">
          <span class="ranking-budget-coin" aria-hidden="true">€</span>
          <span id="ranking-budget-btn-label">${activeBudgetLabel}</span>
          <span class="ranking-budget-chevron">▾</span>
        </button>
        <div class="ranking-budget-menu" id="ranking-budget-menu" role="menu">
          <div class="ranking-budget-head">
            <span class="ranking-budget-readout" id="ranking-budget-readout">${formatRankingBudgetOptionLabel(rankingMaxPrice, ui)}</span>
            <button type="button" class="ranking-budget-clear-btn" id="ranking-budget-clear-btn" data-ranking-budget-opt="0" ${rankingMaxPrice === 0 ? 'disabled' : ''}>${ui.rankingBudgetAll}</button>
          </div>
          <div class="ranking-budget-slider-wrap">
            <input type="range" class="ranking-budget-slider" id="ranking-budget-slider" min="3000" max="${sliderMax}" step="1000" value="${sliderVal}" data-ceiling="${ceiling}" />
            <div class="ranking-budget-scale"><span>€3k</span><span>${ui.rankingBudgetAll}</span></div>
          </div>
          <div class="ranking-budget-stepper-row">
            <button type="button" class="ranking-budget-step-btn" data-ranking-budget-step="-1000">−1k</button>
            <label class="ranking-budget-input-wrap"><span>€</span><input type="number" class="ranking-budget-input" id="ranking-budget-input" min="1000" max="500000" step="1000" value="${rankingMaxPrice > 0 ? rankingMaxPrice : ''}" placeholder="${escapeHtmlAttr(ui.rankingBudgetPlaceholder)}" /></label>
            <button type="button" class="ranking-budget-step-btn" data-ranking-budget-step="1000">+1k</button>
          </div>
          <div class="ranking-budget-presets">${presetsHtml}</div>
        </div>
      </div>
    </div>
  `;
}

function buildRankingDropdownHtml(key, iconSvg, triggerLabel, hasSel, optionsHtml) {
  const isOpen = rankingOpenDropdown === key;
  return `
    <div class="ranking-dd-wrap ${isOpen ? 'open' : ''}" data-ranking-dd="${key}">
      <button type="button" class="ranking-dd-btn ${hasSel ? 'has-selection' : ''}" data-ranking-dd-trigger="${key}" aria-expanded="${isOpen}">
        ${iconSvg}<span>${triggerLabel}</span><span class="ranking-dd-chevron">▾</span>
      </button>
      <div class="ranking-dd-menu" role="menu">${optionsHtml}</div>
    </div>
  `;
}

function buildRankingFiltersBarHtml(filtersActive, ui) {
  const bodyTypes = getActiveCarTypeOrder();
  const modelsOpts = [
    `<button type="button" class="ranking-dd-opt ${rankingBodyFilters.size === 0 ? 'active' : ''}" data-ranking-body="all"><span>${ui.filterAll}</span><span class="ranking-dd-check">${rankingBodyFilters.size === 0 ? '✓' : ''}</span></button>`,
    ...bodyTypes.map((bt) => {
      const act = rankingBodyFilters.has(bt);
      return `<button type="button" class="ranking-dd-opt ${act ? 'active' : ''}" data-ranking-body="${bt}"><span>${getCarTypeLabel(bt)}</span><span class="ranking-dd-check">${act ? '✓' : ''}</span></button>`;
    })
  ].join('');

  const fuelOptions = [
    { id: 'petrol', label: ui.rankingFuelPetrol },
    { id: 'diesel', label: ui.rankingFuelDiesel },
    { id: 'hybrid', label: ui.rankingFuelHybrid }
  ];
  const fuelsOpts = [
    `<button type="button" class="ranking-dd-opt ${rankingFuelFilters.size === 0 ? 'active' : ''}" data-ranking-fuel="all"><span>${ui.rankingFuelAll}</span><span class="ranking-dd-check">${rankingFuelFilters.size === 0 ? '✓' : ''}</span></button>`,
    ...fuelOptions.map((f) => {
      const act = rankingFuelFilters.has(f.id);
      return `<button type="button" class="ranking-dd-opt ${act ? 'active' : ''}" data-ranking-fuel="${f.id}"><span>${f.label}</span><span class="ranking-dd-check">${act ? '✓' : ''}</span></button>`;
    })
  ].join('');

  const gbOptions = [
    { id: 'manual', label: ui.rankingGbManual },
    { id: 'automatic', label: ui.rankingGbAuto }
  ];
  const gbOpts = [
    `<button type="button" class="ranking-dd-opt ${rankingGearboxFilter === 'all' ? 'active' : ''}" data-ranking-gb-filter="all"><span>${ui.rankingGbAll}</span><span class="ranking-dd-check">${rankingGearboxFilter === 'all' ? '✓' : ''}</span></button>`,
    ...gbOptions.map((g) => {
      const act = rankingGearboxFilter === g.id;
      return `<button type="button" class="ranking-dd-opt ${act ? 'active' : ''}" data-ranking-gb-filter="${g.id}"><span>${g.label}</span><span class="ranking-dd-check">${act ? '✓' : ''}</span></button>`;
    })
  ].join('');

  const originOpts = buildOriginDropdownOptionsHtml(getActiveRoster(), rankingOriginFilter, {
    optionClass: 'ranking-dd-opt',
    continentClass: 'is-origin-continent',
    countryClass: 'is-origin-country',
    countClass: 'ranking-dd-check',
    selectedClass: 'active',
    dataAttr: 'data-ranking-origin',
    allLabel: ui.originAll,
    allCheck: (sel) => `<span class="ranking-dd-check">${sel ? '✓' : ''}</span>`
  });

  const modelsLbl = formatRankingFilterTriggerLabel(
    ui.rankingFilterModels,
    bodyTypes.filter((bt) => rankingBodyFilters.has(bt)).map((bt) => getCarTypeLabel(bt))
  );
  const fuelsLbl = formatRankingFilterTriggerLabel(
    ui.rankingFilterFuels,
    fuelOptions.filter((f) => rankingFuelFilters.has(f.id)).map((f) => f.label)
  );
  const activeGbObj = gbOptions.find((g) => g.id === rankingGearboxFilter);
  const gbLbl = activeGbObj
    ? `${ui.rankingFilterGearboxes}: ${activeGbObj.label}`
    : ui.rankingFilterGearboxes;
  const originLbl =
    rankingOriginFilter !== 'all'
      ? `${ui.rankingFilterOrigin}: ${formatOriginFilterLabel(rankingOriginFilter, ui.originAll)}`
      : ui.rankingFilterOrigin;

  return `
    <div class="ranking-filters-bar">
      <div class="ranking-filters-left">
        ${buildRankingDropdownHtml('models', getRankingModelsIconSvg(), modelsLbl, rankingBodyFilters.size > 0, modelsOpts)}
        ${buildRankingDropdownHtml('fuels', getRankingFuelIconSvg(), fuelsLbl, rankingFuelFilters.size > 0, fuelsOpts)}
        ${buildRankingDropdownHtml('gearboxes', getRankingGearbox5IconSvg(), gbLbl, rankingGearboxFilter !== 'all', gbOpts)}
        ${buildRankingDropdownHtml('origin', getRankingOriginIconSvg(), originLbl, rankingOriginFilter !== 'all', originOpts)}
      </div>
      <div class="ranking-filters-right">
        <div class="ranking-scope-toggle" role="group">
          <button type="button" class="ranking-scope-btn ${rankingPerModel ? 'active' : ''}" data-ranking-scope="model">${ui.rankingScopePerModel}</button>
          <button type="button" class="ranking-scope-btn ${!rankingPerModel ? 'active' : ''}" data-ranking-scope="all">${ui.rankingScopeAllEngines}</button>
        </div>
        <button type="button" class="ranking-reset-btn ${filtersActive ? 'is-active' : ''}" id="ranking-reset-all-btn" data-ranking-reset-all="true" ${filtersActive ? '' : 'disabled'}>${ui.rankingResetAll}</button>
      </div>
    </div>
  `;
}

function clampOpenRankingDropdown() {
  const menu = document.querySelector('#ranking-stage .ranking-dd-wrap.open .ranking-dd-menu');
  if (!menu) return;
  const margin = 12;
  menu.style.left = '0px';
  menu.style.right = 'auto';
  const rect = menu.getBoundingClientRect();
  let shiftX = 0;
  if (rect.right > window.innerWidth - margin) {
    shiftX = window.innerWidth - margin - rect.right;
  }
  if (rect.left + shiftX < margin) {
    shiftX = margin - rect.left;
  }
  if (shiftX !== 0) menu.style.left = `${Math.round(shiftX)}px`;
}

function renderTop10Ranking() {
  const stage = document.getElementById('ranking-stage');
  if (!stage) return;
  const ui = t();
  if (!RANKING_BOARDS.some((b) => b.id === rankingBoard)) rankingBoard = 'overall';
  const boards = getActiveRankingBoards();
  const activeBoard = boards.find((b) => b.id === rankingBoard) || boards[0];
  const { top10, totalEligible } = collectRankingEntries();
  const customWeights = typeof hasCustomPillarWeights === 'function' && hasCustomPillarWeights();
  const filtersActive = hasActiveRankingFilters();
  const prevTabsEl = stage.querySelector('.ranking-boards-tabs');
  const prevScrollLeft = prevTabsEl ? prevTabsEl.scrollLeft : 0;

  stage.innerHTML = `
    <div class="ranking-shell">
      ${buildRankingHeaderHtml(activeBoard, totalEligible, customWeights, ui)}
      ${buildRankingBoardsBarHtml(boards, activeBoard, ui)}
      ${buildRankingFiltersBarHtml(filtersActive, ui)}
      <div id="ranking-results-container">${buildRankingResultsHtml(top10, totalEligible, activeBoard, ui)}</div>
    </div>
  `;

  const tabsEl = document.getElementById('ranking-boards-tabs');
  if (tabsEl) {
    if (prevScrollLeft > 0) tabsEl.scrollLeft = prevScrollLeft;
    tabsEl.addEventListener('scroll', syncRankingBoardsArrows, { passive: true });
    syncRankingBoardsArrows();
  }
  if (rankingOpenDropdown) requestAnimationFrame(clampOpenRankingDropdown);
  if (typeof maybeStartPageTour === 'function') maybeStartPageTour('ranking');
}

function syncRankingBoardsArrows() {
  const tabsEl = document.getElementById('ranking-boards-tabs');
  const prevBtn = document.getElementById('ranking-boards-prev');
  const nextBtn = document.getElementById('ranking-boards-next');
  if (!tabsEl || !prevBtn || !nextBtn) return;

  const hasOverflow = tabsEl.scrollWidth > tabsEl.clientWidth + 2;
  prevBtn.classList.toggle('is-hidden', !hasOverflow);
  nextBtn.classList.toggle('is-hidden', !hasOverflow);
  if (!hasOverflow) {
    tabsEl.classList.remove('has-fade-left', 'has-fade-right');
    return;
  }
  const canPrev = tabsEl.scrollLeft > 2;
  const canNext = tabsEl.scrollLeft + tabsEl.clientWidth < tabsEl.scrollWidth - 2;
  tabsEl.classList.toggle('has-fade-left', canPrev);
  tabsEl.classList.toggle('has-fade-right', canNext);
  prevBtn.disabled = !canPrev;
  nextBtn.disabled = !canNext;
}

function setRankingWeightsSpotlight(active) {
  const isActive = Boolean(active);
  const btn = document.getElementById('weight-menu-toggle-btn');
  if (btn) btn.classList.toggle('is-weights-spotlight', isActive);
  const ctaBtn = document.getElementById('ranking-weights-cta-btn');
  if (ctaBtn) ctaBtn.classList.toggle('is-weights-spotlight', isActive);
}

function applyRankingBudgetStep(delta) {
  const ceiling = getRankingPriceCeiling();
  if (rankingMaxPrice === 0) {
    rankingMaxPrice = delta < 0 ? ceiling : 10000;
  } else {
    rankingMaxPrice = Math.min(500000, Math.max(1000, rankingMaxPrice + delta));
  }
  rankingLimit = 10;
  refreshRankingResultsLive();
}

function handleRankingHeaderOrBudgetClick(event) {
  const scrollBtn = event.target.closest('[data-ranking-scroll]');
  if (scrollBtn) {
    const tabsEl = document.getElementById('ranking-boards-tabs');
    const dir = parseInt(scrollBtn.dataset.rankingScroll, 10) || 1;
    if (tabsEl) tabsEl.scrollBy({ left: dir * 240, behavior: 'smooth' });
    return true;
  }
  const stageModeBtn = event.target.closest('[data-ranking-stage-mode]');
  if (stageModeBtn) {
    event.stopPropagation();
    rankingStageMode =
      stageModeBtn.getAttribute('data-ranking-stage-mode') === 'tuned' ? 'tuned' : 'stock';
    renderTop10Ranking();
    return true;
  }
  const resetWeightsBtn = event.target.closest('[data-ranking-reset-weights]');
  if (resetWeightsBtn) {
    event.stopPropagation();
    pillarWeights = { ...getActiveDefaultWeights() };
    savePillarWeights();
    if (typeof renderWeightEqualizer === 'function') renderWeightEqualizer();
    updateArena();
    return true;
  }
  const weightsHint = event.target.closest('[data-ranking-weights-hint]');
  if (weightsHint) {
    event.stopPropagation();
    setRankingWeightsSpotlight(false);
    document.getElementById('weight-menu-toggle-btn')?.click();
    return true;
  }
  const budgetStepBtn = event.target.closest('[data-ranking-budget-step]');
  if (budgetStepBtn) {
    event.stopPropagation();
    applyRankingBudgetStep(parseInt(budgetStepBtn.dataset.rankingBudgetStep, 10) || 0);
    return true;
  }
  const budgetOpt = event.target.closest('[data-ranking-budget-opt]');
  if (budgetOpt) {
    event.stopPropagation();
    rankingMaxPrice = parseInt(budgetOpt.dataset.rankingBudgetOpt, 10) || 0;
    rankingLimit = 10;
    refreshRankingResultsLive();
    return true;
  }
  return false;
}

function toggleRankingSetFilter(setObj, val) {
  if (val === 'all') setObj.clear();
  else if (setObj.has(val)) setObj.delete(val);
  else setObj.add(val);
  rankingLimit = 10;
  renderTop10Ranking();
}

function handleRankingDropdownAndFilterClick(event) {
  const ddTrig = event.target.closest('[data-ranking-dd-trigger]');
  if (ddTrig) {
    event.stopPropagation();
    const which = ddTrig.dataset.rankingDdTrigger;
    rankingOpenDropdown = rankingOpenDropdown === which ? null : which;
    renderTop10Ranking();
    return true;
  }
  const budgetTrig = event.target.closest('[data-ranking-budget-trigger]');
  if (budgetTrig) {
    event.stopPropagation();
    rankingOpenDropdown = rankingOpenDropdown === 'budget' ? null : 'budget';
    renderTop10Ranking();
    return true;
  }
  const resetBtn = event.target.closest('[data-ranking-reset-all]');
  if (resetBtn) {
    rankingBodyFilters.clear();
    rankingFuelFilters.clear();
    rankingGearboxFilter = 'all';
    rankingOriginFilter = 'all';
    rankingMaxPrice = 0;
    rankingPerModel = true;
    rankingLimit = 10;
    rankingOpenDropdown = null;
    renderTop10Ranking();
    return true;
  }
  const bodyBtn = event.target.closest('[data-ranking-body]');
  if (bodyBtn) {
    event.stopPropagation();
    toggleRankingSetFilter(rankingBodyFilters, bodyBtn.dataset.rankingBody);
    return true;
  }
  const fuelBtn = event.target.closest('[data-ranking-fuel]');
  if (fuelBtn) {
    event.stopPropagation();
    toggleRankingSetFilter(rankingFuelFilters, fuelBtn.dataset.rankingFuel);
    return true;
  }
  const gbBtn = event.target.closest('[data-ranking-gb-filter]');
  if (gbBtn) {
    event.stopPropagation();
    rankingGearboxFilter = gbBtn.dataset.rankingGbFilter || 'all';
    rankingLimit = 10;
    renderTop10Ranking();
    return true;
  }
  const originBtn = event.target.closest('[data-ranking-origin]');
  if (originBtn) {
    event.stopPropagation();
    rankingOriginFilter = originBtn.dataset.rankingOrigin || 'all';
    rankingLimit = 10;
    rankingOpenDropdown = null;
    renderTop10Ranking();
    return true;
  }
  return false;
}

function handleRankingCardAndBoardClick(event) {
  const clearC1 = event.target.closest('[data-ranking-clear-c1]');
  if (clearC1) {
    event.stopPropagation();
    selectedLeftId = null;
    selectedLeftEngineId = null;
    selectedLeftGearboxId = null;
    updateArena();
    return;
  }
  const clearC2 = event.target.closest('[data-ranking-clear-c2]');
  if (clearC2) {
    event.stopPropagation();
    selectedRightId = null;
    selectedRightEngineId = null;
    selectedRightGearboxId = null;
    updateArena();
    return;
  }
  const duelBtn = event.target.closest('[data-ranking-duel]');
  if (duelBtn) {
    event.stopPropagation();
    sendRankingEntryToDuel(
      duelBtn.dataset.rankingDuel,
      duelBtn.dataset.rankingEng,
      duelBtn.dataset.rankingGb || null
    );
    return;
  }
  const boardBtn = event.target.closest('[data-ranking-board]');
  if (boardBtn) {
    rankingBoard = boardBtn.dataset.rankingBoard;
    rankingLimit = 10;
    renderTop10Ranking();
    if (typeof syncBrowserHistory === 'function') syncBrowserHistory();
    return;
  }
  const scopeBtn = event.target.closest('[data-ranking-scope]');
  if (scopeBtn) {
    rankingPerModel = scopeBtn.dataset.rankingScope === 'model';
    rankingLimit = 10;
    renderTop10Ranking();
    return;
  }
  const showMoreBtn = event.target.closest('[data-ranking-show-more]');
  if (showMoreBtn) {
    rankingLimit = Math.min(100, rankingLimit + 5);
    refreshRankingResultsLive();
    return;
  }
  const openEl = event.target.closest('[data-ranking-open]');
  if (openEl) {
    isRankingView = false;
    openVehicleView(
      openEl.dataset.rankingOpen,
      openEl.dataset.rankingEng || null,
      openEl.dataset.rankingGb || null
    );
  }
}

function bindTop10RankingEvents() {
  const stage = document.getElementById('ranking-stage');
  if (!stage || stage.dataset.rankingBound === 'true') return;
  stage.dataset.rankingBound = 'true';

  stage.addEventListener('mouseover', (e) => {
    if (e.target.closest('[data-ranking-weights-hint]')) setRankingWeightsSpotlight(true);
  });
  stage.addEventListener('mouseout', (e) => {
    const hint = e.target.closest('[data-ranking-weights-hint]');
    if (hint && (!e.relatedTarget || !hint.contains(e.relatedTarget)))
      setRankingWeightsSpotlight(false);
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('.ranking-dd-wrap, .ranking-budget-wrap') || rankingOpenDropdown === null)
      return;
    rankingOpenDropdown = null;
    document
      .querySelectorAll(
        '#ranking-stage .ranking-dd-wrap.open, #ranking-stage .ranking-budget-wrap.open'
      )
      .forEach((el) => {
        el.classList.remove('open');
        const btn = el.querySelector('[aria-expanded]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
  });
  window.addEventListener('resize', () => {
    syncRankingBoardsArrows();
    clampOpenRankingDropdown();
  });
  window.addEventListener('orientationchange', () => {
    requestAnimationFrame(clampOpenRankingDropdown);
  });

  stage.addEventListener('input', (e) => {
    if (e.target.id === 'ranking-budget-slider') {
      const ceiling = parseInt(e.target.dataset.ceiling, 10) || 30000;
      const val = parseInt(e.target.value, 10) || 0;
      rankingMaxPrice = val > ceiling ? 0 : val;
    } else if (e.target.id === 'ranking-budget-input') {
      const raw = parseInt(e.target.value, 10);
      rankingMaxPrice = !raw || raw <= 0 ? 0 : Math.min(500000, raw);
    } else return;
    rankingLimit = 10;
    refreshRankingResultsLive();
  });
  stage.addEventListener('keydown', (e) => {
    if (e.target.id !== 'ranking-budget-input' || (e.key !== 'Enter' && e.key !== 'Escape')) return;
    rankingOpenDropdown = null;
    const wrap = document.getElementById('ranking-budget-wrap');
    const trig = document.getElementById('ranking-budget-trigger');
    if (wrap) wrap.classList.remove('open');
    if (trig) trig.setAttribute('aria-expanded', 'false');
  });
  stage.addEventListener('click', (e) => {
    if (handleRankingHeaderOrBudgetClick(e)) return;
    if (handleRankingDropdownAndFilterClick(e)) return;
    handleRankingCardAndBoardClick(e);
  });
}
