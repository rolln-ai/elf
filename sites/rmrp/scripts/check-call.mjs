// The Raptor Hotline, Donate, and "When to take action" are always one tap
// away. On every page, and on the 404 page, this scrolls from the top to the
// bottom in steps and looks for the hotline's tel: link, the Donate button, and
// the header's link to when-to-take-action, each on screen and not under
// anything. At 1000px and under each is at least 44 by 48 px. On a wider screen,
// where a mouse is used, 24px high is enough (WCAG 2.5.8).
//   node scripts/check-call.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
// Exits 1 if any stop is missing one.
import fs from 'node:fs';
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([390, 320, 768, 1024, 1280, 1440]);
run.paths = [...new Set([...run.paths, MISSING])];
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const want = { hotline: `a[href="tel:+1${site.hotline.replace(/\D/g, '')}"]`, Donate: '.site-header .donate', 'When to take action': '.site-header .act[href$="/rehabilitation/when-to-take-action/"]' };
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
          if (b.width < 44 || b.height < (innerWidth <= 1000 ? 48 : 24) || b.top < 0 || b.bottom > innerHeight || b.left < 0 || b.right > innerWidth) return false;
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
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: the hotline, Donate, and When to take action are on screen and can be pressed at all ${stops} scroll stops on ${run.paths.length} pages at ${run.widths.join(', ')}`);
process.exit(bad ? 1 : 0);
