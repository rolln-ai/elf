// Screenshots of single sections of a page (the whole section, not the first view).
//   node scripts/shoot-sections.mjs <url> <out-dir> <widths> name=selector [name=selector ...] [--hover=selector] [--motion]
// Writes <out-dir>/<name>-<width>.png. Reduced motion by default so reveals and count-ups are at rest;
// --motion keeps them (the section is scrolled into view and given 2s to finish).
// --hover=selector hovers that element before each shot (file gets "-hover").
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith('--'));
const [url, dir, widths, ...pairs] = args.filter((a) => !a.startsWith('--'));
const hover = (flags.find((f) => f.startsWith('--hover=')) || '').slice(8);
const motion = flags.includes('--motion');
mkdirSync(resolve(dir), { recursive: true });

const browser = await chromium.launch();
for (const w of widths.split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 500 ? 844 : 900 }, reducedMotion: motion ? 'no-preference' : 'reduce', isMobile: w < 500, hasTouch: w < 500, deviceScaleFactor: w < 500 ? 2 : 1, bypassCSP: true });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // The sticky header would sit across a tall section; park it for the shot.
  await page.addStyleTag({ content: '.site-header { position: static !important; }' });
  for (const pair of pairs) {
    const [name, sel] = [pair.slice(0, pair.indexOf('=')), pair.slice(pair.indexOf('=') + 1)];
    const el = page.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    // Walk down the section so lazy images inside it load.
    await el.evaluate(async (n) => {
      const r = n.getBoundingClientRect();
      for (let y = r.top + scrollY; y < r.bottom + scrollY; y += innerHeight * 0.7) { scrollTo(0, y); await new Promise((f) => setTimeout(f, 150)); }
      scrollTo(0, r.top + scrollY - 80);
    });
    await page.waitForTimeout(motion ? 2200 : 500);
    if (hover) await page.locator(hover).first().hover();
    if (hover) await page.waitForTimeout(350);
    const out = `${dir}/${name}${hover ? '-hover' : ''}-${w}.png`;
    await el.screenshot({ path: out });
    console.log(out);
  }
  await ctx.close();
}
await browser.close();
