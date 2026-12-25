// Run from the repo root: timeout 180 node sites/manna/concepts/opus/screens/shoot.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const page = new URL('../index.html', import.meta.url).href;
const out = (name) => fileURLToPath(new URL(name, import.meta.url));
const browser = await chromium.launch();

async function shoot(prefix, viewport, deviceScaleFactor) {
  const first = await browser.newPage({ viewport, deviceScaleFactor });
  await first.goto(page, { waitUntil: 'networkidle' });
  await first.evaluate(() => document.fonts.ready);
  await first.screenshot({ path: out(`${prefix}-first.png`) });
  await first.close();

  const full = await browser.newPage({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await full.goto(page, { waitUntil: 'networkidle' });
  const height = await full.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await full.evaluate((top) => scrollTo(0, top), y);
    await full.waitForTimeout(80);
  }
  await full.evaluate(() => Promise.all([...document.images].map((img) => img.decode())));
  await full.evaluate(() => scrollTo(0, 0));
  await full.waitForTimeout(200);
  await full.screenshot({ path: out(`${prefix}-full.png`), fullPage: true });
  await full.close();
}

await Promise.all([
  shoot('desktop', { width: 1440, height: 900 }, 1),
  shoot('mobile', { width: 390, height: 844 }, 2),
]);
await browser.close();
