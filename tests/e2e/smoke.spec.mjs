import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const TOUR_KEYS_SCRIPT = () => {
  localStorage.setItem('autoduel_showroom_tour_done', '1');
  localStorage.setItem('autoduel_ranking_tour_done', '1');
  localStorage.setItem('autoduel_duel_tour_done', '1');
  localStorage.setItem('autoduel_vehicle_tour_done', '1');
};

function trackPageErrors(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

test('home loads cleanly on HTTP with zero uncaught errors', async ({ page }) => {
  const errors = trackPageErrors(page);
  await page.goto('/index.html');
  await expect(page.locator('#home-landing-stage')).toBeVisible();
  await expect(page.locator('#home-start-btn')).toBeVisible();
  await expect(page.locator('#home-open-ranking-btn')).toBeVisible();
  expect(errors).toEqual([]);
});

test('home loads cleanly via file:// URL with zero uncaught errors', async ({ page }) => {
  const errors = trackPageErrors(page);
  const fileUrl = pathToFileURL(path.resolve('index.html')).href;
  await page.goto(fileUrl);
  await expect(page.locator('#home-landing-stage')).toBeVisible();
  await expect(page.locator('#home-start-btn')).toBeVisible();
  expect(errors).toEqual([]);
});

test('pick C1 + C2 in showroom and open dossier with 4-way arrow-key navigation', async ({
  page
}) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  // Open Showroom
  await page.click('#home-start-btn');
  await expect(page.locator('#smash-picker-stage')).toBeVisible();

  const cards = page.locator('#smash-car-grid .smash-car-tile');
  await expect(cards.first()).toBeVisible();

  // Pick C1 and C2 via bottom-right Duel pill
  await cards.nth(0).locator('.catalog-duel-pill').click();
  await cards.nth(1).locator('.catalog-duel-pill').click();

  // Wait for 3-column Duel Arena to settle and render stats
  await expect(page.locator('#stats-center .fused-pillar-cluster')).toHaveCount(5, {
    timeout: 10000
  });
  await expect(page.locator('#img-left')).toHaveAttribute('src', /assets\/.+\.webp/);
  await expect(page.locator('#img-right')).toHaveAttribute('src', /assets\/.+\.webp/);

  // Expand first pillar and open a sub-stat dossier
  const firstPillar = page.locator('[data-pillar-toggle="reliabilityQuality"]');
  await firstPillar.click();
  const dossierTrigger = page
    .locator('[data-dossier-stat="powertrainDurability"][data-side="left"]')
    .first();
  await dossierTrigger.click();

  const modal = page.locator('#stat-dossier-modal');
  await expect(modal).toHaveAttribute('aria-hidden', 'false');
  const title1 = await page.locator('#dossier-stat-title').textContent();

  // ArrowDown -> next rating
  await page.keyboard.press('ArrowDown');
  const title2 = await page.locator('#dossier-stat-title').textContent();
  expect(title2).not.toBe(title1);

  // ArrowUp -> back to first rating
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('#dossier-stat-title')).toHaveText(title1.trim());

  // ArrowRight / ArrowLeft -> switch C1 / C2
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowLeft');
  await expect(modal).toHaveAttribute('aria-hidden', 'false');

  // Escape -> close modal
  await page.keyboard.press('Escape');
  await expect(modal).toHaveAttribute('aria-hidden', 'true');
  expect(errors).toEqual([]);
});

test('open Vehicle / Inspect view and switch tabs', async ({ page }) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  await page.click('#home-start-btn');
  const firstCard = page.locator('#smash-car-grid .smash-car-tile').first();
  await expect(firstCard).toBeVisible();
  await firstCard.click();

  await expect(page.locator('#vehicle-stage')).toBeVisible();
  await expect(page.locator('#vehicle-hero')).not.toBeEmpty();

  const tabs = page.locator('#vehicle-tabs-bar .v-tab-btn');
  const tabCount = await tabs.count();
  expect(tabCount).toBeGreaterThan(1);

  const initialPanel = await page.locator('#vehicle-tab-panel').innerHTML();
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  const nextPanel = await page.locator('#vehicle-tab-panel').innerHTML();
  expect(nextPanel).not.toBe(initialPanel);

  // "+ Mit Gegner vergleichen" enters direct-pick mode where card click picks C2 & launches duel
  await page.click('#vehicle-compare-cta');
  await expect(page.locator('#smash-picker-stage')).toBeVisible();
  await expect(page.locator('#smash-pick-cancel-btn')).toBeVisible();
  await page.locator('#smash-car-grid .smash-car-tile').nth(1).click();
  await expect(page.locator('#stats-center .fused-pillar-cluster')).toHaveCount(5, {
    timeout: 10000
  });
  expect(errors).toEqual([]);
});

