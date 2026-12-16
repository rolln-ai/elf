// The site has one motion, on the home page: the two boughs (.spray by the
// exam photo and .twigs by the bandaged owl) grow their leaves as each enters
// the screen. In Chrome, this checks that
//   1. with motion on, each bough's growth follows the scroll from bare to full
//      (a view() timeline quietly attaches to the nearest scroll container, so
//      one "overflow: hidden" on a parent freezes it, and no screenshot shows
//      that), and its leaves really change size;
//   2. with reduced motion nothing animates and both boughs are fully leafed;
//   3. no other page moves at all: no animation and no transition.
//   node scripts/check-motion.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
import { each, heightFor, input, launch } from './lib/browser.mjs';
const run = input([390, 1440]);
let bad = 0, n = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
const browser = await launch();
// The growth number on the bough, and how large its last leaf is drawn.
const state = (page, sel, y) => page.evaluate(async ([s, top]) => {
  scrollTo(0, top);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const el = document.querySelector(s);
  return { growth: Math.round(parseFloat(getComputedStyle(el).getPropertyValue('--growth')) * 1000) / 1000, running: document.getAnimations().length };
}, [sel, y]);
for (const w of run.widths) {
  const height = heightFor(w);
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion });
    const page = await ctx.newPage();
    await page.goto(`${run.base}/`, { waitUntil: 'networkidle' });
    for (const sel of ['.spray', '.twigs']) {
      const at = await page.evaluate((s) => { scrollTo(0, 0); const b = document.querySelector(s).getBoundingClientRect(); return { top: b.top, h: b.height, max: document.documentElement.scrollHeight - innerHeight }; }, sel);
      const from = Math.max(0, at.top - height), to = Math.min(at.max, from + at.h * 1.1); // a bough grows while it enters the screen
      const seen = [];
      for (let k = 0; k <= 12; k++) seen.push(await state(page, sel, from + ((to - from) * k) / 12));
      const g = seen.map((x) => x.growth);
      n++;
      const label = `/ @${w}: ${sel}`;
      if (reducedMotion === 'reduce') {
        if (seen.some((x) => x.running)) fail(`${label}, reduced motion: an animation still runs`);
        else if (g.some((x) => x !== 1)) fail(`${label}, reduced motion: not fully leafed (${g.join(', ')})`);
        else console.log(`ok   ${label}, reduced motion: nothing animates and the bough is fully leafed`);
      } else if (new Set(g).size < 4) fail(`${label} does not follow the scroll (${g.join(', ')})`);
      else if (g.some((x, i) => i && x < g[i - 1])) fail(`${label} goes backward on the way down (${g.join(', ')})`);
      else if (g[0] > 0.2 || g.at(-1) !== 1) fail(`${label} runs from ${g[0]} to ${g.at(-1)}, not from bare to full`);
      else console.log(`ok   ${label}: grows from ${g[0]} to 1 across the scroll`);
    }
    await ctx.close();
  }
}
await browser.close();
// Everywhere else, with motion on.
const inner = { ...run, paths: run.paths.filter((p) => p !== '/') };
if (inner.paths.length) {
  n += inner.paths.length * run.widths.length;
  bad += await each(inner, { reducedMotion: 'no-preference' }, (page) => page.evaluate(() => {
    const out = [];
    if (document.getAnimations().length) out.push(`${document.getAnimations().length} animation(s) run`);
    for (const el of document.querySelectorAll('body *')) { const c = getComputedStyle(el); if (c.animationName !== 'none' || c.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { out.push(`${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className} can move`); break; } }
    return out;
  }));
}
console.log(bad ? `check-motion: ${bad} problem(s) in ${n} checks` : `check-motion: ${n} checks pass. The two boughs follow the scroll on the home page, and ${inner.paths.length} other page(s) do not move`);
process.exit(bad ? 1 : 0);
