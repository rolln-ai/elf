import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
const dir = path.dirname(fileURLToPath(import.meta.url));
const indexHtml = path.join(dir, '..', 'index.html');
const url = 'file://' + indexHtml;
const b = await chromium.launch({ channel: 'chrome' });
async function shoot({ name, width, height, dsf, full }) {
  const ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: dsf, isMobile: width < 600, hasTouch: width < 600 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y); await new Promise(r => setTimeout(r, 180));
      }
      window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 250));
    });
  }
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(name, 'scrollWidth', sw, sw <= width ? 'OK' : 'OVERFLOW');
  await page.screenshot({ path: path.join(dir, name), fullPage: full });
  await ctx.close();
}
await shoot({ name: 'desktop-first.png', width: 1440, height: 900, dsf: 2, full: false });
await shoot({ name: 'desktop-full.png', width: 1440, height: 900, dsf: 1, full: true });
await shoot({ name: 'mobile-first.png', width: 390, height: 844, dsf: 2, full: false });
await shoot({ name: 'mobile-full.png', width: 390, height: 844, dsf: 1, full: true });
await b.close();
console.log('done');
