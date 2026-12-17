// Checks the one grid on every page at 1440, 1280, 1024, 768, and 390:
//   1. every .grid has the same twelve columns between the same two edges, so
//      headings, text, and photos line up from the header down;
//   2. everything placed on a grid starts on a column line, or ends on one if
//      it is set to the right.
//   node scripts/check-edges.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import { each, input } from './lib/browser.mjs';
const run = input([1440, 1280, 1024, 768, 390]);
let checked = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const { out, n } = await page.evaluate(() => {
    const out = [];
    let n = 0, first = null;
    const near = (a, b) => Math.abs(a - b) < 1.01;
    const name = (el) => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '');
    for (const g of document.querySelectorAll('.grid')) {
      if (!g.getClientRects().length) continue; // the header's grid steps aside on phones
      const cs = getComputedStyle(g), box = g.getBoundingClientRect();
      const tracks = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((x) => !Number.isNaN(x));
      if (g.matches('.bar') && innerWidth <= 1000) { // the small header: its two edges only
        if (first && !near(tracks[0], first[1])) out.push('the header starts off the page edge');
        continue;
      }
      if (tracks.length !== 14) { out.push(`${name(g)} has ${tracks.length} tracks, not an edge, twelve columns, and an edge`); continue; }
      const starts = [], ends = [];
      let x = box.left;
      for (const t of tracks) { starts.push(x); x += t; ends.push(x); }
      if (!first) first = starts;
      n++;
      if (!starts.every((s, i) => near(s, first[i]))) out.push(`${name(g)}: its columns are not the page's columns`);
      for (const it of g.children) {
        const c = getComputedStyle(it);
        if (c.position === 'absolute' || c.position === 'fixed' || !it.getClientRects().length) continue;
        const b = it.getBoundingClientRect();
        const left = b.left - parseFloat(c.marginLeft), right = b.right + parseFloat(c.marginRight);
        n++;
        // The Volunteer link is centered over its column.
        if (c.justifySelf === 'center') continue;
        if (c.justifySelf === 'end' ? !ends.some((e) => near(e, right)) : !starts.some((s) => near(s, left))) out.push(`${name(g)} > ${name(it)}: ${c.justifySelf === 'end' ? `right ${right.toFixed(1)}` : `left ${left.toFixed(1)}`} is off the column lines`);
      }
    }
    return { out, n };
  });
  checked += n;
  return out;
});
console.log(bad ? `check-edges: ${bad} problem(s)` : `check-edges: ${checked} grids and items on ${run.paths.length} page(s) at ${run.widths.join(', ')} share the same edges and sit on the column lines`);
process.exit(bad ? 1 : 0);
