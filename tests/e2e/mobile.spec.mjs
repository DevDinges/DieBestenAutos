import { test, expect } from '@playwright/test';

function trackPageErrors(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

async function expectNoHorizontalOverflow(page) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }));
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
}

test('smartphone (390x844): home, navigation, filters, duel dock, 50/50 split duel, sheets & dossier', async ({
  page
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors = trackPageErrors(page);
  await page.addInitScript(() => {
    localStorage.setItem('autoduel_showroom_tour_done', '1');
    localStorage.setItem('autoduel_ranking_tour_done', '1');
    localStorage.setItem('autoduel_duel_tour_done', '1');
    localStorage.setItem('autoduel_vehicle_tour_done', '1');
  });
  await page.goto('/index.html');

  // Homepage has no desktop-only warning and shows updated MORE FEATURES tile
  await expect(page.locator('#mobile-warning-modal')).toHaveCount(0);
  await expect(page.locator('#home-upcoming-mystery')).toContainText(/WEITERE FEATURES/i);
  // Top HUD brand title centered & horizontal marquee visible below monolith; back/tour hidden on home
  const brandCenterDiff = await page.evaluate(() => {
    const r = document.querySelector('.topbar-center').getBoundingClientRect();
    return Math.abs(r.left + r.width / 2 - window.innerWidth / 2);
  });
  expect(brandCenterDiff).toBeLessThan(12);
  await expect(page.locator('#mobile-back-btn')).toBeHidden();
  await expect(page.locator('#mobile-tour-btn')).toBeHidden();
  await expect(page.locator('.home-marquee-wing.is-left')).toBeVisible();
  await expectNoHorizontalOverflow(page);

  // Open utility sheet on homepage, test language switch & Index Classes sheet
  await page.click('#mobile-menu-btn');
  await expect(page.locator('#mobile-utility-sheet')).toHaveClass(/open/);
  await page.click('#mobile-utility-sheet [data-lang-choice="en"]');
  await expect(page.locator('#home-upcoming-mystery')).toContainText(/MORE FEATURES/i);
  await page.click('#mobile-utility-sheet [data-lang-choice="de"]');
  await page.click('#mobile-menu-classes-btn');
  await expect(page.locator('#class-menu-popover')).toHaveClass(/open/);
  await expect(page.locator('#class-popover-close')).toBeVisible();
  await page.click('#class-popover-close');
  await expect(page.locator('#class-menu-popover')).not.toHaveClass(/open/);

  // Enter Autohaus — top HUD back/tour visible and chassis codes + German model names shown
  await page.click('#home-start-btn');
  await expect(page.locator('#smash-picker-stage')).toBeVisible();
  await expect(page.locator('#mobile-bottom-nav')).toBeVisible();
  await expect(page.locator('#mobile-back-btn')).toBeVisible();
  await expect(page.locator('#mobile-tour-btn')).toBeVisible();
  const topbarH = await page.locator('#topbar').evaluate((el) => el.offsetHeight);
  expect(topbarH).toBeLessThanOrEqual(60);
  await expect(page.locator('#mobile-catalog-request-btn')).toBeVisible();
  await expect(page.locator('#smash-car-grid')).toContainText('BMW 3er (E90)');
  await expect(page.locator('#smash-car-grid')).toContainText('Mercedes C-Klasse (W204)');
  await expectNoHorizontalOverflow(page);

  // First sub-page entry on phone shows once-per-session 1-step ? tutorial hint
  await expect(page.locator('#showroom-tour-overlay')).toHaveClass(/is-open/, { timeout: 2500 });
  await expect(page.locator('#showroom-tour-step')).toHaveText('TIPP');
  await expect(page.locator('#showroom-tour-back')).toHaveText('Tutorial starten');
  await expect(page.locator('#showroom-tour-next')).toHaveText('Verstanden');
  await page.click('#showroom-tour-next');
  await expect(page.locator('#showroom-tour-overlay')).not.toHaveClass(/is-open/);
  const hintSeen = await page.evaluate(() =>
    sessionStorage.getItem('autoduel_mobile_tour_hint_seen')
  );
  expect(hintSeen).toBe('1');

  // Tapping Fahrzeug bottom tab without a selected car shows the red alert toast
  await page.click('#mobile-nav-showroom');
  await expect(page.locator('#mobile-compare-toast')).toBeVisible();
  await expect(page.locator('#mobile-compare-toast')).toContainText(
    'Wähle zuerst ein Fahrzeug aus'
  );

  // Autohaus header + button opens Car Request modal & OEM tooltip toggles without focusing input
  await page.click('#mobile-catalog-request-btn');
  await expect(page.locator('#car-request-modal')).toHaveClass(/open/);
  const oemHint = page.locator('#car-request-modal .car-req-oem-hint').first();
  await oemHint.click();
  await expect(oemHint).toHaveClass(/is-open/);
  const colorInputFocused = await page
    .locator('#car-req-color')
    .evaluate((el) => document.activeElement === el);
  expect(colorInputFocused).toBe(false);
  await page.click('#car-request-close-btn');
  await expect(page.locator('#car-request-modal')).not.toHaveClass(/open/);

  // Open mobile tour via top HUD button & verify spotlight stays inside viewport
  await page.click('#mobile-tour-btn');
  await expect(page.locator('#showroom-tour-overlay')).toHaveClass(/is-open/);
  const spotInView = await page.evaluate(() => {
    const r = document.getElementById('showroom-tour-spotlight').getBoundingClientRect();
    return r.top >= 0 && r.left >= 0 && r.bottom <= window.innerHeight + 8;
  });
  expect(spotInView).toBe(true);
  await page.click('#showroom-tour-close');
  await expect(page.locator('#showroom-tour-overlay')).not.toHaveClass(/is-open/);

  // Verify 1-column card grid on phone
  const gridCols = await page.locator('#smash-car-grid').evaluate((el) => {
    const first = el.querySelector('.smash-car-tile');
    const second = el.querySelectorAll('.smash-car-tile')[1];
    return first && second
      ? Math.abs(first.getBoundingClientRect().top - second.getBoundingClientRect().top) > 10
      : false;
  });
  expect(gridCols).toBe(true);

  // Filter & Sortierung starts expanded by default and toggles cleanly
  await expect(page.locator('#catalog-controls-bar')).toHaveClass(/is-drawer-open/);
  await page.click('#catalog-mobile-filter-btn');
  await expect(page.locator('#catalog-controls-bar')).not.toHaveClass(/is-drawer-open/);
  await page.click('#catalog-mobile-filter-btn');
  await expect(page.locator('#catalog-controls-bar')).toHaveClass(/is-drawer-open/);

  // Scrolling down on Autohaus reveals dynamic scroll-to-top button
  await page.evaluate(() => window.scrollTo(0, 650));
  await expect(page.locator('#mobile-catalog-top-btn')).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('#mobile-catalog-top-btn')).toBeHidden();

  // Pick C1 -> Floating Duel Dock appears
  const cards = page.locator('#smash-car-grid .smash-car-tile');
  await cards.nth(0).locator('.catalog-duel-pill').click();
  await expect(page.locator('#mobile-duel-dock')).toBeVisible();
  await expect(page.locator('#mobile-duel-dock .mobile-dock-chip.is-c1')).toBeVisible();

  // Pick C2 -> Launch 50/50 Split Duel Hero (scrolled to top)
  await cards.nth(1).locator('.catalog-duel-pill').click();
  await expect(page.locator('#stats-center .fused-pillar-cluster')).toHaveCount(5, {
    timeout: 10000
  });
  const duelScrollY = await page.evaluate(() => window.scrollY);
  expect(duelScrollY).toBeLessThan(10);
  await expectNoHorizontalOverflow(page);

  // Verify C1 & C2 sit side-by-side (same top row) and C2 engine sits above gearbox
  const heroAlign = await page.evaluate(() => {
    const l = document.getElementById('viewport-left').getBoundingClientRect();
    const r = document.getElementById('viewport-right').getBoundingClientRect();
    const rEng = document.getElementById('engine-wrapper-right').getBoundingClientRect();
    const rGb = document.getElementById('gearbox-wrapper-right').getBoundingClientRect();
    return {
      topDiff: Math.abs(l.top - r.top),
      rLeftAfterLLeft: r.left > l.left,
      rEngAboveGb: rEng.top < rGb.top
    };
  });
  expect(heroAlign.topDiff).toBeLessThan(8);
  expect(heroAlign.rLeftAfterLLeft).toBe(true);
  expect(heroAlign.rEngAboveGb).toBe(true);

  // Pros, Cons & Buyer Fit drawer starts open by default and toggles cleanly
  await expect(page.locator('#mobile-traits-drawer')).toHaveClass(/is-open/);
  await page.click('#mobile-traits-toggle-btn');
  await expect(page.locator('#mobile-traits-drawer')).not.toHaveClass(/is-open/);
  await page.click('#mobile-traits-toggle-btn');
  await expect(page.locator('#mobile-traits-drawer')).toHaveClass(/is-open/);

  // Scroll down -> sticky C1 vs C2 score bar docks flush under top HUD without undefined
  await page.evaluate(() => window.scrollTo(0, 620));
  await expect(page.locator('#mobile-duel-sticky-bar')).toHaveClass(/is-stuck-visible/);
  const stickyGap = await page.evaluate(() => {
    const hud = document.getElementById('topbar').getBoundingClientRect();
    const bar = document.getElementById('mobile-duel-sticky-bar').getBoundingClientRect();
    return Math.abs(bar.top - hud.bottom);
  });
  expect(stickyGap).toBeLessThanOrEqual(2);
  const stickyText = await page.locator('#mobile-duel-sticky-bar').textContent();
  expect(stickyText).not.toMatch(/undefined/i);
  expect(stickyText).toMatch(/\d+\.\d+/);

  // Open Weights Bottom Sheet
  await page.click('#weight-menu-toggle-btn');
  await expect(page.locator('#weight-menu-popover')).toHaveClass(/open/);
  await page.click('#weight-popover-close');

  // Open Market & Depreciation (€) Bottom Sheet
  await page.click('#stats-center .price-info-trigger');
  await expect(page.locator('#stats-center .fused-price-anchor')).toHaveClass(/is-open/);
  await expect(page.locator('#stats-center [data-close-price-popover]')).toBeVisible();
  await page.click('#stats-center [data-close-price-popover]');
  await expect(page.locator('#stats-center .fused-price-anchor')).not.toHaveClass(/is-open/);

  // Expand first pillar & open Engineering Dossier docked sheet
  await page.click('[data-pillar-toggle="reliabilityQuality"]');
  await page
    .locator('[data-dossier-stat="powertrainDurability"][data-side="left"]')
    .first()
    .click();
  await expect(page.locator('#stat-dossier-modal')).toHaveClass(/open/);
  await expect(page.locator('#dossier-mobile-nav-bar')).toBeVisible();
  const title1 = await page.locator('#dossier-stat-title').textContent();
  await page.click('#dossier-mobile-next');
  const title2 = await page.locator('#dossier-stat-title').textContent();
  expect(title2).not.toBe(title1);
  await page.click('#dossier-mobile-prev');
  await expect(page.locator('#dossier-stat-title')).toHaveText(title1.trim());
  await page.click('#dossier-close-btn');

  // Navigate via Bottom Tab Bar to Vehicle Detail — 360° badge removed
  await page.click('#mobile-nav-showroom');
  await expect(page.locator('#vehicle-stage')).toBeVisible();
  await expect(page.locator('.vehicle-orbit-badge')).toHaveCount(0);
  const stageH = await page
    .locator('#vehicle-turntable-stage')
    .evaluate((el) => el.getBoundingClientRect().height);
  expect(stageH).toBeLessThanOrEqual(280);

  // Engine trigger shows clean 2nd line without duplicate engine count
  await expect(page.locator('#vehicle-engine-trigger .engine-trigger-sub')).toHaveText(
    'Antippen zum Wechseln'
  );

  // Paint palette starts collapsed to 1-line toggle on phone and expands on tap
  await expect(page.locator('#vehicle-paint-mobile-toggle')).toBeVisible();
  await expect(page.locator('#vehicle-paint-collapsible')).toBeHidden();
  await page.click('#vehicle-paint-mobile-toggle');
  await expect(page.locator('#vehicle-paint-collapsible')).toBeVisible();

  // Engine sheet shows ✕ close button and switching clears backdrop immediately
  await page.click('#vehicle-engine-trigger');
  await expect(page.locator('#vehicle-engine-dropdown')).toHaveClass(/open/);
  await expect(page.locator('#vehicle-engine-dropdown .mobile-sheet-close-btn')).toBeVisible();
  const engOpts = page.locator('#vehicle-engine-dropdown [data-eng-opt]');
  if ((await engOpts.count()) > 1) {
    await engOpts.nth(1).click();
  } else {
    await page.click('#vehicle-engine-dropdown .mobile-sheet-close-btn');
  }
  await expect(page.locator('#mobile-sheet-backdrop')).not.toHaveClass(/is-open/);
  await expectNoHorizontalOverflow(page);

  // Navigate via Bottom Tab Bar to Top 10
  await page.click('#mobile-nav-ranking');
  await expect(page.locator('#ranking-stage')).toBeVisible();
  await expect(page.locator('#ranking-stage .ranking-podium-card').first()).toBeVisible({
    timeout: 15000
  });
  await expect(page.locator('#ranking-budget-input')).toHaveAttribute('placeholder', 'z. B. 9.500');
  // Top 10 Max. Preis ✕ close button actually closes the sheet
  await page.click('#ranking-budget-trigger');
  await expect(page.locator('#ranking-budget-wrap')).toHaveClass(/open/);
  await page.click('#ranking-budget-wrap .mobile-sheet-close-btn');
  await expect(page.locator('#ranking-budget-wrap')).not.toHaveClass(/open/);

  // Top 10 GETRIEBE dropdown stays within viewport width (no right-edge clip)
  await page.click('[data-ranking-dd-trigger="gearboxes"]');
  const gbRight = await page
    .locator('[data-ranking-dd-trigger="gearboxes"] + .ranking-dd-menu')
    .evaluate((el) => el.getBoundingClientRect().right);
  expect(gbRight).toBeLessThanOrEqual(390);
  await page.click('[data-ranking-dd-trigger="gearboxes"]');

  // Smart back button returns from Top 10 to Homepage
  await page.click('#mobile-back-btn');
  await expect(page.locator('#home-landing-stage')).not.toHaveClass(/is-hidden/);
  await expectNoHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

test('tablet (820x1180): 2-column showroom, 50/50 split duel & zero horizontal overflow', async ({
  page
}) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  const errors = trackPageErrors(page);
  await page.addInitScript(() => {
    localStorage.setItem('autoduel_showroom_tour_done', '1');
    localStorage.setItem('autoduel_ranking_tour_done', '1');
    localStorage.setItem('autoduel_duel_tour_done', '1');
    localStorage.setItem('autoduel_vehicle_tour_done', '1');
  });
  await page.goto('/index.html');

  await page.click('#home-start-btn');
  await expect(page.locator('#smash-picker-stage')).toBeVisible();
  await expectNoHorizontalOverflow(page);

  // Verify 2-column grid on tablet
  const twoCol = await page.locator('#smash-car-grid').evaluate((el) => {
    const tiles = el.querySelectorAll('.smash-car-tile');
    if (tiles.length < 3) return false;
    const r0 = tiles[0].getBoundingClientRect();
    const r1 = tiles[1].getBoundingClientRect();
    const r2 = tiles[2].getBoundingClientRect();
    return Math.abs(r0.top - r1.top) < 8 && r2.top > r0.bottom - 4;
  });
  expect(twoCol).toBe(true);

  const cards = page.locator('#smash-car-grid .smash-car-tile');
  await cards.nth(0).locator('.catalog-duel-pill').click();
  await cards.nth(1).locator('.catalog-duel-pill').click();
  await expect(page.locator('#stats-center .fused-pillar-cluster')).toHaveCount(5, {
    timeout: 10000
  });
  const tabletHeroAlign = await page.evaluate(() => {
    const l = document.getElementById('viewport-left').getBoundingClientRect();
    const r = document.getElementById('viewport-right').getBoundingClientRect();
    return { topDiff: Math.abs(l.top - r.top), rLeftAfterLLeft: r.left > l.left };
  });
  expect(tabletHeroAlign.topDiff).toBeLessThan(8);
  expect(tabletHeroAlign.rLeftAfterLLeft).toBe(true);
  await expectNoHorizontalOverflow(page);
  expect(errors).toEqual([]);
});
