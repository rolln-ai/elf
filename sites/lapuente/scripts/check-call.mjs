// On a phone a call link is always one tap away (docs/design-review.md, D4).
// On every page, and on the 404 page, at 390 by 844 and 320 by 568, this scrolls
// from the top to the bottom in steps (3,000 px is one of them) and looks for a
// tel: link that is on screen, at least 48 by 48 px, and not under anything.
//   node scripts/check-call.mjs <base-url> <paths.txt | /path/ ...> [--widths 390,320]
// Exits 1 if any stop has none.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [390, 320];
const [base = 'http://localhost:41151', ...rest] = args;
const listed = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest.length ? rest : ['/'];
const paths = [...new Set([...listed, '/a-page-that-is-not-here'])];

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, stops = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 360 ? 568 : 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    const r = await page.evaluate(async () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const at = [...new Set([0, 30, 60, 3000, ...Array.from({ length: Math.ceil(max / 700) + 1 }, (_, i) => i * 700)].map((y) => Math.min(y, max)))];
      const without = [];
      for (const y of at) {
        scrollTo(0, y);
        await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
        const ok = [...document.querySelectorAll('a[href^="tel:"]')].some((a) => {
          const b = a.getBoundingClientRect();
          if (b.width < 48 || b.height < 48 || b.top < 0 || b.bottom > innerHeight || b.left < 0 || b.right > innerWidth) return false;
          const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
          return hit && a.contains(hit);
        });
        if (!ok) without.push(Math.round(y));
      }
      return { n: at.length, without };
    });
    stops += r.n;
    if (r.without.length) { bad++; console.log(`FAIL ${p} @${w}: no call link on screen at ${r.without.join(', ')} px`); }
  }
  await ctx.close();
}
await browser.close();
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: a call link of at least 48 by 48 px is on screen at all ${stops} scroll stops on ${paths.length} pages at ${widths.join(' and ')}`);
process.exit(bad ? 1 : 0);
