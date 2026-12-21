// The shelter phone and Get help are always one tap away (docs/build-task.md):
// the yellow dock is fixed to the bottom of every page. On every page, and on
// the 404 page, this scrolls from the top to the bottom in steps and looks for
// both in the dock, each on screen, at least 44 by 48 px, and not under
// anything; the call link must dial the shelter line, and Get help must reach
// the help section of /shelter/. Its widths are 390 by 844 (the build task's
// phone) and up, and it also runs at 320 and 768 to see the dock hold.
//   node scripts/check-call.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,768]
// Exits 1 if any stop is missing one.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([320, 390, 768, 1440]);
run.paths = [...new Set([...run.paths, MISSING])];
const want = { 'the shelter phone': '.dock a.number[href="tel:+19706993886"]', 'Get help': '.dock a.dock-help[href="/shelter/#get-help"]' };
let stops = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const r = await page.evaluate(async (want) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const at = [...new Set([0, 30, 60, 120, 3000, ...Array.from({ length: Math.ceil(max / 700) + 1 }, (_, i) => i * 700), max].map((y) => Math.min(y, max)))];
    const without = {};
    for (const y of at) {
      scrollTo(0, y);
      await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
      for (const [what, sel] of Object.entries(want)) {
        const ok = [...document.querySelectorAll(sel)].some((a) => {
          const b = a.getBoundingClientRect();
          if (b.width < 44 || b.height < 48 || b.top < 0 || b.bottom > innerHeight || b.left < 0 || b.right > innerWidth) return false;
          const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
          return hit && a.contains(hit);
        });
        if (!ok) (without[what] ??= []).push(Math.round(y));
      }
    }
    return { n: at.length, without };
  }, want);
  stops += r.n;
  return [...Object.entries(r.without).map(([what, at]) => `no ${what} on screen at ${at.join(', ')} px`)];
});
// Get help lands on its section.
{
  const { launch } = await import('./lib/browser.mjs');
  const browser = await launch();
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await page.goto(`${run.base}/shelter/#get-help`, { waitUntil: 'load' });
  const ok = await page.evaluate(() => { const el = document.getElementById('get-help'); if (!el) return false; const b = el.getBoundingClientRect(); return b.top >= -2 && b.top < innerHeight / 2 && !!el.querySelector('.emergency a[href="tel:+19706993886"]'); });
  await browser.close();
  if (!ok) { console.log('FAIL /shelter/#get-help: the help section is missing, or not at the top of the screen with the shelter number'); process.exit(1); }
}
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: the shelter phone and Get help are on screen and can be pressed at all ${stops} scroll stops on ${run.paths.length} pages at ${run.widths.join(', ')}, and Get help opens /shelter/ at its help section`);
process.exit(bad ? 1 : 0);
