// ============================================================================
// AUTO DUEL — Single-Car 7-Tab In-Depth Look (Overview, Trims, Rel, Costs, Market, Specs, Tuning)
// ============================================================================

function pickLocalizedInDepthValue(v) {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return v[currentLang] || v.en || '';
}

function buildOverviewVerdictHtml(entry, grp, vt) {
  const verdictObj = (grp && grp.verdict) || (entry && entry.verdict) || null;
  const verdictText = verdictObj ? verdictObj[currentLang] || verdictObj.en || '' : '';
  const paragraphs = Array.isArray(verdictText)
    ? verdictText.map((p) => String(p || '').trim()).filter(Boolean)
    : String(verdictText || '')
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
  if (!paragraphs.length) return '';
  const fmt = (txt) =>
    String(txt || '').replace(/\*\*(.+?)\*\*/g, '<strong class="v-verdict-key">$1</strong>');
  return `
    <div class="v-overview-verdict">
      <h3 class="v-sub-heading">${vt.verdictTitle}</h3>
      ${paragraphs.map((p) => `<p class="v-verdict-body">${fmt(p)}</p>`).join('')}
    </div>
  `;
}

function buildOverviewMissionHtml(car, vt) {
  const { roles, best } = computeVehicleMissionProfile(car, vt);
  const title = isEnthusiastMode() ? vt.enthMissionTitle || vt.missionTitle : vt.missionTitle;
  const rowsHtml = roles
    .map(
      (r) => `
      <div class="v-mission-row">
        <span class="v-mission-label">${r.label}</span>
        ${buildVehiclePipBar(r.score, { variant: r.key === best.key ? 'win' : 'c1', compact: true })}
        <span class="v-mission-val">${r.score.toFixed(1)}</span>
      </div>
    `
    )
    .join('');
  return `
    <div class="v-mission-box">
      <div class="v-mission-head">
        <h3>${title}</h3>
        <span class="v-mission-role-pill">${vt.bestRoleLabel}: ${best.label}</span>
      </div>
      <div class="v-mission-bars">${rowsHtml}</div>
    </div>
  `;
}

function buildOverviewOriginLineHtml(car, ui) {
  const site = car && car.productionSite;
  if (!site) return '';
  const siteText = site[currentLang] || site.en || '';
  if (!siteText) return '';
  return `<div class="v-origin-meta-line">${getOriginFlagSvg(site.country)}<span><strong>${ui.originBuiltInLabel}:</strong> ${siteText}</span></div>`;
}

function buildVehicleTabOverviewHtml(car, vt) {
  const ui = t();
  const bf = getBuyerFit(car);
  const { entry, grp } = getCarInDepthEngineData(car);
  const verdictHtml = buildOverviewVerdictHtml(entry, grp, vt);
  const originLineHtml = buildOverviewOriginLineHtml(car, ui);
  const missionHtml = buildOverviewMissionHtml(car, vt);

  const buyerFitHtml = bf
    ? `
      <div class="v-overview-buyerfit">
        <h3 class="v-sub-heading">${vt.buyerFitTitle}</h3>
        ${buildSharedBuyerFitColumnsHtml(bf.idealFor || [], bf.notIdealFor || [], ui)}
      </div>
    `
    : '';

  if (isEnthusiastMode() && !bf) {
    const pos =
      (car.remarkablePositives &&
        (car.remarkablePositives[currentLang] || car.remarkablePositives.en)) ||
      [];
    const neg =
      (car.notableNegatives && (car.notableNegatives[currentLang] || car.notableNegatives.en)) ||
      [];
    const traitsHtml =
      pos.length || neg.length
        ? `
        <div class="v-enth-traits-box" style="margin-top:16px;">
          <h3 class="v-sub-heading">${vt.strengthsTitle}</h3>
          <div class="traits-group-row" style="margin-top:8px;">
            ${pos.map((tag) => `<span class="value-tag">${tag}</span>`).join('')}
          </div>
          ${neg.length ? `<div class="traits-group-row" style="margin-top:6px;">${neg.map((tag) => `<span class="value-tag-negative">− ${tag}</span>`).join('')}</div>` : ''}
        </div>
      `
        : '';

    return `
      <div class="v-overview-grid">
        <div class="v-ed-card">${verdictHtml}${originLineHtml}</div>
        <div class="v-ed-card">${missionHtml}${traitsHtml}</div>
      </div>
    `;
  }

  return `
    <div class="v-overview-grid">
      <div class="v-ed-card">${verdictHtml}${originLineHtml}${missionHtml}</div>
      <div class="v-ed-card v-overview-buyerfit-card">${buyerFitHtml}</div>
    </div>
  `;
}

function buildVehicleSubratingRowHtml(car, pillar, sub, activeSpecRows) {
  const subObj = (car.subStats && car.subStats[sub.key]) || { score: 0, badges: {} };
  const sVal = Number(subObj.score || 0);
  const sVar = sVal >= 8.5 ? 'win' : sVal < 7.0 ? 'warn' : 'c1';
  const badges = (subObj.badges && (subObj.badges[currentLang] || subObj.badges.en)) || [];
  const hasDossier = Boolean(
    getSubStatDossier(car, sub.key) || (car.specs && activeSpecRows[sub.key])
  );
  const sMeta = getScoreTierMeta(sVal, false);
  const wVal = typeof sub.weight === 'number' ? sub.weight : 1 / pillar.subRatings.length;
  const weightPct = Math.round(wVal * 100);
  const badgesHtml = badges.length
    ? `<div class="v-subrating-badges">${badges
        .slice(0, 2)
        .map((b) => `<span class="v-mini-badge">${b}</span>`)
        .join('')}</div>`
    : '';
  return `
    <button type="button" class="v-subrating-row ${hasDossier ? 'has-dossier' : ''}" data-v-dossier-stat="${sub.key}">
      <div class="v-subrating-main">
        <div class="v-subrating-title-wrap">
          <span class="v-subrating-name">${sub.label[currentLang] || sub.label.en}<span class="sub-weight-tag">${weightPct}%</span></span>
          ${badgesHtml}
        </div>
        <div class="v-subrating-meter">
          ${buildVehiclePipBar(sVal, { variant: sVar, compact: true })}
          <span class="v-subrating-score ${sMeta.cls}">${sMeta.text}</span>
          <span class="v-subrating-arrow" aria-hidden="true">›</span>
        </div>
      </div>
    </button>
  `;
}

