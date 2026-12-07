// Visual sweep: every built page at six widths. Flags horizontal overflow and
// any heading wider than its box, and saves first-screen shots of chosen pages.
//   node scripts/sweep.mjs <base> <outdir> [/shot/path ...]
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, outdir, ...shots] = process.argv.slice(2);
const pages = [];
const walk = (d, pre) => { for (const f of fs.readdirSync(d)) { const p = `${d}/${f}`; if (f === '_astro' || f === 'uploads') continue; if (fs.statSync(p).isDirectory()) walk(p, `${pre}/${f}`); else if (f.endsWith('.html')) pages.push(f === 'index.html' ? (pre || '/') : `${pre}/${f.replace(/\.html$/, '')}`); } };
walk('.vercel/output/static', '');
const b = await chromium.launch();
let bad = 0;
const widths = (process.env.WIDTHS || '320,390,768,1024,1440,1920').split(',').map(Number);
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
  const pg = await ctx.newPage();
  for (const p of pages) {
    await pg.goto(base + p, { waitUntil: 'load' });
    const r = await pg.evaluate(() => {
      const out = [];
      if (document.documentElement.scrollWidth > innerWidth) out.push(`page scrolls sideways (${document.documentElement.scrollWidth}px)`);
      for (const h of document.querySelectorAll('h1,h2,h3,.btn,.chip,.tag')) {
        if (!h.offsetParent || h.closest('[hidden]')) continue;
        if (h.scrollWidth > h.clientWidth + 1 && getComputedStyle(h).overflow !== 'hidden') out.push(`${h.tagName.toLowerCase()}.${h.className.split(' ')[0]} "${h.textContent.trim().slice(0, 40)}" ${h.scrollWidth}>${h.clientWidth}`);
        const rect = h.getBoundingClientRect();
        if (rect.right > innerWidth + 1) out.push(`${h.tagName.toLowerCase()} past the edge "${h.textContent.trim().slice(0, 40)}"`);
      }
      return out;
    });
    if (r.length) { bad += r.length; console.log(`${p} @${w}: ${r.slice(0, 4).join(' | ')}`); }
    if (shots.includes(p)) await pg.screenshot({ path: `${outdir}/${(p.replace(/\//g, '_') || '_home')}-${w}.png` });
  }
  await ctx.close();
}
await b.close();
console.log(`sweep: ${pages.length} pages x ${widths.length} widths, ${bad} finding(s)`);
