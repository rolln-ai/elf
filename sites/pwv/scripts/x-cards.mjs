#!/usr/bin/env node
// Day 26 X cards for Posada, in the Day 7 layout:
// dark ground, browser frame, huge display label.
// Colors and type from the site: Posada's green ground, DM Serif Display labels in cream,
// a rust circle on Before and a marigold circle on After.
// Run from repo root: node sites/posada/scripts/x-cards.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const CAPS = join(ROOT, 'src/content/days/posada/captures');
const OUT = join(ROOT, 'handoff');
const WIN_W = 1440;
const WIN_H = 1110;

await mkdir(OUT, { recursive: true });
const display = (await readFile(join(ROOT, 'sites/posada/public/fonts/dm-serif-display-400.woff2'))).toString('base64');

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: WIN_W, height: WIN_H }, deviceScaleFactor: 2 });
  await page.goto('https://posada.elf.rolln.ai/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2500); // the headline underline draws once on load
  const afterShot = await page.screenshot({ type: 'png' });
  await page.close();

  const beforeShot = await sharp(join(CAPS, 'before-desktop-full.webp'))
    .extract({ left: 0, top: 0, width: WIN_W, height: WIN_H })
    .png()
    .toBuffer();

  const card = (shot, host, label, sub, circle) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Display; font-style: normal; font-weight: 400; src: url(data:font/woff2;base64,${display}) format('woff2'); }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1600px; height: 1600px; }
body { position: relative; overflow: hidden; background: linear-gradient(#00563F, #004532 58%, #002a1e); font-family: Menlo, 'SF Mono', monospace; }
.circle { position: absolute; width: 860px; height: 860px; border-radius: 50%; right: -440px; top: -450px; background: ${circle}; }
.win { position: absolute; left: 80px; top: 80px; width: 1440px; height: 1170px; border-radius: 22px; overflow: hidden; background: #fff; box-shadow: 0 24px 60px rgba(0,0,0,.45); }
.bar { height: 60px; background: #e9e6e1; position: relative; }
.dots { position: absolute; left: 24px; top: 24px; display: flex; gap: 14px; }
.dots i { width: 12px; height: 12px; border-radius: 50%; background: #c9c5bf; display: block; }
.url { position: absolute; left: 50%; transform: translateX(-50%); top: 10px; height: 50px; padding: 0 50px; background: #fff; border-radius: 10px 10px 0 0; font-size: 32px; letter-spacing: .04em; color: #1b1b1b; display: flex; align-items: center; }
.shot { height: 1110px; background: url(data:image/png;base64,${shot.toString('base64')}) top center / cover no-repeat; }
.label { position: absolute; left: 84px; top: 1284px; font-family: Display; font-weight: 400; font-size: 204px; line-height: 1; color: #FAF3E9; letter-spacing: -.02em; }
.sub { position: absolute; left: 90px; top: 1488px; font-size: 40px; font-weight: 700; letter-spacing: .62em; color: ${sub.color}; }
.foot { position: absolute; right: 80px; top: 1484px; font-size: 44px; letter-spacing: .06em; color: #FAF3E9; }
</style></head><body>
<div class="circle"></div>
<div class="win"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">${host}</div></div><div class="shot"></div></div>
<div class="label">${label}</div>
<div class="sub">${sub.text}</div>
<div class="foot">Elf Days 26 · elf.rolln.ai</div>
</body></html>`;

  const cards = [
    ['before', beforeShot, 'posadapueblo.org', 'Before', { text: 'THE OLD SITE', color: '#F2D2C0' }, '#8B3E26'],
    ['after', afterShot, 'posada.elf.rolln.ai', 'After', { text: 'THE REBUILD', color: '#E8AB26' }, '#E8AB26'],
  ];

  for (const [name, shot, host, label, sub, circle] of cards) {
    const p = await browser.newPage({ viewport: { width: 1600, height: 1600 }, deviceScaleFactor: 1 });
    await p.setContent(card(shot, host, label, sub, circle), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    const png = await p.screenshot({ type: 'png' });
    await p.close();
    await writeFile(join(OUT, `posada-x-${name}.png`), await sharp(png).png({ compressionLevel: 9, palette: false }).toBuffer());
    await writeFile(join(OUT, `posada-x-${name}.jpg`), await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer());
    console.log(`handoff/posada-x-${name}.png and .jpg`);
  }
} finally {
  await browser.close();
}
