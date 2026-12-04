// Before/after shots for the v4 pass (both reviews). First screens at 1440 and
// 390, plus the mobile menu and the /give/ card on a phone.
//   node scripts/v4-shots.mjs <base> <before|after>
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, phase] = process.argv.slice(2);
const out = (n) => `docs/v4-captures/${phase}-${n}.jpg`;
const b = await chromium.launch();
const shot = async (p, n, full = false) => sharp(await p.screenshot({ fullPage: full })).jpeg({ quality: 78 }).toFile(out(n));
for (const [w, h, dev, mob] of [[1440, 900, 'desktop', false], [390, 844, 'mobile', true]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mob ? 2 : 1, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  for (const [path, n] of [['/', 'home'], ['/give/', 'give'], ['/get-help/', 'get-help'], ['/what-we-do/', 'what-we-do'], ['/give/goods/', 'goods'], ['/about/', 'about'], ['/stories/', 'stories']]) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    await p.waitForTimeout(300);
    await shot(p, `${n}-${dev}-first`);
  }
  if (mob) {
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    await p.click('.menu-btn'); await p.waitForTimeout(200);
    await shot(p, 'menu-mobile-open');
  } else {
    await p.goto(base + '/about/', { waitUntil: 'networkidle' });
    await p.evaluate(() => document.getElementById('impact')?.scrollIntoView()); await p.waitForTimeout(300);
    await shot(p, 'about-impact-desktop');
  }
  await ctx.close();
}
await b.close();
console.log('done', phase);
