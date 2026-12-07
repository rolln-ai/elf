// Screenshots a concept comp: exact first screens at 1440x900 and 390x844, plus full-page scroll comps.
// usage: node shoot-comp.mjs <concept-dir> <letter>
import { chromium } from 'playwright';
import sharp from 'sharp';
import { pathToFileURL } from 'node:url';
const [dir, L] = process.argv.slice(2);
const url = pathToFileURL(`${dir}/index.html`).href;
const browser = await chromium.launch();
const shots = [
  { w: 1440, h: 900, name: `concept-${L}-1440.png` },
  { w: 1440, h: 900, name: `concept-${L}-1440-scroll.png`, full: true },
  { w: 390, h: 844, name: `concept-${L}-390.png`, mobile: true },
  { w: 390, h: 844, name: `concept-${L}-390-scroll.png`, full: true, mobile: true },
];
for (const s of shots) {
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: 1, isMobile: !!s.mobile, hasTouch: !!s.mobile });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const buf = await page.screenshot({ fullPage: !!s.full });
  // Tall comps are quantized (256-colour palette, dithered) to stay under about 3 MB.
  await sharp(buf).png(s.full ? { palette: true, quality: 92, colours: 256, dither: 0.8, effort: 10 } : { compressionLevel: 9 }).toFile(`${dir}/${s.name}`);
  const m = await sharp(`${dir}/${s.name}`).metadata();
  console.log(s.name, m.width, m.height, 'x-overflow', overflow, (await import('node:fs')).statSync(`${dir}/${s.name}`).size);
  await ctx.close();
}
await browser.close();
