// v6 hero options: first screens of /hero-a/, /hero-b/, /hero-c/ at 1024x700,
// 1440x900 and 390x844, plus a side-by-side of the three at 1440.
//   node scripts/v6-shots.mjs https://cooperativecare.elf.rolln.ai
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'https://cooperativecare.elf.rolln.ai').replace(/\/$/, '');
const out = 'docs/captures/v6';
const b = await chromium.launch();
for (const [w, h] of [[1024, 700], [1440, 900], [390, 844]]) {
  for (const v of ['a', 'b', 'c']) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 700 ? 2 : 1, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto(`${base}/hero-${v}/`, { waitUntil: 'networkidle' });
    await sharp(await p.screenshot()).jpeg({ quality: 80 }).toFile(`${out}/hero-${v}-${w}x${h}.jpg`);
    await ctx.close();
  }
}
await b.close();
const tiles = await Promise.all(['a', 'b', 'c'].map((v) => sharp(`${out}/hero-${v}-1440x900.jpg`).resize({ width: 960 }).toBuffer()));
const label = (t) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="48"><text x="0" y="32" font-family="Helvetica, Arial" font-size="26" font-weight="700" fill="#0c3349">${t}</text></svg>`);
await sharp({ create: { width: 960 * 3 + 80, height: 600 + 72, channels: 3, background: '#f6f4ef' } })
  .composite(tiles.flatMap((t, i) => [{ input: label(['A. Photo + locked panel', 'B. Stacked editorial', 'C. Split, one frame'][i]), left: 20 + i * 980, top: 12 }, { input: t, left: 20 + i * 980, top: 60 }]))
  .jpeg({ quality: 82 }).toFile(`${out}/compare-1440.jpg`);
console.log('v6 captures written');
