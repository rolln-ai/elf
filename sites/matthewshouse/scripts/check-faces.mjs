// Faces stay clear of text. No photo on this site carries words: every photo
// sits in its own box, and no line of text (and no button or link) may touch
// a photo's visible box, so no face can be under a word. At each width this
// checks every page, the 404 included, at the top and after a scroll (the
// sticky header, and the fixed phone dock, passing over a photo as the page
// scrolls are left out).
// A line's box may reach into a photo's edge by its ascent or descent (30% of its
// size) and no more. check-overlap.mjs measures the pixels behind each line besides.
//   node scripts/check-faces.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([1440, 1024, 768, 390]);
run.paths = [...new Set([...run.paths, MISSING])];
let photos = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const out = [];
  for (const y of [0, 700]) {
    const r = await page.evaluate(async (y) => {
      scrollTo(0, y);
      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      const header = document.querySelector('header')?.getBoundingClientRect();
      const boxes = [...document.querySelectorAll('main img, footer img')].map((i) => {
        let b = i.getBoundingClientRect();
        // The visible part: a frame that crops the photo clips it.
        for (let p = i.parentElement; p && p !== document.body; p = p.parentElement) {
          if (getComputedStyle(p).overflow !== 'visible') { const c = p.getBoundingClientRect(); b = { left: Math.max(b.left, c.left), top: Math.max(b.top, c.top), right: Math.min(b.right, c.right), bottom: Math.min(b.bottom, c.bottom) }; }
        }
        return { b, alt: i.alt };
      }).filter(({ b }) => b.right - b.left > 4 && b.bottom - b.top > 4);
      const hits = [];
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if (!n.data.trim() || n.parentElement.closest('header, .dock, .sr, .skip, [hidden], script, style')) continue;
        // A line's box runs past its letters by the font's ascent and descent; capitals set tight
        // (Anton at line-height .94) may reach a photo's edge by that much without a letter touching it.
        const slack = 0.3 * parseFloat(getComputedStyle(n.parentElement).fontSize);
        const range = document.createRange(); range.selectNodeContents(n);
        for (const t of range.getClientRects()) {
          if (t.width < 1 || t.bottom < 0 || t.top > innerHeight || (header && t.bottom <= header.bottom) || t.top >= (document.querySelector('.dock')?.getBoundingClientRect().top ?? innerHeight)) continue;
          for (const { b, alt } of boxes) if (t.left < b.right - 1 && t.right > b.left + 1 && Math.min(t.bottom, b.bottom) - Math.max(t.top, b.top) > slack) hits.push(`"${n.data.trim().slice(0, 40)}" touches the photo "${alt.slice(0, 50)}"`);
        }
      }
      return { hits, n: boxes.length };
    }, y);
    photos += r.n;
    out.push(...r.hits);
  }
  return [...new Set(out)];
});
console.log(bad ? `check-faces: ${bad} problem(s)` : `check-faces: ${run.paths.length} pages (the 404 included) at ${run.widths.join(', ')}: no text touches any of ${photos} photo views`);
process.exit(bad ? 1 : 0);
