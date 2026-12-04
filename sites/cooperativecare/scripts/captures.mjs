// After captures and share images, kept inside this site folder (the hub's
// src/content/days/ is not touched by a site thread). Reads the hub's before
// captures for the comparisons.
//   node scripts/captures.mjs https://cooperativecare.elf.rolln.ai/
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const url = process.argv[2] || 'https://cooperativecare.elf.rolln.ai/';
const out = 'docs/captures';
const hub = '../../src/content/days/cooperativecare/captures';
const b = await chromium.launch();
for (const [w, h, dev, mobile] of [[1440, 900, 'desktop', false], [390, 844, 'mobile', true]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await sharp(await p.screenshot()).webp({ quality: 82 }).toFile(`${out}/after-${dev}-first.webp`);
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } scrollTo(0, 0); });
  await p.waitForTimeout(500);
  const full = await p.screenshot({ fullPage: true });
  await sharp(full).resize({ width: w }).webp({ quality: 82 }).toFile(`${out}/after-${dev}-full.webp`);
  await ctx.close();
}
await b.close();

const label = (text, host, width) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="40"><text x="0" y="26" font-family="Helvetica, Arial" font-size="17"><tspan font-weight="700" fill="#111">${text}</tspan><tspan fill="#555" dx="8">${host}</tspan></text></svg>`);
const frame = async (file, width) => sharp(await sharp(file).resize({ width: width - 2 }).png().toBuffer()).extend({ top: 1, bottom: 1, left: 1, right: 1, background: '#cfcfcf' }).png().toBuffer();
const card = '#f6f4ef';

// Square (1600x1600): before above, after below, desktop first screens.
{
  const W = 1600, inner = 1542, x = 29;
  const bef = await frame(`${hub}/before-desktop-first.webp`, inner);
  const aft = await frame(`${out}/after-desktop-first.webp`, inner);
  const bh = (await sharp(bef).metadata()).height;
  const half = 728;
  const crop = async (buf) => sharp(buf).extract({ left: 0, top: 0, width: inner, height: Math.min(half, (await sharp(buf).metadata()).height) }).png().toBuffer();
  await sharp({ create: { width: W, height: W, channels: 3, background: card } })
    .composite([
      { input: label('Before', 'cooperativecare.org', 600), left: x, top: 22 },
      { input: await crop(bef), left: x, top: 62 },
      { input: label('After', 'cooperativecare.elf.rolln.ai', 600), left: x, top: 802 },
      { input: await crop(aft), left: x, top: 842 },
    ])
    .png({ compressionLevel: 9 }).toFile('docs/handoff/cooperativecare-before-after-square.png');
  void bh;
}
// Email (1600 wide, side by side, JPG under 1 MB)
{
  const col = 760, gap = 24, x = 28;
  const bef = await frame(`${hub}/before-desktop-first.webp`, col);
  const aft = await frame(`${out}/after-desktop-first.webp`, col);
  const h = Math.max((await sharp(bef).metadata()).height, (await sharp(aft).metadata()).height);
  await sharp({ create: { width: 1600, height: h + 100, channels: 3, background: card } })
    .composite([
      { input: label('Before', 'cooperativecare.org', 600), left: x, top: 18 },
      { input: bef, left: x, top: 60 },
      { input: label('After', 'cooperativecare.elf.rolln.ai', 600), left: x + col + gap, top: 18 },
      { input: aft, left: x + col + gap, top: 60 },
    ])
    .jpeg({ quality: 84 }).toFile('docs/handoff/cooperativecare-before-after.jpg');
}
// Phone pair (email and X): before and after phone first screens side by side
{
  const col = 600, gap = 40, x = 60;
  const bef = await frame(`${hub}/before-mobile-first.webp`, col);
  const aft = await frame(`${out}/after-mobile-first.webp`, col);
  const h = Math.max((await sharp(bef).metadata()).height, (await sharp(aft).metadata()).height);
  await sharp({ create: { width: 2 * col + gap + 2 * x, height: h + 120, channels: 3, background: card } })
    .composite([
      { input: label('Before', 'cooperativecare.org', 600), left: x, top: 30 },
      { input: bef, left: x, top: 76 },
      { input: label('After', 'cooperativecare.elf.rolln.ai', 600), left: x + col + gap, top: 30 },
      { input: aft, left: x + col + gap, top: 76 },
    ])
    .jpeg({ quality: 84 }).toFile('docs/handoff/cooperativecare-phones-before-after.jpg');
  await sharp(`${out}/after-mobile-first.webp`).jpeg({ quality: 86 }).toFile('docs/handoff/cooperativecare-after-mobile.jpg');
}
const files = fs.readdirSync(out).concat(fs.readdirSync('docs/handoff').map((f) => 'handoff/' + f));
fs.writeFileSync(`${out}/captures.json`, JSON.stringify({ url, captured: new Date().toISOString(), viewports: { desktop: '1440x900 @2x', mobile: '390x844 @2x' }, reducedMotion: true, files }, null, 2));
console.log(files.join('\n'));
