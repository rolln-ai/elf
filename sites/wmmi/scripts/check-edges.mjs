// Checks the one grid on every page at 1440, 1280, 1024, 768, and 390:
//   1. every .grid (one per bay, inside its posts) has the same twelve columns
//      between the same two edges, so headings, text, and photos line up from
//      the first screen to the footer;
//   2. everything placed on a grid starts on a column line, or ends on one if it
//      is set to the right;
//   3. the header's logo starts on the page's first column line. Below 440 px
//      the header row is tighter than the page (12 px from the edge, 8 px below
//      360), so the logo, Donate, Museum Tickets, and Menu fit on one line.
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
      if (all.length !== 12) { out.push(`${name(g)} has ${all.length} tracks, not twelve columns`); continue; }
      const starts = [], ends = [];
      const gap = parseFloat(cs.columnGap) || 0;
      let x = box.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
      for (const t of all) { starts.push(x); x += t; ends.push(x); x += gap; }
      if (!near(ends[11], box.right - parseFloat(cs.paddingRight))) out.push(`${name(g)}: its columns do not fill it`);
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
    const logo = document.querySelector('header .brand').getBoundingClientRect();
    n++;
    const want = innerWidth < 360 ? 8 : innerWidth < 440 ? 12 : first?.[0];
    if (first && !near(logo.left, want)) out.push(`the logo starts at ${logo.left.toFixed(1)}, not ${want?.toFixed(1)}`);
    return { out, n };
  });
  checked += n;
  return out;
});
console.log(bad ? `check-edges: ${bad} problem(s)` : `check-edges: ${checked} grids and items on ${run.paths.length} page(s) at ${run.widths.join(', ')} share the same edges and sit on the column lines`);
process.exit(bad ? 1 : 0);
