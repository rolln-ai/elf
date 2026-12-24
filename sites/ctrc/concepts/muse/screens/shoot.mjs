import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const pageUrl = 'file://' + path.join(here, '..', 'index.html');
const browser = await chromium.launch();

async function shoot({ name, width, height, dsf, full, isMobile = false }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf,
    isMobile,
    hasTouch: isMobile,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(pageUrl, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(name, 'horizontal overflow px:', overflow);
  if (full) {
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 300));
    });
  }
  await page.screenshot({ path: path.join(here, name), fullPage: full });
  await context.close();
}

await shoot({ name: 'desktop-first.png', width: 1440, height: 900, dsf: 1, full: false });
await shoot({ name: 'desktop-full.png', width: 1440, height: 900, dsf: 1, full: true });
await shoot({ name: 'mobile-first.png', width: 390, height: 844, dsf: 2, full: false, isMobile: true });
await shoot({ name: 'mobile-full.png', width: 390, height: 844, dsf: 1, full: true, isMobile: true });

// Extra check viewports, not committed as deliverables beyond logging overflow.
for (const [width, height] of [[1280, 720], [1024, 768], [768, 1024]]) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(pageUrl, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log('check ' + width + 'x' + height, 'horizontal overflow px:', overflow);
  await page.screenshot({ path: path.join(here, 'check-' + width + 'x' + height + '.png') });
  await context.close();
}

await browser.close();
console.log('done');
