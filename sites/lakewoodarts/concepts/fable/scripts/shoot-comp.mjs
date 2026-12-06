// Screenshots a concept comp: first screen at 1440x900, full-page scroll at 1440, first screen at 390x844.
// usage (from repo root): node sites/lakewoodarts/concepts/fable/scripts/shoot-comp.mjs <letter>
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
const letter = process.argv[2];
const dir = path.resolve(`sites/lakewoodarts/concepts/fable/concept-${letter}`);
const url = `file://${dir}/index.html`;
const browser = await chromium.launch();
const shots = [[1440, 900, `concept-${letter}-1440.png`, false], [1440, 900, `concept-${letter}-1440-scroll.png`, true], [390, 844, `concept-${letter}-390.png`, false], [390, 844, `concept-${letter}-390-scroll.png`, true]];
for (const [w, h, name, full] of shots) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const buf = await page.screenshot({ fullPage: full, type: 'png' });
  await sharp(buf).png({ palette: true, quality: 92, effort: 9, colours: 256 }).toFile(`${dir}/${name}`);
  const m = await sharp(`${dir}/${name}`).metadata();
  console.log(name, m.width, m.height, 'x-overflow', overflow);
  await ctx.close();
}
await browser.close();
