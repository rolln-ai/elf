// Checks the one grid on every page at 1440, 1280, 1024, 768, 390, and 320:
//   1. every .wrap (the one container, twelve columns) starts its columns at
//      the same x, and the logo sits on that edge, so headings, text, and
//      photos share one left edge from the header down;
//   2. every item placed on a .wrap, or on a subgrid inside one, starts on a
//      column line, and ends on one (or on the page edge, for a full-bleed
//      band), so nothing sits a few pixels off the columns. Text given a
//      reading measure (a max-width in ch or em: headings, running text, the
//      preview note) keeps its left edge on the line and ends where its
//      measure ends, ragged right.
//   node scripts/check-edges.mjs <base-url> <paths.txt | /path/ ...> [--widths 1440,1280,1024,768,390]
// Exits 1 on any finding.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [1440, 1280, 1024, 768, 390, 320];
const [base = 'http://localhost:41130', ...rest] = args;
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
      const grids = [...document.querySelectorAll('.wrap')].filter((g) => shown(g) && !g.closest('details.menu:not([open])') && !g.parentElement.closest('.wrap'));
      const starts = new Set();
      let n = 0;
      for (const g of grids) {
        const cs = getComputedStyle(g);
        const tracks = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((x) => !Number.isNaN(x));
        const gap = parseFloat(cs.columnGap) || 0;
        const r = g.getBoundingClientRect();
        let x = r.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
        const lineStarts = [], lineEnds = [];
        tracks.forEach((t, i) => { lineStarts.push(x); x += t; lineEnds.push(x); x += i < tracks.length - 1 ? gap : 0; });
        if (tracks.length !== 12) { out.push(`${where(g)} has ${tracks.length} columns, not 12`); continue; }
        const contentStart = lineStarts[0];
        starts.add(Math.round(contentStart));
        lineStarts.push(r.left); lineEnds.push(r.right);
        // the grid's items, and the items of any subgrid inside it
        const items = [];
        const take = (parent) => { for (const c of parent.children) { const s = getComputedStyle(c); if (s.position === 'absolute' || s.position === 'fixed' || !shown(c)) continue; items.push(c); if (s.display.includes('grid') && /subgrid/.test(c.style.gridTemplateColumns || s.gridTemplateColumns) ) take(c); } };
        take(g);
        for (const it of items) {
          if (it.closest('details.menu:not([open])')) continue;
          const b = it.getBoundingClientRect();
          if (!b.width) continue;
          n++;
          const measured = getComputedStyle(it).maxWidth !== 'none' && b.width < (it.parentElement.getBoundingClientRect().width - 1);
          const okL = lineStarts.some((l) => near(l, b.left)), okR = measured || lineEnds.some((l) => near(l, b.right));
          if (!okL || !okR) out.push(`${where(it)}: ${!okL ? `left ${b.left.toFixed(1)}` : ''}${!okL && !okR ? ', ' : ''}${!okR ? `right ${b.right.toFixed(1)}` : ''} is off the column lines`);
        }
      }
      // Lists inside a row's words (names, links, numbers) start on the words' own edge.
      for (const list of document.querySelectorAll('.sec-body > ul, .sec-body > ol')) {
        if (!shown(list) || list.closest('details.menu:not([open])')) continue;
        const body = list.parentElement.getBoundingClientRect(), b = list.getBoundingClientRect();
        const indented = getComputedStyle(list).listStyleType !== 'none';
        n++;
        if (!indented && !near(b.left, body.left)) out.push(`${where(list)}: starts at ${b.left.toFixed(1)}, not on the row's edge at ${body.left.toFixed(1)}`);
        const items = [...list.children].filter(shown);
        if (getComputedStyle(list).display.includes('grid') && items.length > 1) {
          const tops = new Map();
          for (const li of items) { const r = li.getBoundingClientRect(); const row = [...tops.keys()].find((t) => Math.abs(t - r.top) < 12); if (row === undefined) tops.set(r.top, [li]); else tops.get(row).push(li); }
          for (const [, lis] of tops) { const ts = lis.map((li) => li.getBoundingClientRect().top); if (Math.max(...ts) - Math.min(...ts) > 1.01) out.push(`${where(list)}: names in one line of the list sit ${(Math.max(...ts) - Math.min(...ts)).toFixed(1)}px apart`); }
        }
      }
      if (starts.size > 1) out.push(`the grids start their columns at ${[...starts].join(', ')}, not one edge`);
      const logo = document.querySelector('.brand img');
      if (logo && starts.size && !near(logo.getBoundingClientRect().left, [...starts][0])) out.push(`the logo is at ${logo.getBoundingClientRect().left.toFixed(1)}, not on the edge at ${[...starts][0]}`);
      return { out, n };
    });
    checked += found.n;
    for (const f of found.out) { bad++; console.log(`FAIL ${p} @${w}: ${f}`); }
  }
  await ctx.close();
}
await browser.close();
console.log(bad ? `check-edges: ${bad} problem(s)` : `check-edges: ${checked} grid items on ${paths.length} page(s) at ${widths.join(', ')} all sit on the column lines, one edge per page`);
process.exit(bad ? 1 : 0);
