import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { createStaticServer } from '../tests/e2e/static-server.mjs';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// favicon.ico stays in the repo root (browsers request /favicon.ico by default);
// every other brand asset lives in assets/brand/.
const BRAND_DIR = path.join(ROOT_DIR, 'assets', 'brand');

function buildIcoFromPngBuffers(entries) {
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirTotal = headerSize + entries.length * dirEntrySize;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const dirBuffers = [];
  let offset = dirTotal;
  for (const { size, data } of entries) {
    const dir = Buffer.alloc(dirEntrySize);
    dir.writeUInt8(size >= 256 ? 0 : size, 0);
    dir.writeUInt8(size >= 256 ? 0 : size, 1);
    dir.writeUInt8(0, 2);
    dir.writeUInt8(0, 3);
    dir.writeUInt16LE(1, 4);
    dir.writeUInt16LE(32, 6);
    dir.writeUInt32LE(data.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirBuffers.push(dir);
    offset += data.length;
  }

  return Buffer.concat([header, ...dirBuffers, ...entries.map((e) => e.data)]);
}

async function renderSvgToPng(browser, svgMarkup, size, { background = 'transparent' } = {}) {
  const page = await browser.newPage({
    viewport: { width: size, height: size },
    deviceScaleFactor: 1
  });
  await page.setContent(
    `<!DOCTYPE html>
<html>
<head>
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${size}px;
    height: ${size}px;
    overflow: hidden;
    background: ${background};
  }
  svg {
    display: block;
    width: ${size}px;
    height: ${size}px;
  }
</style>
</head>
<body>${svgMarkup}</body>
</html>`,
    { waitUntil: 'load' }
  );
  const buffer = await page.screenshot({
    type: 'png',
    omitBackground: background === 'transparent'
  });
  await page.close();
  return buffer;
}

async function captureOgPreview(browser, baseURL) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1
  });
  await page.goto(`${baseURL}/`, { waitUntil: 'load' });
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const intro = document.getElementById('garage-door-intro');
    if (intro) intro.remove();
    const imgs = Array.from(document.querySelectorAll('.home-bg-marquee img'));
    await Promise.race([
      Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              })
        )
      ),
      new Promise((resolve) => setTimeout(resolve, 4000))
    ]);
  });
  await page.waitForTimeout(300);
  await page.screenshot({
    path: path.join(BRAND_DIR, 'og-preview.jpg'),
    type: 'jpeg',
    quality: 90
  });
  await page.close();
}

async function main() {
  const svgMarkup = fs.readFileSync(path.join(BRAND_DIR, 'favicon.svg'), 'utf8');
  const server = createStaticServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const baseURL = `http://127.0.0.1:${addr.port}`;

  let browser;
  try {
    browser = await chromium.launch();

    console.log('Rendering favicons...');
    const icoSizes = [16, 32, 48];
    const icoEntries = [];
    for (const size of icoSizes) {
      const data = await renderSvgToPng(browser, svgMarkup, size);
      icoEntries.push({ size, data });
      if (size === 48) {
        fs.writeFileSync(path.join(BRAND_DIR, 'favicon-48x48.png'), data);
      }
    }
    fs.writeFileSync(path.join(ROOT_DIR, 'favicon.ico'), buildIcoFromPngBuffers(icoEntries));

    for (const size of [96, 192, 512]) {
      const png = await renderSvgToPng(browser, svgMarkup, size);
      fs.writeFileSync(path.join(BRAND_DIR, `favicon-${size}x${size}.png`), png);
    }

    const appleIcon = await renderSvgToPng(browser, svgMarkup, 180, { background: '#141923' });
    fs.writeFileSync(path.join(BRAND_DIR, 'apple-touch-icon.png'), appleIcon);

    console.log('Capturing og-preview.jpg...');
    await captureOgPreview(browser, baseURL);
    console.log('Generated favicon suite, apple-touch-icon.png, and og-preview.jpg.');
  } finally {
    if (browser) await browser.close();
    server.closeAllConnections?.();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
