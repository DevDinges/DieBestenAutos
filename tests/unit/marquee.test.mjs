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

function readCarPopularityFromFile(filePath) {
  const source = fs.readFileSync(filePath, 'utf8');
  const idMatch = source.match(/^\s*id:\s*'([^']+)'/m);
  const popMatch = source.match(/^\s*popularity:\s*(\d+)/m);
  assert.ok(idMatch, `${path.basename(filePath)}: missing roster.id`);
  assert.ok(popMatch, `${path.basename(filePath)}: missing or non-numeric roster.popularity`);
  return { id: idMatch[1], popularity: Number(popMatch[1]) };
}

test('every car file has unique contiguous 1..N popularity matching manifest.js', () => {
  const carsDir = path.join(ROOT_DIR, 'data/cars');
  const carFiles = fs
    .readdirSync(carsDir)
    .filter((f) => f.endsWith('.js') && f !== '_template.js')
    .sort();

  const roster = loadRosterFromManifest();
  const manifestById = new Map(roster.map((c) => [c.id, c]));
  assert.equal(
    carFiles.length,
    roster.length,
    'data/cars/*.js count should match CAR_ROSTER length'
  );

  const owners = new Map();
  for (const file of carFiles) {
    const { id, popularity } = readCarPopularityFromFile(path.join(carsDir, file));
    assert.ok(Number.isInteger(popularity) && popularity > 0, `${id}: invalid popularity`);
    assert.ok(
      !owners.has(popularity),
      `${id}: duplicate popularity ${popularity} (already used by ${owners.get(popularity)})`
    );
    owners.set(popularity, id);

    const stub = manifestById.get(id);
    assert.ok(stub, `${id}: missing from data/manifest.js CAR_ROSTER`);
    assert.equal(
      stub.popularity,
      popularity,
      `${id}: manifest popularity (${stub.popularity}) differs from car file (${popularity})`
    );
  }

  const ranks = [...owners.keys()].sort((a, b) => a - b);
  assert.deepEqual(
    ranks,
    Array.from({ length: carFiles.length }, (_, i) => i + 1),
    'popularity values must be contiguous 1..N'
  );
});

test('popularity sort splits odd ranks left and even ranks right with zero duplicates', () => {
  const roster = loadRosterFromManifest();
  const ordered = [...roster].sort(
    (a, b) =>
      (a.popularity ?? a.gridOrder ?? Number(a.number)) -
        (b.popularity ?? b.gridOrder ?? Number(b.number)) ||
      (a.gridOrder ?? Number(a.number)) - (b.gridOrder ?? Number(b.number)) ||
      Number(a.number) - Number(b.number)
  );
  const left = ordered.filter((_, i) => i % 2 === 0);
  const right = ordered.filter((_, i) => i % 2 === 1);

  assert.equal(left.length, 14);
  assert.equal(right.length, 13);
  assert.equal(left[0].id, 'vw-golf-5g');
  assert.equal(right[0].id, 'audi-a3-8v');
  assert.equal(left[1].id, 'mercedes-c-class-w204');
  assert.equal(right[1].id, 'vw-golf-gti-5g');
  assert.equal(left[2].id, 'skoda-octavia-nx');
  assert.equal(right[2].id, 'audi-a3-8p');

  const leftIds = new Set(left.map((c) => c.id));
  const overlap = right.filter((c) => leftIds.has(c.id));
  assert.deepEqual(overlap, [], 'left and right marquee wings must not share cars');
  assert.equal(left.length + right.length, roster.length);
});
