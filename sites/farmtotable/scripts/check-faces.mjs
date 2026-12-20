// The face in the home page's cut-out portrait stays clear of text, rain, snow,
// and the drawing at every width, at the top of the page and as the rain moves.
// The face is a fixed box in the portrait's own drawing (viewBox 600 by 720).
// At each width and scroll position this:
//   1. finds no line of text whose box touches the face (the sticky header
//      passing over the page as it scrolls is left out), and
//   2. samples the face inside the cut-out's outline and finds the portrait on
//      top at every point, with each drawn layer made hit-testable first (sky,
//      birds, blocks, rain, trees), so none can sit over it. The paper grain
//      over the whole scene is a print texture at 25% and is left out, and a
//      point that has scrolled under the sticky header is skipped.
//   node scripts/check-faces.mjs [base-url] [--widths 1440,390]
// Exits 1 on any finding.
import { input, launch, heightFor } from './lib/browser.mjs';
const run = input([1440, 1280, 1024, 768, 390, 320], ['/']);
const FACE = { x0: 205, y0: 50, x1: 455, y1: 330 };
const browser = await launch();
let bad = 0, samples = 0;
for (const w of run.widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: heightFor(w) }, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(`${run.base}/`, { waitUntil: 'load' });
  await page.addStyleTag({ content: '*, *::before, *::after { pointer-events: none !important } svg.portrait, svg.portrait *, .vista > :not(svg), .vista > :not(svg)::before, .vista > :not(svg)::after { pointer-events: auto !important }' });
  for (const y of [0, 120, 300, 600]) {
    const r = await page.evaluate(async ({ y, FACE }) => {
      scrollTo(0, y);
      await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
      const svg = document.querySelector('svg.portrait');
      const outline = svg.querySelector('#profile');
      const m = svg.getScreenCTM();
      const at = (x, yy) => { const p = new DOMPoint(x, yy).matrixTransform(m); return { x: p.x, y: p.y }; };
      const a = at(FACE.x0, FACE.y0), b = at(FACE.x1, FACE.y1);
      const face = { left: a.x, top: a.y, right: b.x, bottom: b.y };
      const out = [];
      // 1. text
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const t = walk.currentNode;
        if (!t.data.trim() || t.parentElement.closest('svg, script, style, .sr, header, .residents')) continue;
        const range = document.createRange(); range.selectNodeContents(t);
        for (const box of range.getClientRects()) {
          if (box.right > face.left && box.left < face.right && box.bottom > face.top && box.top < face.bottom) { out.push(`text "${t.data.trim().slice(0, 30)}" touches the face`); break; }
        }
      }
      // 2. what is on top of the face
      let n = 0;
      const steps = 14;
      for (let i = 0; i <= steps; i++) for (let j = 0; j <= steps; j++) {
        const vx = FACE.x0 + ((FACE.x1 - FACE.x0) * i) / steps, vy = FACE.y0 + ((FACE.y1 - FACE.y0) * j) / steps;
        if (!outline.isPointInFill(new DOMPoint(vx, vy))) continue;
        const p = at(vx, vy);
        if (p.x < 0 || p.y < document.querySelector('header').getBoundingClientRect().bottom || p.x >= innerWidth || p.y >= innerHeight) continue;
        n++;
        const top = document.elementFromPoint(p.x, p.y);
        if (!top || !svg.contains(top)) { out.push(`${top ? top.tagName.toLowerCase() + (top.className && typeof top.className === 'string' ? '.' + top.className.split(' ')[0] : '') : 'nothing'} is over the face at ${Math.round(p.x)},${Math.round(p.y)}`); break; }
      }
      return { out: [...new Set(out)], n };
    }, { y, FACE });
    samples += r.n;
    for (const m of r.out) { bad++; console.log(`FAIL / @${w} scrolled ${y}px: ${m}`); }
  }
  await ctx.close();
}
await browser.close();
console.log(bad ? `check-faces: ${bad} problem(s)` : `check-faces: the portrait's face is clear of text and on top of every layer at ${run.widths.join(', ')}, at four scroll positions each (${samples} points sampled)`);
process.exit(bad ? 1 : 0);
