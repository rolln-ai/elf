// Shared by the browser checks: the address and page list from the command
// line, and the repo root's Playwright.
//   node scripts/<check>.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../../package.json'));
export const { chromium } = require('playwright');
export const launch = () => chromium.launch({ channel: 'chrome' });
export const MISSING = '/a-page-that-is-not-here';
export const heightFor = (w) => ({ 320: 568, 390: 844, 768: 1024 })[w] ?? 900;
/** Every page in the build, when no list is given. */
export const built = () => readdirSync('.vercel/output/static', { recursive: true }).map(String).filter((f) => f.endsWith('.html') && !/^(admin|gone)\b|^404\.html$/.test(f)).map((f) => '/' + f.replace(/index\.html$/, '')).sort();
export function input(widths, paths = built()) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--widths');
  if (i >= 0) widths = args.splice(i, 2)[1].split(',').map(Number);
  const [base = 'http://localhost:41623', ...rest] = args;
  if (rest.length === 1 && existsSync(rest[0]) && !rest[0].startsWith('/')) paths = readFileSync(rest[0], 'utf8').split('\n').filter(Boolean);
  else if (rest.length) paths = rest;
  return { base: base.replace(/\/$/, ''), paths, widths };
}
// Every page at every width, a few at a time. look(page, path, width) returns a list of problems.
export async function each({ base, paths, widths }, options, look, lanes = 4) {
  const browser = await launch();
  const problems = [];
  for (const w of widths) {
    const queue = [...paths];
    await Promise.all(Array.from({ length: lanes }, async () => {
      const ctx = await browser.newContext({ viewport: { width: w, height: heightFor(w) }, ...options });
      const page = await ctx.newPage();
      for (let p; (p = queue.shift());) {
        await page.goto(base + p, { waitUntil: 'load' });
        for (const m of await look(page, p, w)) { problems.push(m); console.log(`FAIL ${p} @${w}: ${m}`); }
      }
      await ctx.close();
    }));
  }
  await browser.close();
  return problems.length;
}
