// Palette comps: shoots the first view of a running build at 1440 with each
// palette's colour tokens swapped in, prints the contrast ratios that matter,
// and draws the strip of colours sampled from EFAA's logo and live site.
// Nothing in src/ changes.
//   node scripts/color-comps.mjs <base-url> docs/v2/color-comps
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, dir] = process.argv.slice(2);
const palettes = JSON.parse(readFileSync(resolve(dir, 'palettes.json'), 'utf8'));

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };

console.log('| Pair | ' + palettes.map((p) => p.id).join(' | ') + ' |\n| --- | ' + palettes.map(() => '---:').join(' | ') + ' |');
const rows = [
  ['White on the filled button', (t) => ratio('#FFFFFF', t['--blue'])],
  ['White on the button, hover', (t) => ratio('#FFFFFF', t['--blue-deep'])],
  ['Button against the white card (3:1 needed)', (t) => ratio(t['--blue'], '#FFFFFF')],
  ['Quote mark (gold-lite) on the band', (t) => ratio(t['--gold-lite'], t['--ink'])],
  ['White quote on the band', (t) => ratio('#FFFFFF', t['--ink'])],
  ['Deck text (ink-soft) on the band', (t) => ratio(t['--ink-soft'], t['--ink'])],
  ['Ink text on white', (t) => ratio(t['--ink'], '#FFFFFF')],
  ['Fine print (ink-2) on white', (t) => ratio(t['--ink-2'], '#FFFFFF')],
  ['Chosen amount: button-deep on its tint', (t) => ratio(t['--blue-deep'], t['--sky'])],
  ['Seal gold rule on white (decorative)', (t) => ratio(t['--gold'], '#FFFFFF')],
];
for (const [name, f] of rows) console.log(`| ${name} | ` + palettes.map((p) => f(p.tokens) + ':1').join(' | ') + ' |');

const browser = await chromium.launch();
for (const p of palettes) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', bypassCSP: true });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const t = p.tokens;
  await page.addStyleTag({
    content: `:root{${Object.entries(t).map(([k, v]) => `${k}:${v}`).join(';')};--focus:3px solid ${t['--blue']}}
      .hero__photo img{background:${t['--ink']}}`,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${dir}/${p.id}-1440.png` });
  await ctx.close();
}

// Logo strip and the side-by-side sheet.
const sampled = JSON.parse(readFileSync(resolve(dir, 'sampled.json'), 'utf8'));
const sw = (c) => `<div style="flex:1;min-width:0"><div style="height:120px;background:${c.hex};border:1px solid #0002"></div><p style="margin:8px 0 0;font:700 15px Arial">${c.hex}</p><p style="margin:2px 0 0;font:13px/1.35 Arial;color:#333">${c.name}</p></div>`;
const page = await browser.newPage({ viewport: { width: 1800, height: 400 } });
await page.setContent(`<body style="margin:0;padding:24px;background:#fff;font-family:Arial">
  ${sampled.map((g) => `<h2 style="font:700 17px Arial;margin:0 0 12px">${g.group}</h2><div style="display:flex;gap:16px;margin-bottom:28px">${g.colors.map(sw).join('')}</div>`).join('')}</body>`);
await page.screenshot({ path: `${dir}/logo-colors.png`, fullPage: true });
await page.setContent(`<body style="margin:0;padding:20px;background:#d9dde5"><div style="display:grid;grid-template-columns:repeat(${palettes.length},1fr);gap:20px">${palettes
  .map((p) => `<figure style="margin:0"><img src="data:image/png;base64,${readFileSync(resolve(dir, p.id + '-1440.png')).toString('base64')}" style="width:100%;display:block;box-shadow:0 1px 6px #0004"><figcaption style="font:700 20px Arial;padding-top:10px">${p.label}</figcaption></figure>`)
  .join('')}</div></body>`);
await page.setViewportSize({ width: 3200, height: 800 });
await page.screenshot({ path: `${dir}/side-by-side.png`, fullPage: true });
await browser.close();
