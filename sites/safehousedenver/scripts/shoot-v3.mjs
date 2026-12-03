#!/usr/bin/env node
// First-screen screenshots at 1440x900 and 390x844 (and optional full page).
//   node scripts/shoot-v3.mjs <out-dir> name=<file-or-url> [...] [--full] [--dark]
// Saves <name>-1440.png and <name>-390.png (plus -full.jpg with --full).
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const out = resolve(args[0]);
const full = args.includes('--full');
const dark = args.includes('--dark');
mkdirSync(out, { recursive: true });
const targets = args.slice(1).filter((a) => a.includes('=')).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]);
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
for (const [name, src] of targets) {
  const url = /^https?:/.test(src) ? src : pathToFileURL(resolve(src)).href;
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1, isMobile: w < 500, hasTouch: w < 500, colorScheme: dark ? 'dark' : 'light' });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    } catch {}
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/${name}-${w}.png` });
    if (full) await page.screenshot({ path: `${out}/${name}-${w}-full.jpg`, fullPage: true, type: 'jpeg', quality: 72 });
    console.log(`${name}-${w}`);
    await ctx.close();
  }
}
await browser.close();
