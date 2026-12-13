// Tabs through every page at 390 and 1440 and checks each stop:
//   1. the focused element shows the ring (a solid outline at least 3px wide;
//      scripts/contrast.mjs checks its color on every ground),
//   2. it is on screen and not covered by the header or the phone call bar, and
//   3. its target is at least 48 CSS px tall and wide enough to press (links
//      inside a sentence are exempt, as WCAG 2.5.8 allows).
// It also counts stops, so a page that traps or drops focus shows up.
//   node scripts/check-focus.mjs <base-url> <paths.txt | /path/ ...> [--widths 390,1440]
// Exits 1 if any stop fails.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [390, 1440];
const [base, ...rest] = args;
const paths = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest;
if (!base || !paths.length) { console.error('usage: node scripts/check-focus.mjs <base-url> <paths.txt | /path/ ...> [--widths 390,1440]'); process.exit(2); }

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, stops = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 }, reducedMotion: 'reduce', timezoneId: 'America/Denver' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'load' });
    const want = await page.evaluate(() => [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => { const cs = getComputedStyle(el); return !el.disabled && el.tabIndex >= 0 && cs.visibility !== 'hidden' && el.getClientRects().length > 0 && !el.closest('details:not([open]) > :not(summary)') && !el.closest('.trap'); }).length);
    const found = [];
    let n = 0;
    for (; n < want + 5; n++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(25);
      const s = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const first = el.getClientRects()[0] || r;
        const name = el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : '') + ` "${(el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
        const vw = innerWidth, vh = innerHeight;
        const cx = Math.min(vw - 1, Math.max(0, first.left + Math.min(first.width / 2, 12))), cy = first.top + Math.min(first.height / 2, 12);
        const top = document.elementFromPoint(cx, cy);
        const covered = !(top && (el.contains(top) || top.contains(el)));
        // inline: a link inside a line of text (its parent has other text)
        const inline = cs.display === 'inline' && [...el.parentElement.childNodes].some((x) => x !== el && x.nodeType === 3 && x.textContent.trim());
        return { name, outline: cs.outlineStyle, ow: parseFloat(cs.outlineWidth), shadow: cs.boxShadow, w: r.width, h: r.height, on: r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw, covered, inline, seen: el.dataset.seen === '1', mark: (el.dataset.seen = '1') };
      });
      if (!s) break;       // focus left the page: the round is over
      if (s.seen) break;   // back at the first stop
      stops++;
      const why = [];
      if (s.outline !== 'solid' || s.ow < 3) why.push(`no 3px outline (${s.outline} ${s.ow}px)`);
      if (!s.on) why.push('off screen');
      else if (s.covered) why.push('covered by another element');
      if (!s.inline && (s.w < 44 || s.h < 47.5)) why.push(`target ${Math.round(s.w)} by ${Math.round(s.h)}`);
      if (why.length) found.push(`${s.name}: ${why.join(', ')}`);
    }
    if (n < want) found.push(`focus stopped after ${n} of ${want} stops`);
    if (found.length) { bad += found.length; console.log(`${p} @${w}`); for (const f of found.slice(0, 10)) console.log('   ' + f); }
  }
  await ctx.close();
  console.log(`focus @${w}: ${paths.length} pages tabbed`);
}
await browser.close();
console.log(`${stops} focus stops checked`);
console.log(bad ? `${bad} focus problem(s)` : 'every stop shows the ring, sits on screen, and is big enough');
process.exit(bad ? 1 : 0);
