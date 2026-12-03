#!/usr/bin/env node
// Render a local HTML file or URL to full-page PNGs at 1440 and 390 wide.
//   node scripts/shoot-file.mjs <file-or-url> <out-prefix>   -> <out-prefix>-1440.png, -390.png
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [src, prefix] = process.argv.slice(2);
const url = /^https?:/.test(src) ? src : pathToFileURL(resolve(src)).href;
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
for (const w of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${prefix}-${w}.png`, fullPage: true });
  console.log(`${prefix}-${w}.png`);
  await page.close();
}
await browser.close();
