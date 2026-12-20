// The site has one motion: the second printing pass (the "print-pass"
// animation on .press::after), drawn in CSS on a view timeline. A halftone
// copy of the photo sits over it and wipes away as the photo scrolls in,
// leaving the photo in full color. It runs on the home page's tractor and
// transplanter photos, the tractor campaign page's photo, and the volunteer
// page's photo, and nowhere else. In Chrome, this checks
//   1. each page has its passes, and no other page has one;
//   2. with motion on, each pass follows the scroll and ends fully in color
//      (a page head's photo follows the first half screen of scrolling):
//      progress 1, and the halftone copy clipped away to nothing (a view()
//      timeline quietly attaches to the nearest scroll container, so one
//      "overflow: hidden" on a parent freezes it, and no screenshot shows that);
//   3. with reduced motion, and in forced colors, there is no halftone copy at
//      all: the photo shows in full color from the start;
//   4. nothing else on any page moves: no other animation and no transition,
//      on any element or its ::before and ::after.
//   node scripts/check-motion.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
import { each, heightFor, input, launch } from './lib/browser.mjs';
const run = input([390, 768, 1024, 1440]);
const NAME = 'print-pass';
const PAGES = { '/': 2, '/colorado-gives-day': 1, '/volunteer': 1 };
let bad = 0, n = 0;
const test = (ok, m) => { n++; if (ok) console.log('ok   ' + m); else { bad++; console.log('FAIL ' + m); } };
// The pass on one photo at one scroll position: its progress, and how much of the halftone copy still shows.
const look = (page, i, y) => page.evaluate(async ([i, top, name]) => {
  scrollTo(0, top);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const el = document.querySelectorAll('.press')[i];
  const a = document.getAnimations().find((x) => x.animationName === name && x.effect.target === el && x.effect.pseudoElement === '::after');
  const after = getComputedStyle(el, '::after');
  return { progress: a ? a.effect.getComputedTiming().progress : null, clip: after.clipPath, content: after.content, running: document.getAnimations().length };
}, [i, y, NAME]);
const browser = await launch();
for (const [path, count] of Object.entries(PAGES)) for (const w of run.widths) for (const mode of ['motion', 'reduce', 'forced']) {
  const height = heightFor(w);
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference', forcedColors: mode === 'forced' ? 'active' : 'none' });
  const page = await ctx.newPage();
  await page.goto(`${run.base}${path}`, { waitUntil: 'networkidle' });
  const label = `${path} @${w}${mode === 'reduce' ? ', reduced motion' : mode === 'forced' ? ', forced colors' : ''}`;
  const at = await page.evaluate(() => [...document.querySelectorAll('.press')].map((el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height, max: document.documentElement.scrollHeight - innerHeight, head: !!el.closest('.head') }; }));
  if (mode === 'motion') test(at.length === count, `${label}: ${at.length} print pass(es), ${count} expected`);
  for (const [i, { top, h, max, head }] of at.entries()) {
    const from = Math.max(0, top - height - 100), to = Math.min(max, Math.max(top + h, head ? height / 2 + 20 : 0));
    const seen = [];
    for (let k = 0; k <= 30; k++) seen.push(await look(page, i, from + ((to - from) * k) / 30));
    if (mode !== 'motion') { test(seen.every((x) => x.progress === null && (x.content === 'none' || x.content === 'normal') && !x.running), `${label}: photo ${i + 1} has no halftone copy and nothing runs`); continue; }
    const p = seen.map((x) => x.progress), end = seen.at(-1);
    test(p.every((x) => x !== null) && p.every((x, j) => !j || x >= p[j - 1]) && new Set(p).size > 4 && p.at(-1) === 1 && /inset\(0(px)? 0(px)? 100%/.test(end.clip),
      `${label}: photo ${i + 1} follows the scroll from ${p[0]?.toFixed(2)} to ${p.at(-1)?.toFixed(2)} in ${new Set(p).size} steps and ends in full color (${end.clip})`);
  }
  await ctx.close();
}
await browser.close();
const wide = { ...run, widths: [390, 1440] };
n += wide.paths.length * 2;
bad += await each(wide, { reducedMotion: 'no-preference' }, (page, path) => page.evaluate(([name, pages, path]) => {
  const out = [];
  if (!((path.replace(/\/$/, '') || '/') in pages) && document.querySelector('.press')) out.push('a print pass on a page it does not belong on');
  for (const a of document.getAnimations()) if (a.animationName !== name) out.push(`another animation runs: ${a.animationName ?? a.constructor.name}`);
  for (const el of document.querySelectorAll('body, body *')) for (const pseudo of [null, '::before', '::after']) {
    const c = getComputedStyle(el, pseudo);
    const what = `${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}${pseudo ?? ''}`;
    if (c.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { out.push(`${what} has a transition`); break; }
    if (c.animationName !== 'none' && !(pseudo === '::after' && el.matches('.press') && c.animationName === name)) { out.push(`${what} has the animation ${c.animationName}`); break; }
  }
  return [...new Set(out)];
}, [NAME, PAGES, path]));
console.log(bad ? `check-motion: ${bad} problem(s) in ${n} checks` : `check-motion: ${n} checks pass. The print pass follows the scroll and ends in full color on the home page's two photos, the tractor campaign photo, and the volunteer photo only; with reduced motion or forced colors there is no halftone copy; nothing else moves.`);
process.exit(bad ? 1 : 0);
