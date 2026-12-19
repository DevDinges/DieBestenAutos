// ============================================================================
// AUTO DUEL — Lightbox, Buyer Fit & Engineering Dossier Modal
// ============================================================================

let lightboxGallery = [];
let lightboxIndex = 1;
let lightboxCarName = '';
let activeDossierStatKey = null;
let activeDossierSide = 'left';

function buildSharedBuyerFitColumnsHtml(idealItems, notIdealItems, ui) {
  const renderCards = (items, kind) =>
    items
      .map((raw) => {
        const { title, desc } = splitBuyerFitPoint(raw);
        const icon = kind === 'ideal' ? '✔' : '✖';
        return `
        <div class="buyer-fit-item is-${kind}">
          <span class="buyer-fit-item-badge" aria-hidden="true">${icon}</span>
          <div class="buyer-fit-item-text">
            <div class="buyer-fit-item-title">${title}</div>
            ${desc ? `<div class="buyer-fit-item-desc">${desc}</div>` : ''}
          </div>
        </div>`;
      })
      .join('');

  return `
    <div class="buyer-fit-columns">
      <div class="buyer-fit-col is-ideal">
        <div class="buyer-fit-col-header">
          <div class="buyer-fit-col-title-wrap">
            <span class="buyer-fit-col-dot" aria-hidden="true"></span>
            <span class="buyer-fit-col-title">${ui.buyerFitIdealTitle}</span>
          </div>
          <span class="buyer-fit-col-count">${idealItems.length}</span>
        </div>
        <div class="buyer-fit-items-list">${renderCards(idealItems, 'ideal')}</div>
      </div>
      <div class="buyer-fit-col is-skip">
        <div class="buyer-fit-col-header">
          <div class="buyer-fit-col-title-wrap">
            <span class="buyer-fit-col-dot" aria-hidden="true"></span>
            <span class="buyer-fit-col-title">${ui.buyerFitNotIdealTitle}</span>
          </div>
          <span class="buyer-fit-col-count">${notIdealItems.length}</span>
        </div>
        <div class="buyer-fit-items-list">${renderCards(notIdealItems, 'skip')}</div>
      </div>
    </div>
  `;
}

function buildSharedHighMileageListHtml(highMileage, ui) {
  return (highMileage || [])
    .map((hm) => {
      const tier = hm.tier === 'red' || hm.tier === 'orange' ? hm.tier : 'yellow';
      const symbol = tier === 'red' ? '❗' : tier === 'orange' ? '⚠' : '!';
      return `
        <li class="dossier-hm-item tier-${tier}">
          <span class="hm-status-badge tier-${tier}" aria-hidden="true">${symbol}</span>
          <div class="hm-content">
            <div class="hm-step-top">
              <span class="hm-km-pill">${hm.km}</span>
              <span class="hm-arrow">➔</span>
              <span class="hm-action-text">${hm.action}</span>
              <span class="hm-cost-pill">${hm.cost}</span>
            </div>
            <div class="hm-step-consequence">
              <span class="hm-arrow-sub">↳ ${ui.dossierIfIgnored}</span>
              <span class="hm-risk-text">${hm.ifIgnored}</span>
              <span class="hm-damage-pill">${hm.damageCost}</span>
            </div>
          </div>
        </li>
      `;
    })
    .join('');
}

function getCarGallery(car) {
  const ui = t();
  const extMatch = String(car.image || '').match(/\.(webp|png|jpe?g)$/i);
  const ext = extMatch ? extMatch[0].toLowerCase() : '.webp';
  const basePath = String(car.image || '').replace(/\.(webp|png|jpe?g)$/i, '');
  const mirroredMap = CAR_MIRRORED_ANGLES[car.id] || {};
  const allAngles = {
    front: {
      src: `${basePath}-front${ext}`,
      label: ui.angleFront,
      mirrored: Boolean(mirroredMap.front)
    },
    frontSide: {
      src: car.image,
      label: ui.angleFrontSide,
      mirrored: Boolean(mirroredMap.frontSide)
    },
    side: {
      src: `${basePath}-side${ext}`,
      label: ui.angleSide,
      mirrored: Boolean(mirroredMap.side)
    },
    sideRear: {
      src: `${basePath}-side-rear${ext}`,
      label: ui.angleSideRear,
      mirrored: Boolean(mirroredMap.sideRear)
    },
    rear: {
      src: `${basePath}-rear${ext}`,
      label: ui.angleRear,
      mirrored: Boolean(mirroredMap.rear)
    }
  };
  return (CAR_AVAILABLE_ANGLES[car.id] || ['frontSide']).map((k) => allAngles[k]);
}

function renderLightboxSlide() {
  if (!lightboxGallery.length) return;
  const item = lightboxGallery[lightboxIndex];
  const img = document.getElementById('lightbox-img');
  const angleLabel = document.getElementById('lightbox-angle-label');
  const dotsWrap = document.getElementById('lightbox-dots');

  if (img) {
    img.src = item.src;
    img.alt = `${lightboxCarName} — ${item.label}`;
    img.classList.toggle('mirrored-car', Boolean(item.mirrored));
  }
  if (angleLabel)
    angleLabel.textContent = `${item.label} (${lightboxIndex + 1}/${lightboxGallery.length})`;
  if (dotsWrap) {
    dotsWrap.innerHTML = lightboxGallery
      .map(
        (g, idx) =>
          `<button type="button" class="lightbox-dot-btn ${idx === lightboxIndex ? 'active' : ''}" data-gallery-idx="${idx}" aria-label="${g.label}"></button>`
      )
      .join('');
    dotsWrap.querySelectorAll('[data-gallery-idx]').forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxIndex = Number(dot.getAttribute('data-gallery-idx'));
        renderLightboxSlide();
      });
    });
  }
}