test('switch EN / DE / RU languages and toggle Dark / Light theme', async ({ page }) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  // Open desktop utility menu for language & theme controls
  await page.click('#desktop-menu-btn');

  // Language switching
  await page.click('[data-lang-choice="en"]');
  await expect(page.locator('#home-start-btn-text')).toHaveText(/SHOWROOM/i);

  await page.click('[data-lang-choice="de"]');
  await expect(page.locator('#home-start-btn-text')).toHaveText(/AUTOHAUS/i);

  await page.click('[data-lang-choice="ru"]');
  await expect(page.locator('#home-start-btn-text')).not.toHaveText(/SHOWROOM/i);

  // Theme toggling
  const html = page.locator('html');
  const initialTheme = await html.getAttribute('data-theme');
  await page.click('#theme-toggle-btn');
  const toggledTheme = await html.getAttribute('data-theme');
  expect(toggledTheme).not.toBe(initialTheme);
  expect(['dark', 'light']).toContain(toggledTheme);

  await page.click('#theme-toggle-btn');
  await expect(html).toHaveAttribute('data-theme', initialTheme);
  expect(errors).toEqual([]);
});

test('open Top-10 Ranking page and verify entries render', async ({ page }) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  await page.click('#home-open-ranking-btn');
  await expect(page.locator('#ranking-stage')).toBeVisible();
  await expect(page.locator('#ranking-stage .ranking-podium-card').first()).toBeVisible({
    timeout: 15000
  });
  expect(errors).toEqual([]);
});

test('select C1 in showroom, open another car Detailansicht, and launch duel via compare CTA', async ({
  page
}) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  await page.click('#home-start-btn');
  const cards = page.locator('#smash-car-grid .smash-car-tile');
  await expect(cards.first()).toBeVisible();

  // Select card 0 as C1 via Duel pill
  await cards.nth(0).locator('.catalog-duel-pill').click();
  await expect(cards.nth(0)).toHaveClass(/selected-p1/);

  // Open card 1 Detailansicht
  await cards.nth(1).click();
  await expect(page.locator('#vehicle-stage')).toBeVisible();

  const compareCta = page.locator('#vehicle-compare-cta');
  await expect(compareCta).toContainText(/Gegen .+ vergleichen/);
  await compareCta.click();

  await expect(page.locator('#stats-center .fused-pillar-cluster')).toHaveCount(5, {
    timeout: 10000
  });
  expect(errors).toEqual([]);
});

test('searching "seat" in showroom shows SEAT Leon and excludes VW Golf GTI', async ({ page }) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  await page.click('#home-start-btn');
  await page.fill('#catalog-search', 'seat');

  const cards = page.locator('#smash-car-grid .smash-car-tile');
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toHaveAttribute('data-smash-car-id', 'seat-leon-5f');
  expect(errors).toEqual([]);
});

test('searching "ea888" in showroom matches all VAG EA888 models', async ({ page }) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  await page.click('#home-start-btn');
  await page.fill('#catalog-search', 'ea888');

  const ids = await page
    .locator('#smash-car-grid .smash-car-tile')
    .evaluateAll((els) => els.map((el) => el.getAttribute('data-smash-car-id')).sort());
  const expectedIds = await page.evaluate(() =>
    CAR_ROSTER.filter((c) =>
      c.engines.some((e) =>
        [
          e.engineCodeSearch || '',
          e.engineBadge || '',
          e.fullName || '',
          typeof e.engineSubLabel === 'object'
            ? Object.values(e.engineSubLabel || {}).join(' ')
            : e.engineSubLabel || ''
        ]
          .join(' ')
          .toLowerCase()
          .includes('ea888')
      )
    )
      .map((c) => c.id)
      .sort()
  );
  expect(expectedIds.length).toBeGreaterThanOrEqual(8);
  expect(ids).toEqual(expectedIds);
  expect(ids).toContain('audi-a3-8v');
  expect(ids).toContain('vw-golf-gti-5g');
  expect(ids).toContain('audi-q2-ga');
  expect(ids).toContain('audi-sq2-ga');
  expect(errors).toEqual([]);
});

