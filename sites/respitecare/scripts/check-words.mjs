// Fails when a word in a heading (h1, h2, h3) or a button breaks across two
// lines, or runs past the edge of its heading, at any of the widths. Each word
// is measured with a DOM Range: a word whose pieces sit on more than one line
// was broken in the middle. Headings never use overflow-wrap or hyphens, so a
// word too wide for its column shows up here too.
//   node scripts/check-words.mjs <base-url> <paths.txt | /path/ ...> [--widths 1440,1366,1280,1180,1101,1024,768,390,320]
// Exits 1 on any finding.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = (wi >= 0 ? args.splice(wi, 2)[1] : '1920,1440,1366,1320,1280,1180,1101,1024,900,768,600,390,360,320').split(',').map(Number);
const [base = 'http://localhost:41130', ...rest] = args;
const paths = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest.length ? rest : ['/'];

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, words = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const found = await page.evaluate(() => {
      const out = [];
      let n = 0;
      const els = [...document.querySelectorAll('h1, h2, h3, .btn')].filter((el) => el.getClientRects().length && !el.closest('details:not([open]) > :not(summary)'));
      for (const el of els) {
        const box = el.getBoundingClientRect();
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let t = walker.nextNode(); t; t = walker.nextNode()) {
          const re = /\S+/g;
          let m;
          while ((m = re.exec(t.data))) {
            n++;
            const r = document.createRange();
            r.setStart(t, m.index);
            r.setEnd(t, m.index + m[0].length);
            const rects = [...r.getClientRects()].filter((q) => q.width > 0.5);
            const tops = new Set(rects.map((q) => Math.round(q.top / 4)));
            const right = Math.max(...rects.map((q) => q.right));
            const label = `${el.tagName.toLowerCase()}${el.className ? '.' + String(el.className).split(' ')[0] : ''} "${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 60)}"`;
            if (tops.size > 1) out.push(`${label}: "${m[0]}" breaks across ${tops.size} lines`);
            else if (right > box.right + 1 || right > document.documentElement.clientWidth) out.push(`${label}: "${m[0]}" runs ${Math.round(right - box.right)}px past its box`);
          }
        }
      }
      return { out, n };
    });
    words += found.n;
    if (found.out.length) { bad += found.out.length; console.log(`${p} @${w}`); for (const f of found.out) console.log('   ' + f); }
  }
  await ctx.close();
}
await browser.close();
console.log(`words: ${words} heading and button words on ${paths.length} pages at ${widths.length} widths, ${bad} broken`);
process.exit(bad ? 1 : 0);