function stepLightbox(delta) {
  if (!lightboxGallery.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxGallery.length) % lightboxGallery.length;
  renderLightboxSlide();
}

function resolveDuelSideCar(side) {
  const stage = isEnthusiastMode()
    ? side === 'left'
      ? selectedLeftStageId
      : selectedRightStageId
    : null;
  if (side === 'left') {
    return selectedLeftId
      ? getCarById(selectedLeftId, selectedLeftEngineId, selectedLeftGearboxId, stage)
      : null;
  }
  return selectedRightId
    ? getCarById(selectedRightId, selectedRightEngineId, selectedRightGearboxId, stage)
    : null;
}

function openCarLightbox(side, customCar = null, startAngleIdx = null) {
  const ui = t();
  const car = customCar || resolveDuelSideCar(side);
  if (!car) return;
  const { piClassLabel, piScore } = calculateOverallIndex(car);
  const lightbox = document.getElementById('car-lightbox');
  const badge = document.getElementById('lightbox-badge');
  const title = document.getElementById('lightbox-title');
  const spec = document.getElementById('lightbox-spec');

  if (customCar) {
    const baseCar = getBaseCarById(car.id);
    badge.textContent = `#${baseCar.number} · ${getCarTypeLabel(getCarType(baseCar))}`;
    badge.className = 'lightbox-badge p1-badge';
  } else {
    badge.textContent = side === 'left' ? ui.car1Tag : ui.opponentTag;
    badge.className = `lightbox-badge ${side === 'left' ? 'p1-badge' : 'p2-badge'}`;
  }
  title.textContent = car.fullName;
  spec.textContent = `${piClassLabel} (${piScore}/10) • ${formatPowerUnit(car.engineBadge)} • ${car.perkLabel[currentLang]}`;

  lightboxCarName = car.fullName;
  lightboxGallery = getCarGallery(car);
  const frontSideIdx = lightboxGallery.findIndex((g) => g.src === car.image);
  const hasStart =
    typeof startAngleIdx === 'number' &&
    startAngleIdx >= 0 &&
    startAngleIdx < lightboxGallery.length;
  lightboxIndex = hasStart ? startAngleIdx : frontSideIdx >= 0 ? frontSideIdx : 0;
  renderLightboxSlide();

  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  pushModalHistory('lightbox');
}

function closeCarLightbox(skipHistory = false) {
  const lightbox = document.getElementById('car-lightbox');
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  popModalHistory('lightbox', skipHistory);
}

function openBuyerFitModal(side) {
  const ui = t();
  const modal = document.getElementById('stat-dossier-modal');
  const body = document.getElementById('stat-dossier-body');
  const categoryLabel = document.getElementById('dossier-category-label');
  const statTitle = document.getElementById('dossier-stat-title');
  if (!modal || !body) return;
  modal.classList.remove('buyer-fit-mode');

  const currentCar = resolveDuelSideCar(side);
  const fit = getBuyerFit(currentCar);
  if (!fit) return;

  activeDossierStatKey = null;
  hideDossierNavPills();
  modal.classList.add('buyer-fit-mode');
  categoryLabel.textContent = ui.buyerFitCategory;
  statTitle.textContent = `${currentCar.shortTitle} — ${currentCar.engineBadge}`;

  const tag = side === 'vehicle' ? `#${currentCar.number}` : side === 'left' ? 'C1' : 'C2';
  body.innerHTML = `
    <div class="buyer-fit-hero">
      <div class="buyer-fit-hero-visual">
        <img src="${currentCar.image}" alt="${currentCar.fullName}" class="buyer-fit-hero-img" />
      </div>
      <div class="buyer-fit-hero-content">
        <div class="buyer-fit-hero-meta">
          <span class="mini-p-badge ${side === 'right' ? 'p2-badge' : 'p1-badge'}">${tag}</span>
          <span class="buyer-fit-hero-car">${currentCar.fullName}</span>
          <span class="buyer-fit-hero-engine">${currentCar.engineBadge}</span>
        </div>
        ${fit.summary ? `<div class="buyer-fit-verdict">${fit.summary}</div>` : ''}
      </div>
    </div>
    ${buildSharedBuyerFitColumnsHtml(fit.idealFor || [], fit.notIdealFor || [], ui)}
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  pushModalHistory('dossier');
}

function getOrderedSubRatings() {
  const list = [];
  getActivePillars().forEach((pillar) => {
    pillar.subRatings.forEach((sub) => list.push({ pillar, sub }));
  });
  return list;
}

function hideDossierNavPills() {
  const prevBtn = document.getElementById('dossier-nav-prev');
  const nextBtn = document.getElementById('dossier-nav-next');
  if (prevBtn) prevBtn.classList.add('is-hidden');
  if (nextBtn) nextBtn.classList.add('is-hidden');
}

function setDossierNavPillItem(btn, textEl, item) {
  if (!item) {
    btn.removeAttribute('data-target-stat');
    btn.classList.add('is-hidden');
    return;
  }
  const num = String(item.pillar.number).padStart(2, '0');
  if (textEl) textEl.textContent = `${num} // ${item.sub.label[currentLang] || item.sub.label.en}`;
  btn.setAttribute('data-target-stat', item.sub.key);
  btn.classList.remove('is-hidden');
}

