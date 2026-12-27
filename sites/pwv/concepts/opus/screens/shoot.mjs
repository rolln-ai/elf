// Usage from the repo root: timeout 180 node sites/pwv/concepts/opus/screens/shoot.mjs [--check <outdir>]
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const here = path.dirname(fileURLToPath(import.meta.url));
const url = new URL('../index.html', import.meta.url).href;
const check = process.argv[2] === '--check' ? process.argv[3] : null;
const browser = await chromium.launch();
async function open(width, height, dpr, reduced) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
async function full(width, height, dpr, file) {
  const page = await open(width, height, dpr, true);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(80); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  // full-page shots are quantized so the folder stays light
  await writeFile(file, await sharp(await page.screenshot({ fullPage: true })).png({ palette: true, quality: 90 }).toBuffer());
  await page.context().close();
}
if (check) {
  await Promise.all([[1440, 900], [1440, 1110], [1280, 720], [1366, 768], [1920, 1080], [1024, 768], [768, 1024], [750, 900], [390, 844]].map(async ([w, h]) => {
    const page = await open(w, h, 1, false);
    const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, h: document.documentElement.scrollHeight,
      choices: Math.round(document.querySelector('.choices').getBoundingClientRect().bottom),
      photo: Math.round(document.querySelector('.lead').getBoundingClientRect().height),
      small: [...document.querySelectorAll('a,summary')].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44 && !e.closest('p') && !e.matches('.skip')).map((e) => e.textContent.trim().slice(0, 30)) }));
    console.log(`${w}x${h}`, JSON.stringify(r));
    await page.screenshot({ path: path.join(check, `first-${w}x${h}.png`) });
    await page.context().close();
  }));
  await Promise.all([1440, 1024, 750, 390].map((w) => full(w, 900, 1, path.join(check, `full-${w}.png`))));
} else {
  const first = async (w, h, dpr, name) => { const p = await open(w, h, dpr, false); await p.screenshot({ path: path.join(here, name) }); };
  await Promise.all([
    first(1440, 900, 1, 'desktop-first.png'), first(390, 844, 2, 'mobile-first.png'),
    full(1440, 900, 1, path.join(here, 'desktop-full.png')), full(390, 844, 1, path.join(here, 'mobile-full.png')),
  ]);
}
await browser.close();
