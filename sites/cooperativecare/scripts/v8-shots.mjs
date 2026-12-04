// v8 captures (same shots as v7: scripts/v7-shots.mjs): the home first screen at 1024x700, 1440x900 and 390x844, and the
// whole home page at 1440.   node scripts/v7-shots.mjs https://cooperativecare.elf.rolln.ai
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'https://cooperativecare.elf.rolln.ai').replace(/\/$/, '');
const out = 'docs/captures/v8';
const b = await chromium.launch();
for (const [w, h] of [[1024, 700], [1440, 900], [390, 844]]) {
  const mob = w < 700;
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mob ? 2 : 1, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await sharp(await p.screenshot()).jpeg({ quality: 80 }).toFile(`${out}/home-${w}x${h}.jpg`);
  if (w === 1440) {
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await p.waitForTimeout(400);
    await sharp(await p.screenshot({ fullPage: true })).resize({ width: 1440 }).jpeg({ quality: 72 }).toFile(`${out}/home-1440-full.jpg`);
  }
  await ctx.close();
}
await b.close();
console.log('v7 captures written');
