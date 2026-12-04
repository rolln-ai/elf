// v5 captures: the hero first screen at twelve widths (sign under the photo,
// faces whole) and the video section at 390, 1024 and 1440.
//   node scripts/v5-shots.mjs https://cooperativecare.elf.rolln.ai
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'https://cooperativecare.elf.rolln.ai').replace(/\/$/, '');
const b = await chromium.launch();
const open = async (w) => {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' });
  return [ctx, await ctx.newPage()];
};
for (const w of [320, 375, 390, 430, 768, 900, 1024, 1100, 1280, 1366, 1440, 1920]) {
  const [ctx, p] = await open(w);
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await sharp(await p.screenshot()).jpeg({ quality: 78 }).toFile(`docs/captures/v5/hero-${w}.jpg`);
  await ctx.close();
}
for (const w of [390, 1024, 1440]) {
  const [ctx, p] = await open(w);
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const el = await p.$('#now-title');
  await el.evaluate((e) => e.closest('section').scrollIntoView());
  await p.waitForTimeout(300);
  const sec = await el.evaluateHandle((e) => e.closest('section'));
  await sharp(await sec.screenshot()).jpeg({ quality: 80 }).toFile(`docs/captures/v5/video-${w}.jpg`);
  await ctx.close();
}
await b.close();
console.log('v5 captures written to docs/captures/v5/');
