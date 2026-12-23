// The first screen, on every page at the sizes people hold: the page's title
// (h1) starts on the screen, and the move line, while the shop is closed, is
// wholly above the fold. Tablets both ways, short laptops (1280 by 720 and
// 1366 by 768), and the usual desktops and phone.
//   node scripts/check-first-screen.mjs [base-url] [paths.txt | /path/ ...]
import { input, launch } from './lib/browser.mjs';
const SIZES = [[390, 844], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]];
const { base, paths } = input([]);
const browser = await launch();
let bad = 0, n = 0;
for (const [width, height] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => {
      const box = (el) => el && el.getClientRects().length ? el.getBoundingClientRect() : null;
      const h1 = box(document.querySelector('main h1'));
      const line = box(document.querySelector('main .move-line'));
      return { h1: h1 && { top: Math.round(h1.top), bottom: Math.round(h1.bottom) }, line: line && { top: Math.round(line.top), bottom: Math.round(line.bottom) }, fold: innerHeight };
    });
    const problems = [];
    if (!r.h1) problems.push('no h1');
    else if (r.h1.top >= r.fold) problems.push(`the h1 starts at ${r.h1.top} px, below the fold at ${r.fold}`);
    if (r.line && r.line.bottom > r.fold) problems.push(`the move line runs ${r.line.top} to ${r.line.bottom} px, past the fold at ${r.fold}`);
    n++;
    if (problems.length) { bad++; console.log(`FAIL ${p} @${width}x${height}: ${problems.join('; ')}`); }
  }
  await ctx.close();
}
await browser.close();
console.log(bad ? `check-first-screen: ${bad} problem(s) in ${n} page views` : `check-first-screen: ${n} page views pass. On every page at ${SIZES.map((s) => s.join('x')).join(', ')}, the h1 starts on the first screen and the move line is wholly above the fold.`);
process.exit(bad ? 1 : 0);
