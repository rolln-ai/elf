// The site has two motions, both CSS on a view timeline, behind
// @supports (animation-timeline: view()), prefers-reduced-motion: no-preference,
// and forced-colors: none
// (docs/build-task.md): the receiver's cord unwinds ("unwind" on
// svg.receiver .coil) as the home page's head scrolls away, and the rotary
// phone's finger wheel turns ("dial" on svg.telephone .wheel) as From Day One
// scrolls in, on the home page and in the /about-us/ story. In Chrome, this checks
//   1. each page has its motions, and no other page has one;
//   2. with motion on, each follows the scroll and ends at progress 1 (a view()
//      timeline quietly attaches to the nearest scroll container, so one
//      "overflow: hidden" on a parent freezes it, and no screenshot shows that);
//   3. with reduced motion, and in forced colors (design review D17), nothing
//      runs and the cord and wheel stand still;
//   4. nothing else on any page moves: no other animation and no transition,
//      on any element or its ::before and ::after.
//   node scripts/check-motion.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
import { each, heightFor, input, launch } from './lib/browser.mjs';
const run = input([390, 768, 1024, 1440]);
const MOTIONS = { unwind: 'svg.receiver .coil', dial: 'svg.telephone .wheel' };
const PAGES = { '/': ['unwind', 'dial'], '/about-us/': ['dial'] };
let bad = 0, n = 0;
const test = (ok, m) => { n++; if (ok) console.log('ok   ' + m); else { bad++; console.log('FAIL ' + m); } };
// One motion's progress at one scroll position.
const look = (page, name, sel, y) => page.evaluate(async ([name, sel, top]) => {
  scrollTo(0, top);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const el = document.querySelector(sel);
  const a = document.getAnimations().find((x) => x.animationName === name && x.effect.target === el);
  return { progress: a ? a.effect.getComputedTiming().progress : null, running: document.getAnimations().length, css: el ? getComputedStyle(el).animationName : 'missing' };
}, [name, sel, y]);
const browser = await launch();
for (const [path, names] of Object.entries(PAGES)) for (const w of run.widths) for (const mode of ['motion', 'reduce', 'forced']) {
  const height = heightFor(w);
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference', forcedColors: mode === 'forced' ? 'active' : 'none' });
  const page = await ctx.newPage();
  await page.goto(`${run.base}${path}`, { waitUntil: 'networkidle' });
  const label = `${path} @${w}${mode === 'reduce' ? ', reduced motion' : mode === 'forced' ? ', forced colors' : ''}`;
  for (const name of names) {
    const sel = MOTIONS[name];
    const at = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height, max: document.documentElement.scrollHeight - innerHeight }; }, sel);
    if (!at) { test(false, `${label}: ${sel} is missing`); continue; }
    const from = Math.max(0, at.top - height - 100), to = Math.min(at.max, at.top + at.h);
    const seen = [];
    for (let k = 0; k <= 30; k++) seen.push(await look(page, name, sel, from + ((to - from) * k) / 30));
    if (mode !== 'motion') { test(seen.every((x) => x.progress === null && x.css === 'none' && !x.running), `${label}: the ${name} motion stands still and nothing runs`); continue; }
    const p = seen.map((x) => x.progress);
    test(p.every((x) => x !== null) && p.every((x, j) => !j || x >= p[j - 1]) && new Set(p).size > 4 && p.at(-1) === 1,
      `${label}: ${name} follows the scroll from ${p[0]?.toFixed(2)} to ${p.at(-1)?.toFixed(2)} in ${new Set(p).size} steps`);
  }
  await ctx.close();
}
await browser.close();
const wide = { ...run, widths: [390, 1440] };
n += wide.paths.length * 2;
bad += await each(wide, { reducedMotion: 'no-preference' }, (page, path) => page.evaluate(([motions, pages, path]) => {
  const out = [];
  const mine = pages[path] ?? [];
  for (const [name, sel] of Object.entries(motions)) if (!mine.includes(name) && document.querySelector(sel) && getComputedStyle(document.querySelector(sel)).animationName !== 'none') out.push(`the ${name} motion on a page it does not belong on`);
  for (const sheet of document.styleSheets) { let rules = []; try { rules = [...sheet.cssRules]; } catch {}
    const all = (list) => list.flatMap((r) => [r, ...all([...(r.cssRules ?? [])])]);
    for (const r of all(rules)) if (/animation-timeline:\s*scroll\(/.test(r.cssText ?? '')) out.push(`a motion follows the page's scroll instead of its own view: ${r.selectorText}`); }
  for (const a of document.getAnimations()) if (!mine.includes(a.animationName)) out.push(`another animation runs: ${a.animationName ?? a.constructor.name}`);
  for (const el of document.querySelectorAll('body, body *')) for (const pseudo of [null, '::before', '::after']) {
    const c = getComputedStyle(el, pseudo);
    const what = `${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}${pseudo ?? ''}`;
    if (c.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { out.push(`${what} has a transition`); break; }
    const allowed = !pseudo && Object.entries(motions).some(([name, sel]) => mine.includes(name) && el.matches(sel) && c.animationName === name);
    if (c.animationName !== 'none' && !allowed) { out.push(`${what} has the animation ${c.animationName}`); break; }
  }
  return [...new Set(out)];
}, [MOTIONS, PAGES, path]));
console.log(bad ? `check-motion: ${bad} problem(s) in ${n} checks` : `check-motion: ${n} checks pass. The cord unwinds on the home head and the finger wheel turns on the home page's From Day One and the /about-us/ story, each following the scroll to its end; with reduced motion, and in forced colors (design review D17), both stand still and document.getAnimations() is empty; nothing else moves on any page.`);
process.exit(bad ? 1 : 0);
