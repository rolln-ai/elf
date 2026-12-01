// Screenshots of a hub page for design passes: first screen + full page at
// 1440 and 390 wide, saved as JPEG. Usage: node scripts/shoot-home.mjs <url> <out-prefix>
import { chromium } from 'playwright';
import sharp from 'sharp';
const [url, prefix] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
for (const [w, h, mobile] of [[1440, 900, false], [390, 844, true]]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
  const p = await c.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await p.waitForTimeout(500);
  for (const full of [false, true]) {
    const png = await p.screenshot({ fullPage: full });
    const out = `${prefix}-${w}-${full ? 'full' : 'first'}.jpg`;
    await sharp(png).resize({ width: mobile ? 780 : 1440 }).jpeg({ quality: 78, mozjpeg: true }).toFile(out);
    console.log(out);
  }
  await c.close();
}
await b.close();
