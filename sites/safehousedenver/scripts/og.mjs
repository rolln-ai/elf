// Share card and icons in the v3 art direction (docs/v3/art-direction-v3.md):
// the plum ground, the house from SafeHouse Denver's logo holding the crisis
// line, and their sentence. No photograph.
//   pnpm og  ->  public/og/home.png, public/favicon.ico, favicon-32.png,
//                apple-touch-icon.png, icon-512.png
// No web app manifest on purpose: a home-screen icon would reveal a visit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
fs.mkdirSync(path.join(pub, 'og'), { recursive: true });
const logoPath = path.join(root, 'src/assets/brand/safehouse-logo.webp');
const ground = '#FFFFFF';
const purple = '#8A4A95';

// Icons: the house mark from the logo, on white.
const mark = await sharp(logoPath).extract({ left: 412, top: 0, width: 216, height: 224 }).png().toBuffer();
const icon = async (size) => {
  const m = await sharp(mark).resize(Math.round(size * 0.8), Math.round(size * 0.8), { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: ground } }).composite([{ input: m, gravity: 'center' }]).png();
};
await (await icon(512)).toFile(path.join(pub, 'icon-512.png'));
await (await icon(180)).toFile(path.join(pub, 'apple-touch-icon.png'));
await (await icon(32)).toFile(path.join(pub, 'favicon-32.png'));
// favicon.ico: a PNG-in-ICO wrapper around the 48px icon.
const png48 = await (await icon(48)).toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(48, 6); head.writeUInt8(48, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png48.length, 14); head.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(pub, 'favicon.ico'), Buffer.concat([head, png48]));

// Share card, 1200×630, drawn as a small HTML page with the site's own font
// file and screenshotted with Playwright (from the repo root's node_modules).
const font = pathToFileURL(path.join(pub, 'fonts/lexend-latin-wght-normal.woff2')).href;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Lexend;src:url("${font}") format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#1B0F21;color:#F7F0F9;font-family:Lexend,sans-serif;display:grid;grid-template-columns:1fr 520px;gap:64px;align-items:center;padding:0 72px}
h1{font-size:64px;line-height:1.08;font-weight:700;letter-spacing:-0.03em}
.org{font-size:26px;color:#DDBFE4;font-weight:600;margin-bottom:20px}
.roof{height:84px;background:#8A4A95;clip-path:polygon(50% 0,100% 100%,0 100%)}
.body{margin:7px 26px 0;background:#2A1733;border-radius:0 0 22px 22px;padding:30px 34px 36px}
.k{font-size:22px;color:#DDBFE4;font-weight:600}
.n{font-size:54px;font-weight:700;letter-spacing:-0.03em;margin-top:4px;white-space:nowrap}
.b{margin-top:22px;background:#FFC759;color:#1B0F21;font-weight:700;font-size:26px;border-radius:16px;padding:16px 0;text-align:center}
</style><div><p class="org">SafeHouse Denver</p><h1>You will be heard, believed and supported.</h1></div>
<div><div class="roof"></div><div class="body"><p class="k">24-Hour Crisis Line</p><p class="n">(303) 318-9989</p><p class="b">Call 24/7</p></div></div>`;
const tmp = path.join(root, 'scripts/.og-card.html');
fs.writeFileSync(tmp, html);
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
await page.screenshot({ path: path.join(pub, 'og/home.png') });
await browser.close();
fs.rmSync(tmp);
console.log('og + icons written');
