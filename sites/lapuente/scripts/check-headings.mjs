// A section heading never stands alone over empty paper. The rule is one,
// on every page: on wide screens the heading sits beside its words and
// travels with them (position: sticky), and on narrow screens it sits right
// above them at full width.
// For every section with a heading (.split with a .split-head), at 1440,
// 1280, 1024, 768, 390, and 320, this checks:
//   1. side by side: the page is scrolled through the section in steps, and
//      whenever more of the words are on screen than the heading is tall, the
//      whole heading is on screen beside them;
//   2. side by side: the heading fits the screen, so all of it can be read;
//   3. stacked: the heading spans the container and the words start right
//      under it.
//   node scripts/check-headings.mjs <base-url> <paths.txt | /path/ ...> [--widths 1440,1280,1024,768,390,320]
// Exits 1 on any finding.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [1440, 1280, 1024, 768, 390, 320];
const [base = 'http://localhost:41151', ...rest] = args;
const paths = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest.length ? rest : ['/'];

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, sections = 0, steps = 0, longest = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    const found = await page.evaluate(async () => {
      const out = [];
      let n = 0, moved = 0, tallest = 0;
      const vh = innerHeight;
      const text = (el) => el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40);
      for (const section of document.querySelectorAll('.split')) {
        const head = section.querySelector(':scope > .split-head'), body = section.querySelector(':scope > .split-body, :scope > .quotes');
        if (!head || !body || !head.getClientRects().length) continue;
        n++;
        scrollTo(0, 0);
        const h = head.getBoundingClientRect(), b = body.getBoundingClientRect();
        const beside = h.right <= b.left + 1;
        if (!beside) {
          const wrap = section.getBoundingClientRect(), cs = getComputedStyle(section);
          const inner = wrap.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
          if (Math.abs(h.width - inner) > 1.5) out.push(`"${text(head)}": the stacked heading is ${h.width.toFixed(0)}px wide, not the container's ${inner.toFixed(0)}px`);
          if (b.top - h.bottom > 48) out.push(`"${text(head)}": ${(b.top - h.bottom).toFixed(0)}px of empty space between the heading and its words`);
          if (b.top < h.bottom - 1) out.push(`"${text(head)}": the words start above the end of the heading`);
          continue;
        }
        if (h.height > vh - 80) out.push(`"${text(head)}": the heading is ${h.height.toFixed(0)}px tall and cannot fit beside its words on a ${vh}px screen`);
        tallest = Math.max(tallest, b.height);
        const top = b.top + scrollY, end = top + b.height;
        for (let y = Math.max(0, top - vh + 120); y < end; y += 180) {
          scrollTo(0, y);
          await new Promise((r) => requestAnimationFrame(r));
          moved++;
          const hh = head.getBoundingClientRect(), bb = body.getBoundingClientRect();
          const seen = Math.min(bb.bottom, vh) - Math.max(bb.top, 0);
          if (seen > hh.height + 40 && (hh.top < -2 || hh.bottom > vh + 2)) {
            out.push(`"${text(head)}": at scroll ${Math.round(y)}, ${Math.round(seen)}px of its words are on screen and the heading is not (it runs ${Math.round(hh.top)} to ${Math.round(hh.bottom)})`);
            break;
          }
        }
      }
      scrollTo(0, 0);
      return { out, n, moved, tallest };
    });
    sections += found.n; steps += found.moved; longest = Math.max(longest, found.tallest);
    for (const f of found.out) { bad++; console.log(`FAIL ${p} @${w}: ${f}`); }
  }
  await ctx.close();
}
await browser.close();
console.log(bad ? `check-headings: ${bad} problem(s)` : `check-headings: ${sections} headed sections on ${paths.length} page(s) at ${widths.join(', ')}: every heading stays beside its words through ${steps} scroll positions (the longest section is ${Math.round(longest)}px), or sits right above them when stacked`);
process.exit(bad ? 1 : 0);
