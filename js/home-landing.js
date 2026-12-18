// ============================================================================
// AUTO DUEL — Homepage Landing Stage & Popularity Marquee
// ============================================================================

const GITHUB_COMMIT_API_URL = 'https://api.github.com/repos/DevDinges/DieBestenAutos/commits/main';
const GITHUB_COMMITS_WEB_URL = 'https://github.com/DevDinges/DieBestenAutos/commits/main/';
const HOME_DEV_COMMIT_CACHE_KEY = 'autoduel_latest_commit_v2';
const HOME_DEV_COMMIT_CACHE_TTL_MS = 15 * 60 * 1000;
const HOME_DEV_FALLBACK_DATE_ISO = '2026-11-26T12:00:00Z';

let latestRepoCommit = null;

function formatHomeDevCommitDate(dateIso) {
  if (!dateIso) return '';
  const dt = new Date(dateIso);
  if (Number.isNaN(dt.getTime())) return '';
  const locale = currentLang === 'de' ? 'de-DE' : currentLang === 'ru' ? 'ru-RU' : 'en-US';
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(dt);
  } catch (_err) {
    return dt.toISOString().slice(0, 10);
  }
}

function renderHomeDevBanner() {
  const ui = t();
  const tooltipEl = document.getElementById('home-version-tooltip');
  if (!tooltipEl) return;
  const hasCommit = Boolean(latestRepoCommit && latestRepoCommit.title);
  const formattedDate = formatHomeDevCommitDate(
    (hasCommit && latestRepoCommit.dateIso) || HOME_DEV_FALLBACK_DATE_ISO
  );
  const metaLabel = formattedDate
    ? `${ui.homeDevLatestLabel} (${formattedDate}):`
    : `${ui.homeDevLatestLabel}:`;
  const titleHtml = hasCommit
    ? `&ldquo;${escapeHtmlAttr(latestRepoCommit.title)}&rdquo;`
    : escapeHtmlAttr(ui.homeDevChangelog);
  tooltipEl.innerHTML = `<span class="home-dev-commit-meta">${escapeHtmlAttr(metaLabel)}</span><span class="home-dev-commit-title">${titleHtml}</span>`;
}

function readCachedHomeDevCommit() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HOME_DEV_COMMIT_CACHE_KEY) || 'null');
    if (!parsed || !parsed.title) return false;
    latestRepoCommit = {
      title: String(parsed.title),
      dateIso: parsed.dateIso ? String(parsed.dateIso) : '',
      commitUrl: parsed.commitUrl ? String(parsed.commitUrl) : ''
    };
    return (
      typeof parsed.fetchedAt === 'number' &&
      Date.now() - parsed.fetchedAt < HOME_DEV_COMMIT_CACHE_TTL_MS
    );
  } catch (_err) {
    return false;
  }
}

function persistHomeDevCommitCache(commitObj) {
  try {
    localStorage.setItem(
      HOME_DEV_COMMIT_CACHE_KEY,
      JSON.stringify({ ...commitObj, fetchedAt: Date.now() })
    );
  } catch (_err) {
    /* ignore storage errors */
  }
}

