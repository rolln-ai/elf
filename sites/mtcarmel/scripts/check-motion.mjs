// The site has two motions, both tied to the scroll and both drawn in CSS:
// #fold, the hem at the foot of a paper band, sweeps (home, Event Calendar,
// Wellness Programs), and #wrap, the ribbon round the garden photographs,
// draws itself (home, Ways to Support, Emily's Garden). In Chrome, this checks
//   1. each is on its own pages and no other;
//   2. with motion on, each follows the scroll from start to finish, and its
//      last frame is the shape written in its d attribute (a view() timeline
//      quietly attaches to the nearest scroll container, so one "overflow:
//      hidden" on a parent freezes it, and no screenshot shows that);
//   3. with reduced motion nothing runs and each shows its finished shape;
//   4. nothing else on any page moves: no other animation and no transition.
//   node scripts/check-motion.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
import { each, heightFor, input, launch } from './lib/browser.mjs';
const run = input([390, 768, 1024, 1440]);
const ON = { '#fold': ['/', '/event-calendar', '/wellness-programs'], '#wrap': ['/', '/waystosupport', '/emilys-garden'] };
let bad = 0, n = 0;
const test = (ok, m) => { n++; if (ok) console.log('ok   ' + m); else { bad++; console.log('FAIL ' + m); } };
// The shape a path shows now, as its numbers, and how far its animation has run.
const look = (page, sel, y) => page.evaluate(async ([s, top]) => {
  scrollTo(0, top);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const el = document.querySelector(s);
  const nums = (d) => (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const a = el.getAnimations()[0];
  return { now: nums(getComputedStyle(el).d), rest: nums(el.getAttribute('d')), progress: a ? a.effect.getComputedTiming().progress : null, running: document.getAnimations().length };
}, [sel, y]);
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 0.5);
const browser = await launch();
for (const path of [...new Set(Object.values(ON).flat())]) for (const w of run.widths) for (const reducedMotion of ['no-preference', 'reduce']) {
  const height = heightFor(w), still = reducedMotion === 'reduce';
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion });
  const page = await ctx.newPage();
  await page.goto(`${run.base}${path}`, { waitUntil: 'networkidle' });
  const label = `${path} @${w}${still ? ', reduced motion' : ''}`;
  for (const [sel, pages] of Object.entries(ON)) {
    const at = await page.evaluate((s) => { const el = document.querySelector(s); if (!el) return null; const p = el.getBoundingClientRect(), v = el.closest('svg').getBoundingClientRect(); const top = Math.min(p.top, v.top), bottom = Math.max(p.bottom, v.bottom); return { top: top + scrollY, h: bottom - top, count: document.querySelectorAll(s).length, max: document.documentElement.scrollHeight - innerHeight }; }, sel);
    test(!!at === pages.includes(path) && (!at || at.count === 1), `${label}: ${sel} ${pages.includes(path) ? 'is here, once' : 'is not here'}`);
    if (!at) continue;
    // From well before the path comes into view to after it leaves. The timeline's subject is the path, whose box changes as it moves.
    const from = Math.max(0, at.top - height - 400), to = Math.min(at.max, at.top + at.h + 400), seen = [];
    for (let k = 0; k <= 40; k++) seen.push(await look(page, sel, from + ((to - from) * k) / 40));
    if (still) test(seen.every((x) => x.progress === null && !x.running && same(x.now, x.rest)), `${label}: ${sel} shows its finished shape and nothing runs`);
    else {
      const p = seen.map((x) => x.progress);
      // A hem at the top of a page has already begun when the page opens.
      const starts = from === 0 ? p[0] < 1 : p[0] === 0;
      test(p.every((x) => x !== null) && starts && p.at(-1) === 1 && p.every((x, i) => !i || x >= p[i - 1]) && new Set(p).size > 8 && same(seen.at(-1).now, seen.at(-1).rest),
        `${label}: ${sel} follows the scroll from ${p[0]?.toFixed(2)} to ${p.at(-1)}, in ${new Set(p).size} steps, and ends on its own shape`);
    }
  }
  await ctx.close();
}
await browser.close();
const wide = { ...run, widths: [390, 1440] };
n += wide.paths.length * 2;
bad += await each(wide, { reducedMotion: 'no-preference' }, (page, path) => page.evaluate(([on, path]) => {
  const out = [];
  for (const [sel, pages] of Object.entries(on)) if (document.querySelector(sel) && !pages.includes(path)) out.push(`${sel} is on a page it does not belong on`);
  for (const el of document.querySelectorAll('body *')) {
    const c = getComputedStyle(el);
    if ((c.animationName !== 'none' && !el.matches('#fold, #wrap')) || c.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { out.push(`${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className} can move`); break; }
  }
  return out;
}, [ON, path]));
console.log(bad ? `check-motion: ${bad} problem(s) in ${n} checks` : `check-motion: ${n} checks pass. The hem and the ribbon follow the scroll on their own pages only, both show finished with reduced motion, and nothing else on ${run.paths.length} pages moves`);
process.exit(bad ? 1 : 0);