function updateDossierNavPills(statKey) {
  const prevBtn = document.getElementById('dossier-nav-prev');
  const nextBtn = document.getElementById('dossier-nav-next');
  if (!prevBtn || !nextBtn) return;
  const list = getOrderedSubRatings();
  const idx = list.findIndex((item) => item.sub.key === statKey);
  if (idx < 0) {
    hideDossierNavPills();
    return;
  }
  setDossierNavPillItem(
    prevBtn,
    document.getElementById('dossier-nav-prev-text'),
    idx > 0 ? list[idx - 1] : null
  );
  setDossierNavPillItem(
    nextBtn,
    document.getElementById('dossier-nav-next-text'),
    idx < list.length - 1 ? list[idx + 1] : null
  );
  if (typeof syncMobileDossierNav === 'function') syncMobileDossierNav(idx, list.length);
}

function stepStatDossier(delta) {
  if (!activeDossierStatKey) return;
  const list = getOrderedSubRatings();
  const idx = list.findIndex((item) => item.sub.key === activeDossierStatKey);
  const nextIdx = idx + delta;
  if (idx < 0 || nextIdx < 0 || nextIdx >= list.length) return;
  openStatDossier(list[nextIdx].sub.key, activeDossierSide);
}

function findDossierPillarAndSub(statKey) {
  for (const pillar of getActivePillars()) {
    const sub = pillar.subRatings.find((s) => s.key === statKey);
    if (sub) return { pillar, sub };
  }
  return null;
}

function buildDossierBulletsCard(title, icon, items, listClass, titleClass) {
  if (!items.length) return '';
  const bulletIcon = listClass === 'strength' ? '✔' : '⚠';
  const rows = items
    .map(
      (txt) =>
        `<li class="dossier-bullet-item ${listClass}"><span class="bullet-icon">${bulletIcon}</span><span>${txt}</span></li>`
    )
    .join('');
  return `
    <div class="dossier-card">
      <div class="dossier-card-title ${titleClass}"><span>${icon}</span><span>${title}</span></div>
      <ul class="dossier-bullets-list">${rows}</ul>
    </div>
  `;
}

function buildDossierCriticalFlawsHtml(isLowScore, lowReasons, score, ui) {
  if (!isLowScore || !lowReasons.length) return '';
  const items = lowReasons
    .map(
      (r) =>
        `<li class="dossier-bullet-item critical-flaw"><span class="bullet-icon">❗</span><span>${r}</span></li>`
    )
    .join('');
  return `
    <div class="dossier-card critical-flaws-card">
      <div class="dossier-card-title critical-flaws-title">
        <svg class="critical-flaws-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="flex-shrink:0;">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" fill="#ffffff" stroke="#ef4444" stroke-width="2.4" stroke-linejoin="round" />
          <path d="M12 9v5" stroke="#111317" stroke-width="2.3" stroke-linecap="round" />
          <circle cx="12" cy="17.2" r="1.25" fill="#111317" />
        </svg>
        <span>${ui.dossierCriticalFlaws} (${score.toFixed(1)} / 10)</span>
      </div>
      <ul class="dossier-bullets-list">${items}</ul>
    </div>
  `;
}

function buildDossierRoadmapAccordionHtml(highMileage, ui, extraClass = '') {
  return `
    <div class="dossier-roadmap-accordion ${extraClass}">
      <button type="button" class="dossier-roadmap-toggle-btn" id="dossier-roadmap-toggle" aria-expanded="false">
        <div class="roadmap-toggle-left">
          <div class="dossier-card-title high-mileage-title"><span>⏱</span><span>${ui.dossierHighMileage}</span></div>
          <div class="hm-tier-legend">
            <span class="hm-tier-chip is-yellow">! ${ui.dossierTierYellow}</span>
            <span class="hm-tier-chip is-orange">⚠ ${ui.dossierTierOrange}</span>
            <span class="hm-tier-chip is-red">❗ ${ui.dossierTierRed}</span>
          </div>
        </div>
        <span class="roadmap-toggle-cta">${ui.dossierShowRoadmap}</span>
      </button>
      <div class="dossier-roadmap-drawer" id="dossier-roadmap-drawer">
        <ul class="dossier-hm-list">${buildSharedHighMileageListHtml(highMileage, ui)}</ul>
      </div>
    </div>
  `;
}

function buildDossierBuyerGuideHtml(dossier, ui) {
  if (!dossier) return '';
  const isEnth = isEnthusiastMode();
  const hasBeforeBuy =
    !isEnth && Array.isArray(dossier.beforeYouBuy) && dossier.beforeYouBuy.length > 0;
  const hasTrackNotes =
    isEnth && Array.isArray(dossier.trackAndTuningNotes) && dossier.trackAndTuningNotes.length > 0;
  const hasRoadmap =
    !isEnth && Array.isArray(dossier.highMileage) && dossier.highMileage.length > 0;
  if (!hasBeforeBuy && !hasRoadmap && !hasTrackNotes) return '';

  const trackNotesHtml = hasTrackNotes
    ? `<div class="dossier-card"><div class="dossier-card-title"><span>🏁</span><span>${ui.dossierTrackTuningTitle || 'Track, Cooling & Tuning Headroom'}</span></div><div class="dossier-track-notes-list">${dossier.trackAndTuningNotes.map((n) => `<div class="dossier-track-note-item">${n}</div>`).join('')}</div></div>`
    : '';
  const beforeBuyHtml = hasBeforeBuy
    ? `<div class="dossier-card before-buy-card"><div class="dossier-card-title before-buy-title"><span>☑</span><span>${ui.dossierBeforeYouBuy}</span></div><ul class="dossier-bullets-list">${dossier.beforeYouBuy.map((it) => `<li class="dossier-bullet-item buyer-check"><span class="buyer-check-box" aria-hidden="true">☐</span><span>${it}</span></li>`).join('')}</ul></div>`
    : '';
  const roadmapHtml = hasRoadmap ? buildDossierRoadmapAccordionHtml(dossier.highMileage, ui) : '';
  return `<div class="dossier-buyer-guide-wrap">${trackNotesHtml}${beforeBuyHtml}${roadmapHtml}</div>`;
}

