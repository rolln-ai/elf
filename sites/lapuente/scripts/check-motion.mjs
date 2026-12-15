// Checks that the scroll-tied motion really follows the scroll, in Chrome with
// motion on. A view() timeline quietly attaches to the nearest scroll
// container, so one "overflow: hidden" on a parent freezes an animation at
// whatever progress it had on load, and a still screenshot never shows it.
//   node scripts/check-motion.mjs <base-url> [/path/ ...] [--widths 390,1440]
// The site has two motions, both on the home page: the sun (.sun) sinks behind
// the fields over the first 70% of a screen of scrolling, and the two stems
// (.sprig) grow as the volunteer invitation enters the screen. The check
// scrolls past each and reads its animation's progress on the way. It fails
// if the progress never changes, or never reaches its end. With reduced
// motion it checks that nothing animates: the sun stays up and the stems
// stand fully grown.
// It also checks where the sun starts, with motion on and with it reduced, at
// 1440, 1280, 1024, 768, and 390: before any scrolling, the first screen shows
// the whole disc, clear of the signboard above and the ridge below.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [390, 1440];
const [base = 'http://localhost:41151', ...rest] = args;
const paths = rest.length ? rest : ['/'];
const TARGETS = [['.sun', null, 'the sun'], ['.sprig', null, 'a stem']];

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, n = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
for (const w of widths) {
  const height = w < 700 ? 844 : 900;
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    for (const [sel, pseudo, what] of TARGETS) {
      const count = await page.locator(sel).count();
      for (let i = 0; i < count; i++) {
        // progress of this element's animation at a scroll position (0 to 100, or null)
        const read = (y) => page.evaluate(async ([s, k, ps, top]) => {
          scrollTo(0, top);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          const el = document.querySelectorAll(s)[k];
          const a = el.getAnimations({ subtree: true }).find((x) => (x.effect.pseudoElement || null) === ps && x.effect.target === el);
          if (!a) return null;
          const t = a.effect.getComputedTiming().progress;
          return t === null ? null : Math.round(t * 1000) / 10;
        }, [sel, i, pseudo, y]);
        // measured on the parent, which stays put (the element itself is moved by the animation)
        const box = await page.evaluate(([s, k]) => { scrollTo(0, 0); const r = document.querySelectorAll(s)[k].parentElement.getBoundingClientRect(); return { top: r.top, h: r.height, max: document.documentElement.scrollHeight - innerHeight }; }, [sel, i]);
        // from the element just under the screen to just over it, in 12 steps
        const from = Math.max(0, box.top - height), to = Math.min(box.max, box.top + box.h);
        const seen = [];
        for (let k = 0; k <= 12; k++) seen.push(await read(from + ((to - from) * k) / 12));
        n++;
        const nums = seen.filter((v) => v !== null);
        const label = `${p} @${w}: ${what}${count > 1 ? ` ${i + 1}` : ''}`;
        if (!nums.length) fail(`${label} has no animation`);
        else if (new Set(nums).size < 2) fail(`${label} is stuck at ${nums[0]}% at every scroll position`);
        else if (Math.max(...nums) < 100) fail(`${label} never finishes (it reaches ${Math.max(...nums)}%)`);
        else console.log(`ok   ${label}: ${Math.min(...nums)}% to 100% across the scroll`);
      }
    }
  }
  await ctx.close();

  // reduced motion: nothing animates, and each piece stands where it was drawn
  const still = await browser.newContext({ viewport: { width: w, height }, reducedMotion: 'reduce' });
  const sp = await still.newPage();
  for (const p of paths) {
    await sp.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    const r = await sp.evaluate(() => ({
      running: document.getAnimations().length,
      hands: [...document.querySelectorAll('.sun, .sprig')].flatMap((el) => [getComputedStyle(el).transform, getComputedStyle(el).translate]),
    }));
    n++;
    if (r.running) fail(`${p} @${w}, reduced motion: ${r.running} animation(s) still run`);
    else if (r.hands.some((t) => t !== 'none')) fail(`${p} @${w}, reduced motion: the sun or a stem is moved (${r.hands.join(', ')})`);
    else console.log(`ok   ${p} @${w}, reduced motion: nothing animates: the sun stays up and the stems are fully grown`);
  }
  await still.close();
}
// The sun's place before any scrolling. Under it the ridge is about three
// quarters of the drawing's height (public/img/valley.svg).
const RIDGE = 0.745;
for (const [w, height] of [[1440, 900], [1280, 900], [1024, 900], [768, 1024], [390, 844]]) for (const reducedMotion of ['no-preference', 'reduce']) {
  const ctx = await browser.newContext({ viewport: { width: w, height }, reducedMotion });
  const page = await ctx.newPage();
  await page.goto(base.replace(/\/$/, '') + '/', { waitUntil: 'load' });
  const s = await page.evaluate(() => {
    const box = (q) => document.querySelector(q).getBoundingClientRect();
    const land = box('.scene .land');
    return { sun: box('.sun').toJSON(), board: box('.hero .board').bottom, land: land.bottom, high: land.height };
  });
  n++;
  const label = `/ at ${w} by ${height}${reducedMotion === 'reduce' ? ', reduced motion' : ''}`;
  if (s.sun.top <= s.board) fail(`${label}: the sun starts ${(s.board - s.sun.top).toFixed(0)}px under the signboard's bottom edge`);
  else if (s.sun.bottom > s.land - s.high * RIDGE) fail(`${label}: the ridge cuts the sun`);
  else if (s.sun.bottom > height) fail(`${label}: the first screen cuts the sun ${(s.sun.bottom - height).toFixed(0)}px short`);
  else console.log(`ok   ${label}: a whole sun, ${(s.sun.top - s.board).toFixed(0)}px under the signboard and ${(height - s.sun.bottom).toFixed(0)}px above the fold`);
  await ctx.close();
}
await browser.close();
console.log(bad ? `${bad} motion problem(s) in ${n} checks` : `motion checks pass: ${n} checks`);
process.exit(bad ? 1 : 0);
