// Words that read as words, and lists that read as lists. On every page:
//   1. A link inside a sentence (a p, li, or dd with other words in it) is set
//      inline, so it never pushes its lines apart (design review D6).
//   2. A link with an arrow keeps the arrow beside its last word, never alone on
//      a line or at the far edge (D6).
//   3. No heading sits inside a list in written copy, and every item in a
//      column sits below its heading.
//   4. No row of three or more equal columns that each hold a heading and
//      words: the card row the concept never had (design review D7 and D9).
//      A column with a photo (a person on About Us) is a portrait, not a card,
//      and a nav of link lists is a site map.
//   A link set on its own line as a title (.link-title on Resources and Media
//   and Press) is a target, not a word in a sentence.
//   node scripts/check-lines.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([1440, 1024, 768, 600, 390]);
run.paths = [...new Set([...run.paths, MISSING])];
let links = 0, arrows = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const r = await page.evaluate(() => {
    const out = [];
    let links = 0, arrows = 0;
    const words = (el) => el.textContent.replace(/\s+/g, ' ').trim();
    for (const a of document.querySelectorAll('main a, footer a')) {
      if (!a.getClientRects().length || a.closest('.sr, [hidden]')) continue;
      const block = a.closest('p, li, dd');
      // A link on a line of its own after a lead-in (a.line, "Direct: 719-741-2790") is a target, not a word.
      // A post's dateline and an index row are rows of separate items, not sentences.
      // A sentence's only action set on its own line after it (.own, design review D18) is a target too.
      // A button (.btn) or a link set on its own as a target (.link) is not a word, and a block of
      // links with no other words in it (a row of actions, a footer list) is not a sentence.
      const rest = block && [...block.childNodes].map((n) => (n.nodeType === 3 ? n.data : n.matches?.('a, br') ? '' : n.textContent)).join('').replace(/[\s.,;:·|]+/g, '');
      if (block && rest && !a.matches('.btn, .link, .link-title') && !a.parentElement.matches('h2, h3, h4, .own') && !a.closest('.kicker, .actions') && words(block) !== words(a) && !a.querySelector('svg')) {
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
    // In written copy (Markdown), a heading inside a list is a slip in the source. The
    // templates' card lists (posts, gift levels, stops, steps, places) head each item on purpose.
    for (const h of document.querySelectorAll('main :is(.prose, .reading, .content, .faq) :is(ul, ol) :is(h1, h2, h3, h4, h5, h6)')) out.push(`the heading "${words(h)}" sits inside a list`);
    // A column of names never starts above the heading it belongs to.
    for (const list of document.querySelectorAll('main :is(ul, ol)')) {
      const h = list.previousElementSibling;
      if (!h || !/^H[1-6]$/.test(h.tagName) || !list.getClientRects().length) continue;
      const hr = h.getBoundingClientRect(), hb = hr.bottom;
      // A heading set beside its column (the blog's years) heads it from the side.
      if (list.getBoundingClientRect().left >= hr.right - 2) continue;
      for (const li of list.children) if (li.getClientRects().length && li.getBoundingClientRect().top < hb - 1) { out.push(`"${words(li)}" sits above its heading "${words(h)}"`); break; }
    }
    // Equal columns of cards: three or more side by side, the same width, each a heading and words.
    const cardRows = (root) => {
      const found = [];
      for (const box of root.querySelectorAll('*')) {
        // A nav of link lists (the 404 page's every page) is a site map, not cards.
        const kids = [...box.children].filter((k) => k.getClientRects().length && !k.closest('table, .sr, [hidden], nav'));
        if (kids.length < 3) continue;
        const rows = new Map();
        for (const k of kids) { const b = k.getBoundingClientRect(); const key = Math.round(b.top / 4); rows.set(key, [...(rows.get(key) ?? []), { k, w: b.width }]); }
        for (const row of rows.values()) {
          if (row.length < 3) continue;
          const cards = row.filter(({ k }) => k.querySelector('h2, h3, h4') && [...k.querySelectorAll('p, li, dd')].some((t) => words(t).length > 20) && !k.querySelector('img, .initials'));
          if (cards.length < 3 || Math.max(...cards.map((c) => c.w)) - Math.min(...cards.map((c) => c.w)) > 2) continue;
          found.push(`${cards.length} equal columns of a heading and words side by side, starting "${words(cards[0].k).slice(0, 40)}"`);
          break;
        }
      }
      return found;
    };
    out.push(...cardRows(document.querySelector('main')));
    // Self-test on the home page: a row of three equal cards must be caught.
    if (location.pathname === '/') {
      const t = document.createElement('div');
      t.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:20px;width:900px';
      t.innerHTML = '<div><h3>One</h3><p>Words that run long enough to count.</p></div>'.repeat(3);
      document.querySelector('main').append(t);
      if (!cardRows(t.parentElement).length) out.push('the self-test row of three equal cards was not caught');
      t.remove();
    }
    return { out, links, arrows };
  });
  links += r.links; arrows += r.arrows;
  return r.out;
});
console.log(`check-lines: ${links} links inside sentences, ${arrows} arrow links, no row of three or more equal card columns (the self-test row was caught), ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
