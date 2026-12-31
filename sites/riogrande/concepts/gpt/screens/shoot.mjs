import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { local, settle, widths } from './local.mjs';

await local(async url => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    for (const [width, height] of widths) {
      const label = {1440:'desktop', 750:'tablet', 390:'mobile'}[width];
      if (!label && !process.argv.includes('--review')) continue;
      const page = await browser.newPage({viewport:{width, height},deviceScaleFactor: width === 390 ? 2 : 1});
      await page.goto(url);
      await page.evaluate(() => Promise.all([...document.images].map(img => {img.loading='eager'; return img.decode()})));
      async function capture(name, fullPage = false) {
        await settle(page);
        await page.screenshot({path:fileURLToPath(new URL(name + '.png', import.meta.url)), fullPage});
      }
      await capture(label ? label + '-first' : 'review-' + width);
      console.log(width, await page.evaluate(() => [document.body.scrollWidth, document.querySelector('.tasks').getBoundingClientRect().bottom, document.body.innerText.split(/\s+/).length]));
      if (width === 1440) {
        const start = await page.locator('.course').evaluate(el => el.offsetTop);
        for (const [index, delta] of [-390, -136, 380].entries()) {
          await page.evaluate(y => window.scrollTo(0, y), start + delta);
          await capture('motion-' + (index + 1));
          console.log('flow', await page.locator('.current').evaluate(el => getComputedStyle(el).clipPath));
        }
      }
      if (width === 1440 || width === 390) {
        await page.emulateMedia({ reducedMotion:'reduce' });
        await page.evaluate(() => window.scrollTo(0, 0));
        await capture(label + '-full', true);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
