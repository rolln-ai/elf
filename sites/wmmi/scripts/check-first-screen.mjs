// The first screen.
//   1. On every page at the sizes people hold (tablets both ways, short laptops
//      at 1280 by 720 and 1366 by 768, the usual desktops, and a phone), the
//      page's title (h1) starts on the screen, and the hours line sits right
//      under the header.
//   2. On the home page (docs/build-task.md): at 1440 the headline is 88 to 104
//      px; at 1440 by 900 at least about 40% of the lead photo shows; the photo
//      takes columns 1 to 8 and the words columns 9 to 12; the first screen's
//      beam is in place. It prints the headline size and the share of the photo
//      showing at 1440 by 900 and 1440 by 1110, for HANDOFF.md.
//   node scripts/check-first-screen.mjs [base-url] [paths...]
import { input, launch } from './lib/browser.mjs';
const SIZES = [[390, 844], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]];
const { base, paths } = input([]);
const browser = await launch();
let bad = 0, n = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
for (const [width, height] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => {
      const h1 = document.querySelector('main h1')?.getBoundingClientRect();
      const head = document.querySelector('.head-row')?.getBoundingClientRect();
      const hours = document.querySelector('.hours-line')?.getBoundingClientRect();
      return { h1: h1 && Math.round(h1.top), head: head && Math.round(head.bottom), hours: hours && Math.round(hours.top), fold: innerHeight };
    });
    n++;
    if (r.h1 == null) fail(`${p} @${width}x${height}: no h1`);
    else if (r.h1 >= r.fold) fail(`${p} @${width}x${height}: the h1 starts at ${r.h1} px, below the fold at ${r.fold}`);
    if (r.hours == null || Math.abs(r.hours - r.head) > 2) fail(`${p} @${width}x${height}: the hours line is not right under the header`);
  }
  await ctx.close();
}
// The home page's first screen
const home = async (width, height) => {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const h1 = document.querySelector('.hero h1');
    const img = document.querySelector('.hero-photo img').getBoundingClientRect();
    const fig = document.querySelector('.hero-photo').getBoundingClientRect();
    const note = document.querySelector('.hero-note').getBoundingClientRect();
    const grid = document.querySelector('.hero .grid');
    const g = grid.getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(grid).columnGap);
    const col = (g.width - gap * 11) / 12;
    const line = (k) => g.left + (k - 1) * (col + gap); // left edge of column k
    const beam = getComputedStyle(document.querySelector('.hero .beam')).transform;
    return {
      size: parseFloat(getComputedStyle(h1).fontSize),
      shown: Math.max(0, Math.min(img.bottom, innerHeight) - Math.max(img.top, 0)) / img.height,
      photo: [fig.left - line(1), fig.right - (line(9) - gap)], note: [note.left - line(9), note.right - g.right],
      beam,
    };
  });
  await ctx.close();
  return r;
};
const a = await home(1440, 900), b = await home(1440, 1110);
n += 5;
if (a.size < 88 || a.size > 104) fail(`/ @1440: the headline is ${a.size} px, not 88 to 104`);
if (a.shown < 0.4) fail(`/ @1440x900: only ${Math.round(a.shown * 100)}% of the lead photo shows`);
if (a.photo.some((d) => Math.abs(d) > 2)) fail(`/ @1440: the photo is not on columns 1 to 8 (${a.photo.map(Math.round)})`);
if (a.note.some((d) => Math.abs(d) > 2)) fail(`/ @1440: the words are not on columns 9 to 12 (${a.note.map(Math.round)})`);
if (!(a.beam === 'none' || a.beam === 'matrix(1, 0, 0, 1, 0, 0)')) fail(`/ @1440: the first screen's beam is not in place`);
await browser.close();
console.log(`first screen at 1440x900: headline ${a.size} px, ${Math.round(a.shown * 100)}% of the lead photo showing; at 1440x1110: headline ${b.size} px, ${Math.round(b.shown * 100)}% showing`);
console.log(`check-first-screen: ${bad} problem(s) in ${n} checks; on every page at ${SIZES.map((s) => s.join('x')).join(', ')} the h1 starts on the first screen and the hours line sits under the header`);
process.exit(bad ? 1 : 0);
