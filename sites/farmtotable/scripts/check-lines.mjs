// Words that read as words, and lists that read as Greccio's lists. On every page:
//   1. A link inside a sentence (a p, li, or dd with other words in it) is set
//      inline, so it never pushes its lines apart (design review D6).
//   2. A link with an arrow keeps the arrow beside its last word, never alone on
//      a line or at the far edge (D6).
//   3. No heading sits inside a list, and no list item runs past a heading.
//      On Ways to Give, each donor level's names are exactly Greccio's names for
//      that level, in Greccio's order, in a list of its own under that level's
//      heading, and every name in a column sits below its heading (design review D1).
//   node scripts/check-lines.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import fs from 'node:fs';
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([1440, 1024, 768, 600, 390]);
run.paths = [...new Set([...run.paths, MISSING])];
// Greccio's donor levels, from the crawl: each level's line, then its names.
const LEVELS = ['$10,000+', '$5,000-$9,999', '$1,000-$4,999', '$500-$999'];
const crawl = fs.readFileSync('docs/crawl/ways-to-give.md', 'utf8').split('\n').map((l) => l.replace(/^#+\s*/, '').trim()).filter(Boolean);
const donors = Object.fromEntries(LEVELS.map((lv, i) => {
  const from = crawl.indexOf(lv) + 1, to = i + 1 < LEVELS.length ? crawl.indexOf(LEVELS[i + 1]) : crawl.findIndex((l, j) => j >= from && l.startsWith('[Up'));
  if (from < 1 || to < from) throw new Error(`check-lines: the crawl of Ways to Give has no level ${lv}`);
  return [lv, crawl.slice(from, to)];
}));
let links = 0, arrows = 0, levels = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page, path) => {
  const r = await page.evaluate(() => {
    const out = [];
    let links = 0, arrows = 0;
    const words = (el) => el.textContent.replace(/\s+/g, ' ').trim();
    for (const a of document.querySelectorAll('main a, footer a')) {
      if (!a.getClientRects().length || a.closest('.sr, [hidden]')) continue;
      const block = a.closest('p, li, dd');
      // A link on a line of its own after a lead-in (a.line, "Direct: 719-741-2790") is a target, not a word.
      if (block && !a.matches('.button, .line') && words(block) !== words(a) && !a.querySelector('svg')) {
        links++;
        const d = getComputedStyle(a).display;
        if (d !== 'inline') out.push(`"${words(a).slice(0, 40)}" sits in a sentence but is display: ${d}`);
      }
      const svg = a.querySelector(':scope > svg:last-child, :scope > .nb > svg');
      if (svg && !a.classList.contains('button') && words(a)) {
        arrows++;
        const range = document.createRange();
        const texts = [...a.childNodes].flatMap((n) => (n.nodeType === 3 ? [n] : n.matches?.('.nb, span:not(.sr)') ? [...n.childNodes].filter((m) => m.nodeType === 3) : [])).filter((n) => n.data.trim());
        const last = texts.at(-1);
        // Only an arrow after the words: an icon before them (an envelope, a phone) is not one.
        if (!last || !(last.compareDocumentPosition(svg) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        range.setStart(last, Math.max(0, last.data.trimEnd().length - 1)); range.setEnd(last, last.data.trimEnd().length);
        const t = range.getBoundingClientRect(), s = svg.getBoundingClientRect();
        if (Math.abs((s.top + s.bottom) / 2 - (t.top + t.bottom) / 2) > t.height / 2 || s.left - t.right > 24 || s.left < t.right - 2) out.push(`the arrow of "${words(a).slice(0, 40)}" is not beside its last word`);
      }
    }
    for (const h of document.querySelectorAll('main :is(ul, ol) :is(h1, h2, h3, h4, h5, h6)')) out.push(`the heading "${words(h)}" sits inside a list`);
    // A column of names never starts above the heading it belongs to.
    for (const list of document.querySelectorAll('main :is(ul, ol)')) {
      const h = list.previousElementSibling;
      if (!h || !/^H[1-6]$/.test(h.tagName) || !list.getClientRects().length) continue;
      const hb = h.getBoundingClientRect().bottom;
      for (const li of list.children) if (li.getBoundingClientRect().top < hb - 1) { out.push(`"${words(li)}" sits above its heading "${words(h)}"`); break; }
    }
    const levels = location.pathname === '/ways-to-give' ? [...document.querySelectorAll('main h4')].map((h) => {
      const list = h.nextElementSibling;
      return [words(h), list?.matches('ul, ol') ? [...list.children].map(words) : null];
    }) : [];
    return { out, links, arrows, levels };
  });
  links += r.links; arrows += r.arrows;
  if (path === '/ways-to-give') {
    const got = Object.fromEntries(r.levels);
    for (const lv of LEVELS) {
      levels++;
      if (!got[lv]) r.out.push(`the donor level ${lv} has no heading with its own list right under it`);
      else if (got[lv].join('|') !== donors[lv].join('|')) r.out.push(`the names under ${lv} are not Greccio's names for that level (expected ${donors[lv].length}, found ${got[lv].length}; first difference: "${got[lv].find((n, i) => n !== donors[lv][i]) ?? donors[lv][got[lv].length]}")`);
    }
  }
  return r.out;
});
console.log(`check-lines: ${links} links inside sentences, ${arrows} arrow links, ${levels} donor level checks, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
