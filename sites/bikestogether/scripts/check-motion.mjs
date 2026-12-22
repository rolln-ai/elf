// The site has one motion (docs/build-task.md): the drawn plus. At a band joint
// where the page writes "A + B", a big slanted hot-pink plus draws itself as it
// reaches you, the crossbar first ("joint-across" on .joint::before), then the
// upright ("joint-down" on .joint::after). It is CSS on a view timeline, behind
// @supports (animation-timeline: view()), prefers-reduced-motion: no-preference,
// and forced-colors: none. JOINTS below is the record of where each one runs,
// and HANDOFF.md repeats it. In Chrome, this checks
//   1. each page has exactly its listed joints, at most four, and no other page has one;
//   2. with motion on, each bar follows the scroll and ends at progress 1 (one
//      already on the first screen opens mostly drawn and finishes as you scroll) (a
//      view() timeline quietly attaches to the nearest scroll container, so one
//      "overflow: hidden" on a parent freezes it, and no screenshot shows that);
//   3. with reduced motion, and in forced colors, nothing runs and the plus is
//      simply there, drawn in full;
//   4. nothing else on any page moves: no other animation and no transition,
//      on any element or its ::before and ::after.
//   node scripts/check-motion.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
import { each, heightFor, input, launch, MISSING } from './lib/browser.mjs';
const run = input([390, 768, 1024, 1440]);
export const JOINTS = {
  '/': ['home: first screen + Learn + Repair', 'home: Bike Shop + Learning Community', 'home: Learning Community + Social Change'],
  '/services': ['/services: head + Learn + Repair'],
  '/bike-parts': ['/bike-parts: New + Used Bike Parts'],
  '/donate-a-bike': ['/donate-a-bike: Donate Bikes + Bike Items'],
  '/learn': ['/learn: Classes + Events'],
  '/community-events': ['/community-events: femmes + thems'],
  '/move': ['/move: Move + Campaign'],
  '/about': ['/about: Bike Shop + Learning Community', '/about: Our Story + DNA'],
  '/staff-board': ['/staff-board: Staff + Board'],
};
const BARS = { '::before': 'joint-across', '::after': 'joint-down' };
let bad = 0, n = 0;
const test = (ok, m) => { n++; if (ok) console.log('ok   ' + m); else { bad++; console.log('FAIL ' + m); } };
// One joint's two bars at one scroll position.
const look = (page, at, y) => page.evaluate(async ([at, top, bars]) => {
  scrollTo(0, top);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const el = document.querySelector(`.joint[data-joint="${CSS.escape(at)}"]`);
  const out = {};
  for (const [pseudo, name] of Object.entries(bars)) {
    const a = document.getAnimations().find((x) => x.animationName === name && x.effect.target === el && x.effect.pseudoElement === pseudo);
    out[pseudo] = { progress: a ? a.effect.getComputedTiming().progress : null, css: el ? getComputedStyle(el, pseudo).animationName : 'missing', scale: el ? getComputedStyle(el, pseudo).transform : 'missing' };
  }
  return { bars: out, running: document.getAnimations().length };
}, [at, y, BARS]);
const browser = await launch();
for (const [path, joints] of Object.entries(JOINTS)) for (const w of run.widths) for (const mode of ['motion', 'reduce', 'forced']) {
  const height = heightFor(w);
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference', forcedColors: mode === 'forced' ? 'active' : 'none' });
  const page = await ctx.newPage();
  await page.goto(`${run.base}${path}`, { waitUntil: 'networkidle' });
  const label = `${path} @${w}${mode === 'reduce' ? ', reduced motion' : mode === 'forced' ? ', forced colors' : ''}`;
  for (const at of joints) {
    const box = await page.evaluate((at) => { const el = document.querySelector(`.joint[data-joint="${CSS.escape(at)}"]`); if (!el) return null; const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height, max: document.documentElement.scrollHeight - innerHeight }; }, at);
    if (!box) { test(false, `${label}: the joint "${at}" is missing`); continue; }
    const from = Math.max(0, box.top - height - 100), to = Math.min(box.max, box.top + box.h);
    const seen = [];
    for (let k = 0; k <= 30; k++) seen.push(await look(page, at, from + ((to - from) * k) / 30));
    if (mode !== 'motion') {
      test(seen.every((x) => !x.running && Object.values(x.bars).every((b) => b.progress === null && b.css === 'none' && b.scale === 'none')), `${label}: "${at}" stands still, drawn in full, and nothing runs`);
      continue;
    }
    for (const pseudo of Object.keys(BARS)) {
      const p = seen.map((x) => x.bars[pseudo].progress);
      // A joint already on the first screen is mostly drawn as the page opens; it must still finish as the page scrolls.
      const first = box.top < height;
      test(p.every((x) => x !== null) && p.every((x, j) => !j || x >= p[j - 1]) && (first || new Set(p).size > 4) && p.at(-1) === 1,
        `${label}: "${at}" ${pseudo === '::before' ? 'crossbar' : 'upright'} follows the scroll from ${p[0]?.toFixed(2)} to ${p.at(-1)?.toFixed(2)} in ${new Set(p).size} steps${first ? ' (on the first screen)' : ''}`);
    }
  }
  await ctx.close();
}
await browser.close();
const wide = { ...run, widths: [390, 1440], paths: [...new Set([...run.paths, MISSING])] };
n += wide.paths.length * 2;
bad += await each(wide, { reducedMotion: 'no-preference' }, (page, path) => page.evaluate(([joints, path, bars]) => {
  const out = [];
  const mine = joints[path] ?? [];
  const here = [...document.querySelectorAll('.joint')].map((j) => j.dataset.joint);
  if (here.length > 4) out.push(`${here.length} joints, more than four`);
  if (JSON.stringify(here) !== JSON.stringify(mine)) out.push(`the joints are ${JSON.stringify(here)}, not the listed ${JSON.stringify(mine)}`);
  for (const at of here) if (!/\+/.test(at)) out.push(`the joint "${at}" is not where the page writes "A + B"`);
  for (const sheet of document.styleSheets) { let rules = []; try { rules = [...sheet.cssRules]; } catch {}
    const all = (list) => list.flatMap((r) => [r, ...all([...(r.cssRules ?? [])])]);
    for (const r of all(rules)) if (/animation-timeline:\s*scroll\(/.test(r.cssText ?? '')) out.push(`a motion follows the page's scroll instead of its own view: ${r.selectorText}`); }
  for (const a of document.getAnimations()) if (!Object.values(bars).includes(a.animationName) || !a.effect.target?.matches?.('.joint')) out.push(`another animation runs: ${a.animationName ?? a.constructor.name}`);
  for (const el of document.querySelectorAll('body, body *')) for (const pseudo of [null, '::before', '::after']) {
    const c = getComputedStyle(el, pseudo);
    const what = `${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}${pseudo ?? ''}`;
    if (c.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { out.push(`${what} has a transition`); break; }
    const allowed = pseudo && el.matches('.joint') && c.animationName === bars[pseudo];
    if (c.animationName !== 'none' && !allowed) { out.push(`${what} has the animation ${c.animationName}`); break; }
  }
  return [...new Set(out)];
}, [JOINTS, path, BARS]));
const count = Object.values(JOINTS).flat().length;
console.log(bad ? `check-motion: ${bad} problem(s) in ${n} checks` : `check-motion: ${n} checks pass. ${count} drawn pluses on ${Object.keys(JOINTS).length} pages, at most ${Math.max(...Object.values(JOINTS).map((j) => j.length))} on a page, each where the page writes "A + B"; each bar follows the scroll to its end; with reduced motion, and in forced colors, every plus stands drawn in full and document.getAnimations() is empty; nothing else moves on any page.`);
process.exit(bad ? 1 : 0);
