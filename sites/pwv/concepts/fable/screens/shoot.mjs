// Screenshots for the "fable" concept.
// Run from the repo root, in the foreground, with a timeout:
//   timeout 180 node sites/pwv/concepts/fable/screens/shoot.mjs
// Add --checks to also print layout checks at every required width and save
// extra first-screen shots to a temp folder (they are not committed).
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const url = pathToFileURL(path.resolve(here, '../index.html')).href;
const checks = process.argv.includes('--checks');
const tmp = path.join(os.tmpdir(), 'pwv-fable-checks');
if (checks) fs.mkdirSync(tmp, { recursive: true });

const browser = await chromium.launch();

async function open({ width, height, scale = 1, reduce = false }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    reducedMotion: reduce ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  return { context, page };
}

// Scroll top to bottom so lazy images load, then return to the top.
async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 200));
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 200));
  });
}

const shots = [
  { name: 'desktop-first.png', width: 1440, height: 900 },
  { name: 'desktop-full.png', width: 1440, height: 900, full: true },
  { name: 'mobile-first.png', width: 390, height: 844, scale: 2 },
  { name: 'mobile-full.png', width: 390, height: 844, scale: 2, full: true },
];

for (const shot of shots) {
  const { context, page } = await open({ ...shot, reduce: Boolean(shot.full) });
  if (shot.full) await settle(page);
  // Re-encode as a palette PNG so the four shots stay small in the repo.
  const raw = await page.screenshot({ fullPage: Boolean(shot.full) });
  const info = await sharp(raw).png({ palette: true, quality: 90, effort: 9 }).toFile(path.join(here, shot.name));
  console.log('saved', shot.name, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
  await context.close();
}

if (checks) {
  const sizes = [
    [1440, 900], [1440, 1110], [1280, 720], [1024, 768], [768, 1024], [750, 900], [390, 844], [360, 740],
  ];
  for (const [width, height] of sizes) {
    const { context, page } = await open({ width, height });
    const report = await page.evaluate(() => {
      const vh = window.innerHeight;
      const box = (sel) => {
        const r = document.querySelector(sel).getBoundingClientRect();
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) };
      };
      const acts = [...document.querySelectorAll('.choice__act a')].map((a) => Math.round(a.getBoundingClientRect().bottom));
      const small = [...document.querySelectorAll('a, button')]
        .filter((a) => a.offsetParent !== null)
        .map((a) => ({ a, r: a.getBoundingClientRect() }))
        .filter(({ r }) => r.height < 47.5)
        .map(({ a, r }) => `${a.textContent.trim().slice(0, 24)} (${Math.round(r.height)})`);
      const verbs = [...document.querySelectorAll('.task__name em')].map((e) => {
        const range = document.createRange();
        range.selectNodeContents(e);
        const r = range.getBoundingClientRect();
        return `${e.textContent}:${Math.round(r.right)}`;
      });
      return {
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        h1: { ...box('h1'), size: getComputedStyle(document.querySelector('h1')).fontSize },
        photo: box('.hero__photo img'),
        choices: box('.choices'),
        lastActionBottom: Math.max(...acts),
        firstScreenHoldsChoices: Math.max(...acts) <= vh,
        tapTargetsUnder48: small,
        verbRightEdges: verbs,
        bodySize: getComputedStyle(document.body).fontSize,
      };
    });
    console.log(`\n${width}x${height}`, JSON.stringify(report));
    await page.screenshot({ path: path.join(tmp, `first-${width}x${height}.png`) });
    await context.close();
  }
  console.log('\ncheck shots in', tmp);
}

await browser.close();
