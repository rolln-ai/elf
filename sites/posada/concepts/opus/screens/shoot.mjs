// Run from the repo root: timeout 180 node sites/posada/concepts/opus/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const url = new URL('../index.html', import.meta.url).href;
const save = (buffer, name) =>
  sharp(buffer).png({ palette: true, quality: 90, effort: 7 }).toFile(fileURLToPath(new URL(name, import.meta.url)));
const browser = await chromium.launch();

async function first(name, viewport, deviceScaleFactor) {
  const page = await browser.newPage({ viewport, deviceScaleFactor });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await save(await page.screenshot(), name);
}

async function full(name, viewport) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'networkidle' });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.evaluate((top) => scrollTo(0, top), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode())));
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(200);
  await save(await page.screenshot({ fullPage: true }), name);
}

const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };
await Promise.all([
  first('desktop-first.png', desktop, 1),
  full('desktop-full.png', desktop),
  first('mobile-first.png', mobile, 2),
  full('mobile-full.png', mobile),
]);
await browser.close();
