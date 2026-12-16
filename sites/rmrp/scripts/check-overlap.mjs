// No drawing covers anything a visitor reads or presses. The valley, the sun,
// the stems, and the harvest crew are hidden from screen readers and take no
// clicks, so axe, check-focus, and check-overflow cannot see one that has
// slipped over the page (it happened on the 404 page: docs/design-review.md, D2).
// On every page, and on the 404 page, at 1440, 1280, 1024, 768, 390, and 320,
// this compares the box of each drawing with every line of text, link, button,
// and signboard, with motion reduced, so each drawing stands at its full size.
//   node scripts/check-overlap.mjs <base-url> <paths.txt | /path/ ...> [--widths 1440,390]
// Exits 1 on any finding.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [1440, 1280, 1024, 768, 390, 320];
const [base = 'http://localhost:41151', ...rest] = args;
const listed = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest.length ? rest : ['/'];
const MISSING = '/a-page-that-is-not-here';
const paths = [...new Set([...listed, MISSING])];

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, drawings = 0, pages = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    pages++;
    const r = await page.evaluate(() => {
      const out = [];
      const art = [...document.querySelectorAll('.land, .sun, .sprig, .pickup')].filter((e) => e.getClientRects().length);
      // Cut each drawing to what its clipping parents let show.
      const shown = (el) => {
        let { left, top, right, bottom } = el.getBoundingClientRect();
        for (let e = el.parentElement; e && e !== document.documentElement; e = e.parentElement) {
          if (getComputedStyle(e).overflowY === 'visible' || getComputedStyle(e).position === 'static') continue;
          const b = e.getBoundingClientRect();
          left = Math.max(left, b.left); top = Math.max(top, b.top); right = Math.min(right, b.right); bottom = Math.min(bottom, b.bottom);
        }
        return { left, top, right, bottom };
      };
      const content = [];
      for (const el of document.querySelectorAll('.board, .btn, .photo-frame, .site-footer, .site-header')) if (el.getClientRects().length) content.push([el.className, el.getBoundingClientRect()]);
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const t = walk.currentNode;
        if (!t.data.trim() || t.parentElement.closest('script, .skip, .visually-hidden, [hidden], details:not([open]) > :not(summary)')) continue;
        const range = document.createRange(); range.selectNodeContents(t);
        for (const b of range.getClientRects()) content.push([`"${t.data.trim().slice(0, 40)}"`, b]);
      }
      for (const el of art) {
        const a = shown(el);
        if (a.right <= a.left || a.bottom <= a.top) { out.push(`.${el.classList[0]} does not show at all`); continue; }
        const hits = content.filter(([, b]) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1).map(([n]) => n);
        if (hits.length) out.push(`.${el.classList[0] ?? el.className.baseVal} covers ${[...new Set(hits)].slice(0, 4).join(', ')}${hits.length > 4 ? ` and ${hits.length - 4} more` : ''}`);
      }
      return { n: art.length, out };
    });
    drawings += r.n;
    if (!r.n) { bad++; console.log(`FAIL ${p} @${w}: no drawing found. Every page has one.`); }
    for (const m of r.out) { bad++; console.log(`FAIL ${p} @${w}: ${m}`); }
  }
  await ctx.close();
}
await browser.close();
console.log(bad ? `check-overlap: ${bad} problem(s)` : `check-overlap: ${drawings} drawings on ${pages} page views (the 404 page included) cover no text, link, photo, or signboard`);
process.exit(bad ? 1 : 0);