async function fetchLatestHomeDevCommit() {
  const res = await fetch(GITHUB_COMMIT_API_URL, {
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!res.ok) return null;
  const data = await res.json();
  const commit = data && data.commit ? data.commit : {};
  const title = String(commit.message || '')
    .split(/\r?\n/)[0]
    .trim();
  if (!title) return null;
  const committerDate = commit.committer ? commit.committer.date : '';
  const authorDate = commit.author ? commit.author.date : '';
  const commitUrl = data && data.html_url ? String(data.html_url) : GITHUB_COMMITS_WEB_URL;
  return { title, dateIso: committerDate || authorDate || '', commitUrl };
}

async function initHomeDevBanner() {
  const tooltipEl = document.getElementById('home-version-tooltip');
  if (!tooltipEl) return;

  const cacheFresh = readCachedHomeDevCommit();
  renderHomeDevBanner();
  if (cacheFresh) return;

  try {
    const freshCommit = await fetchLatestHomeDevCommit();
    if (!freshCommit) return;
    latestRepoCommit = freshCommit;
    persistHomeDevCommitCache(freshCommit);
    renderHomeDevBanner();
  } catch (_err) {
    /* ignore network errors */
  }
}

function setTextById(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function renderHomeCopyAndPillars(ui) {
  const carCount = Array.isArray(CAR_ROSTER) ? CAR_ROSTER.length : 0;
  const engineCount = Array.isArray(CAR_ROSTER)
    ? CAR_ROSTER.reduce((sum, c) => sum + (Array.isArray(c.engines) ? c.engines.length : 0), 0)
    : 0;
  const pillarCount = Array.isArray(STAT_PILLARS) ? STAT_PILLARS.length : 0;
  const ratingCount = Array.isArray(STAT_PILLARS)
    ? STAT_PILLARS.reduce(
        (sum, p) => sum + (Array.isArray(p.subRatings) ? p.subRatings.length : 0),
        0
      )
    : 0;
  const fmt = (str) =>
    String(str || '')
      .replace(/\{cars\}/g, carCount)
      .replace(/\{engines\}/g, engineCount)
      .replace(/\{pillars\}/g, pillarCount)
      .replace(/\{ratings\}/g, ratingCount);

  setTextById('home-kicker-label', ui.homeEarlyAccess);
  setTextById('home-kicker', fmt(ui.homeKicker));
  setTextById('home-intro', fmt(ui.homeIntro));
  setTextById('home-start-btn-text', ui.homeStartBtn);
  setTextById('home-roster-meta', fmt(ui.homeRosterMeta));
  setTextById('home-upcoming-label', ui.homeUpcomingLabel);
  setTextById('home-upcoming-enthusiast', ui.homeUpcomingEnthusiast || ui.homeEnthusiastTitle);
  setTextById('home-upcoming-ranking', ui.homeUpcomingRanking);
  setTextById('home-upcoming-ranking-sub', ui.homeUpcomingRankingSub);
  setTextById('home-upcoming-mystery', ui.homeUpcomingMystery);
  setTextById('home-upcoming-suggestion', ui.homeUpcomingSuggestion);

  const brandHomeBtn = document.getElementById('hud-brand-home-btn');
  if (brandHomeBtn) brandHomeBtn.title = ui.homeBrandTooltip;

  const pillarsStrip = document.getElementById('home-pillars-strip');
  if (pillarsStrip) {
    pillarsStrip.innerHTML = STAT_PILLARS.map(
      (p) =>
        `<div class="home-pillar-chip"><span class="home-pillar-chip-icon">${PILLAR_ICONS[p.id] || ''}</span><span class="home-pillar-chip-label">${p.number}. ${p.label[currentLang] || p.label.en}</span></div>`
    ).join('');
  }
}

function compareCarsByPopularity(a, b) {
  return (
    (a.popularity ?? a.gridOrder ?? Number(a.number)) -
      (b.popularity ?? b.gridOrder ?? Number(b.number)) ||
    (a.gridOrder ?? Number(a.number)) - (b.gridOrder ?? Number(b.number)) ||
    Number(a.number) - Number(b.number)
  );
}

function getMarqueeLoadMode(isRepeatSet, idx, total, scrollsDown) {
  if (scrollsDown) {
    if (!isRepeatSet) return 'lazy';
    if (idx >= Math.max(0, total - 5)) return 'priority';
    if (idx >= Math.max(0, total - 8)) return 'eager';
    return 'lazy';
  }
  return !isRepeatSet && idx < 5 ? 'priority' : 'lazy';
}

function populateMarqueeWing(marqueeEl, cars, faceLeft, scrollsDown = false) {
  if (!marqueeEl || marqueeEl.dataset.populated) return;
  const wingCars = scrollsDown ? [...cars].reverse() : cars;
  const buildMarqueeTile = (baseCar, loadMode = 'lazy') => {
    const isLeftAsset = (baseCar.imageFacing || 'right') === 'left';
    const shouldMirror = faceLeft ? !isLeftAsset : isLeftAsset;
    const mirrorClass = shouldMirror ? 'mirrored-car' : '';
    const loadAttrs =
      loadMode === 'priority'
        ? ' fetchpriority="high" data-marquee-priority="1"'
        : loadMode === 'eager'
          ? ''
          : ' loading="lazy"';
    return `
      <div class="home-marquee-tile">
        <div class="home-marquee-thumb-wrap">
          <img class="home-marquee-thumb ${mirrorClass}" src="${getCarThumbSrc(baseCar.image)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${baseCar.image}';}" alt="" decoding="async"${loadAttrs} draggable="false" />
        </div>
        <div class="home-marquee-nameplate">
          <span class="home-marquee-name">${getSmashGridLabel(baseCar)}</span>
        </div>
      </div>
    `;
  };

  const firstSetHtml = wingCars
    .map((car, idx) =>
      buildMarqueeTile(car, getMarqueeLoadMode(false, idx, wingCars.length, scrollsDown))
    )
    .join('');
  const repeatSetHtml = wingCars
    .map((car, idx) =>
      buildMarqueeTile(car, getMarqueeLoadMode(true, idx, wingCars.length, scrollsDown))
    )
    .join('');
  marqueeEl.innerHTML = `
    <div class="home-marquee-track is-loading">
      <div class="home-marquee-set">${firstSetHtml}</div>
      <div class="home-marquee-set">${repeatSetHtml}</div>
    </div>
  `;
  const trackEl = marqueeEl.querySelector('.home-marquee-track');
  if (trackEl)
    trackEl.style.animationDuration = `${Math.max(22, Math.round(wingCars.length * 2.6))}s`;

  let settledCount = 0;
  const targetInitial = Math.min(5, wingCars.length);
  const unlockTrack = () => trackEl && trackEl.classList.remove('is-loading');
  const safetyTimer = setTimeout(unlockTrack, 900);

  marqueeEl.querySelectorAll('.home-marquee-thumb').forEach((img) => {
    const isPriority = img.dataset.marqueePriority === '1';
    const markLoaded = () => {
      img.classList.add('is-loaded');
      if (isPriority && ++settledCount >= targetInitial) {
        clearTimeout(safetyTimer);
        unlockTrack();
      }
    };
    if (img.complete && img.naturalWidth > 0) markLoaded();
    else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }
  });
  marqueeEl.dataset.populated = 'true';
}

function renderHomeLanding() {
  renderHomeDevBanner();
  renderHomeCopyAndPillars(t());
  const orderedCars = [...CAR_ROSTER].sort(compareCarsByPopularity);
  const leftCars = orderedCars.filter((_, i) => i % 2 === 0);
  const rightCars = orderedCars.filter((_, i) => i % 2 === 1);
  populateMarqueeWing(document.getElementById('home-marquee-left'), leftCars, false, true);
  populateMarqueeWing(document.getElementById('home-marquee-right'), rightCars, true, false);
}
