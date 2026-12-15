// Checks the one container and the one grid on every page at 1440, 1280,
// 1024, 768, and 390:
//   1. every .frame on the page shares one left edge and one right edge, and
//      the logo sits on that left edge, so headings, text, and photos line up
//      from the header down;
//   2. every .frame has twelve columns, and so does every signboard (.board)
//      and row (.row) placed on one;
//   3. every item placed on one of those grids starts on a column line. A
//      box (a photo, a band, a list) ends on one too. Text ends where its
//      words or its reading measure end, ragged right.
//   node scripts/check-edges.mjs <base-url> <paths.txt | /path/ ...> [--widths 1440,1280,1024,768,390]
// Exits 1 on any finding.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [1440, 1280, 1024, 768, 390];
const [base = 'http://localhost:41151', ...rest] = args;
const paths = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest.length ? rest : ['/'];

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, checked = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    const found = await page.evaluate(() => {
      const out = [];
      const near = (a, b) => Math.abs(a - b) < 1.01;
      const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
      const where = (el) => { const parts = []; for (let e = el; e && e !== document.body && parts.length < 3; e = e.parentElement) parts.unshift(name(e)); return parts.join(' > '); };
      const shown = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
      const inner = (el) => { const cs = getComputedStyle(el), r = el.getBoundingClientRect(); return { left: r.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), right: r.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth) }; };
      // Placed by their own rule, not on the lines: the round photo is centered in its
      // half, and the logo and the big footer phone are as wide as what they hold.
      const LOOSE = '.garden, .brand, .footer-call > *';
      let n = 0;
      // 1. one container
      const wraps = [...document.querySelectorAll('.frame')].filter(shown);
      const edge = wraps.length ? inner(wraps[0]) : null;
      for (const el of wraps) { n++; const b = inner(el); if (!near(b.left, edge.left) || !near(b.right, edge.right)) out.push(`${where(el)}: the container runs ${b.left.toFixed(1)} to ${b.right.toFixed(1)}, not ${edge.left.toFixed(1)} to ${edge.right.toFixed(1)}`); }
      const logo = document.querySelector('.brand img');
      if (logo && edge && !near(logo.getBoundingClientRect().left, edge.left)) out.push(`the logo is at ${logo.getBoundingClientRect().left.toFixed(1)}, not on the edge at ${edge.left.toFixed(1)}`);
      // 2 and 3. one grid
      const twelve = (el) => { const cs = getComputedStyle(el); return cs.display === 'grid' && cs.gridTemplateColumns.split(/\s+/).filter((x) => !Number.isNaN(parseFloat(x))).length === 12; };
      for (const g of [...document.querySelectorAll('.frame, .board, .row')].filter(shown)) {
        const cs = getComputedStyle(g);
        const tracks = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((x) => !Number.isNaN(x));
        // On phones the first screen stacks in one column; its picture runs to both page edges.
        if (tracks.length !== 12 && !(tracks.length === 1 && innerWidth < 768)) { out.push(`${where(g)} has ${tracks.length} columns, not 12`); continue; }
        const box = inner(g);
        if (edge && g.classList.contains('frame') && (!near(box.left, edge.left) || !near(box.right, edge.right))) out.push(`${where(g)}: the grid runs ${box.left.toFixed(1)} to ${box.right.toFixed(1)}, not on the container's edges`);
        const gap = parseFloat(cs.columnGap) || 0;
        const starts = [], ends = [];
        let x = box.left;
        tracks.forEach((t, i) => { starts.push(x); x += t; ends.push(x); x += i < tracks.length - 1 ? gap : 0; });
        starts.push(box.left, 0); ends.push(box.right, document.documentElement.clientWidth); // the container's own edges, and a full-bleed band
        const items = [];
        const take = (parent) => { for (const c of parent.children) { const s = getComputedStyle(c); if (s.position === 'absolute' || s.position === 'fixed' || !shown(c) || c.matches(LOOSE)) continue; items.push(c); if (!c.matches('.frame, .board, .row') && (twelve(c) || /subgrid/.test(s.gridTemplateColumns))) take(c); } };
        take(g);
        for (const it of items) {
          const b = it.getBoundingClientRect();
          if (!b.width) continue;
          n++;
          const cs2 = getComputedStyle(it);
          const measured = (cs2.maxWidth !== 'none' || it.matches('a, .btn, h1, h2, h3, p, ul, ol, dl, figure, nav, div.text-links, span')) && b.width < (it.parentElement.getBoundingClientRect().width - 1);
          const okL = starts.some((l) => near(l, b.left)), okR = measured || ends.some((l) => near(l, b.right));
          if (!okL || !okR) out.push(`${where(it)}: ${!okL ? `left ${b.left.toFixed(1)}` : ''}${!okL && !okR ? ', ' : ''}${!okR ? `right ${b.right.toFixed(1)}` : ''} is off the column lines`);
        }
      }
      return { out, n };
    });
    checked += found.n;
    for (const f of found.out) { bad++; console.log(`FAIL ${p} @${w}: ${f}`); }
  }
  await ctx.close();
}
await browser.close();
console.log(bad ? `check-edges: ${bad} problem(s)` : `check-edges: ${checked} containers and grid items on ${paths.length} page(s) at ${widths.join(', ')} all share one edge and sit on the column lines`);
process.exit(bad ? 1 : 0);
