// Faces stay clear of text, and the drawn pluses stay clear of both. No photo
// on this site carries words: every photo sits in its own box, and no line of
// text (and no button or link) may touch a photo's visible box, so no face can
// be under a word. Each drawn plus at a band joint (.joint) must touch no line
// of text, no button or link, and no face: a photo's faces are the boxes in
// its data-faces (fractions of the file, from src/lib/faces.json), placed as
// the photo is cropped on screen (object-fit: cover and its object-position).
// At each width this checks every page, the 404 included, at the top and after
// a scroll (the sticky header passing over a photo as the page scrolls is left
// out). A line's box may reach into a photo's edge by its ascent or descent
// (30% of its size) and no more. check-overlap.mjs measures the pixels behind
// each line besides.
//   node scripts/check-faces.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([1440, 1024, 768, 390]);
run.paths = [...new Set([...run.paths, MISSING])];
let photos = 0, joints = 0, faces = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  const out = [];
  for (const y of [0, 700, 'joints']) {
    const r = await page.evaluate(async (y) => {
      const frame = () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      // The joints are measured where each is drawn in full: scrolled to the middle of the screen.
      if (y === 'joints') {
        const out = [];
        let nf = 0;
        const plusBox = (j) => { const b = j.getBoundingClientRect(); return { left: b.left, top: b.top, right: b.right, bottom: b.bottom }; };
        const all = [...document.querySelectorAll('.joint')].filter((j) => j.getClientRects().length);
        for (const j of all) {
          j.scrollIntoView({ block: 'center' });
          await frame();
          const p = plusBox(j);
          const touch = (b) => p.left < b.right - 1 && p.right > b.left + 1 && p.top < b.bottom - 1 && p.bottom > b.top + 1;
          const where = j.dataset.joint;
          const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          for (let n = walk.nextNode(); n; n = walk.nextNode()) {
            if (!n.data.trim() || n.parentElement.closest('header, .sr, .skip, [hidden], script, style')) continue;
            const range = document.createRange(); range.selectNodeContents(n);
            for (const t of range.getClientRects()) if (t.width > 1 && touch(t)) out.push(`the plus at "${where}" touches the words "${n.data.trim().slice(0, 40)}"`);
          }
          for (const a of document.querySelectorAll('main a, main button, footer a')) for (const t of a.getClientRects()) if (t.width > 1 && touch(t)) out.push(`the plus at "${where}" touches the link "${a.textContent.trim().slice(0, 40)}"`);
          for (const i of document.querySelectorAll('main img[data-faces]')) {
            const r = i.getBoundingClientRect(), cs = getComputedStyle(i);
            const scale = cs.objectFit === 'cover' ? Math.max(r.width / i.naturalWidth, r.height / i.naturalHeight) : Math.min(r.width / i.naturalWidth, r.height / i.naturalHeight);
            const dw = i.naturalWidth * scale, dh = i.naturalHeight * scale;
            const [px, py] = cs.objectPosition.split(' ').map((v) => parseFloat(v) / 100);
            const ox = r.left + (r.width - dw) * px, oy = r.top + (r.height - dh) * py;
            for (const [fx, fy, fw, fh] of JSON.parse(i.dataset.faces)) {
              nf++;
              const f = { left: Math.max(r.left, ox + fx * dw), top: Math.max(r.top, oy + fy * dh), right: Math.min(r.right, ox + (fx + fw) * dw), bottom: Math.min(r.bottom, oy + (fy + fh) * dh) };
              if (f.right > f.left && f.bottom > f.top && touch(f)) out.push(`the plus at "${where}" covers a face in "${i.alt.slice(0, 50)}"`);
            }
          }
        }
        return { hits: out, n: 0, j: all.length, f: nf };
      }
      scrollTo(0, y);
      await frame();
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
        if (!n.data.trim() || n.parentElement.closest('header, .sr, .skip, [hidden], script, style')) continue;
        // A line's box runs past its letters by the font's ascent and descent; capitals set tight
        // (Anton at line-height .94) may reach a photo's edge by that much without a letter touching it.
        const slack = 0.3 * parseFloat(getComputedStyle(n.parentElement).fontSize);
        const range = document.createRange(); range.selectNodeContents(n);
        for (const t of range.getClientRects()) {
          if (t.width < 1 || t.bottom < 0 || t.top > innerHeight || (header && t.bottom <= header.bottom) || t.top >= innerHeight) continue;
          for (const { b, alt } of boxes) if (t.left < b.right - 1 && t.right > b.left + 1 && Math.min(t.bottom, b.bottom) - Math.max(t.top, b.top) > slack) hits.push(`"${n.data.trim().slice(0, 40)}" touches the photo "${alt.slice(0, 50)}"`);
        }
      }
      return { hits, n: boxes.length, j: 0, f: 0 };
    }, y);
    photos += r.n; joints += r.j; faces += r.f;
    out.push(...r.hits);
  }
  return [...new Set(out)];
});
console.log(bad ? `check-faces: ${bad} problem(s)` : `check-faces: ${run.paths.length} pages (the 404 included) at ${run.widths.join(', ')}: no text touches any of ${photos} photo views, and none of ${joints} drawn-plus views touches a word, a link, or any of the ${faces} face boxes on its page`);
process.exit(bad ? 1 : 0);
