#!/usr/bin/env node
// Screenshots for the v2 redesign evidence (docs/v2/).
//   node scripts/shoot-v2.mjs <name>=<url> [...] [--out docs/v2/compare] [--first-only]
// For each name it saves <name>-1440-first.png, <name>-1440-full.jpg,
// <name>-390-first.png and <name>-390-full.jpg. Never overwrites: pick new names.
// Playwright comes from the repo root's node_modules; uses the local Chrome.
import { chromium } from 'playwright';
import { existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const out = resolve(outIdx >= 0 ? args[outIdx + 1] : 'docs/v2/compare');
const firstOnly = args.includes('--first-only');
const targets = args.filter((a) => /^[a-z0-9-]+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
for (const [name, url] of targets) {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500, colorScheme: 'light' });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    } catch {
      /* slow third-party trackers on the live site: shoot what loaded */
    }
    await page.waitForTimeout(1200);
    const first = join(out, `${name}-${w}-first.png`);
    if (existsSync(first)) {
      console.log('skip (exists)', first);
    } else {
      await page.screenshot({ path: first });
      console.log(first);
    }
    const full = join(out, `${name}-${w}-full.jpg`);
    if (!firstOnly && !existsSync(full)) {
      // scroll through once so lazy images load
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(600);
      await page.screenshot({ path: full, fullPage: true, type: 'jpeg', quality: 70 });
      console.log(full);
    }
    await ctx.close();
  }
}
await browser.close();
