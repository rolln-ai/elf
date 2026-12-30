import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { local, settle } from './local.mjs';

await local(async url => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [name, width, height, scale = 1] of [
      ['desktop', 1440, 900], ['mobile', 390, 844, 2], ['tablet', 750, 900],
      ...process.argv.includes('--review') ? [['laptop', 1280, 720], ['small', 1024, 800], ['narrow', 320, 720]] : [],
    ]) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
      const save = async (file, fullPage = false) => {
        await settle(page);
        await page.screenshot({ path: fileURLToPath(new URL(file + '.png', import.meta.url)), fullPage });
      };
      await page.goto(url);
      await save(name + '-first');
      console.log(name, await page.locator('.lead').boundingBox());
      if (name === 'desktop') {
        for (const [index, position] of [0.77, 0.63, 0.38].entries()) {
          await page.evaluate(y => scrollBy(0, document.querySelector('.print').getBoundingClientRect().top - y), position * height);
          await save('motion-' + (index + 1));
        }
      }
      if (['desktop', 'mobile'].includes(name) || (name === 'tablet' && process.argv.includes('--review'))) {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.evaluate(() => scrollTo(0, 0));
        await save(name + '-full', true);
      }
      await page.close();
    }
  } finally { await browser.close(); }
});
