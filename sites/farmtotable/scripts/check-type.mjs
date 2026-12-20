// Text a person can read, and numbers that stay whole. On every page:
//   1. no number, year, amount, date figure, or phone number in <main> is split
//      across two lines;
//   2. on a phone, no text is smaller than 17px, in the header, the page, or
//      the footer.
//   node scripts/check-type.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([1440, 1024, 768, 390, 320]);
run.paths = [...new Set([...run.paths, MISSING])];
let numbers = 0, texts = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const r = await page.evaluate(() => {
    const out = new Set();
    let numbers = 0, texts = 0;
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const t = walk.currentNode, el = t.parentElement;
      if (!t.data.trim() || el.closest('script, style, noscript, .sr, [hidden]') || !el.getClientRects().length) continue;
      const c = getComputedStyle(el);
      if (c.visibility === 'hidden') continue;
      texts++;
      if (innerWidth <= 480 && parseFloat(c.fontSize) < 16.99) out.add(`"${t.data.trim().slice(0, 40)}" is ${parseFloat(c.fontSize).toFixed(1)}px (${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? `.${el.className.split(' ')[0]}` : ''})`);
      if (!el.closest('main')) continue;
      // A web address written out as its link's words may break anywhere; it is not a number.
      if (/^\s*(https?:\/\/|www\.)\S+\s*$/.test(t.data) && el.closest('a')) continue;
      for (const m of t.data.matchAll(/[$#]?\d[\d,.:/-]*\d|\$\d/g)) {
        numbers++;
        const range = document.createRange();
        range.setStart(t, m.index); range.setEnd(t, m.index + m[0].length);
        const tops = new Set([...range.getClientRects()].filter((b) => b.width > 0.5).map((b) => Math.round(b.top)));
        if (tops.size > 1) out.add(`"${m[0]}" breaks across ${tops.size} lines in "${t.data.trim().slice(0, 40)}"`);
      }
    }
    return { out: [...out], numbers, texts };
  });
  numbers += r.numbers; texts += r.texts;
  return r.out;
});
console.log(bad ? `check-type: ${bad} problem(s)` : `check-type: ${numbers} numbers stay whole and no text is under 17px on a phone (${texts} pieces of text, ${run.paths.length} pages at ${run.widths.join(', ')})`);
process.exit(bad ? 1 : 0);
