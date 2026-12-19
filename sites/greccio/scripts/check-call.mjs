// Donate and the office call, (719) 475-1422, are always one tap away. On every
// page, and on the 404 page, this scrolls from the top to the bottom in steps
// and looks for both in the sticky header, each on screen and not under
// anything. Under 900px each is at least 44 by 48 px; on a wider screen, where
// a mouse is used, 24px high is enough (WCAG 2.5.8). On the first screen of
// every page, Pay rent and Maintenance are on screen too, in the resident bar.
// (check-dates checks that they are also in the phone menu.)
//   node scripts/check-call.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
// Exits 1 if any stop is missing one.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([390, 320, 768, 1024, 1280, 1440]);
run.paths = [...new Set([...run.paths, MISSING])];
const want = { Donate: 'header .give', 'the office call': 'header .immediate .button' };
const RESIDENT = ['Pay rent', 'Maintenance'];
let stops = 0, first = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const missing = await page.evaluate((labels) => {
    scrollTo(0, 0);
    return labels.filter((l) => ![...document.querySelectorAll('.residents a')].some((a) => {
      const b = a.getBoundingClientRect();
      if (a.textContent.trim() !== l || b.height < (innerWidth < 900 ? 48 : 24) || b.top < 0 || b.bottom > innerHeight || b.left < 0 || b.right > innerWidth) return false;
      const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      return hit && a.contains(hit);
    }));
  }, RESIDENT);
  first++;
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
          if (b.width < 44 || b.height < (innerWidth < 900 ? 48 : 24) || b.top < 0 || b.bottom > innerHeight || b.left < 0 || b.right > innerWidth) return false;
          const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
          return hit && a.contains(hit);
        });
        if (!ok) (without[what] ??= []).push(Math.round(y));
      }
    }
    return { n: at.length, without };
  }, want);
  stops += r.n;
  return [...Object.entries(r.without).map(([what, at]) => `no ${what} on screen at ${at.join(', ')} px`), ...missing.map((l) => `${l} is not on the first screen`)];
});
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: Donate and the office call are on screen and can be pressed at all ${stops} scroll stops on ${run.paths.length} pages at ${run.widths.join(', ')}, and Pay rent and Maintenance are on the first screen of every one (${first} page loads)`);
process.exit(bad ? 1 : 0);
