// Display-face comparison: shoots the home hero and the "Our impact" band of a
// running build with each candidate face swapped in through the type tokens.
//   node scripts/font-comps.mjs <base-url> <out-dir> <options.json> [widths=1440,390] [path=/]
// options.json: [{ id, label, file?, css? }] where `file` is a font file served
// to the page as /compfonts/<id> and `css` is appended to the page. The first
// option usually has neither (the site as built). Uses the repo root's Playwright.
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { mkdirSync, readFileSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');

const [base, outDir, optsFile, widthsArg = '1440,390', path = '/'] = process.argv.slice(2);
if (!base || !outDir || !optsFile) {
  console.error('usage: font-comps.mjs <base-url> <out-dir> <options.json> [widths] [path]');
  process.exit(1);
}
const opts = JSON.parse(readFileSync(optsFile, 'utf8'));
const heights = { 1440: 900, 1024: 768, 390: 844 };
mkdirSync(resolve(outDir), { recursive: true });

const browser = await chromium.launch();
for (const o of opts) {
  for (const w of widthsArg.split(',').map(Number)) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: heights[w] || 900 },
      reducedMotion: 'reduce',
      bypassCSP: true,
      isMobile: w < 500,
      hasTouch: w < 500,
    });
    const page = await ctx.newPage();
    if (o.file) {
      const body = readFileSync(resolve(dirname(optsFile), o.file));
      await page.route('**/compfonts/**', (r) => r.fulfill({ body, contentType: 'font/ttf', headers: { 'access-control-allow-origin': '*' } }));
    }
    await page.goto(base.replace(/\/$/, '') + path, { waitUntil: 'networkidle' });
    if (o.css) await page.addStyleTag({ content: o.css });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const el of document.querySelectorAll('h1, h2')) await document.fonts.load(getComputedStyle(el).font, el.textContent);
      await document.fonts.ready;
    });
    await page.waitForTimeout(500);

    // How the hero heading sets: lines, widest line against its column.
    const m = await page.evaluate(() => {
      const h = document.querySelector('.hero h1');
      if (!h) return null;
      const range = document.createRange();
      range.selectNodeContents(h);
      const tops = new Map();
      for (const r of range.getClientRects()) {
        if (r.width < 2) continue;
        const k = Math.round(r.top / 4);
        const cur = tops.get(k) || { left: r.left, right: r.right };
        tops.set(k, { left: Math.min(cur.left, r.left), right: Math.max(cur.right, r.right) });
      }
      const col = h.parentElement.getBoundingClientRect();
      const cs = getComputedStyle(h);
      const padR = parseFloat(getComputedStyle(h.parentElement).paddingRight);
      return {
        size: cs.fontSize, leading: cs.lineHeight, family: cs.fontFamily.split(',')[0],
        lines: [...tops.values()].map((l) => Math.round(l.right - l.left)),
        room: Math.round(col.right - padR - h.getBoundingClientRect().left),
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    console.log(o.id, w, JSON.stringify(m));

    const shot = async (sel, name, pad) => {
      const el = page.locator(sel).first();
      if (!(await el.count())) return;
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      const box = await el.evaluate((n) => { const r = n.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height }; });
      await page.screenshot({
        path: `${outDir}/${o.id}-${name}-${w}.png`,
        fullPage: true,
        clip: { x: 0, y: Math.max(0, box.y - pad[0]), width: w, height: box.h + pad[0] + pad[1] },
      });
    };
    await shot('.hero', 'hero', [w < 761 ? 0 : 0, w < 761 ? 24 : 96]);
    await shot('.proof', 'impact', [0, 0]);
    await ctx.close();
  }
}
await browser.close();