function buildDossierContrastSummaryText(diff, subScore, oppScore, oppShortTitle, catName) {
  const s = subScore.toFixed(1);
  const os = oppScore.toFixed(1);
  if (currentLang === 'de') {
    if (diff > 0)
      return `<strong>+${diff} Punkte Vorteil</strong> gegenüber <em>${oppShortTitle}</em> (${os}) in der Kategorie <strong>${catName}</strong>.`;
    if (diff < 0)
      return `<strong>${diff} Punkte im Vergleich</strong>: <em>${oppShortTitle}</em> (${os}) liegt bei <strong>${catName}</strong> vorn.`;
    return `<strong>Gleichstand (${s})</strong>: Beide Fahrzeuge liegen bei <strong>${catName}</strong> gleichauf.`;
  }
  if (currentLang === 'ru') {
    if (diff > 0)
      return `<strong>Преимущество на +${diff} балла</strong> над <em>${oppShortTitle}</em> (${os}) в категории <strong>${catName}</strong>.`;
    if (diff < 0)
      return `<strong>Разница ${diff} балла</strong>: <em>${oppShortTitle}</em> (${os}) опережает в категории <strong>${catName}</strong>.`;
    return `<strong>Паритет (${s})</strong>: Оба автомобиля равны в категории <strong>${catName}</strong>.`;
  }
  if (diff > 0)
    return `<strong>+${diff} Point Advantage</strong> over <em>${oppShortTitle}</em> (${os}) in <strong>${catName}</strong>.`;
  if (diff < 0)
    return `<strong>${diff} Points vs Opponent</strong>: <em>${oppShortTitle}</em> (${os}) scores higher in <strong>${catName}</strong>.`;
  return `<strong>Dead Heat (${s})</strong>: Both vehicles are evenly matched in <strong>${catName}</strong>.`;
}

function buildDossierContrastCardHtml(oppCar, oppSubObj, subObj, foundSub, ui) {
  if (!oppCar || !oppSubObj) return '';
  const diff = Number((subObj.score - oppSubObj.score).toFixed(1));
  const catName = foundSub.label[currentLang] || foundSub.label.en;
  const summary = buildDossierContrastSummaryText(
    diff,
    subObj.score,
    oppSubObj.score,
    oppCar.shortTitle,
    catName
  );
  return `
    <div class="dossier-contrast-card">
      <div class="dossier-contrast-header">
        <div class="dossier-card-title contrast-title"><span>⇄</span><span>${ui.dossierOpponentContrast}</span></div>
        <div class="dossier-contrast-car-name">vs ${oppCar.fullName} [${oppSubObj.score.toFixed(1)}/10]</div>
      </div>
      <div class="dossier-contrast-body">${summary}</div>
    </div>
  `;
}

function buildDossierSideSwitcherHtml(side, currentCar, oppCar, subObj, oppSubObj) {
  if (!oppCar || !oppSubObj) return '';
  const leftCarObj = side === 'left' ? currentCar : oppCar;
  const rightCarObj = side === 'right' ? currentCar : oppCar;
  const leftScore = side === 'left' ? subObj.score : oppSubObj.score;
  const rightScore = side === 'right' ? subObj.score : oppSubObj.score;
  return `
    <div class="dossier-side-switcher" role="tablist" aria-label="${escapeHtmlAttr(t().ariaSwitchContender)}">
      <button type="button" class="dossier-switch-btn is-c1 ${side === 'left' ? 'is-active' : ''}" data-switch-side="left" role="tab" aria-selected="${side === 'left'}">
        <span class="mini-p-badge p1-badge">C1</span>
        <span class="dossier-switch-name">${leftCarObj.shortTitle}</span>
        <span class="dossier-switch-score">${leftScore.toFixed(1)}</span>
      </button>
      <button type="button" class="dossier-switch-btn is-c2 ${side === 'right' ? 'is-active' : ''}" data-switch-side="right" role="tab" aria-selected="${side === 'right'}">
        <span class="mini-p-badge p2-badge">C2</span>
        <span class="dossier-switch-name">${rightCarObj.shortTitle}</span>
        <span class="dossier-switch-score">${rightScore.toFixed(1)}</span>
      </button>
    </div>
  `;
}

