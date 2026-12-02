#!/usr/bin/env node
// Hero screenshots at several widths, for layout reviews.
//   node scripts/shoot-hero.mjs <url> <out-prefix> [widths=1440,1280,960,390]
// Saves <out-prefix>-<width>.png (first screen, 1x) and <out-prefix>-<width>-full.png.
import { chromium } from 'playwright';
const [url, prefix, ws = '1440,1280,960,390'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHROMIUM ? undefined : 'chrome' });
for (const w of ws.split(',').map(Number)) {
  const h = w <= 500 ? 844 : 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${prefix}-${w}.png` });
  if (process.env.FULL) await page.screenshot({ path: `${prefix}-${w}-full.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
