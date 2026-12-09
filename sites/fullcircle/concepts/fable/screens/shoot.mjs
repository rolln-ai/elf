// Screenshots for the "Marks on the Door Frame" concept.
// Run from the repo root: node sites/fullcircle/concepts/fable/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const page_url = 'file://' + path.resolve(here, '..', 'index.html');
const out = (name) => path.join(here, name);

const browser = await chromium.launch({ channel: 'chrome' });

async function shoot({ width, height, scale, name, full }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  await page.goto(page_url);
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    // Scroll top to bottom so lazy photos load and every scroll-drawn mark is drawn.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += Math.round(height * 0.6)) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(220);
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(1600);
    await page.evaluate(() => window.scrollTo(0, 0));
    // The door frame is fixed to the viewport, so a full-page capture would paint it only once
    // and leave its column blank. For the long screenshot only, run the frame down the whole page
    // and keep its marks where they sit in the first viewport.
    await page.addStyleTag({ content: `
      .frame { position: absolute; bottom: auto; height: ${total}px; }
      .frame__list { bottom: auto; height: calc(${height}px - var(--top-h) - 48px); }
      .frame__floor { bottom: auto; top: ${height - 30}px; }
    ` });
    await page.waitForTimeout(600);
  } else {
    await page.waitForTimeout(700);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(`${name}: scrollWidth ${overflow} at ${width} wide`, overflow <= width ? 'OK' : 'HORIZONTAL SCROLL');
  const raw = await page.screenshot({ fullPage: !!full });
  // Palette PNG keeps the whole concept folder under the 8 MB budget.
  const small = await sharp(raw).png({ palette: true, quality: 92, effort: 9, dither: 0.6 }).toBuffer();
  await fs.writeFile(out(name), small);
  await ctx.close();
}

await shoot({ width: 1440, height: 900, scale: 2, name: 'desktop-first.png' });
await shoot({ width: 1440, height: 900, scale: 1, name: 'desktop-full.png', full: true });
await shoot({ width: 390, height: 844, scale: 2, name: 'mobile-first.png' });
await shoot({ width: 390, height: 844, scale: 1, name: 'mobile-full.png', full: true });

// No horizontal scroll at any width in between.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(page_url);
  await page.evaluate(() => document.fonts.ready);
  const bad = [];
  for (let w = 320; w <= 1440; w += 10) {
    await page.setViewportSize({ width: w, height: 844 });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w) bad.push(`${w}:${sw}`);
  }
  console.log('widths 320 to 1440:', bad.length ? 'overflow at ' + bad.join(', ') : 'no horizontal scroll');
  await ctx.close();
}

await browser.close();
