// No drawing or photo makes words hard to read. The dancers' loops, the hem,
// and the ribbon are drawings, so axe and check-focus cannot see one that has
// slipped under or over a line of text. For every line of text in
// <main>, this takes a picture of the page with the words made invisible and
// measures the real pixels behind each line against the text's color: at least
// 4.5 to 1 for 99% of them, and no less than 3 to 1 for large type.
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
  await page.addStyleTag({ content: '* { color: transparent !important; text-decoration-color: transparent !important; caret-color: transparent !important } .dock { visibility: hidden !important }' });
  // In strips: Chrome repeats the top of a picture taller than 16,384 px.
  const size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, height: document.documentElement.scrollHeight }));
  const strips = [];
  for (let y = 0; y < size.height; y += 6000) strips.push(await sharp(await page.screenshot({ fullPage: true, clip: { x: 0, y, width: size.width, height: Math.min(6000, size.height - y) } })).removeAlpha().raw().toBuffer());
  const data = Buffer.concat(strips), info = size;
  const out = [];
  for (const l of lines) {
    checked++;
    const ink = lum(...l.color), rs = [];
    // the middle of the line box, where the letters are
    const y0 = Math.round(l.y + l.h * 0.22), y1 = Math.round(l.y + l.h * 0.82);
    for (let y = Math.max(0, y0); y < Math.min(info.height, y1); y += 2) for (let x = Math.max(0, Math.round(l.x)); x < Math.min(info.width, l.x + l.w); x += 2) { const i = (y * info.width + x) * 3; rs.push(ratio(ink, lum(data[i], data[i + 1], data[i + 2]))); }
    if (!rs.length) { out.push(`"${l.text}" is off the page`); continue; }
    rs.sort((a, b) => a - b);
    const low = rs[Math.floor(rs.length * 0.01)], need = l.large ? 3 : 4.5;
    if (low < need) out.push(`"${l.text}" falls to ${low.toFixed(2)} to 1 (needs ${need})`);
  }
  return [...new Set(out)];
});
console.log(bad ? `check-overlap: ${bad} problem(s)` : `check-overlap: ${checked} lines of text on ${run.paths.length} page(s) at ${run.widths.join(', ')} are readable against the real pixels behind them`);
process.exit(bad ? 1 : 0);
