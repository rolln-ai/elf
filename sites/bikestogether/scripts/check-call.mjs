// Donate and Get or fix a bike are always one tap away (docs/build-task.md):
// the header is sticky at every width and holds both, beside the logo and,
// below 1024 px, Menu. On every page, and on the 404 page, this scrolls from
// the top to the bottom in steps and, at every stop:
//   1. finds Get or fix a bike (to /#get-or-fix) and Donate (to Colorado
//      Gives) in the header, each on screen, at least 44 by 48 px, and not
//      under anything;
//   2. checks, on the first screen, that the sticky header covers none of the
//      home page's headline or the first line of another page's title.
// At the last stop, nothing fixed covers the last words of the page.
// Then, at each size, Get or fix a bike is pressed: it must open the home
// page's Get or fix a bike section under the header, with the phone number
// (a tel: link, at least 44 by 48 px) on screen, so the shop's phone is one
// tap from it.
// Sizes: 320 by 568, 390 by 844, 768 by 1024, 1024 by 768, 1280 by 720,
// 1440 by 900, 1920 by 1080, and 200% zoom at 1280 by 720 (640 by 360 CSS
// pixels at twice the density).
//   node scripts/check-call.mjs [base-url] [paths.txt | /path/ ...] [--sizes 1280x720,390x844]
// Exits 1 if any stop fails.
import { input, launch, MISSING } from './lib/browser.mjs';
import { readFileSync } from 'node:fs';
const args = process.argv.slice(2);
const si = args.indexOf('--sizes');
const SIZES = (si >= 0 ? args.splice(si, 2)[1] : '320x568,390x844,768x1024,1024x768,1280x720,1440x900,1920x1080,640x360@2')
  .split(',').map((s) => { const [wh, z] = s.split('@'); const [w, h] = wh.split('x').map(Number); return { w, h, scale: Number(z || 1) }; });
