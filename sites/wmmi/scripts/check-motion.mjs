// The site has one motion (docs/build-task.md): a bay's beam is set as you walk
// under it. The beam slides across from the left post (set-beam, on .moves .beam)
// and its two knee braces set into the corners, left then right (set-brace, on
// .moves .brace-l and .brace-r). It is CSS on a view timeline, behind
// @supports (animation-timeline: view()) and prefers-reduced-motion:
// no-preference, with no script. In Chrome, this checks on every page:
//   1. at most four bays move, and never the first screen's bay or the footer:
//      at the top of the page the first bay's beam is simply in place;
//   2. with motion on, each moving bay's beam follows the scroll and ends at
//      progress 1, set in full, before the bay's words are reached (a view()
//      timeline quietly attaches to the nearest scroll container, so one
//      "overflow: hidden" on a parent freezes it, and no screenshot shows that);
//   3. with reduced motion, and in forced colors, nothing runs and every beam
//      is in place;
//   4. nothing else moves: no other animation and no transition.
// It prints where each motion runs; HANDOFF.md repeats the list.
//   node scripts/check-motion.mjs [base-url] [paths...] [--widths 390,1440]
import { heightFor, input, launch } from './lib/browser.mjs';
const run = input([390, 1440]);
let bad = 0, n = 0;
const test = (ok, m) => { n++; if (!ok) { bad++; console.log('FAIL ' + m); } };
const where = new Map();
const browser = await launch();
for (const w of run.widths) for (const mode of ['motion', 'reduce', 'forced']) {
  const height = heightFor(w);
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference', forcedColors: mode === 'forced' ? 'active' : 'none' });
  const page = await ctx.newPage();
  for (const path of run.paths) {
    await page.goto(`${run.base}${path}`, { waitUntil: 'load' });
    const label = `${path} @${w}${mode === 'reduce' ? ', reduced motion' : mode === 'forced' ? ', forced colors' : ''}`;
    const info = await page.evaluate(() => {
      const bays = [...document.querySelectorAll('.bay')];
      const moving = bays.filter((b) => b.classList.contains('moves'));
      const name = (b) => b.id || b.getAttribute('aria-labelledby') || b.className;
      const other = document.getAnimations().filter((a) => !['set-beam', 'set-brace'].includes(a.animationName)).map((a) => a.animationName || 'a transition');
      const strays = [...document.querySelectorAll('*')].filter((el) => { const s = getComputedStyle(el); return s.transitionDuration.split(',').some((d) => parseFloat(d) > 0) && s.transitionProperty !== 'none'; }).map((el) => el.tagName + '.' + el.className).slice(0, 3);
      const first = bays[0];
      const beam = first?.querySelector('.beam');
      return {
        count: moving.length, names: moving.map(name), firstMoves: !!first?.classList.contains('moves'),
        footMoves: !!document.querySelector('footer .bay.moves'), firstBeam: beam ? getComputedStyle(beam).transform : 'missing',
        running: document.getAnimations().length, other, strays,
        boxes: moving.map((b) => { const r = b.getBoundingClientRect(); const g = b.querySelector('.grid').getBoundingClientRect(); return { top: r.top + scrollY, words: g.top + scrollY, h: r.height }; }),
        max: document.documentElement.scrollHeight - innerHeight,
      };
    });
    test(info.count <= 4, `${label}: ${info.count} bays move, more than four`);
    test(!info.firstMoves && !info.footMoves, `${label}: the first screen's bay or the footer moves`);
    test(info.firstBeam === 'none' || info.firstBeam === 'matrix(1, 0, 0, 1, 0, 0)', `${label}: the first screen's beam is not in place (${info.firstBeam})`);
    test(!info.other.length && !info.strays.length, `${label}: something else moves: ${[...info.other, ...info.strays].join(', ')}`);
    if (mode !== 'motion') {
      test(info.running === 0, `${label}: ${info.running} animations run`);
      continue;
    }
    if (w === 1440) where.set(path, info.names);
    for (const [i, box] of info.boxes.entries()) {
      const from = Math.max(0, box.top - height - 50), to = Math.min(info.max, box.words - height * 0.5);
      const seen = [];
      for (let k = 0; k <= 16; k++) {
        seen.push(await page.evaluate(async ([i, y]) => {
          scrollTo(0, y);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          const bay = document.querySelectorAll('.bay.moves')[i];
          const a = document.getAnimations().find((x) => x.animationName === 'set-beam' && x.effect.target === bay.querySelector('.beam'));
          return a ? a.effect.getComputedTiming().progress : null;
        }, [i, from + ((to - from) * k) / 16]));
      }
      const onFirst = box.top < height;
      test(seen.every((p) => p !== null) && seen.every((p, j) => !j || p >= seen[j - 1] - 1e-6) && seen.at(-1) === 1 && (onFirst || new Set(seen).size > 3),
        `${label}: the beam of "${info.names[i]}" does not follow the scroll to 1 (${seen.map((p) => p?.toFixed(2)).join(' ')})`);
    }
    await page.evaluate(() => scrollTo(0, 0));
  }
  await ctx.close();
}
await browser.close();
for (const [p, names] of where) console.log(`moves ${p}: ${names.length ? names.join(', ') : 'none'}`);
console.log(`check-motion: ${bad} problem(s) in ${n} checks across ${run.paths.length} pages at ${run.widths.join(' and ')}`);
process.exit(bad ? 1 : 0);
