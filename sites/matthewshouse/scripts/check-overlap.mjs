// No drawing or photo makes words hard to read. The dancers' loops, the hem,
// and the ribbon are drawings, so axe and check-focus cannot see one that has
// slipped under or over a line of text. For every line of text in
// <main>, this takes a picture of the page with the words made invisible and
// measures the real pixels behind each line against the text's color: at least
// 4.5 to 1 for 99% of them, and no less than 3 to 1 for large type.
// The phone dock and the sticky header are in it (design review D1): at the top
// and at the end of each page it looks at the real screen, with both where they
// really are. No line may be under the header at the top or under the dock at
// the end, where it could never come out, and every line in view is measured
// against what is really behind it. The rest of the page is measured in one
// tall picture, where a fixed bar would be drawn in the wrong place.
//   node scripts/check-overlap.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
// Exits 1 on any finding.
import sharp from 'sharp';
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([1440, 1280, 1024, 768, 390, 320]);
run.paths = [...new Set([...run.paths, MISSING])];
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
let checked = 0;
const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  // every photo is loaded before the picture is taken
  await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  const lines = await page.evaluate(() => {
    const out = [], walk = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const t = walk.currentNode, el = t.parentElement;
      // The inside of a closed <details> still reports boxes in Chrome, though nothing shows.
      if (!t.data.trim() || el.closest('script, style, svg, .sr, [hidden]') || (el.closest('details:not([open])') && !el.closest('summary')) || !el.getClientRects().length) continue;
      const c = getComputedStyle(el), range = document.createRange();
      if (c.visibility === 'hidden') continue;
      range.selectNodeContents(t);
      const size = parseFloat(c.fontSize), large = size >= 24 || (size >= 18.66 && +c.fontWeight >= 700);
      for (const b of range.getClientRects()) if (b.width > 2) out.push({ text: t.data.trim().slice(0, 40), color: c.color.match(/[\d.]+/g).slice(0, 3).map(Number), large, x: b.left + scrollX, y: b.top + scrollY, w: b.width, h: b.height });
    }
    return out;
  });
  await page.addStyleTag({ content: '* { color: transparent !important; text-decoration-color: transparent !important; caret-color: transparent !important }' });
  const out = [];
  const measure = (l, data, width, height, x0, y0) => {
    const ink = lum(...l.color), rs = [];
    const ya = Math.round(l.y - y0 + l.h * 0.22), yb = Math.round(l.y - y0 + l.h * 0.82);
    for (let y = Math.max(0, ya); y < Math.min(height, yb); y += 2) for (let x = Math.max(0, Math.round(l.x - x0)); x < Math.min(width, l.x - x0 + l.w); x += 2) { const i = (y * width + x) * 3; rs.push(ratio(ink, lum(data[i], data[i + 1], data[i + 2]))); }
    if (!rs.length) return 'off';
    rs.sort((a, b) => a - b);
    return rs[Math.floor(rs.length * 0.01)];
  };
  const view = await page.evaluate(() => ({ w: document.documentElement.clientWidth, h: innerHeight, max: Math.max(0, document.documentElement.scrollHeight - innerHeight) }));
  for (const [y, end] of [[0, false], [view.max, true]]) {
    await page.evaluate((y) => new Promise((ok) => { scrollTo(0, y); requestAnimationFrame(() => requestAnimationFrame(ok)); }), y);
    const at = await page.evaluate(() => scrollY);
    const bars = await page.evaluate(() => [['the header', '.site-header'], ['the dock', '.dock']].map(([name, sel]) => { const el = document.querySelector(sel); if (!el || !el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') return null; const b = el.getBoundingClientRect(); return { name, top: b.top, bottom: b.bottom }; }).filter(Boolean));
    const shot = await sharp(await page.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    for (const l of lines) {
      const top = l.y - at, bottom = top + l.h;
      if (top < 0 || bottom > view.h) continue;
      const under = bars.find((b) => top < b.bottom - 1 && bottom > b.top + 1);
      if (under) {
        if (under.name === 'the header' && !end) out.push(`"${l.text}" is under the header at the top of the page`);
        if (under.name === 'the dock' && end) out.push(`"${l.text}" is under the dock at the end of the page, where it cannot come out`);
        continue;
      }
      checked++;
      const low = measure(l, shot.data, shot.info.width, shot.info.height, 0, at);
      if (low !== 'off' && low < (l.large ? 3 : 4.5)) out.push(`"${l.text}" falls to ${low.toFixed(2)} to 1 on the real screen ${end ? 'at the end' : 'at the top'} (needs ${l.large ? 3 : 4.5})`);
    }
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.addStyleTag({ content: '.dock { visibility: hidden !important } .site-header { position: static !important }' });
  // In strips: Chrome repeats the top of a picture taller than 16,384 px.
  const size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, height: document.documentElement.scrollHeight }));
  const strips = [];
  for (let y = 0; y < size.height; y += 6000) strips.push(await sharp(await page.screenshot({ fullPage: true, clip: { x: 0, y, width: size.width, height: Math.min(6000, size.height - y) } })).removeAlpha().raw().toBuffer());
  const data = Buffer.concat(strips), info = size;
  for (const l of lines) {
    checked++;
    // the middle of the line box, where the letters are
    const low = measure(l, data, info.width, info.height, 0, 0), need = l.large ? 3 : 4.5;
    if (low === 'off') { out.push(`"${l.text}" is off the page`); continue; }
    if (low < need) out.push(`"${l.text}" falls to ${low.toFixed(2)} to 1 (needs ${need})`);
  }
  return [...new Set(out)];
});
console.log(bad ? `check-overlap: ${bad} problem(s)` : `check-overlap: ${checked} lines of text on ${run.paths.length} page(s) at ${run.widths.join(', ')} are readable against the real pixels behind them, with the dock and the sticky header where they really are at the top and the end of each page`);
process.exit(bad ? 1 : 0);
