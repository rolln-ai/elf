// Finds content that is cut off sideways, including content hidden by a
// clipping ancestor. scrollWidth cannot see that: <body> clips overflow-x,
// so a table that is too wide is cut off without the page ever getting a
// sideways scrollbar.
// For every element this checks three things, with motion reduced so the
// painted edges are at rest:
//   1. its box ends inside the viewport,
//   2. its own text fits its own box, and
//   3. its content fits its box (scrollWidth) when it clips or scrolls.
// Decorative and off-screen-by-design elements are skipped (see SKIP).
//   node scripts/check-overflow.mjs <base-url> <paths.txt | /path/ ...> [--widths 320,390,1440] [--spacing]
// --spacing applies the WCAG 1.4.12 text spacing (line height 1.5, paragraph
// spacing 2em, letter spacing .12em, word spacing .16em) before measuring.
// 320 CSS px is also what a 1280 px window shows at 400% zoom (WCAG 1.4.10).
// Exits 1 if anything is cut off.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const si = args.indexOf('--spacing');
const spacing = si >= 0;
if (spacing) args.splice(si, 1);
const SPACING = '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }';
const wi = args.indexOf('--widths');
const widths = wi >= 0 ? args.splice(wi, 2)[1].split(',').map(Number) : [320, 390, 1440];
const [base, ...rest] = args;
const paths = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest;
if (!base || !paths.length) { console.error('usage: node scripts/check-overflow.mjs <base-url> <paths.txt | /path/ ...> [--widths 320,390,1440]'); process.exit(2); }

// Things that sit outside the viewport on purpose.
const SKIP = '.skip, .visually-hidden, [aria-hidden="true"], [aria-hidden="true"] *, details.menu:not([open]) .menu-panel, details.menu:not([open]) .menu-panel *';

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'load' });
    if (spacing) await page.addStyleTag({ content: SPACING });
    const found = await page.evaluate((skip) => {
      const vw = document.documentElement.clientWidth;
      const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : '');
      const out = [];
      for (const el of document.body.querySelectorAll('*')) {
        if (el.matches(skip)) continue;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
        // Visually hidden on purpose (clipped to nothing, still read aloud).
        if (cs.position === 'absolute' && /rect\(0(px)?,? 0(px)?,? 0(px)?,? 0(px)?\)/.test(cs.clip)) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const text = (el.textContent || '').trim();
        const hasOwnText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        // 1. A box with text or a control in it runs past either edge of the screen.
        if ((hasOwnText || el.matches('a, button, input, table, td, th')) && (r.right > vw + 1 || r.left < -1)) {
          out.push(`${name(el)} runs to ${Math.round(r.left)}..${Math.round(r.right)} of ${vw}: "${text.slice(0, 50)}"`);
          continue;
        }
        // 2. Text that does not fit its own box (a long word, a label that cannot wrap).
        if (hasOwnText && cs.display !== 'inline' && el.scrollWidth > el.clientWidth + 4) {
          out.push(`${name(el)} is ${el.clientWidth} wide and its text needs ${el.scrollWidth}: "${text.slice(0, 50)}"`);
          continue;
        }
        // 3. A box that clips or scrolls its content, and the content is wider than it.
        if (cs.overflowX !== 'visible' && el.scrollWidth > el.clientWidth + 1 && text) {
          out.push(`${name(el)} clips its content: ${el.scrollWidth} wide in ${el.clientWidth}`);
        }
      }
      return out;
    }, SKIP);
    if (found.length) { bad += found.length; console.log(`${p} @${w}`); for (const f of found.slice(0, 8)) console.log('   ' + f); }
  }
  await ctx.close();
  console.log(`overflow${spacing ? ' with text spacing' : ''} @${w}: ${paths.length} pages checked`);
}
await browser.close();
console.log(bad ? `${bad} cut-off element(s)` : 'nothing is cut off');
process.exit(bad ? 1 : 0);