function buildDossierScoreChipHtml(score) {
  const rScore = Math.round(Number(score || 0) * 10) / 10;
  const isLR = rScore >= 9.6;
  const isUR = rScore >= 9.1 && rScore < 9.6;
  const valHtml = isLR
    ? `<span class="stat-stock-val score-lr" title="LR (9.6–10.0)">✦ ${score.toFixed(1)}</span>`
    : isUR
      ? `<span class="stat-stock-val score-ur" title="UR (9.1–9.5)">✦ ${score.toFixed(1)}</span>`
      : `<span class="stat-stock-val">${score.toFixed(1)}</span>`;
  return `<div class="dossier-score-chip ${isLR ? 'is-s-plus' : isUR ? 'is-s' : ''}">${valHtml} <span class="dossier-score-denom">/ 10</span></div>`;
}

function filterLegacyDossierItems(items, isLowScore, overlapsLow) {
  return (items || []).filter((item) => (!isLowScore ? Boolean(item) : !overlapsLow(item)));
}

function resolveLegacyDossierReasons(currentCar, statKey, subObj, dossier, isLowScore) {
  if (!isLowScore) return [];
  const custom = dossier && dossier.lowScoreReasons;
  if (custom && custom.length) return custom;
  return buildAutoLowScoreReasons(currentCar, statKey, subObj);
}

function buildLegacyOverlapFilter(subObj, lowReasons, isLowScore) {
  const norm = (txt) =>
    String(txt || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  const lowNorms = lowReasons.map(norm).filter(Boolean);
  const badgeList = (subObj.badges && subObj.badges[currentLang]) || [];
  const negBadgeNorms = isLowScore
    ? badgeList.filter(isNegativeSubStatBadge).map(norm).filter(Boolean)
    : [];
  return (txt) => {
    const tn = norm(txt);
    if (!tn) return true;
    return (
      lowNorms.some((ln) => ln.includes(tn) || tn.includes(ln)) ||
      negBadgeNorms.some((bn) => tn.includes(bn) || bn.includes(tn))
    );
  };
}

function buildLegacyDossierBodyHtml(
  currentCar,
  oppCar,
  statKey,
  side,
  foundSub,
  subObj,
  oppSubObj,
  dossier,
  ui
) {
  const score = Number(subObj.score || 0);
  const isLowScore = score < 7.0;
  const lowReasons = resolveLegacyDossierReasons(currentCar, statKey, subObj, dossier, isLowScore);
  const overlapsLow = buildLegacyOverlapFilter(subObj, lowReasons, isLowScore);

  const strengths = filterLegacyDossierItems(dossier && dossier.strengths, isLowScore, overlapsLow);
  const watchouts = filterLegacyDossierItems(dossier && dossier.watchouts, isLowScore, overlapsLow);
  const sCard = buildDossierBulletsCard(
    ui.dossierStrengths,
    '⚙',
    strengths,
    'strength',
    'strengths-title'
  );
  const wCard = buildDossierBulletsCard(
    ui.dossierWatchouts,
    '🔧',
    watchouts,
    'watchout',
    'watchouts-title'
  );
  const singleCol = sCard && wCard ? '' : ' style="grid-template-columns: 1fr;"';
  const gridHtml =
    sCard || wCard ? `<div class="dossier-sections-grid"${singleCol}>${sCard}${wCard}</div>` : '';
  const tag = side === 'vehicle' ? `#${currentCar.number}` : side === 'left' ? 'C1' : 'C2';
  const headlineHtml =
    dossier && dossier.headline
      ? `<div class="dossier-headline-box">${dossier.headline}</div>`
      : '';

  return `
    <div class="dossier-car-hero">
      <div class="dossier-car-info">
        <span class="mini-p-badge ${side === 'right' ? 'p2-badge' : 'p1-badge'}">${tag}</span>
        <div class="dossier-car-text">
          <div class="dossier-car-name">${currentCar.fullName}</div>
          <div class="dossier-engine-badge">${currentCar.engineBadge}</div>
        </div>
      </div>
      <div class="dossier-rating-block">${buildDossierScoreChipHtml(score)}</div>
    </div>
    ${headlineHtml}
    ${buildDossierCriticalFlawsHtml(isLowScore, lowReasons, score, ui)}
    ${gridHtml}
    ${buildDossierBuyerGuideHtml(dossier, ui)}
    ${buildDossierContrastCardHtml(oppCar, oppSubObj, subObj, foundSub, ui)}
  `;
}

function wireDossierModalBodyEvents(body, statKey, side, ui) {
  body.querySelectorAll('[data-switch-side]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSide = btn.getAttribute('data-switch-side');
      if (targetSide && targetSide !== side) openStatDossier(statKey, targetSide);
    });
  });

  const roadmapToggle = document.getElementById('dossier-roadmap-toggle');
  const roadmapDrawer = document.getElementById('dossier-roadmap-drawer');
  if (roadmapToggle && roadmapDrawer) {
    roadmapToggle.addEventListener('click', () => {
      const isOpen = roadmapDrawer.classList.toggle('open');
      roadmapToggle.classList.toggle('open', isOpen);
      roadmapToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      const ctaEl = roadmapToggle.querySelector('.roadmap-toggle-cta');
      if (ctaEl) {
        const showLbl = roadmapToggle.getAttribute('data-show-label') || ui.dossierShowRoadmap;
        const hideLbl = roadmapToggle.getAttribute('data-hide-label') || ui.dossierHideRoadmap;
        ctaEl.textContent = isOpen ? hideLbl : showLbl;
      }
    });
  }
}