process.argv.splice(2, process.argv.length, ...args);
const run = input([]);
run.paths = [...new Set([...run.paths, MISSING])];
const SITE = JSON.parse(readFileSync('src/content/settings/site.json', 'utf8'));
const TEL = `tel:+1${SITE.phone.replace(/\D/g, '')}`;
const want = {
  'Get or fix a bike': 'header.top .top__actions a[href="/#get-or-fix"]',
  'Donate': `header.top .top__actions a.btn--donate[href="${SITE.links.donate}"]`,
};
let stops = 0, bad = 0;
const browser = await launch();
for (const { w, h, scale } of SIZES) {
  const queue = [...run.paths];
  await Promise.all(Array.from({ length: 4 }, async () => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (let p; (p = queue.shift());) {
      await page.goto(run.base + p, { waitUntil: 'load' });
      const r = await page.evaluate(async (want) => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const at = [...new Set([0, 30, 60, 120, 3000, ...Array.from({ length: Math.ceil(max / 700) + 1 }, (_, i) => i * 700), max].map((y) => Math.max(0, Math.min(y, max))))];
        const without = {}, covered = [];
        // The first screen's words: the home page's headline, every line of it,
        // or the first line of a page's title (a long title on a small phone runs on below the fold).
        const firsts = [...document.querySelectorAll('main h1')].filter((e) => e.getClientRects().length);
        const linesOf = (f) => { const all = [...f.getClientRects()]; if (f.closest('.hero')) return all; const r = document.createRange(); r.selectNodeContents(f); const first = [...r.getClientRects()].filter((b) => b.width > 1)[0]; return first ? [first] : []; };
        // Everything that stays put while the page scrolls.
        const pinned = () => [...document.querySelectorAll('body *')].filter((e) => { const c = getComputedStyle(e); return (c.position === 'fixed' || c.position === 'sticky') && c.display !== 'none' && c.visibility !== 'hidden' && e.getClientRects().length && !e.classList.contains('skip'); });
        const hit = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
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
          // On the first screen, no pinned bar covers its words. (Further down, the page passes under the header on purpose.)
          const bars = pinned().map((e) => ({ e, b: e.getBoundingClientRect() }));
          if (y === 0) for (const f of firsts) {
            for (const line of linesOf(f)) {
              if (line.bottom <= 0 || line.top >= innerHeight) continue;
              // A bar along the bottom (the dock) covers a line only if the line starts above it; one
              // wholly below its top edge is simply further down the page, to be scrolled to.
              for (const { e, b } of bars) if (!e.contains(f) && !f.contains(e) && hit(line, b) && !(b.bottom >= innerHeight - 1 && line.top >= b.top - 1)) covered.push(`${e.className || e.tagName} covers "${f.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)}" at ${Math.round(y)} px`);
            }
          }
          if (y === at.at(-1)) {
            // Photos further down load as the page scrolls, so the real end may have moved.
            scrollTo(0, document.documentElement.scrollHeight);
            await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
            bars.splice(0, bars.length, ...pinned().map((e) => ({ e, b: e.getBoundingClientRect() })));
            // At the end of the page, the last words in <main> and the footer's last line are clear of every bar.
            const last = [...document.querySelectorAll('main p, main li, main h2, main a, footer p, footer a')].filter((e) => e.getClientRects().length && !e.closest('[hidden], .sr')).slice(-3);
            for (const f of last) { const r = f.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= innerHeight) continue; for (const { e, b } of bars) if (!e.contains(f) && hit(r, b)) covered.push(`${e.className || e.tagName} covers "${f.textContent.trim().slice(0, 40)}" at the end of the page`); }
          }
        }
        return { n: at.length, without, covered: [...new Set(covered)] };
      }, want);
      stops += r.n;
      const out = [...Object.entries(r.without).map(([what, at]) => `no ${what} on screen at ${at.join(', ')} px`), ...r.covered];
      for (const m of out) { bad++; console.log(`FAIL ${p} @${w}x${h}${scale > 1 ? ` at ${scale * 100}%` : ''}: ${m}`); }
    }
    await ctx.close();
  }));
}
// Get or fix a bike, pressed: its section opens under the header, with the phone number on screen.
let taps = 0;
for (const { w, h, scale } of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${run.base}/services`, { waitUntil: 'load' });
  await page.locator('header.top .top__actions a[href="/#get-or-fix"]').click();
  await page.waitForURL(/\/#get-or-fix$/);
  await page.waitForTimeout(200);
  const r = await page.evaluate((TEL) => {
    const el = document.getElementById('get-or-fix'); if (!el) return 'the section is missing';
    const head = document.querySelector('header.top').getBoundingClientRect();
    const b = el.getBoundingClientRect();
    if (b.top < head.bottom - 2 || b.top > innerHeight / 2) return `the section starts at ${Math.round(b.top)} px, not just under the header (${Math.round(head.bottom)} px)`;
    const call = [...el.querySelectorAll(`a[href="${TEL}"]`)].find((a) => { const c = a.getBoundingClientRect(); const hit = document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2); return c.top >= head.bottom - 1 && c.bottom <= innerHeight && c.width >= 44 && c.height >= 48 && hit && a.contains(hit); });
    return call ? '' : 'the phone number is not on screen, big enough to press, and clear';
  }, TEL);
  taps++;
  if (r) { bad++; console.log(`FAIL Get or fix a bike @${w}x${h}${scale > 1 ? ` at ${scale * 100}%` : ''}: ${r}`); }
  await ctx.close();
}
await browser.close();
const sizes = SIZES.map(({ w, h, scale }) => `${w} by ${h}${scale > 1 ? ` at ${scale * 100}%` : ''}`).join(', ');
console.log(bad ? `check-call: ${bad} problem(s)` : `check-call: Get or fix a bike and Donate are on screen and can be pressed at all ${stops} scroll stops on ${run.paths.length} pages at ${sizes}; the header covers no first-screen headline or page title, and nothing covers the last words of a page; and Get or fix a bike, pressed at all ${taps} sizes, opens its section under the header with the phone number on screen, one tap away`);
process.exit(bad ? 1 : 0);
