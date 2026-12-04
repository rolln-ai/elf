// Contrast of the colour pairs the site actually sets, read from a running build.
// For each page and width it walks every visible text node and every control,
// resolves the background behind it, and reports the lowest ratios.
//   node scripts/contrast.mjs <base-url> [paths...]
// Exits 1 if any text is under WCAG AA (4.5:1, or 3:1 at 24px / 18.66px bold and up).
// Text over photographs is skipped (none carries text on this site but the video poster's own artwork).
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, ...paths] = process.argv.slice(2);
if (!base) { console.error('usage: contrast.mjs <base-url> [paths...]'); process.exit(1); }

const browser = await chromium.launch();
let fails = 0;
const pairs = new Map();
for (const path of paths.length ? paths : ['/']) {
  for (const w of [1440, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(base.replace(/\/$/, '') + path, { waitUntil: 'networkidle' });
    if (w < 1101) await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const found = await page.evaluate(() => {
      const parse = (c) => { const m = c.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] === undefined ? 1 : m[3] }; };
      const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const over = (top, under) => ({ r: top.r * top.a + under.r * (1 - top.a), g: top.g * top.a + under.g * (1 - top.a), b: top.b * top.a + under.b * (1 - top.a), a: 1 });
      const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
      const bgOf = (el) => {
        const stack = [];
        const box = el.getBoundingClientRect();
        const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
        for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
          // An element positioned outside an ancestor (the hero caption under the band) is not on that ancestor's ground.
          const nb = n.getBoundingClientRect();
          if (n !== el && (cx < nb.left || cx > nb.right || cy < nb.top || cy > nb.bottom)) continue;
          const cs = getComputedStyle(n);
          if (cs.backgroundImage !== 'none' && !cs.backgroundImage.includes('gradient')) return null;
          const c = parse(cs.backgroundColor);
          if (c.a > 0) { stack.push(c); if (c.a === 1) break; }
        }
        let out = { r: 255, g: 255, b: 255, a: 1 };
        for (const c of stack.reverse()) out = over(c, out);
        return out;
      };
      const out = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      for (let t = walker.nextNode(); t; t = walker.nextNode()) {
        if (!t.textContent.trim()) continue;
        const el = t.parentElement;
        if (seen.has(el) || el.closest('script,style,noscript,[hidden],iframe')) continue;
        seen.add(el);
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (!r.width || !r.height || cs.visibility === 'hidden' || cs.display === 'none' || r.width <= 2) continue;
        const bg = bgOf(el);
        if (!bg) continue;
        const fg = over(parse(cs.color), bg);
        const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
        const size = parseFloat(cs.fontSize);
        const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
        out.push({ fg: hex(fg), bg: hex(bg), ratio: (a + 0.05) / (b + 0.05), large, text: t.textContent.trim().slice(0, 40), cls: el.className && String(el.className).slice(0, 30) });
      }
      return out;
    });
    let low = { ratio: 99 };
    for (const f of found) {
      const k = `${f.fg} on ${f.bg}`;
      const cur = pairs.get(k) || { ratio: f.ratio, n: 0, large: true, eg: f.text, pages: new Set() };
      cur.n++; cur.large = cur.large && f.large; cur.pages.add(path);
      pairs.set(k, cur);
      if (f.ratio < low.ratio) low = f;
      if (f.ratio < (f.large ? 3 : 4.5)) { fails++; console.log(`FAIL ${path} @${w}: ${k} ${f.ratio.toFixed(2)}:1 "${f.text}" .${f.cls}`); }
    }
    console.log(`${path} @${w}: ${found.length} text runs, lowest ${low.ratio.toFixed(2)}:1 (${low.fg} on ${low.bg}, "${low.text}")`);
    await ctx.close();
  }
}
await browser.close();
console.log('\n| Text on ground | Ratio | Runs | Example |\n| --- | ---: | ---: | --- |');
for (const [k, v] of [...pairs].sort((a, b) => a[1].ratio - b[1].ratio))
  console.log(`| ${k}${v.large ? ' (large text only)' : ''} | ${v.ratio.toFixed(2)}:1 | ${v.n} | ${v.eg} |`);
console.log(fails ? `\n${fails} runs under AA` : '\nall text at AA or better');
process.exit(fails ? 1 : 0);
