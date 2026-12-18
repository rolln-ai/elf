// From the repository root, run node sites/mtcarmel/concepts/gpt/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const home = new URL('../index.html', import.meta.url).href;
const browser = await chromium.launch();
const captures = [
  ['desktop', 1440, 900, 1],
  ['mobile', 390, 844, 2],
];

try {
  for (const [size, width, height, deviceScaleFactor] of captures) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor,
      isMobile: size === 'mobile', hasTouch: size === 'mobile',
      reducedMotion: 'no-preference',
    });
    // Reproduce the Day 18 calendar even after these events have ended.
    await page.clock.setFixedTime(new Date('2026-12-18T09:00:00-07:00'));
    await page.goto(home);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].filter(i => i.loading !== 'lazy').map(i => i.decode()));
    });
    for (const frame of ['first', 'full']) {
      const fullPage = frame === 'full';
      if (fullPage) {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.evaluate(async () => {
          const paint = () => new Promise(resolve => requestAnimationFrame(resolve));
          for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .7) {
            scrollTo(0, y);
            await paint();
          }
          await Promise.all([...document.images].map(i => i.decode()));
          scrollTo(0, 0);
          await paint();
        });
      }
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const file = fileURLToPath(new URL(size + '-' + frame + '.png', import.meta.url));
      const png = await page.screenshot({ fullPage });
      const result = await sharp(png).png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(file);
      console.log(size, frame, result.width, result.height, result.size);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