test('homepage marquee splits unique popularity ranks odd-left / even-right with proper loading', async ({
  page
}) => {
  const errors = trackPageErrors(page);
  await page.goto('/index.html');

  const leftSets = page.locator('#home-marquee-left .home-marquee-set');
  const rightSets = page.locator('#home-marquee-right .home-marquee-set');
  await expect(leftSets).toHaveCount(2);
  await expect(rightSets).toHaveCount(2);

  const leftNames = await leftSets.first().locator('.home-marquee-name').allTextContents();
  const rightNames = await rightSets.first().locator('.home-marquee-name').allTextContents();

  const { standard: popularityRanks } = JSON.parse(
    fs.readFileSync(path.resolve('data/popularity.json'), 'utf8')
  );
  const labelById = await page.evaluate(() =>
    // eslint-disable-next-line no-undef
    Object.fromEntries(CAR_ROSTER.map((c) => [c.id, getSmashGridLabel(c)]))
  );
  const expectedLeft = popularityRanks.filter((_, i) => i % 2 === 0).map((id) => labelById[id]);
  const expectedRight = popularityRanks.filter((_, i) => i % 2 === 1).map((id) => labelById[id]);

  expect(leftNames).toHaveLength(expectedLeft.length);
  expect(rightNames).toHaveLength(expectedRight.length);
  expect(leftNames.slice(-3).reverse()).toEqual(expectedLeft.slice(0, 3));
  expect(leftNames[0]).toBe(expectedLeft[expectedLeft.length - 1]);
  expect(rightNames.slice(0, 3)).toEqual(expectedRight.slice(0, 3));

  const leftAnchor = await page.locator('#home-marquee-left').evaluate((el) => {
    const track = el.querySelector('.home-marquee-track');
    return {
      alignItems: getComputedStyle(el).alignItems,
      marqueeBottom: Math.round(el.getBoundingClientRect().bottom),
      trackBottom: Math.round(track.getBoundingClientRect().bottom)
    };
  });
  expect(['flex-end', 'flow-end']).toContain(leftAnchor.alignItems);
  expect(Math.abs(leftAnchor.trackBottom - leftAnchor.marqueeBottom)).toBeLessThanOrEqual(2);

  const leftSet = new Set(leftNames);
  expect(rightNames.filter((name) => leftSet.has(name))).toEqual([]);

  const readLoadAttrs = (imgs) =>
    imgs.map((img) => ({ fp: img.getAttribute('fetchpriority'), ld: img.getAttribute('loading') }));

  const leftFirstLoad = await leftSets
    .nth(0)
    .locator('.home-marquee-thumb')
    .evaluateAll(readLoadAttrs);
  const leftRepeatLoad = await leftSets
    .nth(1)
    .locator('.home-marquee-thumb')
    .evaluateAll(readLoadAttrs);

  expect(leftRepeatLoad.slice(-5).every((a) => a.fp === 'high' && !a.ld)).toBe(true);
  expect(leftRepeatLoad.slice(-8, -5).every((a) => !a.ld && !a.fp)).toBe(true);
  expect(leftRepeatLoad.slice(0, -8).every((a) => a.ld === 'lazy' && !a.fp)).toBe(true);
  expect(leftFirstLoad.every((a) => a.ld === 'lazy' && !a.fp)).toBe(true);

  const rightFirstLoad = await rightSets
    .nth(0)
    .locator('.home-marquee-thumb')
    .evaluateAll(readLoadAttrs);
  const rightRepeatLoad = await rightSets
    .nth(1)
    .locator('.home-marquee-thumb')
    .evaluateAll(readLoadAttrs);

  expect(rightFirstLoad.slice(0, 5).every((a) => a.fp === 'high' && !a.ld)).toBe(true);
  expect(rightFirstLoad.slice(5).every((a) => a.ld === 'lazy' && !a.fp)).toBe(true);
  expect(rightRepeatLoad.every((a) => a.ld === 'lazy' && !a.fp)).toBe(true);

  expect(errors).toEqual([]);
});
