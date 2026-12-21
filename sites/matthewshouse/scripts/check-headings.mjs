// A heading never stands alone in a narrow column over empty paper. On every
// page, for every heading in <main>:
//   1. its words start right under it (within 72px), or beside it; a page title
//      (.page-head) is a band of its own and is left out;
//   2. when they are beside it, no more than 340px of empty paper is left under
//      the heading before the words end (a page title beside its own photo is
//      a picture, not a column, and is left out), unless the heading stays on
//      screen beside them: this scrolls to the middle and the end of the words
//      and looks for it there, under the header and not covered;
//   3. each page has one h1 and no heading level is skipped;
//   4. no paragraph is wider than the build task's measure, 63ch of its own type
//      (in Atkinson Hyperlegible 63ch holds up to about 100 letters of ordinary
//      text: narrow letters fit more than the zero that sets a ch). A card in a
//      list is measured by its own paragraphs.
//   node scripts/check-headings.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import { each, input } from './lib/browser.mjs';
const run = input([1440, 1280, 1024, 768, 390, 320]);
let checked = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const { out, n } = await page.evaluate(async () => {
    const out = [], follow = [];
    const shown = (el) => el.getClientRects().length > 0 && !el.closest('.sr, figcaption');
    const heads = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].filter(shown);
    const h1 = document.querySelectorAll('h1').length;
    if (h1 !== 1) out.push(`${h1} h1 headings`);
    let level = 1;
    for (const h of document.querySelectorAll('h1, h2, h3, h4')) { const l = +h.tagName[1]; if (l > level + 1) out.push(`"${h.textContent.trim().slice(0, 40)}" skips from h${level} to h${l}`); level = l; }
    // every box of words, photos, and controls in <main>
    const boxes = [...document.querySelectorAll('main p, main li, main dt, main dd, main th, main td, main caption, main figure, main img, main h1, main h2, main h3, main h4, main .button, main a.row, main .more, main h2 + a, main h3 + a, main a.tel, main .routes > a')].filter(shown).map((el) => ({ el, b: el.getBoundingClientRect() }));
    for (const h of heads) {
      const r = h.getBoundingClientRect(), text = h.textContent.trim().replace(/\s+/g, ' ').slice(0, 44);
      const others = boxes.filter(({ el }) => el !== h && !h.contains(el) && !el.contains(h));
      const under = others.filter(({ b }) => b.top >= r.bottom - 6 && b.left < r.right && b.right > r.left).sort((a, b) => a.b.top - b.b.top)[0];
      const gap = under ? under.b.top - r.bottom : Infinity;
      if (gap <= (h.tagName === 'H1' ? 130 : 72)) continue; // a title keeps its own space under the h1
      if (h.closest('.page-head')) continue; // a page title is a band of its own, as in the concept: the words start on paper below it
      // beside: what shares the heading's section and starts on its line
      const group = h.closest('li, section, .grid') ?? document.querySelector('main');
      const side = others.filter(({ el, b }) => group.contains(el) && (b.left >= r.right - 2 || b.right <= r.left + 2) && b.top < r.bottom + 40);
      if (!side.length) { if (gap !== Infinity || h.tagName !== 'H1') out.push(`"${text}": nothing for ${gap === Infinity ? 'the rest of the page' : `${Math.round(gap)}px`} under it and nothing beside it`); continue; }
      const end = Math.min(under ? under.b.top : Infinity, Math.max(...others.filter(({ el }) => group.contains(el)).map(({ b }) => b.bottom)));
      if (end - r.bottom > 340 && !h.closest('.page-head')) follow.push({ h, from: r.top + scrollY, end: end + scrollY, says: `"${text}": ${Math.round(end - r.bottom)}px of empty paper under it` });
    }
    // a heading with a long run of words beside it goes down the page with them
    for (const { h, from, end, says } of follow) {
      for (const y of [(from + end) / 2 - innerHeight / 2, end - innerHeight * 0.75]) {
        if (y <= from) continue;
        scrollTo(0, y);
        await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
        const b = h.getBoundingClientRect(), hit = document.elementFromPoint(b.left + 4, b.top + 8);
        if (b.top < 0 || b.bottom > innerHeight || !hit || !(h.contains(hit) || hit.contains(h))) { out.push(`${says}, and it does not stay beside its words`); break; }
      }
      scrollTo(0, 0);
    }
    // the measure
    for (const p of document.querySelectorAll('main p, main li, footer p')) {
      if (!shown(p) || p.textContent.trim().length < 90 || p.querySelector('p, h2, h3, h4')) continue;
      const range = document.createRange(), walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      const lines = new Map();
      while (walk.nextNode()) {
        const t = walk.currentNode;
        if (t.parentElement.closest('.sr') || t.parentElement.closest('p, li') !== p) continue;
        for (let i = 0; i < t.length; i++) { range.setStart(t, i); range.setEnd(t, i + 1); const b = range.getClientRects()[0]; if (b) { const k = Math.round(b.bottom / 8); lines.set(k, (lines.get(k) ?? 0) + 1); } }
      }
      const most = Math.max(0, ...lines.values());
      // The measure is 63ch of the paragraph's own type: its widest line may be no wider.
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';
      probe.textContent = '0'.repeat(63);
      p.appendChild(probe);
      const measure = probe.getBoundingClientRect().width;
      probe.remove();
      let widest = 0;
      for (const r of [...p.getClientRects()]) widest = Math.max(widest, r.width);
      const cs = getComputedStyle(p);
      const inner = widest - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      // (63 zeros in the page's type run up to 3% narrower than CSS's 63ch, which takes the zero's advance before font features.)
      if (inner > measure * 1.03 + 1) out.push(`a line of ${most} characters, ${Math.round(inner)}px against a 63ch measure of ${Math.round(measure)}px: "${p.textContent.trim().slice(0, 40)}"`);
    }
    return { out: [...new Set(out)], n: heads.length };
  });
  checked += n;
  return out;
});
console.log(bad ? `check-headings: ${bad} problem(s)` : `check-headings: ${checked} headings on ${run.paths.length} page(s) at ${run.widths.join(', ')}: every one has its words right under it or beside it, one h1 a page, no skipped level, and no paragraph wider than 63ch`);
process.exit(bad ? 1 : 0);
