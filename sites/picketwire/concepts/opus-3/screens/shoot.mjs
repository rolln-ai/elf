// Takes the review screenshots. Serve the concept folder first, for example:
//   python3 -m http.server 8931   then   node screens/shoot.mjs http://127.0.0.1:8931/
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const url = process.argv[2] || 'http://127.0.0.1:8931/';
const out = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();

async function shot(file, viewport, act, { fullPage = false, scale = 1 } = {}) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]));
  if (act) await act(page);
  await page.mouse.move(2, viewport.height - 2);
  await page.waitForTimeout(1700);
  await page.screenshot({ path: join(out, file), fullPage });
  await page.close();
}

const desktop = { width: 1440, height: 900 }, phone = { width: 390, height: 844 };
await Promise.all([
  shot('desktop-first.png', desktop),
  shot('desktop-full.png', desktop, null, { fullPage: true }),
  shot('mobile-first.png', phone, null, { scale: 2 }),
  shot('mobile-full.png', phone, null, { fullPage: true }),
  shot('state-bow.png', desktop, p => p.click('.t-bermuda')),
  shot('state-sign.png', desktop, async p => {
    await p.check('input[value="carpenters"]');
    await p.check('input[value="painters"]');
    await p.locator('.job input[value="painters"]').evaluate(e => scrollBy(0, e.getBoundingClientRect().top - 130));
  }),
  shot('state-patron.png', desktop, async p => {
    await p.click('.menu a[href="#give"]');
    await p.check('input[value="Diamond"]');
  })
]);
await browser.close();
