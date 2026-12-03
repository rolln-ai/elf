// Screenshots for design work. Uses the repo root's Playwright.
//   node sites/efaa/scripts/shoot.mjs <url|file> <out-prefix> [widths=1440,1024,390] [--full] [--reduce] [--zoom=2] [--settle=ms]
// Writes <out-prefix>-<width>.png. First view by default; --full for the whole page.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { resolve, dirname } from 'node:path';
import { mkdirSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith('--'));
const [target, prefix, widthsArg = '1440,1024,390'] = args.filter((a) => !a.startsWith('--'));
if (!target || !prefix) {
  console.error('usage: shoot.mjs <url|file> <out-prefix> [widths] [--full] [--reduce] [--zoom=2]');
  process.exit(1);
}
const url = /^https?:/.test(target) ? target : pathToFileURL(resolve(target)).href;
const full = flags.includes('--full');
const reduce = flags.includes('--reduce');
const zoom = Number((flags.find((f) => f.startsWith('--zoom=')) || '').split('=')[1] || 1);
const settle = Number((flags.find((f) => f.startsWith('--settle=')) || '').split('=')[1] || 900);
const heights = { 1440: 900, 1024: 768, 768: 1024, 390: 844, 320: 640 };

mkdirSync(dirname(resolve(prefix)), { recursive: true });
const browser = await chromium.launch();
for (const w of widthsArg.split(',').map(Number)) {
  const h = heights[w] || 900;
  const ctx = await browser.newContext({
    viewport: { width: Math.round(w / zoom), height: Math.round(h / zoom) },
    deviceScaleFactor: zoom,
    reducedMotion: reduce ? 'reduce' : 'no-preference',
    isMobile: w < 500,
    hasTouch: w < 500,
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    // Walk the page so lazy images and scroll reveals settle before the capture.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
  }
  await page.waitForTimeout(settle);
  const out = `${prefix}-${w}.png`;
  await page.screenshot({ path: out, fullPage: full });
  console.log(out);
  await ctx.close();
}
await browser.close();
