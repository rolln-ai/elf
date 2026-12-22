// Checks the one grid on every page at 1440, 1280, 1024, 768, and 390:
//   1. every .grid has the same twelve columns (the concept's grid, at most
//      --max, 1,360 px, of content) between the same two edges, with a margin
//      track on each side for photos that run to the screen's edge, so
//      headings, text, and photos line up from the header down;
//   2. everything placed on a grid starts on a column line (or the screen's
//      left edge, for a photo set to it), or ends on one if it is set to the right;
//   3. the header's logo starts on the page's first column line. Below 441 px
//      the header row is tighter than the page (16 px from the edge), so the
//      logo, Get or fix a bike, Donate, and Menu fit on one line; there the
//      logo starts 16 px in.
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
      if (!g.getClientRects().length) continue;
      const cs = getComputedStyle(g), box = g.getBoundingClientRect();
      const all = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((x) => !Number.isNaN(x));
      if (all.length !== 14) { out.push(`${name(g)} has ${all.length} tracks, not twelve columns and two margins`); continue; }
      const tracks = all.slice(1, 13);
      const starts = [], ends = [];
      const gap = parseFloat(cs.columnGap) || 0;
      let x = box.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth) + all[0] + gap;
      for (const t of tracks) { starts.push(x); x += t; ends.push(x); x += gap; }
      if (ends[11] - starts[0] > 1361) out.push(`${name(g)}: its columns span ${Math.round(ends[11] - starts[0])} px, over 1,360 (--max)`);
      // A photo set to the screen's edge starts or ends there.
      starts.push(box.left); ends.push(box.right);
      if (!first) first = starts;
      n++;
      if (!starts.slice(0, 12).every((s, i) => near(s, first[i]))) out.push(`${name(g)}: its columns are not the page's columns`);
      for (const it of g.children) {
        const c = getComputedStyle(it);
        if (c.position === 'absolute' || c.position === 'fixed' || !it.getClientRects().length) continue;
        const b = it.getBoundingClientRect();
        const left = b.left - parseFloat(c.marginLeft), right = b.right + parseFloat(c.marginRight);
        n++;
        if (c.justifySelf === 'end' ? !ends.some((e) => near(e, right)) : !starts.some((s) => near(s, left))) out.push(`${name(g)} > ${name(it)}: ${c.justifySelf === 'end' ? `right ${right.toFixed(1)}` : `left ${left.toFixed(1)}`} is off the column lines`);
      }
    }
    const logo = document.querySelector('header .top__logo').getBoundingClientRect();
    n++;
    if (first && !near(logo.left, innerWidth < 441 ? 16 : first[0])) out.push(`the logo starts at ${logo.left.toFixed(1)}, off the page edge`);
    return { out, n };
  });
  checked += n;
  return out;
});
console.log(bad ? `check-edges: ${bad} problem(s)` : `check-edges: ${checked} grids and items on ${run.paths.length} page(s) at ${run.widths.join(', ')} share the same edges and sit on the column lines`);
process.exit(bad ? 1 : 0);
