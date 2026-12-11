// Loads every page at 390 and 1440 and fails on any console error, page
// error, failed request, or response of 400 and up (CSP violations show up
// as console errors).
//   node scripts/check-console.mjs <base-url> <paths.txt | /path/ ...>
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, ...rest] = process.argv.slice(2);
const paths = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest;
if (!base || !paths.length) { console.error('usage: node scripts/check-console.mjs <base-url> <paths.txt | /path/ ...>'); process.exit(2); }
const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, loads = 0;
for (const w of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 } });
  for (const p of paths) {
    const page = await ctx.newPage();
    const found = [];
    page.on('console', (m) => { if (m.type() === 'error') found.push('console: ' + m.text().slice(0, 200)); });
    page.on('pageerror', (e) => found.push('error: ' + String(e).slice(0, 200)));
    page.on('requestfailed', (r) => found.push(`failed: ${r.url()} ${r.failure()?.errorText || ''}`));
    page.on('response', (r) => { if (r.status() >= 400) found.push(`${r.status()}: ${r.url()}`); });
    await page.goto(base + p, { waitUntil: 'load' });
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
    await page.waitForLoadState('networkidle');
    loads++;
    if (found.length) { bad += found.length; console.log(`${p} @${w}`); for (const f of found.slice(0, 6)) console.log('   ' + f); }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(`${loads} page loads, ${bad} console error(s) or failed request(s)`);
process.exit(bad ? 1 : 0);
