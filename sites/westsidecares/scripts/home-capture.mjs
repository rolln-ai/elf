// Screenshots of the static home page for docs/climb/evidence-v4 (round 3:
// the climb animation removed, the static band restored). Run against a local build:
//
//   pnpm build && node scripts/serve-local.mjs &
//   node scripts/home-capture.mjs [base-url] [out-dir] [prefix] [what]
//
// prefix defaults to v4-. what: "all" (the default) or "stills" (hero, band and
// Neighbors at 1440 and 390 only, no full pages; used for the live captures,
// v4-live-).
//
// Writes v4-<width>-hero.png, -band.png, -neighbors.png (1440 and 390) and
// v4-<width>-full.png (1440, 1024, 768, 390, 320). The clock is fixed to a
// Wednesday morning so the band shows "Open today". Playwright comes from the
// repository root.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://localhost:4330';
const out = path.resolve(process.argv[3] || 'docs/climb/evidence-v4');
const pre = process.argv[4] || 'v4-';
const stills = process.argv[5] === 'stills';
fs.mkdirSync(out, { recursive: true });
const SIZES = { 1440: [1440, 900], 1024: [1024, 800], 768: [768, 1024], 390: [390, 844], 320: [320, 568] };
const browser = await chromium.launch();
for (const w of stills ? [1440, 390] : [1440, 1024, 768, 390, 320]) {
  const [width, height] = SIZES[w];
  const phone = w < 700;
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date('2026-12-02T17:30:00Z') });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  // Load the lazy photographs once.
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 500) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(40); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(300);
  if (w === 1440 || w === 390) {
    await page.screenshot({ path: `${out}/${pre}${w}-hero.png` });
    const y = await page.evaluate(() => document.querySelector('.band').getBoundingClientRect().top + scrollY - innerHeight * 0.3);
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/${pre}${w}-band.png` });
    await page.locator('.home-neighbors').screenshot({ path: `${out}/${pre}${w}-neighbors.png` });
  }
  if (stills) { await ctx.close(); continue; }
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({ path: `${out}/${pre}${w}-full.png`, fullPage: true });
  console.log(w, 'height', await page.evaluate(() => document.documentElement.scrollHeight), 'sideways', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await ctx.close();
}
await browser.close();
