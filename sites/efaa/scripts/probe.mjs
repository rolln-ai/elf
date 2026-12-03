// Layout probe for design review. Uses the repo root's Playwright.
//   node scripts/probe.mjs <url> [widths=320,390,768,1024,1440] [--shots=<prefix>] [--reduce]
// For each width: reports horizontal overflow and the elements that cause it,
// and with --shots writes one viewport screenshot per screen down the page
// (<prefix>-<width>-<n>.png).
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { mkdirSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith('--'));
const [url, widthsArg = '320,390,768,1024,1440'] = args.filter((a) => !a.startsWith('--'));
const shots = (flags.find((f) => f.startsWith('--shots=')) || '').split('=')[1];
const reduce = flags.includes('--reduce');
const heights = { 1440: 900, 1024: 768, 768: 1024, 390: 844, 320: 640 };
if (shots) mkdirSync(dirname(resolve(shots)), { recursive: true });

const browser = await chromium.launch();
let bad = 0;
for (const w of widthsArg.split(',').map(Number)) {
  const h = heights[w] || 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduce ? 'reduce' : 'no-preference', isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      const b = el.getBoundingClientRect();
      if (b.width && (b.right > vw + 1 || b.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position === 'absolute' && cs.clipPath !== 'none') continue;
        out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} [${Math.round(b.left)}..${Math.round(b.right)}]`);
      }
    }
    return { vw, sw: document.documentElement.scrollWidth, total: document.documentElement.scrollHeight, out: out.slice(0, 8) };
  });
  const over = r.sw > r.vw;
  if (over) bad++;
  console.log(`${w}: scrollWidth ${r.sw} / ${r.vw}${over ? '  OVERFLOW' : ''}${r.out.length ? '\n   ' + r.out.join('\n   ') : ''}`);
  if (shots) {
    let n = 0;
    for (let y = 0; y < r.total && n < 16; y += h - 80, n++) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${shots}-${w}-${String(n).padStart(2, '0')}.png` });
    }
  }
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
