// Day 22 X cards for Bikes Together, in the Day 7 layout (see the
// "X cards: Day 7 format" note): dark ground, browser frame, huge label.
// Only the colors and the label face change per site: Bikes Together's black
// ground, Barlow Condensed Black Italic labels, a sky-blue circle on Before,
// and a hot-pink circle and sublabel on After.
//
//   node sites/bikestogether/scripts/x-cards.mjs (from the repo root)
//
// Before: the top of the kickoff's before capture (bikestogether.org,
// Dec 22, 2026, with its moving pop-up). After: a fresh first screen of https://bikestogether.elf.rolln.ai/
// at the window's own aspect ratio, so the first screen fills the frame.
import { readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const CAPS = join(ROOT, 'src/content/days/bikestogether/captures');
const OUT = join(ROOT, 'handoff');
const WIN_W = 1440, WIN_H = 1110; // the page area inside the browser frame
const display = (await readFile(join(ROOT, 'sites/bikestogether/concepts/opus/fonts/barlow-condensed-900-italic.woff2'))).toString('base64');

const browser = await chromium.launch();
try {
  // After: a real first screen at the window's aspect ratio, 2x.
  const page = await browser.newPage({ viewport: { width: WIN_W, height: WIN_H }, deviceScaleFactor: 2 });
  await page.goto('https://bikestogether.elf.rolln.ai/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const afterShot = await page.screenshot({ type: 'png' });
  await page.close();

  // Before: the top of the before full-page capture, at the same aspect ratio.
  const beforeShot = await sharp(join(CAPS, 'before-desktop-full.webp'))
    .extract({ left: 0, top: 0, width: WIN_W, height: WIN_H })
    .png()
    .toBuffer();

  const card = (shot, host, label, sub, circle) => `<!doctype html><html><head><style>
@font-face { font-family: Display; font-style: italic; font-weight: 900; src: url(data:font/woff2;base64,${display}) format('woff2'); }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1600px; height: 1600px; }
body { position: relative; overflow: hidden; background: linear-gradient(#161616, #0b0b0b 60%, #000); font-family: Menlo, 'SF Mono', monospace; }
.circle { position: absolute; width: 860px; height: 860px; border-radius: 50%; right: -440px; top: -450px; background: ${circle}; }
.win { position: absolute; left: 80px; top: 80px; width: 1440px; height: 1170px; border-radius: 22px; overflow: hidden; background: #fff; box-shadow: 0 24px 60px rgba(0,0,0,.45); }
.bar { height: 60px; background: #e9e6e1; position: relative; }
.dots { position: absolute; left: 24px; top: 24px; display: flex; gap: 14px; }
.dots i { width: 12px; height: 12px; border-radius: 50%; background: #c9c5bf; display: block; }
.url { position: absolute; left: 50%; transform: translateX(-50%); top: 10px; height: 50px; padding: 0 50px; background: #fff; border-radius: 10px 10px 0 0; font-size: 32px; letter-spacing: .04em; color: #1b1b1b; display: flex; align-items: center; }
.shot { height: 1110px; background: url(data:image/png;base64,${shot.toString('base64')}) top center / cover no-repeat; }
.label { position: absolute; left: 84px; top: 1288px; font-family: Display; font-weight: 900; font-style: italic; font-size: 200px; line-height: 1; color: #fff; letter-spacing: .005em; text-transform: uppercase; }
.sub { position: absolute; left: 90px; top: 1488px; font-size: 40px; font-weight: 700; letter-spacing: .62em; color: ${sub.color}; }
.foot { position: absolute; right: 80px; top: 1484px; font-size: 44px; letter-spacing: .06em; color: #fff; }
</style></head><body>
<div class="circle"></div>
<div class="win"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">${host}</div></div><div class="shot"></div></div>
<div class="label">${label}</div>
<div class="sub">${sub.text}</div>
<div class="foot">Elf Days 22 · elf.rolln.ai</div>
</body></html>`;

  const cards = [
    ['before', beforeShot, 'bikestogether.org', 'Before', { text: 'THE OLD SITE', color: '#b9e8f5' }, '#00B2E4'],
    ['after', afterShot, 'bikestogether.elf.rolln.ai', 'After', { text: 'THE REBUILD', color: '#FF2B93' }, '#FF2B93'],
  ];
  for (const [name, shot, host, label, sub, circle] of cards) {
    const p = await browser.newPage({ viewport: { width: 1600, height: 1600 }, deviceScaleFactor: 1 });
    await p.setContent(card(shot, host, label, sub, circle), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    const png = await p.screenshot({ type: 'png' });
    await p.close();
    await writeFile(join(OUT, `bikestogether-x-${name}.png`), await sharp(png).png({ compressionLevel: 9, palette: false }).toBuffer());
    await writeFile(join(OUT, `bikestogether-x-${name}.jpg`), await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer());
    console.log(`handoff/bikestogether-x-${name}.png and .jpg`);
  }
} finally {
  await browser.close();
}