function buildSpecBreakdownDossierHtml(
  statKey,
  side,
  currentCar,
  oppCar,
  subObj,
  oppSubObj,
  dossier,
  specBreakdownHtml,
  ui
) {
  const switcherHtml = buildDossierSideSwitcherHtml(side, currentCar, oppCar, subObj, oppSubObj);
  const isMaint = statKey === 'maintenanceRepairCosts' || statKey === 'consumablesPartsCost';
  const hasRoadmap =
    !isEnthusiastMode() &&
    Array.isArray(dossier && dossier.highMileage) &&
    dossier.highMileage.length > 0;
  const extraHtml = isMaint
    ? buildRepairGuideAccordionHtml(currentCar)
    : hasRoadmap
      ? buildDossierRoadmapAccordionHtml(dossier.highMileage, ui, 'dossier-datasheet-roadmap')
      : '';
  return `${switcherHtml}${specBreakdownHtml}${extraHtml}`;
}

function resolveStatDossierPair(side) {
  if (side === 'vehicle') {
    const currentCar = vehicleViewCarId
      ? getCarById(vehicleViewCarId, vehicleViewEngineId, vehicleViewGearboxId)
      : null;
    return { currentCar, oppCar: null };
  }
  return {
    currentCar: resolveDuelSideCar(side),
    oppCar: resolveDuelSideCar(side === 'left' ? 'right' : 'left')
  };
}

function openStatDossier(statKey, side) {
  const ui = t();
  const modal = document.getElementById('stat-dossier-modal');
  const body = document.getElementById('stat-dossier-body');
  const categoryLabel = document.getElementById('dossier-category-label');
  const statTitle = document.getElementById('dossier-stat-title');
  if (!modal || !body) return;
  modal.classList.remove('buyer-fit-mode');

  const { currentCar, oppCar } = resolveStatDossierPair(side);
  const found = currentCar ? findDossierPillarAndSub(statKey) : null;
  if (!currentCar || !found) return;

  categoryLabel.textContent = `${found.pillar.number}. ${found.pillar.label[currentLang].toUpperCase()}`;
  statTitle.textContent = found.sub.label[currentLang].toUpperCase();

  const subObj = (currentCar.subStats && currentCar.subStats[statKey]) || { score: 0 };
  const oppSubObj = oppCar ? (oppCar.subStats && oppCar.subStats[statKey]) || { score: 0 } : null;
  const dossier = getSubStatDossier(currentCar, statKey);
  const specBreakdownHtml = buildDossierSpecBreakdownHtml(currentCar, statKey, oppCar);

  body.innerHTML = specBreakdownHtml
    ? buildSpecBreakdownDossierHtml(
        statKey,
        side,
        currentCar,
        oppCar,
        subObj,
        oppSubObj,
        dossier,
        specBreakdownHtml,
        ui
      )
    : buildLegacyDossierBodyHtml(
        currentCar,
        oppCar,
        statKey,
        side,
        found.sub,
        subObj,
        oppSubObj,
        dossier,
        ui
      );

  wireDossierModalBodyEvents(body, statKey, side, ui);
  activeDossierStatKey = statKey;
  activeDossierSide = side;
  updateDossierNavPills(statKey);
  body.scrollTop = 0;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  pushModalHistory('dossier');
}

