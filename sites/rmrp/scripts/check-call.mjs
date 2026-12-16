// On a phone the Raptor Hotline and Donate are always one tap away. On every
// page, and on the 404 page, at 390 by 844 and 320 by 568, this scrolls from
// the top to the bottom in steps and looks for the hotline's tel: link and the
// Donate button, each on screen, at least 44 by 48 px, and not under anything.
//   node scripts/check-call.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,320]
// Exits 1 if any stop is missing either.
import fs from 'node:fs';
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([390, 320]);
run.paths = [...new Set([...run.paths, MISSING])];
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const want = { hotline: `a[href="tel:+1${site.hotline.replace(/\D/g, '')}"]`, Donate: '.site-header .donate' };
let stops = 0;
const bad = await each(run, { reducedMotion: 'reduce', isMobile: true, hasTouch: true }, async (page) => {
  const r = await page.evaluate(async (want) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const at = [...new Set([0, 30, 60, 120, 3000, ...Array.from({ length: Math.ceil(max / 700) + 1 }, (_, i) => i * 700)].map((y) => Math.min(y, max)))];
    const without = {};
    for (const y of at) {
      scrollTo(0, y);
      await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
      for (const [what, sel] of Object.entries(want)) {
        const ok = [...document.querySelectorAll(sel)].some((a) => {
          const b = a.getBoundingClientRect();
          if (b.width < 44 || b.height < 48 || b.top < 0 || b.bottom > innerHeight || b.left < 0 || b.right > innerWidth) return false;
          const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
          return hit && a.contains(hit);
        });
        if (!ok) (without[what] ??= []).push(Math.round(y));
      }
    }
    return { n: at.length, without };
  }, want);
  stops += r.n;
  return Object.entries(r.without).map(([what, at]) => `no ${what} on screen at ${at.join(', ')} px`);
});
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: the hotline and Donate are on screen and can be pressed at all ${stops} scroll stops on ${run.paths.length} pages at ${run.widths.join(' and ')}`);
process.exit(bad ? 1 : 0);
