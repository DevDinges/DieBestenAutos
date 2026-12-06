import { test, expect } from '@playwright/test';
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

  // Pick C1 and C2
  await cards.nth(0).click();
  await cards.nth(1).click();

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
  const inspectBtn = page.locator('#smash-car-grid .catalog-inspect-pill').first();
  await expect(inspectBtn).toBeVisible();
  await inspectBtn.click();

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
  expect(errors).toEqual([]);
});

test('switch EN / DE / RU languages and toggle Dark / Light theme', async ({ page }) => {
  const errors = trackPageErrors(page);
  await page.addInitScript(TOUR_KEYS_SCRIPT);
  await page.goto('/index.html');

  // Language switching
  await page.click('[data-lang-choice="en"]');
  await expect(page.locator('#home-start-btn-text')).toHaveText(/OPEN SHOWROOM/i);

  await page.click('[data-lang-choice="de"]');
  await expect(page.locator('#home-start-btn-text')).toHaveText(/AUTOHAUS ÖFFNEN/i);

  await page.click('[data-lang-choice="ru"]');
  await expect(page.locator('#home-start-btn-text')).not.toHaveText(/OPEN SHOWROOM/i);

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
