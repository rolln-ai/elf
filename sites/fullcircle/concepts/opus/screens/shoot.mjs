// Screenshots for the opus concept. Run from the repo root:
//   node sites/fullcircle/concepts/opus/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const page_url = 'file://' + path.resolve(here, '..', 'index.html');
const out = (name) => path.join(here, name);

const browser = await chromium.launch({ channel: 'chrome' });

async function shoot({ width, height, scale, file, full }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  await page.goto(page_url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    // scroll top to bottom so every sign draws and lazy images load
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 160));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(2400);
  } else {
    await page.waitForTimeout(2400);
  }
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(file, 'scrollWidth', sw, sw <= width ? 'OK' : 'HORIZONTAL SCROLL');
  const buf = await page.screenshot({ fullPage: !!full });
  // palette PNG keeps the folder small; signs and flat colors survive quantizing well
  fs.writeFileSync(out(file), await sharp(buf).png({ palette: true, quality: 85, effort: 8, compressionLevel: 9 }).toBuffer());
  await ctx.close();
}

await shoot({ width: 1440, height: 900, scale: 2, file: 'desktop-first.png' });
await shoot({ width: 1440, height: 900, scale: 1, file: 'desktop-full.png', full: true });
await shoot({ width: 390, height: 844, scale: 2, file: 'mobile-first.png' });
await shoot({ width: 390, height: 844, scale: 1, file: 'mobile-full.png', full: true });

// check every width in between for horizontal scroll
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto(page_url);
const bad = [];
for (let w = 320; w <= 1600; w += 10) {
  await page.setViewportSize({ width: w, height: 900 });
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  if (sw > w) bad.push(`${w}:${sw}`);
}
console.log('widths with horizontal scroll:', bad.length ? bad.join(' ') : 'none');
await browser.close();
