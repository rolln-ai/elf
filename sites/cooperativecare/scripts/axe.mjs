// axe-core over a list of pages at phone and desktop widths. Uses the repo
// root's Playwright; pass the path to axe.min.js (npm i axe-core somewhere).
//   node scripts/axe.mjs <base-url> <path/to/axe.min.js> <out.json> [/path/ ...]
// Scrolls each page first so reveals have finished. Exits 1 on any serious
// or critical violation.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, writeFileSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
// Add --reduced anywhere to run with prefers-reduced-motion: reduce.
const argv = process.argv.slice(2);
const reduced = argv.includes('--reduced');
const [base, axePath, out, ...paths] = argv.filter((a) => a !== '--reduced');
const axe = readFileSync(resolve(axePath), 'utf8');
const browser = await chromium.launch();
const report = [];
let bad = 0;
for (const p of paths) {
  for (const w of [390, 1440]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, bypassCSP: true, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    await page.goto(base + p, { waitUntil: 'load' });
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(2600); // reveals and counting figures have finished
    await page.evaluate(axe);
    const r = await page.evaluate(() => window.axe.run(document, { resultTypes: ['violations'] }));
    const v = r.violations.map((x) => ({ id: x.id, impact: x.impact, help: x.help, nodes: x.nodes.map((n) => n.target.join(' ')).slice(0, 6) }));
    const serious = v.filter((x) => x.impact === 'serious' || x.impact === 'critical');
    // Blackbaud's and YouTube's own frames are theirs to fix; only this site's markup counts.
    const ours = serious.filter((x) => x.nodes.some((n) => !/iframe/.test(n)));
    bad += ours.length;
    report.push({ path: p, width: w, violations: v });
    console.log(`${p} @${w}: ${ours.length} serious/critical, ${v.length - serious.length} moderate/minor${v.length ? '  [' + v.map((x) => `${x.id}:${x.impact}`).join(', ') + ']' : ''}`);
    await ctx.close();
  }
}
writeFileSync(resolve(out), JSON.stringify(report, null, 2) + '\n');
await browser.close();
process.exit(bad ? 1 : 0);
