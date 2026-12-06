import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function createScoringContext() {
  const storage = new Map();
  const sandbox = {
    console,
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    RegExp,
    JSON,
    Date,
    isNaN,
    isFinite,
    parseFloat,
    parseInt,
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k)
    },
    document: {
      documentElement: { style: { setProperty() {} } },
      createElement: () => ({}),
      head: { appendChild() {} }
    },
    window: {}
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  const files = [
    'data/manifest.js',
    'data/enthusiast-manifest.js',
    'js/i18n-en.js',
    'js/i18n-de.js',
    'js/i18n-ru.js',
    'js/schema-pillars.js',
    'js/schema-enthusiast.js',
    'js/schema-specs.js',
    'js/schema-dossier-presets.js',
    'js/schema-dossier-presets-ext.js',
    'js/schema-glossary.js',
    'js/state-hydration.js',
    'js/scoring-and-format.js'
  ];

  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
    vm.runInContext(code, sandbox, { filename: rel });
  }
  return sandbox;
}

test('getPillarScore applies exact intra-pillar weights across all 5 pillars', () => {
  const ctx = createScoringContext();
  const car = {
    subStats: {
      // reliabilityQuality: 30/30/25/15
      powertrainDurability: { score: 10 },
      transmissionDriveline: { score: 8 },
      buildQualityRust: { score: 6 },
      electronicsReliability: { score: 4 },
      // comfortCabin: 45/25/15/15
      rideNoiseComfort: { score: 9 },
      interiorQualityFeatures: { score: 7 },
      visibilityManeuverability: { score: 8 },
      safetyProtection: { score: 6 },
      // spacePracticality: 40/25/20/15 (Wait: 3 subRatings in manifest/schema? Let's check actual weights)
      passengerSpaceErgonomics: { score: 8 },
      interiorBootSpace: { score: 6 },
      payloadTowing: { score: 4 },
      // performanceDynamics: 30/25/25/20
      accelerationOvertaking: { score: 7 },
      midRangeTorquePassing: { score: 9 },
      handlingAgility: { score: 8 },
      brakingPerformance: { score: 6 },
      // runningCostsTco: 40/40/20 (or 4 subRatings)
      efficiencyFuel: { score: 8 },
      taxInsuranceNorm: { score: 7 },
      maintenanceRepairCosts: { score: 9 },
      depreciationResale: { score: 5 }
    }
  };

  const pillars = vm.runInContext('STAT_PILLARS', ctx);
  assert.equal(pillars.length, 5);

  for (const pillar of pillars) {
    const expectedRaw = pillar.subRatings.reduce(
      (acc, sub) => acc + car.subStats[sub.key].score * sub.weight,
      0
    );
    const totalW = pillar.subRatings.reduce((acc, sub) => acc + sub.weight, 0);
    const expected = Math.round((expectedRaw / totalW) * 10) / 10;
    assert.equal(ctx.getPillarScore(car, pillar), expected, `Mismatch on pillar ${pillar.id}`);
  }
});

test('getCarTotalPillarScore sums all 5 pillar scores rounded to 1 decimal', () => {
  const ctx = createScoringContext();
  const roster = vm.runInContext('CAR_ROSTER', ctx);
  const auris = roster.find((c) => c.id === 'toyota-auris-e180');
  assert.ok(auris, 'toyota-auris-e180 should exist in CAR_ROSTER');

  const eng = auris.engines[0];
  const pillars = vm.runInContext('STAT_PILLARS', ctx);
  const expectedSum =
    Math.round(pillars.reduce((acc, p) => acc + ctx.getPillarScore(eng, p), 0) * 10) / 10;
  assert.equal(ctx.getCarTotalPillarScore(eng), expectedSum);
  assert.ok(expectedSum > 30 && expectedSum <= 50);
});

test('getIndexTierForScore maps all 10 Forza tier boundaries accurately', () => {
  const ctx = createScoringContext();
  const cases = [
    [9.6, 'LR', '✦ LR', 'class-lr'],
    [9.5, 'UR', '✦ UR', 'class-ur'],
    [9.1, 'UR', '✦ UR', 'class-ur'],
    [9.0, 'S+', 'S+', 'class-s-plus'],
    [8.6, 'S+', 'S+', 'class-s-plus'],
    [8.5, 'S', 'S', 'class-s'],
    [8.1, 'S', 'S', 'class-s'],
    [8.0, 'A', 'A', 'class-a'],
    [7.6, 'A', 'A', 'class-a'],
    [7.5, 'B', 'B', 'class-b'],
    [7.1, 'B', 'B', 'class-b'],
    [7.0, 'C', 'C', 'class-c'],
    [6.6, 'C', 'C', 'class-c'],
    [6.5, 'D', 'D', 'class-d'],
    [6.0, 'D', 'D', 'class-d'],
    [5.9, 'E', 'E', 'class-e'],
    [5.0, 'E', 'E', 'class-e'],
    [4.9, 'F', 'F', 'class-f'],
    [0.0, 'F', 'F', 'class-f']
  ];

  for (const [score, piClass, piBadgeText, piClassCss] of cases) {
    const res = ctx.getIndexTierForScore(score);
    assert.equal(res.piClass, piClass, `score=${score}`);
    assert.equal(res.piBadgeText, piBadgeText, `score=${score}`);
    assert.equal(res.piClassCss, piClassCss, `score=${score}`);
  }
});

