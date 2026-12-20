// On a phone, Donate and Volunteer are always one tap away (build task). On
// every page, and on the 404 page, this scrolls from the top to the bottom in
// steps and looks for both in the sticky header, each on screen, at least 44
// by 48 px, and not under anything. From 58rem up the header scrolls away with
// the page, as in the concept, and the footer holds both again.
//   node scripts/check-call.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,768]
// Exits 1 if any stop is missing one.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([320, 390, 768, 900]);
run.paths = [...new Set([...run.paths, MISSING])];
const want = { Donate: 'header .actions a.button', Volunteer: 'header .actions a.text-link' };
let stops = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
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
  return [...Object.entries(r.without).map(([what, at]) => `no ${what} on screen at ${at.join(', ')} px`)];
});
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: Donate and Volunteer are on screen and can be pressed at all ${stops} scroll stops on ${run.paths.length} pages at ${run.widths.join(', ')}`);
process.exit(bad ? 1 : 0);
