// Checks that the home hero quote sets as its two hand-set lines at every width,
// with the web font and with the fallback (the font request blocked).
//   node scripts/quote-sweep.mjs <base-url> [from=320] [to=1920] [step=20]
// Exits 1 if any width sets more than two lines, overflows its column or scrolls sideways.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, from = 320, to = 1920, step = 20] = process.argv.slice(2);
if (!base) { console.error('usage: quote-sweep.mjs <base-url> [from] [to] [step]'); process.exit(1); }

const browser = await chromium.launch();
let bad = 0;
for (const fallback of [false, true]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  if (fallback) await page.route('**/fonts/source-serif-4-display.woff2', (r) => r.abort());
  await page.goto(base, { waitUntil: 'networkidle' });
  const seen = [];
  for (let w = Number(from); w <= Number(to); w += Number(step)) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(60);
    const m = await page.evaluate(() => {
      const h = document.querySelector('.hero h1');
      const range = document.createRange();
      range.selectNodeContents(h);
      const lines = new Map();
      for (const r of range.getClientRects()) {
        if (r.width < 2 || r.right <= h.getBoundingClientRect().left) continue; // skip the hanging mark
        const k = Math.round(r.top / 6);
        lines.set(k, Math.max(lines.get(k) || 0, r.right));
      }
      const col = h.parentElement.getBoundingClientRect();
      return {
        n: lines.size,
        size: Math.round(parseFloat(getComputedStyle(h).fontSize) * 10) / 10,
        spare: Math.round(col.right - Math.max(...lines.values())),
        scroll: document.documentElement.scrollWidth > window.innerWidth,
        font: document.fonts.check(getComputedStyle(h).font),
      };
    });
    const ok = m.n === 2 && m.spare >= 0 && !m.scroll;
    if (!ok) bad++;
    seen.push(m);
    if (!ok || [320, 360, 390, 760, 780, 1024, 1100, 1120, 1440, 1920].includes(w))
      console.log(`${fallback ? 'fallback' : 'web font'} ${w}: ${m.n} lines, ${m.size}px, ${m.spare}px spare${m.scroll ? ', SIDEWAYS SCROLL' : ''}${ok ? '' : '  <-- FAIL'}`);
  }
  console.log(`${fallback ? 'fallback' : 'web font'}: ${seen.length} widths, least spare ${Math.min(...seen.map((s) => s.spare))}px`);
  await ctx.close();
}
await browser.close();
console.log(bad ? `${bad} failing widths` : 'all widths set two lines');
process.exit(bad ? 1 : 0);