test('calculateOverallIndex respects priority equalizer weights and hasCustomPillarWeights', () => {
  const ctx = createScoringContext();
  assert.equal(ctx.hasCustomPillarWeights(), false);

  const car = {
    subStats: {
      powertrainDurability: { score: 10 },
      transmissionDriveline: { score: 10 },
      buildQualityRust: { score: 10 },
      electronicsReliability: { score: 10 },
      rideNoiseComfort: { score: 4 },
      interiorQualityFeatures: { score: 4 },
      visibilityManeuverability: { score: 4 },
      safetyProtection: { score: 4 },
      passengerSpaceErgonomics: { score: 4 },
      interiorBootSpace: { score: 4 },
      payloadTowing: { score: 4 },
      accelerationOvertaking: { score: 4 },
      midRangeTorquePassing: { score: 4 },
      handlingAgility: { score: 4 },
      brakingPerformance: { score: 4 },
      efficiencyFuel: { score: 4 },
      taxInsuranceNorm: { score: 4 },
      maintenanceRepairCosts: { score: 4 },
      depreciationResale: { score: 4 }
    }
  };

  // Default: (10*1 + 4*4) / 5 = 26 / 5 = 5.2
  const baseIdx = ctx.calculateOverallIndex(car);
  assert.equal(baseIdx.piNum, 5.2);
  assert.equal(baseIdx.piClass, 'E');

  // Boost reliabilityQuality to 5 (3.0x) and drop others to 1 (0.25x):
  // (10*3.0 + 4*0.25*4) / (3.0 + 4*0.25) = 34 / 4 = 8.5 -> S
  vm.runInContext(
    'pillarWeights = { reliabilityQuality: 5, comfortCabin: 1, spacePracticality: 1, performanceDynamics: 1, runningCostsTco: 1 };',
    ctx
  );
  assert.equal(ctx.hasCustomPillarWeights(), true);

  const customIdx = ctx.calculateOverallIndex(car);
  assert.equal(customIdx.piNum, 8.5);
  assert.equal(customIdx.piClass, 'S');
});

test('getComparisonState handles win, loss, tie (~), and LR/UR bar overrides', () => {
  const ctx = createScoringContext();

  const win = ctx.getComparisonState(8.2, 7.5);
  assert.equal(win.indicatorSymbol, '▲');
  assert.equal(win.squareClass, 'diff-win');
  assert.equal(win.barColorClass, 'fill-win');

  const loss = ctx.getComparisonState(7.1, 7.9);
  assert.equal(loss.indicatorSymbol, '▼');
  assert.equal(loss.squareClass, 'diff-loss');
  assert.equal(loss.barColorClass, 'fill-loss');

  const tie = ctx.getComparisonState(7.5, 7.5);
  assert.equal(tie.indicatorSymbol, '~');
  assert.equal(tie.squareClass, '');

  const lr = ctx.getComparisonState(9.6, 9.8);
  assert.equal(lr.isLR, true);
  assert.equal(lr.barColorClass, 'fill-lr');

  const ur = ctx.getComparisonState(9.2, 8.0);
  assert.equal(ur.isUR, true);
  assert.equal(ur.barColorClass, 'fill-ur');
});

test('price & lineup-average helpers compute expected values on CAR_ROSTER', () => {
  const ctx = createScoringContext();
  assert.equal(ctx.parseEuroPrice('€9,400'), 9400);
  assert.equal(ctx.parseEuroPrice(''), 0);

  const roster = vm.runInContext('CAR_ROSTER', ctx);
  const auris = roster.find((c) => c.id === 'toyota-auris-e180');
  const avg = ctx.calculateLineupAverageIndex(auris);
  assert.ok(avg.piNum >= 7.0 && avg.piNum <= 9.0, `Unexpected lineup avg: ${avg.piNum}`);

  const median = ctx.calculateMedianUsedPrice(auris);
  assert.equal(median, 8200);

  const range = ctx.getUsedPriceRange(auris);
  assert.equal(range.min, 6900);
  assert.equal(range.max, 10400);
});
