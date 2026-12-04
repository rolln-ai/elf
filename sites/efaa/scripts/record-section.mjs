// A short screen recording of one section arriving on screen (reveals, count-up).
//   node scripts/record-section.mjs <url> <out.webm> [selector=.proof] [width=1440]
// Playwright records WebM; convert to MP4 with ffmpeg if one is needed.
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { mkdirSync, renameSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [url, out, sel = '.proof', width = '1440'] = process.argv.slice(2);
const w = Number(width);
const size = { width: w, height: w < 500 ? 844 : 900 };
mkdirSync(dirname(resolve(out)), { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: size, recordVideo: { dir: dirname(resolve(out)), size }, isMobile: w < 500, hasTouch: w < 500 });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
// Start a screen above the section, then scroll it into place the way a reader would.
await page.evaluate((s) => window.scrollTo(0, Math.max(0, document.querySelector(s).getBoundingClientRect().top + scrollY - innerHeight * 1.05)), sel);
await page.waitForTimeout(700);
await page.evaluate(async (s) => {
  const to = document.querySelector(s).getBoundingClientRect().top + scrollY - 70;
  const from = scrollY, t0 = performance.now();
  await new Promise((done) => (function step(t) {
    const p = Math.min(1, (t - t0) / 900);
    scrollTo(0, from + (to - from) * (1 - Math.pow(1 - p, 3)));
    p < 1 ? requestAnimationFrame(step) : done();
  })(t0));
}, sel);
await page.waitForTimeout(3200);
const video = page.video();
await ctx.close();
renameSync(await video.path(), resolve(out));
await browser.close();
console.log(out);
