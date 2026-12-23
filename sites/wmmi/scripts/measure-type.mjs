// Measures Marcellus SC's advance width for every printable Latin character,
// in ems, and writes src/lib/marcellus-widths.json. src/lib/fit.ts reads it to
// size each big heading so its longest word fills the grid and never breaks
// (Day 12). Run it again only if the font file changes.
//   node scripts/measure-type.mjs
import { chromium } from './lib/browser.mjs';
import fs from 'node:fs';
import path from 'node:path';
const font = `data:font/woff2;base64,${fs.readFileSync(path.resolve('public/fonts/marcellus-sc-latin.woff2')).toString('base64')}`;
const chars = [];
for (let c = 32; c < 127; c++) chars.push(String.fromCharCode(c));
chars.push('’', '‘', '“', '”', 'é', 'ó', 'ñ', '–', '®', '½');
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.setContent(`<style>@font-face{font-family:M;src:url(${font})}span{font:100px/1 M;white-space:pre}</style><span id=s></span>`);
await page.evaluate(() => document.fonts.load('100px M'));
const widths = await page.evaluate((cs) => {
  const s = document.getElementById('s'); const out = {};
  for (const c of cs) { s.textContent = c.repeat(10); out[c] = +(s.getBoundingClientRect().width / 1000).toFixed(4); }
  return out;
}, chars);
await browser.close();
fs.writeFileSync('src/lib/marcellus-widths.json', JSON.stringify(widths, null, 1) + '\n');
console.log(`measure-type: ${Object.keys(widths).length} widths; "Education" = ${[...'Education'].reduce((a, c) => a + widths[c], 0).toFixed(2)} em`);