function buildVehicleTabRatingsHtml(car, vt) {
  const pillars = getActivePillars();
  const activeSpecRows = getActiveSpecRows();
  const allExpanded = vehicleExpandedPillars.size === pillars.length;
  const totalScore = getCarTotalPillarScore(car);
  const totalAvg = totalScore / pillars.length;
  const idx = calculateOverallIndex(car);

  const pillarsHtml = pillars
    .map((pillar) => {
      const pScore = getPillarScore(car, pillar);
      const pNum = String(pillar.number).padStart(2, '0');
      const isExpanded = vehicleExpandedPillars.has(pillar.id);
      const barVar = pScore >= 8.5 ? 'win' : pScore < 7.0 ? 'warn' : 'c1';
      const tagsHtml = (pillar.subtitle[currentLang] || pillar.subtitle.en)
        .split(/\s*[,&•]\s*/)
        .filter(Boolean)
        .map((tag) => `<span class="pillar-sub-tag">${tag.trim()}</span>`)
        .join('');
      const subsHtml = pillar.subRatings
        .map((sub) => buildVehicleSubratingRowHtml(car, pillar, sub, activeSpecRows))
        .join('');
      const pMeta = getScoreTierMeta(pScore, true);

      return `
        <div class="pillar-cluster v-pillar-cluster ${isExpanded ? 'expanded' : ''}">
          <button type="button" class="pillar-cluster-header v-pillar-header" data-v-pillar-toggle="${pillar.id}" aria-expanded="${isExpanded}">
            <div class="v-pillar-header-top">
              <div class="v-pillar-header-left">
                <span class="pillar-icon-plain">${PILLAR_ICONS[pillar.id] || ''}</span>
                <span class="v-pillar-header-title"><span class="pillar-num-accent">${pNum} //</span> ${pillar.label[currentLang] || pillar.label.en}</span>
                <span class="accordion-chevron">▸</span>
              </div>
              <div class="v-pillar-header-score ${pMeta.cls}">${pMeta.text}</div>
            </div>
            <div class="v-pillar-header-sub">${tagsHtml}</div>
            ${buildVehiclePipBar(pScore, { variant: barVar })}
          </button>
          <div class="pillar-sub-list v-pillar-sub-list">${subsHtml}</div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="v-ratings-toolbar">
      <div>
        <h3 class="v-section-heading">${vt.ratingsTitle}</h3>
        <p class="v-card-hint" style="margin:2px 0 0;">${vt.ratingsHint}</p>
      </div>
      <button type="button" class="expand-all-btn" id="v-expand-all-btn">${allExpanded ? vt.collapseAll : vt.expandAll}</button>
    </div>
    <div class="v-ratings-accordion">${pillarsHtml}</div>
    <div class="v-total-score-card" data-tier="${idx.piClassCss}">
      <div class="v-total-score-top">
        <div>
          <span class="v-total-score-title"><span class="pillar-num-accent">Σ //</span> ${vt.totalScoreTitle}</span>
          <span class="v-total-score-sub">${vt.totalScoreSub}</span>
        </div>
        <span class="v-total-score-val">${totalScore.toFixed(1)}<span class="v-total-score-denom">/50</span></span>
      </div>
      ${buildVehiclePipBar(totalAvg, { variant: 'tier' })}
    </div>
  `;
}

function buildVehicleRelRepairsHtml(guide, vt) {
  const pick = pickLocalizedInDepthValue;
  const routine = guide && Array.isArray(guide.routine) ? guide.routine : [];
  const critical = guide && Array.isArray(guide.critical) ? guide.critical : [];
  if (!routine.length && !critical.length) return '';

  const routineRows = routine
    .map(
      (item) => `
      <div class="v-rg-row">
        <div class="v-rg-row-top">
          <span class="v-rg-when">${pick(item.when || item.interval)}</span>
          <span class="v-rg-cost">${pick(item.cost)}</span>
        </div>
        <div class="v-rg-action">${pick(item.action)}</div>
      </div>`
    )
    .join('');

  const critRows = critical.length
    ? critical
        .map((item) => {
          const riskHtml = item.risk
            ? `<div class="v-rg-risk">
                 <span>↳ <strong>${vt.relIfIgnored}</strong> ${pick(item.risk)}</span>
                 ${item.damage ? `<span class="v-rg-damage">${pick(item.damage)}</span>` : ''}
               </div>`
            : '';
          return `
            <div class="v-rg-row">
              <div class="v-rg-row-top">
                <span class="v-rg-when is-crit">${pick(item.when || item.interval)}</span>
                <span class="v-rg-cost">${pick(item.cost)}</span>
              </div>
              <div class="v-rg-action">${pick(item.action)}</div>
              ${riskHtml}
            </div>`;
        })
        .join('')
    : `<div class="v-rg-empty">${vt.relNoneCritical}</div>`;

  return `
    <div class="v-rg-wrap">
      <h3 class="v-section-heading">${vt.relRepairTitle}</h3>
      <div class="v-rg-grid">
        <div class="v-rg-section is-routine">
          <div class="v-rg-head"><span>${vt.relRoutineTitle}</span><span class="v-rg-count">${routine.length}</span></div>
          ${routineRows}
        </div>
        <div class="v-rg-section is-critical">
          <div class="v-rg-head"><span>${vt.relCriticalTitle}</span><span class="v-rg-count">${critical.length}</span></div>
          ${critRows}
        </div>
      </div>
    </div>
  `;
}

function buildVehicleRelDepthContentHtml(
  beforeBuy,
  extChecks,
  highMileage,
  trackNotes,
  repairsHtml,
  vt,
  ui
) {
  const renderChecks = (list) =>
    list
      .map(
        (item) =>
          `<li><span class="v-check-box" aria-hidden="true">☐</span><span>${item}</span></li>`
      )
      .join('');

  if (vehicleReliabilityDepth === 'simple') {
    return `
      <div class="v-ed-card v-rel-checks-solo">
        <h3>${vt.relTopChecks}</h3>
        <ul class="v-check-list">${renderChecks(beforeBuy)}</ul>
      </div>
      ${repairsHtml}
    `;
  }

  const roadmapHtml = highMileage.length
    ? `
    <div class="v-roadmap-wrap">
      <div class="v-roadmap-head">
        <h3 class="v-section-heading">${vt.relRoadmapTitle}</h3>
        <div class="hm-tier-legend">
          <span class="hm-tier-chip is-yellow">! ${ui.dossierTierYellow}</span>
          <span class="hm-tier-chip is-orange">⚠ ${ui.dossierTierOrange}</span>
          <span class="hm-tier-chip is-red">❗ ${ui.dossierTierRed}</span>
        </div>
      </div>
      <ul class="dossier-hm-list">${buildSharedHighMileageListHtml(highMileage, ui)}</ul>
    </div>
  `
    : '';

  const trackNotesCardHtml = trackNotes.length
    ? `
    <div class="v-ed-card" style="margin-top:14px;">
      <h3>${ui.dossierTrackTuningTitle || 'Track, Cooling & Tuning Headroom'}</h3>
      <div class="dossier-track-notes-list">${trackNotes.map((n) => `<div class="dossier-track-note-item">${n}</div>`).join('')}</div>
    </div>
  `
    : '';

  return `
    <div class="v-rel-simple-grid">
      <div class="v-ed-card">
        <h3>${vt.relTopChecks}</h3>
        <ul class="v-check-list">${renderChecks(beforeBuy)}</ul>
      </div>
      <div class="v-ed-card">
        <h3>${vt.relExtendedChecks}</h3>
        <ul class="v-check-list">${renderChecks(extChecks)}</ul>
      </div>
    </div>
    ${repairsHtml}
    ${trackNotesCardHtml}
    ${roadmapHtml}
  `;
}

function mergeRelDrags(ptDossier, grp) {
  const watchoutExtras = pickLocalizedInDepthValue(grp && grp.watchoutExtra) || [];
  const low = ptDossier.lowScoreReasons || [];
  const watch = ptDossier.watchouts || [];
  return [...new Set([...low, ...watch, ...watchoutExtras])];
}

function getRelDossierInputs(car, grp) {
  const enth = isEnthusiastMode();
  const relKey = enth ? 'enthusiastReliability' : 'powertrainDurability';
  const guideKey = enth ? 'consumablesPartsCost' : 'maintenanceRepairCosts';
  const ptSub = car.subStats ? car.subStats[relKey] : null;
  const ptScore = ptSub ? Number(ptSub.score || 0) : 0;
  const ptDossier = getSubStatDossier(car, relKey) || {};
  const firstBadge = getSubStatBadges(ptSub, currentLang)[0] || getSubStatBadges(ptSub, 'en')[0];
  const boosters = [...(ptDossier.strengths || [])];
  if (firstBadge && boosters.length === 0 && ptScore >= 7.0) boosters.push(firstBadge);
  const guideSub = car.subStats ? car.subStats[guideKey] : null;
  return {
    ptScore,
    ptDossier,
    boosters,
    drags: mergeRelDrags(ptDossier, grp),
    guide: guideSub ? guideSub.repairGuide : null
  };
}

function getRelToneClass(score) {
  if (score >= 8.5) return 'is-great';
  if (score >= 7.0) return 'is-solid';
  return score >= 5.5 ? 'is-caution' : 'is-poor';
}

function buildRelVerdictCardHtml(car, ptScore, ptDossier, boosters, drags, vt) {
  const cautionCls = ptScore < 7.0 ? 'is-caution' : '';
  return `
    <div class="v-rel-verdict-card ${cautionCls}">
      <div class="v-rel-verdict-top">
        <div>
          <span class="v-rel-kicker">${vt.relVerdictKicker}</span>
          <h3 class="v-rel-headline">${ptDossier.headline || formatPowerUnit(car.engineBadge)}</h3>
        </div>
        <span class="v-rel-score-badge ${cautionCls}">${ptScore.toFixed(1)} / 10</span>
      </div>
      <div class="v-rel-drivers-grid">
        <div class="v-rel-driver-col">
          <span class="v-rel-driver-head is-pos">${vt.relBoosters}</span>
          ${boosters
            .slice(0, 3)
            .map((x) => `<div class="v-rel-driver-tile is-pos">✓ ${x}</div>`)
            .join('')}
        </div>
        <div class="v-rel-driver-col">
          <span class="v-rel-driver-head is-warn">${vt.relDrags}</span>
          ${drags
            .slice(0, 3)
            .map((x) => `<div class="v-rel-driver-tile is-warn">⚠ ${x}</div>`)
            .join('')}
        </div>
      </div>
    </div>
  `;
}

function buildVehicleTabReliabilityHtml(car, vt) {
  const ui = t();
  const { grp } = getCarInDepthEngineData(car);
  const stats = pickLocalizedInDepthValue(grp && grp.stats) || [];
  const extChecks = pickLocalizedInDepthValue(grp && grp.extendedChecks) || [];
  const { ptScore, ptDossier, boosters, drags, guide } = getRelDossierInputs(car, grp);
  const beforeBuy = Array.isArray(ptDossier.beforeYouBuy) ? ptDossier.beforeYouBuy : [];
  const highMileage =
    !isEnthusiastMode() && Array.isArray(ptDossier.highMileage) ? ptDossier.highMileage : [];
  const trackNotes =
    isEnthusiastMode() && Array.isArray(ptDossier.trackAndTuningNotes)
      ? ptDossier.trackAndTuningNotes
      : [];

  const defaultTone = getRelToneClass(ptScore);
  const statsCardsHtml = stats
    .map(
      (st) => `
      <div class="v-rel-stat-card ${st.tone ? `is-${st.tone}` : defaultTone}">
        <span class="v-rel-stat-source">${st.source}</span>
        <span class="v-rel-stat-value">${st.value}</span>
        <p class="v-rel-stat-note">${st.note}</p>
      </div>`
    )
    .join('');

  const repairsHtml = buildVehicleRelRepairsHtml(guide, vt);
  const depthContentHtml = buildVehicleRelDepthContentHtml(
    beforeBuy,
    extChecks,
    highMileage,
    trackNotes,
    repairsHtml,
    vt,
    ui
  );
  const depthHint = vehicleReliabilityDepth === 'simple' ? vt.relSimpleHint : vt.relThoroughHint;

  return `
    <div class="v-reliability-layout">
      <div class="v-rel-stats-wrap">
        <h3 class="v-section-heading">${vt.relStatsTitle}</h3>
        <div class="v-rel-stats-grid">${statsCardsHtml}</div>
      </div>
      <div class="v-depth-bar">
        <div class="v-depth-pills" role="group" aria-label="${escapeHtmlAttr(vt.ariaDetailDepth)}">
          <button type="button" class="v-depth-btn ${vehicleReliabilityDepth === 'simple' ? 'active' : ''}" data-v-rel-depth="simple">${vt.relDepthSimple}</button>
          <button type="button" class="v-depth-btn ${vehicleReliabilityDepth === 'thorough' ? 'active' : ''}" data-v-rel-depth="thorough">${vt.relDepthThorough}</button>
        </div>
        <span class="v-card-hint" style="margin:0;">${depthHint}</span>
      </div>
      ${buildRelVerdictCardHtml(car, ptScore, ptDossier, boosters, drags, vt)}
      ${depthContentHtml}
    </div>
  `;
}

const SEGMENT_COST_BASELINES = {
  subcompact: { fuelL100: 6.0, tax: 90, ins: 520, service: 280 },
  hatchback: { fuelL100: 7.0, tax: 120, ins: 600, service: 320 },
  'hot-hatch': { fuelL100: 8.8, tax: 210, ins: 880, service: 520 },
  sedan: { fuelL100: 7.8, tax: 175, ins: 690, service: 390 },
  suv: { fuelL100: 8.4, tax: 195, ins: 680, service: 380 },
  mpv: { fuelL100: 7.4, tax: 175, ins: 660, service: 370 },
  roadster: { fuelL100: 7.4, tax: 155, ins: 720, service: 380 },
  coupe: { fuelL100: 9.6, tax: 260, ins: 980, service: 560 }
};

function computeVehicleAnnualCostMetrics(car, cost) {
  const km = vehicleAnnualKm;
  const fuelYr = Math.round((km / 100) * cost.avgFuelL100 * cost.fuelPrice);
  const scaleFactor = 0.4 + 0.6 * (km / 15000);
  const serviceYr = Math.round(cost.service * scaleFactor);
  const totalYr = fuelYr + cost.tax + cost.ins + serviceYr;
  const perMo = Math.round(totalYr / 12);
  const denom = totalYr > 0 ? totalYr : 1;
  const segKey = getCarType(car);
  const segBase = SEGMENT_COST_BASELINES[segKey] || SEGMENT_COST_BASELINES.hatchback;
  const classBaseline =
    Math.round((km / 100) * segBase.fuelL100 * 1.75) +
    segBase.tax +
    segBase.ins +
    Math.round(segBase.service * scaleFactor);
  const fuelPct = Math.round((fuelYr / denom) * 100);
  const taxPct = Math.round((cost.tax / denom) * 100);
  const insPct = Math.round((cost.ins / denom) * 100);
  return {
    km,
    fuelYr,
    serviceYr,
    totalYr,
    perMo,
    segKey,
    classBaseline,
    savingsYr: classBaseline - totalYr,
    widths: {
      fuel: ((fuelYr / denom) * 100).toFixed(1),
      tax: ((cost.tax / denom) * 100).toFixed(1),
      ins: ((cost.ins / denom) * 100).toFixed(1),
      service: ((serviceYr / denom) * 100).toFixed(1)
    },
    pcts: {
      fuel: fuelPct,
      tax: taxPct,
      ins: insPct,
      service: Math.max(0, 100 - fuelPct - taxPct - insPct)
    }
  };
}

function buildVehicleCostKpiHtml(cost, c, vt) {
  const kpiCard = (cls, label, pct, val) => `
    <div class="v-cost-kpi ${cls}">
      <div class="v-cost-kpi-top">
        <span class="v-cost-kpi-label">${label}</span>
        <span class="v-cost-kpi-pct">${pct}%</span>
      </div>
      <span class="v-cost-kpi-val">${formatEuroAmount(val)}${vt.perYr}</span>
    </div>
  `;
  return `
    <div class="v-cost-kpi-row">
      ${kpiCard('is-fuel', `${vt.costsFuelLabel} (${cost.avgFuelL100.toFixed(1)} L/100)`, c.pcts.fuel, c.fuelYr)}
      ${kpiCard('is-tax', vt.costsTaxLabel, c.pcts.tax, cost.tax)}
      ${kpiCard('is-ins', vt.costsInsLabel, c.pcts.ins, cost.ins)}
      ${kpiCard('is-service', vt.costsServiceLabel, c.pcts.service, c.serviceYr)}
      <div class="v-cost-kpi is-total">
        <span class="v-cost-kpi-label">${vt.costsTotalYrLabel}</span>
        <div class="v-cost-kpi-total-row">
          <span class="v-cost-kpi-val is-accent">${formatEuroAmount(c.totalYr)}${vt.perYr}</span>
          <span class="v-cost-kpi-mo-pill">~${formatEuroAmount(c.perMo)}${vt.perMo}</span>
        </div>
      </div>
    </div>
  `;
}

function buildVehicleTabCostsHtml(car, vt) {
  const { cost, grp } = getCarInDepthEngineData(car);
  const c = computeVehicleAnnualCostMetrics(car, cost);
  const savingsLabel =
    (vt.costsSegmentLabels && vt.costsSegmentLabels[c.segKey]) || vt.costsSavingsLabel;
  const savingsNote =
    (grp && grp.savingsNote && (grp.savingsNote[currentLang] || grp.savingsNote.en)) || '';
  const savingsSign =
    c.savingsYr >= 0
      ? `+${formatEuroAmount(c.savingsYr)}${vt.perYr}`
      : `−${formatEuroAmount(Math.abs(c.savingsYr))}${vt.perYr}`;

  const tcoId = isEnthusiastMode() ? 'enthOwnership' : 'runningCostsTco';
  const tcoPillar = getActivePillars().find((p) => p.id === tcoId);
  const subCardsHtml = (tcoPillar ? tcoPillar.subRatings : [])
    .map((sub) => {
      const subObj = car.subStats && car.subStats[sub.key];
      const score = subObj ? Number(subObj.score) : 0;
      const badges =
        (subObj && subObj.badges && (subObj.badges[currentLang] || subObj.badges.en)) || [];
      return `
        <button type="button" class="v-cost-rating-card" data-v-dossier-stat="${sub.key}">
          <div class="v-pillar-bar-head">
            <span class="v-cost-rating-name">${sub.label[currentLang] || sub.label.en}</span>
            <span class="v-pillar-bar-score">${score.toFixed(1)}</span>
          </div>
          ${buildVehiclePipBar(score, { variant: score >= 8.5 ? 'win' : score < 7.0 ? 'warn' : 'c1', compact: true })}
          ${badges.length ? `<div class="v-cost-rating-badges">${badges.join(' · ')}</div>` : ''}
        </button>
      `;
    })
    .join('');

  const kmBtns = [10000, 15000, 20000]
    .map(
      (val) =>
        `<button type="button" class="v-km-btn ${c.km === val ? 'active' : ''}" data-v-annual-km="${val}">${val.toLocaleString('en-US')} km${vt.perYr}</button>`
    )
    .join('');

  return `
    <div class="v-costs-layout">
      <div class="v-ed-card v-cost-estimator-card">
        <div class="v-cost-est-top">
          <div>
            <h3>${vt.costsEstTitle}</h3>
            <p class="v-card-hint" style="margin:2px 0 0;">${vt.costsEstHint}</p>
          </div>
          <div class="v-km-pills" role="group" aria-label="${escapeHtmlAttr(vt.ariaAnnualMileage)}">${kmBtns}</div>
        </div>
        ${buildVehicleCostKpiHtml(cost, c, vt)}
        <div class="v-cost-share-bar" aria-hidden="true">
          <span class="v-cost-share-seg is-fuel" style="width:${c.widths.fuel}%;" title="${escapeHtmlAttr(`${vt.costsFuelLabel}: ${formatEuroAmount(c.fuelYr)}${vt.perYr} (${c.pcts.fuel}%)`)}"></span>
          <span class="v-cost-share-seg is-tax" style="width:${c.widths.tax}%;" title="${escapeHtmlAttr(`${vt.costsTaxLabel}: ${formatEuroAmount(cost.tax)}${vt.perYr} (${c.pcts.tax}%)`)}"></span>
          <span class="v-cost-share-seg is-ins" style="width:${c.widths.ins}%;" title="${escapeHtmlAttr(`${vt.costsInsLabel}: ${formatEuroAmount(cost.ins)}${vt.perYr} (${c.pcts.ins}%)`)}"></span>
          <span class="v-cost-share-seg is-service" style="width:${c.widths.service}%;" title="${escapeHtmlAttr(`${vt.costsServiceLabel}: ${formatEuroAmount(c.serviceYr)}${vt.perYr} (${c.pcts.service}%)`)}"></span>
        </div>
        <div class="v-cost-savings-banner ${c.savingsYr >= 0 ? 'is-pos' : 'is-warn'}">
          <div class="v-cost-savings-head">
            <span class="v-cost-savings-badge">${savingsSign}</span>
            <strong>${savingsLabel}</strong>
            <span class="v-cost-savings-base">(${vt.costsClassAvgLabel}: ~${formatEuroAmount(c.classBaseline)}${vt.perYr} @ ${c.km.toLocaleString('en-US')} km)</span>
          </div>
          ${savingsNote ? `<p class="v-cost-savings-note">${savingsNote}</p>` : ''}
        </div>
      </div>
      <div class="v-costs-ratings-section">
        <div class="v-section-header">
          <h3 class="v-section-heading">${vt.costsRatingsTitle}</h3>
          <span class="v-card-hint" style="margin:0;">${vt.costsClickDossier}</span>
        </div>
        <div class="v-costs-ratings-grid">${subCardsHtml}</div>
      </div>
    </div>
  `;
}

function buildVehicleMarketGraphSvgHtml(g, m, ui, vt) {
  const pts = [
    {
      key: 'msrp',
      x: g.samples[0].x,
      y: g.samples[0].y,
      yr: `${g.startYr}`,
      readout: `${ui.priceMsrpLabel}: ${formatEuroAmount(g.msrp)}`,
      color: 'var(--text-main)'
    },
    {
      key: 'depreciation',
      x: g.midCurveX,
      y: g.midCurveY,
      yr: `${Math.round(g.startYr + g.age * g.midT)}`,
      readout: `${ui.priceDepTotalLabel}: −${formatEuroAmount(m.depTotal)} (${m.depPct}%)`,
      color: 'var(--p2-accent)'
    },
    {
      key: 'current',
      x: g.samples[g.steps].x,
      y: g.samples[g.steps].y,
      yr: `${g.todayYr}`,
      readout: `${ui.priceCurrentLabel}: ~${formatEuroAmount(g.used)} (${m.retainedPct}%)`,
      color: 'var(--win-green)'
    },
    {
      key: 'outlook',
      x: g.fEndX,
      y: g.fEndY,
      yr: `${g.todayYr + 3}`,
      readout: `${ui.priceOutlookLabel} (${g.todayYr + 3}): ~${formatEuroAmount(g.futureVal)}`,
      prefix: `${ui.priceOutlookLabel} (${g.todayYr + 3}): `,
      highlightVal: `~${formatEuroAmount(g.futureVal)}`,
      color: 'var(--forza-lime)'
    }
  ];

  const yTicks = [1, 0.5, 0]
    .map((f) => {
      const val = Math.round((g.maxVal * f) / 1000) * 1000;
      const y = g.yFor(val);
      return `<line class="fused-dep-grid-line" x1="${g.padL}" y1="${y}" x2="${g.w - g.padR}" y2="${y}"></line><text class="fused-dep-axis-text" x="${g.padL - 8}" y="${Number(y) + 3}" text-anchor="end">€${Math.round(val / 1000)}k</text>`;
    })
    .join('');

  const svgPointsHtml = pts
    .map(
      (pt) => `
      <g class="fused-dep-point" data-v-dep-key="${pt.key}" data-v-dep-readout="${escapeHtmlAttr(pt.readout)}"${pt.highlightVal ? ` data-v-dep-prefix="${escapeHtmlAttr(pt.prefix)}" data-v-dep-val="${escapeHtmlAttr(pt.highlightVal)}"` : ''}>
        <circle class="fused-dep-ring" cx="${pt.x}" cy="${pt.y}" r="10"></circle>
        <circle class="fused-dep-dot" cx="${pt.x}" cy="${pt.y}" r="5.5" fill="${pt.color}"></circle>
        <circle cx="${pt.x}" cy="${pt.y}" r="18" fill="transparent"></circle>
        <text class="fused-dep-axis-text fused-dep-year-text" x="${pt.x}" y="${g.h - 8}" text-anchor="middle">${pt.yr}</text>
      </g>`
    )
    .join('');

  return `
    <svg class="v-dep-svg" viewBox="0 0 ${g.w} ${g.h}" role="img" aria-label="${vt.depGraphTitle}">
      <defs>
        <linearGradient id="vehicleDepAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--p1-accent)" stop-opacity="0.6"></stop>
          <stop offset="100%" stop-color="var(--p1-accent)" stop-opacity="0"></stop>
        </linearGradient>
      </defs>
      ${yTicks}
      <path class="fused-dep-area" style="fill:url(#vehicleDepAreaGrad)" d="${g.areaPath}"></path>
      <path class="v-dep-path" data-v-dep-curve-path d="${g.solidPath}"></path>
      <path class="fused-dep-flow" data-v-dep-curve-flow d="${g.solidPath}"></path>
      <path class="fused-dep-hit" data-v-dep-curve="depreciation" d="${g.solidPath}"></path>
      <path class="fused-dep-forecast" d="${g.forecastPath}"></path>
      ${svgPointsHtml}
    </svg>
  `;
}

function buildVehicleTabMarketHtml(car, vt) {
  const ui = t();
  const m = getPriceBreakdownMetrics(car, ui);
  const { grp } = getCarInDepthEngineData(car);
  const market = (grp && grp.market) || {};
  const pick = pickLocalizedInDepthValue;
  const g = buildSharedDepCurveGeometry(car, m, {
    w: 460,
    h: 215,
    padL: 52,
    padR: 24,
    padT: 22,
    padB: 30
  });

  return `
    <div class="v-market-hero-grid" data-v-dep-scope>
      <div class="v-dep-graph-card">
        <div class="v-dep-graph-head">
          <span class="v-dep-graph-title">${vt.depGraphTitle}</span>
          <span class="v-dep-hover-readout" data-v-dep-readout-el>${vt.depGraphHint}</span>
        </div>
        <div class="v-dep-svg-wrap">${buildVehicleMarketGraphSvgHtml(g, m, ui, vt)}</div>
      </div>
      <div class="v-market-stats-grid">
        <div class="v-market-kpi-card" data-v-dep-card="msrp">
          <span class="v-market-kpi-label">${ui.priceMsrpLabel}</span>
          <span class="v-market-kpi-val">${formatEuroAmount(m.msrp)}</span>
        </div>
        <div class="v-market-kpi-card" data-v-dep-card="current">
          <span class="v-market-kpi-label">${ui.priceCurrentLabel}</span>
          <span class="v-market-kpi-val is-pos">~${formatEuroAmount(m.used)}</span>
        </div>
        <div class="v-market-kpi-card" data-v-dep-card="depreciation">
          <span class="v-market-kpi-label">${ui.priceDepTotalLabel}</span>
          <span class="v-market-kpi-val is-warn">−${formatEuroAmount(m.depTotal)} (${m.depPct}%)</span>
        </div>
        <div class="v-market-kpi-card" data-v-dep-card="current">
          <span class="v-market-kpi-label">${ui.priceRetainedLabel}</span>
          <span class="v-market-kpi-val">${m.retainedPct}%</span>
        </div>
        <div class="v-market-kpi-card" data-v-dep-card="depreciation">
          <span class="v-market-kpi-label">${ui.priceAnnualLabel}</span>
          <span class="v-market-kpi-val">~${formatEuroAmount(Math.round(m.annualLoss))}${vt.perYr}</span>
        </div>
        <div class="v-market-kpi-card" data-v-dep-card="outlook">
          <span class="v-market-kpi-label">${ui.priceOutlookLabel}</span>
          <span class="v-market-kpi-val is-text">${m.outlook}</span>
          <span class="v-market-kpi-est">${g.todayYr + 3}: <strong class="v-market-kpi-est-num">~${formatEuroAmount(g.futureVal)}</strong></span>
        </div>
      </div>
    </div>
    <div class="v-ed-card v-market-outlook-card">
      <h3>${vt.marketInsightsTitle}</h3>
      <div class="v-market-outlook-rows">
        <div class="v-market-outlook-item">
          <span class="v-market-outlook-k">${vt.marketSupplyLabel}</span>
          <p class="v-market-outlook-v">${pick(market.supplyDemand)}</p>
        </div>
        <div class="v-market-outlook-item">
          <span class="v-market-outlook-k is-sweet-spot">${vt.marketSweetSpotLabel}</span>
          <p class="v-market-outlook-v">${pick(market.sweetSpot)}</p>
        </div>
        <div class="v-market-outlook-item">
          <span class="v-market-outlook-k is-forecast">${vt.marketOutlook35Label}</span>
          <p class="v-market-outlook-v">${pick(market.outlook3to5yr)}</p>
        </div>
      </div>
    </div>
  `;
}

function bindVehicleRatingsEvents(panel, car) {
  const expAllBtn = document.getElementById('v-expand-all-btn');
  if (expAllBtn) {
    expAllBtn.addEventListener('click', () => {
      const pillars = getActivePillars();
      if (vehicleExpandedPillars.size === pillars.length) vehicleExpandedPillars.clear();
      else pillars.forEach((p) => vehicleExpandedPillars.add(p.id));
      renderVehicleInDepthTabs(car);
    });
  }
  panel.querySelectorAll('[data-v-pillar-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-v-pillar-toggle');
      if (vehicleExpandedPillars.has(pid)) vehicleExpandedPillars.delete(pid);
      else vehicleExpandedPillars.add(pid);
      renderVehicleInDepthTabs(car);
    });
  });
  panel.querySelectorAll('[data-v-dossier-stat]').forEach((btn) => {
    btn.addEventListener('click', () =>
      openStatDossier(btn.getAttribute('data-v-dossier-stat'), 'vehicle')
    );
  });
}

