// First-screen and full-page captures at 1440, 960, and 390.
// usage (from repo root): node sites/lakewoodarts/scripts/captures.mjs <before|after> <url> [path-label]
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const [phase, url, label = 'home'] = process.argv.slice(2);
const out = `sites/lakewoodarts/docs/captures/${phase}`;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [960, 800], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(4000);
  const first = await page.screenshot({ type: 'png' });
  await sharp(first).webp({ quality: 82 }).toFile(`${out}/${label}-${w}-first.webp`);
  // scroll through so lazy images load, then back to the top
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(1200);
  const full = await page.screenshot({ type: 'png', fullPage: true });
  const m = await sharp(full).metadata();
  await sharp(full).extract({ left: 0, top: 0, width: m.width, height: Math.min(m.height, 16000) }).webp({ quality: 78 }).toFile(`${out}/${label}-${w}-full.webp`);
  console.log(label, w, m.height);
  await ctx.close();
}
await browser.close();
