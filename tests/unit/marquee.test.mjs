import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function loadRosterFromManifest() {
  const ctx = { window: {} };
  ctx.window = ctx;
  vm.createContext(ctx);
  const manifestCode = fs.readFileSync(path.join(ROOT_DIR, 'data/manifest.js'), 'utf8');
  vm.runInContext(`${manifestCode}\nthis.__ROSTER = CAR_ROSTER;`, ctx, {
    filename: 'data/manifest.js'
  });
  return ctx.__ROSTER;
}

function loadPopularityConfig() {
  return JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/popularity.json'), 'utf8'));
}

function readCarIdFromFile(filePath) {
  const source = fs.readFileSync(filePath, 'utf8');
  const idMatch = source.match(/^\s*id:\s*'([^']+)'/m);
  assert.ok(idMatch, `${path.basename(filePath)}: missing roster.id`);
  assert.ok(
    !/^\s*popularity:\s*\d+/m.test(source),
    `${path.basename(filePath)}: legacy roster.popularity must live in data/popularity.json`
  );
  return idMatch[1];
}

test('data/popularity.json defines unique contiguous 1..N ranks matching cars and manifest.js', () => {
  const carsDir = path.join(ROOT_DIR, 'data/cars');
  const carFiles = fs
    .readdirSync(carsDir)
    .filter((f) => f.endsWith('.js') && f !== '_template.js')
    .sort();

  const roster = loadRosterFromManifest();
  const popularityConfig = loadPopularityConfig();
  const standardRanks = popularityConfig.standard;
  assert.ok(Array.isArray(standardRanks), 'data/popularity.json must define standard[]');
  assert.equal(
    carFiles.length,
    roster.length,
    'data/cars/*.js count should match CAR_ROSTER length'
  );
  assert.equal(
    standardRanks.length,
    carFiles.length,
    'data/popularity.json standard[] length should match car count'
  );

  const uniqueRanked = new Set(standardRanks);
  assert.equal(
    uniqueRanked.size,
    standardRanks.length,
    'data/popularity.json standard[] must not contain duplicate IDs'
  );

  const manifestById = new Map(roster.map((c) => [c.id, c]));
  for (const file of carFiles) {
    const id = readCarIdFromFile(path.join(carsDir, file));
    assert.ok(uniqueRanked.has(id), `${id}: missing from data/popularity.json standard[]`);
  }

  standardRanks.forEach((id, idx) => {
    const stub = manifestById.get(id);
    assert.ok(stub, `${id}: missing from data/manifest.js CAR_ROSTER`);
    assert.equal(
      stub.popularity,
      idx + 1,
      `${id}: manifest popularity (${stub.popularity}) differs from data/popularity.json rank (${idx + 1})`
    );
  });
});

test('popularity sort splits odd ranks left and even ranks right with zero duplicates', () => {
  const roster = loadRosterFromManifest();
  const standardRanks = loadPopularityConfig().standard;
  const ordered = [...roster].sort(
    (a, b) =>
      (a.popularity ?? a.gridOrder ?? Number(a.number)) -
        (b.popularity ?? b.gridOrder ?? Number(b.number)) ||
      (a.gridOrder ?? Number(a.number)) - (b.gridOrder ?? Number(b.number)) ||
      Number(a.number) - Number(b.number)
  );
  const left = ordered.filter((_, i) => i % 2 === 0);
  const right = ordered.filter((_, i) => i % 2 === 1);

  assert.equal(left.length, Math.ceil(roster.length / 2));
  assert.equal(right.length, Math.floor(roster.length / 2));
  assert.equal(left[0].id, standardRanks[0]);
  assert.equal(right[0].id, standardRanks[1]);
  assert.equal(left[1].id, standardRanks[2]);
  assert.equal(right[1].id, standardRanks[3]);
  assert.equal(left[2].id, standardRanks[4]);
  assert.equal(right[2].id, standardRanks[5]);

  const leftIds = new Set(left.map((c) => c.id));
  const overlap = right.filter((c) => leftIds.has(c.id));
  assert.deepEqual(overlap, [], 'left and right marquee wings must not share cars');
  assert.equal(left.length + right.length, roster.length);
});