function bindVehicleMarketDepEvents(panel, vt) {
  panel.querySelectorAll('[data-v-dep-scope]').forEach((scope) => {
    const readout = scope.querySelector('[data-v-dep-readout-el]');
    const curvePath = scope.querySelector('[data-v-dep-curve-path]');
    const curveFlow = scope.querySelector('[data-v-dep-curve-flow]');
    const setHighlight = (key) => {
      const isCurve = key === 'depreciation';
      if (curvePath) curvePath.classList.toggle('is-curve-active', isCurve);
      if (curveFlow) curveFlow.classList.toggle('is-curve-active', isCurve);
      const activePoint = key ? scope.querySelector(`[data-v-dep-key="${key}"]`) : null;
      scope.querySelectorAll('[data-v-dep-key]').forEach((g) => {
        g.classList.toggle('is-active', Boolean(key && g.getAttribute('data-v-dep-key') === key));
      });
      scope.querySelectorAll('[data-v-dep-card]').forEach((c) => {
        c.classList.toggle(
          'is-linked-hover',
          Boolean(key && c.getAttribute('data-v-dep-card') === key)
        );
      });
      if (!readout) return;
      readout.classList.toggle('is-highlighted', Boolean(key));
      if (!activePoint) {
        readout.textContent = vt.depGraphHint;
        return;
      }
      const prefix = activePoint.getAttribute('data-v-dep-prefix');
      const val = activePoint.getAttribute('data-v-dep-val');
      if (prefix && val) {
        readout.innerHTML = `${escapeHtmlAttr(prefix)}<span class="v-dep-est-highlight">${escapeHtmlAttr(val)}</span>`;
      } else {
        readout.textContent = activePoint.getAttribute('data-v-dep-readout') || vt.depGraphHint;
      }
    };
    scope.querySelectorAll('[data-v-dep-key]').forEach((g) => {
      g.addEventListener('mouseenter', () => setHighlight(g.getAttribute('data-v-dep-key')));
      g.addEventListener('mouseleave', () => setHighlight(null));
    });
    scope.querySelectorAll('[data-v-dep-curve]').forEach((c) => {
      c.addEventListener('mouseenter', () => setHighlight('depreciation'));
      c.addEventListener('mouseleave', () => setHighlight(null));
    });
    scope.querySelectorAll('[data-v-dep-card]').forEach((c) => {
      c.addEventListener('mouseenter', () => setHighlight(c.getAttribute('data-v-dep-card')));
      c.addEventListener('mouseleave', () => setHighlight(null));
    });
  });
}

