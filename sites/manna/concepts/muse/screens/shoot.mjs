import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const pageUrl = 'file://' + path.join(here, '..', 'index.html');

async function shoot(browser, { name, width, height, full, dsf = 1, mobile = false }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(pageUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 300));
    });
  }
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  console.log(name, metrics, metrics.scrollWidth <= metrics.innerWidth ? 'OK no h-scroll' : 'FAIL h-scroll');
  await page.screenshot({ path: path.join(here, name), fullPage: full });
  await context.close();
}

const browser = await chromium.launch();
await shoot(browser, { name: 'desktop-first.png', width: 1440, height: 900, full: false });
await shoot(browser, { name: 'desktop-full.png', width: 1440, height: 900, full: true });
await shoot(browser, { name: 'mobile-first.png', width: 390, height: 844, full: false, dsf: 2, mobile: true });
await shoot(browser, { name: 'mobile-full.png', width: 390, height: 844, full: true, dsf: 2, mobile: true });
await browser.close();
console.log('done');