function closeStatDossier(skipHistory = false) {
  const modal = document.getElementById('stat-dossier-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  popModalHistory('dossier', skipHistory);
}

function buildFusedDepPoints(g, m, isLeft, ui) {
  return [
    {
      key: 'msrp',
      x: g.samples[0].x,
      y: g.samples[0].y,
      yr: String(g.startYr),
      readout: `${ui.priceMsrpLabel}: ${formatEuroAmount(g.msrp)}`,
      color: 'var(--text-main)'
    },
    {
      key: 'depreciation',
      x: g.midCurveX,
      y: g.midCurveY,
      yr: String(Math.round(g.startYr + g.age * g.midT)),
      readout: `${ui.priceDepTotalLabel}: -${formatEuroAmount(m.depTotal)} (-${m.depPct}%)`,
      color: isLeft ? 'var(--loss-red)' : 'var(--p1-accent)'
    },
    {
      key: 'current',
      x: g.samples[g.steps].x,
      y: g.samples[g.steps].y,
      yr: String(g.todayYr),
      readout: `${ui.priceCurrentLabel}: ~${formatEuroAmount(g.used)} (${m.retainedPct}%)`,
      color: 'var(--win-green)'
    },
    {
      key: 'outlook',
      x: g.fEndX,
      y: g.fEndY,
      yr: String(g.todayYr + 3),
      readout: `${ui.priceOutlookLabel} (${g.todayYr + 3}): ~${formatEuroAmount(g.futureVal)}`,
      color: 'var(--forza-lime)'
    }
  ];
}

function buildFusedDepMiniGraphHtml(car, m, side, ui) {
  const isLeft = side === 'left';
  const gradId = isLeft ? 'fusedDepAreaC1' : 'fusedDepAreaC2';
  const accentColor = isLeft ? 'var(--p1-accent)' : 'var(--p2-accent)';
  const g = buildSharedDepCurveGeometry(car, m, {
    w: 290,
    h: 114,
    padL: 36,
    padR: 14,
    padT: 10,
    padB: 20
  });
  const pts = buildFusedDepPoints(g, m, isLeft, ui);

  const yTicks = [1, 0.5, 0]
    .map((f) => {
      const val = Math.round((g.maxVal * f) / 1000) * 1000;
      const y = g.yFor(val);
      return `<line class="fused-dep-grid-line" x1="${g.padL}" y1="${y}" x2="${g.w - g.padR}" y2="${y}"></line><text class="fused-dep-axis-text" x="${g.padL - 5}" y="${Number(y) + 3}" text-anchor="end">€${Math.round(val / 1000)}k</text>`;
    })
    .join('');

  const svgPts = pts
    .map(
      (pt) => `
      <g class="fused-dep-point" data-dep-side="${side}" data-dep-key="${pt.key}" data-dep-readout="${escapeHtmlAttr(pt.readout)}">
        <circle class="fused-dep-ring" cx="${pt.x}" cy="${pt.y}" r="8.5"></circle>
        <circle class="fused-dep-dot" cx="${pt.x}" cy="${pt.y}" r="4.5" fill="${pt.color}"></circle>
        <circle cx="${pt.x}" cy="${pt.y}" r="15" fill="transparent"></circle>
        <text class="fused-dep-axis-text fused-dep-year-text" x="${pt.x}" y="${g.h - 5}" text-anchor="middle">${pt.yr}</text>
      </g>
    `
    )
    .join('');

  const depHitReadout = escapeHtmlAttr(
    `${ui.priceDepTotalLabel}: -${formatEuroAmount(m.depTotal)} (-${m.depPct}%)`
  );
  return `
    <div class="fused-dep-card ${isLeft ? 'is-c1' : 'is-c2'}" data-dep-side="${side}">
      <div class="fused-dep-card-head">
        <span class="fused-dep-card-car"><span class="fused-dep-dot-badge" aria-hidden="true"></span>${isLeft ? 'C1' : 'C2'} · ${car.shortTitle}</span>
      </div>
      <div class="fused-dep-readout" data-dep-readout="${side}">${ui.priceCurveHint}</div>
      <svg class="fused-dep-svg" viewBox="0 0 ${g.w} ${g.h}" role="img" aria-label="${escapeHtmlAttr(`${car.shortTitle} — ${ui.priceCurveTitle}`)}">
        <defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${accentColor}" stop-opacity="0.58"></stop><stop offset="100%" stop-color="${accentColor}" stop-opacity="0"></stop></linearGradient></defs>
        ${yTicks}
        <path class="fused-dep-area" style="fill:url(#${gradId})" d="${g.areaPath}"></path>
        <path class="fused-dep-path" data-dep-curve-path d="${g.solidPath}"></path>
        <path class="fused-dep-flow" data-dep-curve-flow d="${g.solidPath}"></path>
        <path class="fused-dep-hit" data-dep-side="${side}" data-dep-key="depreciation" data-dep-readout="${depHitReadout}" d="${g.solidPath}"></path>
        <path class="fused-dep-forecast" d="${g.forecastPath}"></path>
        ${svgPts}
      </svg>
    </div>
  `;
}

function buildFusedPriceBreakdownHtml(leftCar, rightCar, ui) {
  const l = getPriceBreakdownMetrics(leftCar, ui);
  const r = getPriceBreakdownMetrics(rightCar, ui);
  const lRetWin = l.retainedPctNum > r.retainedPctNum + 0.05 ? 'is-win' : '';
  const rRetWin = r.retainedPctNum > l.retainedPctNum + 0.05 ? 'is-win' : '';
  const lLossWin = l.annualLoss < r.annualLoss - 5 ? 'is-win' : '';
  const rLossWin = r.annualLoss < l.annualLoss - 5 ? 'is-win' : '';
  const yrSuffix = currentLang === 'de' ? '/J.' : currentLang === 'ru' ? '/год' : '/yr';

  return `
    <div class="price-popover fused-price-popover" role="dialog" aria-label="${ui.priceTitle}" data-fused-dep-scope>
      <div class="fused-price-popover-header">
        <span class="fused-price-car-tag fused-price-car-c1">${leftCar.shortTitle}</span>
        <span class="price-popover-header-title">${ui.priceTitle}</span>
        <span class="fused-price-car-tag fused-price-car-c2">${rightCar.shortTitle}</span>
        <button type="button" class="fused-price-close-btn" data-close-price-popover="true" aria-label="${escapeHtmlAttr(ui.closeBtn)}">✕</button>
      </div>
      <div class="fused-price-grid">
        <div class="fused-price-row" data-dep-row="msrp"><span class="price-metric-val fused-pm-left" data-dep-val-side="left">${formatEuroAmount(l.msrp)}</span><span class="price-metric-label fused-pm-label">${ui.priceMsrpLabel}</span><span class="price-metric-val fused-pm-right" data-dep-val-side="right">${formatEuroAmount(r.msrp)}</span></div>
        <div class="fused-price-row" data-dep-row="depreciation"><span class="price-metric-val is-loss fused-pm-left" data-dep-val-side="left">-${formatEuroAmount(l.depTotal)} (-${l.depPct}%)</span><span class="price-metric-label fused-pm-label">${ui.priceDepTotalLabel}</span><span class="price-metric-val is-loss fused-pm-right" data-dep-val-side="right">-${formatEuroAmount(r.depTotal)} (-${r.depPct}%)</span></div>
        <div class="fused-price-row" data-dep-row="depreciation"><span class="price-metric-val ${lLossWin} fused-pm-left" data-dep-val-side="left">~${formatEuroAmount(l.annualLoss)}${yrSuffix}</span><span class="price-metric-label fused-pm-label">${ui.priceAnnualLabel}</span><span class="price-metric-val ${rLossWin} fused-pm-right" data-dep-val-side="right">~${formatEuroAmount(r.annualLoss)}${yrSuffix}</span></div>
        <div class="fused-price-row" data-dep-row="current"><span class="price-metric-val is-accent fused-pm-left" data-dep-val-side="left">${formatEuroAmount(l.used)}</span><span class="price-metric-label fused-pm-label">${ui.priceCurrentLabel}</span><span class="price-metric-val is-accent fused-pm-right" data-dep-val-side="right">${formatEuroAmount(r.used)}</span></div>
        <div class="fused-price-row" data-dep-row="current"><span class="price-metric-val ${lRetWin} fused-pm-left" data-dep-val-side="left">${l.retainedPct}%</span><span class="price-metric-label fused-pm-label">${ui.priceRetainedLabel}</span><span class="price-metric-val ${rRetWin} fused-pm-right" data-dep-val-side="right">${r.retainedPct}%</span></div>
      </div>
      <div class="fused-dep-section">
        <div class="fused-dep-section-header">
          <span class="fused-dep-section-title">${ui.priceCurveTitle}</span>
          <span class="fused-dep-legend"><span class="fused-dep-legend-item is-c1"><i></i>C1</span><span class="fused-dep-legend-item is-c2"><i></i>C2</span></span>
        </div>
        <div class="fused-dep-grid">${buildFusedDepMiniGraphHtml(leftCar, l, 'left', ui)}${buildFusedDepMiniGraphHtml(rightCar, r, 'right', ui)}</div>
      </div>
      <hr class="fused-dep-divider" aria-hidden="true" />
      <div class="fused-price-outlook" data-dep-row="outlook">
        <div class="price-outlook-label fused-outlook-title">${ui.priceOutlookLabel}</div>
        <div class="fused-outlook-split"><span class="price-outlook-text fused-outlook-left" data-dep-val-side="left">${l.outlook}</span><span class="price-outlook-text fused-outlook-right" data-dep-val-side="right">${r.outlook}</span></div>
      </div>
    </div>
  `;
}

function applyFusedDepHighlight(scope, key, side, hintText) {
  const sides = !key ? [] : side === 'both' ? ['left', 'right'] : [side];
  scope
    .querySelectorAll('.fused-dep-point.is-active')
    .forEach((el) => el.classList.remove('is-active'));
  scope
    .querySelectorAll(
      '[data-dep-curve-path].is-curve-active, [data-dep-curve-flow].is-curve-active'
    )
    .forEach((el) => el.classList.remove('is-curve-active'));
  scope
    .querySelectorAll('[data-dep-row].is-dep-row-active')
    .forEach((el) => el.classList.remove('is-dep-row-active'));
  scope
    .querySelectorAll('[data-dep-val-side].is-dep-highlight')
    .forEach((el) => el.classList.remove('is-dep-highlight', 'is-dep-hl-c1', 'is-dep-hl-c2'));

  ['left', 'right'].forEach((s) => {
    const readout = scope.querySelector(`[data-dep-readout="${s}"]`);
    if (readout && (!key || !sides.includes(s))) {
      readout.textContent = hintText;
      readout.classList.remove('is-active');
    }
  });
  if (!key) return;

  scope.querySelectorAll(`[data-dep-row="${key}"]`).forEach((row) => {
    row.classList.add('is-dep-row-active');
    sides.forEach((s) => {
      const cls = s === 'left' ? 'is-dep-hl-c1' : 'is-dep-hl-c2';
      row
        .querySelectorAll(`[data-dep-val-side="${s}"]`)
        .forEach((c) => c.classList.add('is-dep-highlight', cls));
    });
  });

  sides.forEach((s) => {
    const card = scope.querySelector(`.fused-dep-card[data-dep-side="${s}"]`);
    if (!card) return;
    const pt = card.querySelector(`.fused-dep-point[data-dep-key="${key}"]`);
    if (pt) {
      pt.classList.add('is-active');
      const readout = card.querySelector(`[data-dep-readout="${s}"]`);
      const ptText = pt.getAttribute('data-dep-readout');
      if (readout && ptText) {
        readout.textContent = ptText;
        readout.classList.add('is-active');
      }
    }
    if (key === 'depreciation') {
      card.querySelector('[data-dep-curve-path]')?.classList.add('is-curve-active');
      card.querySelector('[data-dep-curve-flow]')?.classList.add('is-curve-active');
    }
  });
}

function bindFusedPricePopoverEvents() {
  const hintText = t().priceCurveHint;
  document.querySelectorAll('[data-fused-dep-scope]').forEach((scope) => {
    scope.querySelectorAll('.fused-dep-point, .fused-dep-hit').forEach((el) => {
      const show = () =>
        applyFusedDepHighlight(
          scope,
          el.getAttribute('data-dep-key'),
          el.getAttribute('data-dep-side'),
          hintText
        );
      el.addEventListener('mouseenter', show);
      el.addEventListener('click', show);
      el.addEventListener('mouseleave', () => applyFusedDepHighlight(scope, null, null, hintText));
    });
    scope.querySelectorAll('[data-dep-row]').forEach((row) => {
      const showRow = () =>
        applyFusedDepHighlight(scope, row.getAttribute('data-dep-row'), 'both', hintText);
      row.addEventListener('mouseenter', showRow);
      row.addEventListener('click', showRow);
      row.addEventListener('mouseleave', () => applyFusedDepHighlight(scope, null, null, hintText));
    });
  });
}
