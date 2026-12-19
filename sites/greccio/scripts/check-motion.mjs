// The site has two motions, both drawn in CSS and both tied to the scroll:
// rain (the "shower" animation on .home .blocks::after) on a root scroll
// timeline, on the home page only, and snow (the "flurry" animation on
// .winter::after) on a view timeline over the Teller County photo, on the home
// page and on What We Do's Property Maintenance section. In Chrome, this checks
//   1. each is on its own pages and no other;
//   2. with motion on, each follows the scroll from start to finish (a view()
//      timeline quietly attaches to the nearest scroll container, so one
//      "overflow: hidden" on a parent freezes it, and no screenshot shows that);
//   3. with reduced motion nothing runs;
//   4. nothing else on any page moves: no other animation and no transition,
//      on any element or its ::before and ::after.
//   node scripts/check-motion.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
import { each, heightFor, input, launch } from './lib/browser.mjs';
const run = input([320, 390, 768, 1024, 1440]);
const ON = { shower: { sel: '.home .blocks', pages: ['/'] }, flurry: { sel: '.winter', pages: ['/', '/what-we-do'] } };
let bad = 0, n = 0;
const test = (ok, m) => { n++; if (ok) console.log('ok   ' + m); else { bad++; console.log('FAIL ' + m); } };
const look = (page, name, y) => page.evaluate(async ([name, top]) => {
  scrollTo(0, top);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const all = document.getAnimations();
  const a = all.find((x) => x.animationName === name);
  return { progress: a ? a.effect.getComputedTiming().progress : null, running: all.length };
}, [name, y]);
const browser = await launch();
for (const path of [...new Set(Object.values(ON).flatMap((o) => o.pages))]) for (const w of run.widths) for (const reducedMotion of ['no-preference', 'reduce']) {
  const height = heightFor(w), still = reducedMotion === 'reduce';
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion });
  const page = await ctx.newPage();
  await page.goto(`${run.base}${path}`, { waitUntil: 'networkidle' });
  const label = `${path} @${w}${still ? ', reduced motion' : ''}`;
  for (const [name, { sel, pages }] of Object.entries(ON)) {
    const at = await page.evaluate((s) => { const els = document.querySelectorAll(s); if (!els.length) return null; const r = els[0].getBoundingClientRect(); return { top: r.top + scrollY, h: r.height, count: els.length, max: document.documentElement.scrollHeight - innerHeight }; }, sel);
    test(!!at === pages.includes(path) && (!at || at.count === 1), `${label}: ${name} ${pages.includes(path) ? 'is here, once' : 'is not here'}`);
    if (!at) continue;
    const from = name === 'shower' ? 0 : Math.max(0, at.top - height - 200), to = name === 'shower' ? Math.min(at.max, Math.min(0.52 * w, 672) + 40) : Math.min(at.max, at.top + at.h + 200), seen = [];
    for (let k = 0; k <= 30; k++) seen.push(await look(page, name, from + ((to - from) * k) / 30));
    if (still) test(seen.every((x) => x.progress === null && !x.running), `${label}: ${name} does not run`);
    else {
      const p = seen.map((x) => x.progress);
      const ends = name === 'shower' || to < at.max ? p.at(-1) === 1 : p.at(-1) > 0.5;
      test(p.every((x) => x !== null) && p[0] < 0.05 && ends && p.every((x, i) => !i || x >= p[i - 1]) && new Set(p).size > 8,
        `${label}: ${name} follows the scroll from ${p[0]?.toFixed(2)} to ${p.at(-1)?.toFixed(2)}, in ${new Set(p).size} steps`);
    }
  }
  await ctx.close();
}
await browser.close();
const wide = { ...run, widths: [390, 1440] };
n += wide.paths.length * 2;
bad += await each(wide, { reducedMotion: 'no-preference' }, (page, path) => page.evaluate(([on, path]) => {
  const out = [];
  for (const [name, { sel, pages }] of Object.entries(on)) if (document.querySelector(sel) && !pages.includes(path) && document.getAnimations().some((a) => a.animationName === name)) out.push(`${name} runs on a page it does not belong on`);
  for (const a of document.getAnimations()) if (!(a.animationName in on)) out.push(`another animation runs: ${a.animationName ?? a.constructor.name}`);
  for (const el of document.querySelectorAll('body, body *')) for (const pseudo of [null, '::before', '::after']) {
    const c = getComputedStyle(el, pseudo);
    if (c.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { out.push(`${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}${pseudo ?? ''} has a transition`); break; }
    if (c.animationName !== 'none' && !(pseudo === '::after' && ((el.matches('.home .blocks') && c.animationName === 'shower') || (el.matches('.winter') && c.animationName === 'flurry')))) { out.push(`${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}${pseudo ?? ''} is animated (${c.animationName})`); break; }
  }
  return [...new Set(out)];
}, [ON, path]));
console.log(bad ? `check-motion: ${bad} problem(s) in ${n} checks` : `check-motion: ${n} checks pass. Rain follows the scroll on the home page only, snow follows the Teller County photo on Home and What We Do only, neither runs with reduced motion, and nothing else on ${run.paths.length} pages moves`);
process.exit(bad ? 1 : 0);