function bindVehicleTrimsScrollEvents(panel) {
  const track = document.getElementById('v-trims-scroll-track');
  if (!track) return;
  const prevBtn = panel.querySelector('[data-v-trim-scroll="-1"]');
  const nextBtn = panel.querySelector('[data-v-trim-scroll="1"]');
  const syncScrollButtons = () => {
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  panel.querySelectorAll('[data-v-trim-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      track.scrollBy({
        left: (Number(btn.getAttribute('data-v-trim-scroll')) || 1) * 300,
        behavior: 'smooth'
      });
    });
  });
  track.addEventListener('scroll', syncScrollButtons, { passive: true });
  requestAnimationFrame(syncScrollButtons);
}

function renderVehicleActiveTabContent(panel, car, vt) {
  const builders = {
    overview: () => {
      panel.innerHTML = buildVehicleTabOverviewHtml(car, vt);
    },
    ratings: () => {
      panel.innerHTML = buildVehicleTabRatingsHtml(car, vt);
      bindVehicleRatingsEvents(panel, car);
    },
    specs: () => {
      panel.innerHTML = buildVehicleTabSpecsHtml(car, vt);
    },
    tuning: () => {
      panel.innerHTML = buildVehicleTabTuningStagesHtml(car, vt);
      const naToggle = document.getElementById('v-tuning-na-toggle');
      if (naToggle) {
        naToggle.addEventListener('click', () => {
          vehicleShowNaStages = !vehicleShowNaStages;
          renderVehicleInDepthTabs(car);
        });
      }
    },
    trims: () => {
      panel.innerHTML = buildVehicleTabTrimsHtml(car, vt);
      bindVehicleTrimsScrollEvents(panel);
    },
    reliability: () => {
      panel.innerHTML = buildVehicleTabReliabilityHtml(car, vt);
      panel.querySelectorAll('[data-v-rel-depth]').forEach((btn) => {
        btn.addEventListener('click', () => {
          vehicleReliabilityDepth = btn.getAttribute('data-v-rel-depth');
          renderVehicleInDepthTabs(car);
        });
      });
    },
    costs: () => {
      panel.innerHTML = buildVehicleTabCostsHtml(car, vt);
      panel.querySelectorAll('[data-v-annual-km]').forEach((btn) => {
        btn.addEventListener('click', () => {
          vehicleAnnualKm = Number(btn.getAttribute('data-v-annual-km')) || 15000;
          renderVehicleInDepthTabs(car);
        });
      });
      panel.querySelectorAll('[data-v-dossier-stat]').forEach((btn) => {
        btn.addEventListener('click', () =>
          openStatDossier(btn.getAttribute('data-v-dossier-stat'), 'vehicle')
        );
      });
    },
    market: () => {
      panel.innerHTML = buildVehicleTabMarketHtml(car, vt);
      bindVehicleMarketDepEvents(panel, vt);
    }
  };
  if (builders[vehicleActiveTab]) builders[vehicleActiveTab]();
}

