// Donate and the main line, (719) 845-4838, are always one tap away. On every page, and on the 404 page,
// this scrolls from the top to the bottom in steps and looks for both, each on
// screen and not under anything: in the header on a wide screen, in the bar at
// the foot of the screen on a phone. Under 900px each is at least 44 by 48 px.
// On a wider screen, where a mouse is used, 24px high is enough (WCAG 2.5.8).
//   node scripts/check-call.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
// On Physical Health and Dental Health, Salud's own number (a tel: link to the
// clinic or the dentist) must also be on the first screen, before any scrolling,
// at every width, and as big as the rest when under 900px (design review D1).
// Exits 1 if any stop is missing one.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([390, 320, 768, 1024, 1280, 1440]);
run.paths = [...new Set([...run.paths, MISSING])];
const want = { Donate: 'header .give, .dock a[href*="donorsnap"]', '(719) 845-4838': 'header .call, .dock .register' };
const SALUD = { '/physical-health': 'tel:+17194228800', '/dental-health': 'tel:+17194228810' };
let stops = 0, salud = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page, path) => {
  const first = SALUD[path] ? await page.evaluate((href) => {
    scrollTo(0, 0);
    return [...document.querySelectorAll(`main a[href="${href}"]`)].some((a) => {
      const b = a.getBoundingClientRect();
      if (b.height < (innerWidth < 900 ? 48 : 24) || b.top < 0 || b.bottom > innerHeight || b.left < 0 || b.right > innerWidth) return false;
      const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      return hit && a.contains(hit);
    });
  }, SALUD[path]) : null;
  if (first !== null) salud++;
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
  return [...Object.entries(r.without).map(([what, at]) => `no ${what} on screen at ${at.join(', ')} px`), ...(first === false ? [`Salud's number (${SALUD[path]}) is not on the first screen`] : [])];
});
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: Donate and (719) 845-4838 are on screen and can be pressed at all ${stops} scroll stops on ${run.paths.length} pages at ${run.widths.join(', ')}, and Salud's number is on the first screen of both health pages at every width (${salud} checks)`);
process.exit(bad ? 1 : 0);
