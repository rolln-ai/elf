// The site has two motions, both tied to the scroll: the 300 strokes light one
// by one, and the four instruments stand up. In Chrome, this checks that
//   1. with motion on, both follow the scroll: the strokes from dim to all 300
//      lit, and each instrument from lying down to upright (a view() timeline
//      quietly attaches to the nearest scroll container, so one "overflow:
//      hidden" on a parent freezes it, and no screenshot shows that);
//   2. while the instruments swing, no part of one crosses the words;
//   3. with reduced motion nothing animates, all 300 are lit, and all four stand;
//   4. nothing else on any page moves: no other animation and no transition.
//   node scripts/check-motion.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
import { each, heightFor, input, launch } from './lib/browser.mjs';
const run = input([390, 768, 1024, 1440]);
let bad = 0, n = 0;
const test = (ok, m) => { n++; if (ok) console.log('ok   ' + m); else { bad++; console.log('FAIL ' + m); } };
const look = (page, y) => page.evaluate(async (top) => {
  scrollTo(0, top);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const strokes = [...document.querySelectorAll('.three .lit path')].filter((p) => p.getClientRects().length).map((p) => +getComputedStyle(p).opacity);
  const turns = [...document.querySelectorAll('.inst svg')].map((s) => { const t = getComputedStyle(s).transform; if (t === 'none') return 0; const m = new DOMMatrix(t); return Math.round(Math.atan2(m.b, m.a) * 18000 / Math.PI) / 100; });
  // Does any drawn part of an instrument lie over a line of the words?
  const over = new Set();
  for (const say of document.querySelectorAll('.stage .say')) {
    const walk = document.createTreeWalker(say, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const range = document.createRange(); range.selectNodeContents(walk.currentNode);
      for (const b of range.getClientRects()) for (let x = b.left; x <= b.right; x += 8) for (const y of [b.top + 3, (b.top + b.bottom) / 2, b.bottom - 3]) {
        if (document.elementsFromPoint(x, y).some((e) => e.closest('.inst') && e.tagName !== 'svg' && !e.matches('figure, figcaption'))) over.add(walk.currentNode.data.trim().slice(0, 30));
      }
    }
  }
  return { count: strokes.length, lit: strokes.filter((o) => o === 1).length, dim: strokes.filter((o) => o < 0.21).length, turns, over: [...over], running: document.getAnimations().length };
}, y);
const browser = await launch();
for (const path of ['/', '/after-school-music', '/donate']) for (const w of run.widths) for (const reducedMotion of ['no-preference', 'reduce']) {
  const height = heightFor(w), still = reducedMotion === 'reduce';
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion });
  const page = await ctx.newPage();
  await page.goto(`${run.base}${path}`, { waitUntil: 'networkidle' });
  const spans = await page.evaluate(() => Object.fromEntries(['.three', '.stage'].map((s) => { const b = document.querySelector(s)?.getBoundingClientRect(); return [s, b && { top: b.top + scrollY, h: b.height }]; })));
  const label = `${path} @${w}${still ? ', reduced motion' : ''}`;
  for (const [sel, at] of Object.entries(spans)) {
    if (!at) continue;
    const from = Math.max(0, at.top - height), to = at.top + at.h, seen = [];
    for (let k = 0; k <= 40; k++) seen.push(await look(page, from + ((to - from) * k) / 40));
    if (sel === '.three') {
      const lit = seen.map((x) => x.lit);
      test(seen.every((x) => x.count === 300), `${label}: 300 strokes are drawn`);
      if (still) test(lit.every((x) => x === 300) && seen.every((x) => !x.running), `${label}: all 300 are lit and nothing runs`);
      else test(lit[0] === 0 && seen[0].dim === 300 && lit.at(-1) === 300 && lit.every((x, i) => !i || x >= lit[i - 1]) && new Set(lit).size > 8, `${label}: the strokes light with the scroll, from 0 to 300, in ${new Set(lit).size} steps`);
    } else {
      const all = seen.map((x) => x.turns);
      test(all.every((t) => t.length === 4), `${label}: four instruments`);
      if (still) test(all.every((t) => t.every((a) => a === 0)) && seen.every((x) => !x.running), `${label}: all four stand and nothing runs`);
      else {
        // At the top of the page the first may already be on its way up, when the stage opens a page.
        test(all.at(-1).every((a) => a === 0) && [0, 1, 2, 3].every((i) => at.top < height || all[0][i] === 90) && [0, 1, 2, 3].every((i) => at.top < height || new Set(all.map((t) => t[i])).size > 5), `${label}: all four stand up with the scroll`);
        const crossed = [...new Set(seen.flatMap((x) => x.over))];
        test(!crossed.length, `${label}: no instrument crosses the words${crossed.length ? ` (${crossed.join('; ')})` : ''}`);
      }
    }
  }
  await ctx.close();
}
await browser.close();
const wide = { ...run, widths: [390, 1440] };
n += wide.paths.length * 2;
bad += await each(wide, { reducedMotion: 'no-preference' }, (page) => page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    const c = getComputedStyle(el);
    if ((c.animationName !== 'none' && !el.matches('.three .lit path, .inst svg')) || c.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { out.push(`${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className} can move`); break; }
  }
  return out;
}));
console.log(bad ? `check-motion: ${bad} problem(s) in ${n} checks` : `check-motion: ${n} checks pass. The 300 strokes and the four instruments follow the scroll, both are finished with reduced motion, and nothing else on ${run.paths.length} pages moves`);
process.exit(bad ? 1 : 0);
