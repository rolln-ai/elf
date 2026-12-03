// First-screen screenshots at 1440x900 and 390x844 with Playwright (Chrome).
// Usage: NODE_PATH=$(npm root -g) node shoot.mjs <list.json> <outDir> [--scale 2] [--ext png|jpg]
// list.json: [{ "name": "mockup-1", "url": "file:///… or https://…" }]
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [listFile, outDir, ...rest] = process.argv.slice(2);
const opt = (k, d) => (rest.includes(k) ? rest[rest.indexOf(k) + 1] : d);
const scale = Number(opt('--scale', '1'));
const ext = opt('--ext', 'png');
const list = JSON.parse(readFileSync(listFile, 'utf8'));
const sizes = [
  { w: 1440, h: 900, mobile: false },
  { w: 390, h: 844, mobile: true },
];

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const resolved = [];
await Promise.all(
  list.map(async (item) => {
    for (const s of sizes) {
      const ctx = await browser.newContext({
        viewport: { width: s.w, height: s.h },
        deviceScaleFactor: scale,
        isMobile: s.mobile,
        hasTouch: s.mobile,
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      const file = path.join(outDir, `${item.name}-${s.w}.${ext}`);
      try {
        const url = /^(https?|file):/.test(item.url) ? item.url : pathToFileURL(path.resolve(item.url)).href;
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
        await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
        await page.evaluate(() => document.fonts && document.fonts.ready);
        await page.waitForTimeout(url.startsWith('file:') ? 150 : 2500);
        await page.screenshot({ path: file, type: ext === 'jpg' ? 'jpeg' : 'png', ...(ext === 'jpg' ? { quality: 80 } : {}) });
        if (s.w === 1440) resolved.push({ name: item.name, url: page.url(), title: await page.title() });
        console.log('ok', file);
      } catch (e) {
        console.log('FAIL', item.name, s.w, String(e).slice(0, 120));
      }
      await ctx.close();
    }
  }),
);
await browser.close();
if (rest.includes('--urls')) writeFileSync(path.join(outDir, 'urls.json'), JSON.stringify(resolved, null, 2) + '\n');