function renderVehicleInDepthTabs(car) {
  const shell = document.getElementById('vehicle-indepth-shell');
  const tabsBar = document.getElementById('vehicle-tabs-bar');
  const panel = document.getElementById('vehicle-tab-panel');
  if (!shell || !tabsBar || !panel || !car) return;
  const vt = VEHICLE_TABS_I18N[currentLang] || VEHICLE_TABS_I18N.en;

  if (!getCarInDepthEntry(car)) {
    tabsBar.hidden = true;
    tabsBar.innerHTML = '';
    panel.hidden = true;
    panel.innerHTML = '';
    return;
  }

  const tabDefs = [
    { id: 'overview', label: vt.tabs.overview },
    ...(isEnthusiastMode() ? [{ id: 'tuning', label: vt.tabs.tuning }] : []),
    { id: 'trims', label: vt.tabs.trims },
    { id: 'reliability', label: vt.tabs.reliability },
    { id: 'costs', label: vt.tabs.costs },
    { id: 'market', label: vt.tabs.market },
    { id: 'ratings', label: vt.tabs.ratings },
    { id: 'specs', label: vt.tabs.specs }
  ];

  tabsBar.hidden = false;
  tabsBar.innerHTML = tabDefs
    .map(
      (tb) =>
        `<button type="button" class="v-tab-btn ${vehicleActiveTab === tb.id ? 'active' : ''}" data-v-tab="${tb.id}" role="tab" aria-selected="${vehicleActiveTab === tb.id}">${tb.label}</button>`
    )
    .join('');

  tabsBar.querySelectorAll('[data-v-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTab = btn.getAttribute('data-v-tab');
      vehicleActiveTab = vehicleActiveTab === nextTab ? null : nextTab;
      renderVehicleInDepthTabs(car);
    });
  });

  if (!vehicleActiveTab) {
    panel.hidden = true;
    panel.innerHTML = '';
    return;
  }
  panel.hidden = false;
  renderVehicleActiveTabContent(panel, car, vt);
}
