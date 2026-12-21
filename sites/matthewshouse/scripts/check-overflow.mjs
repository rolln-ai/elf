// Finds content that is cut off sideways, including content hidden by a
// clipping ancestor. scrollWidth cannot see that: <body> clips overflow-x,
// so a table that is too wide is cut off without the page ever getting a
// sideways scrollbar.
// For every element this checks two things, with motion reduced:
//   1. its box ends inside the viewport,
//   2. its own text fits its own box, and
//   3. its content fits its box (scrollWidth) when it clips or scrolls. The
//      home's drawn sky and the winter photo crop their art on purpose, so
//      they are checked by 1 and 2 only.
// Decorative and off-screen-by-design elements are skipped (see SKIP).
//   node scripts/check-overflow.mjs [base-url] [paths.txt | /path/ ...] [--widths 320,390,1440] [--spacing]
// --spacing applies the WCAG 1.4.12 text spacing (line height 1.5, paragraph
// spacing 2em, letter spacing .12em, word spacing .16em) before measuring.
// 320 CSS px is also what a 1280 px window shows at 400% zoom (WCAG 1.4.10).
// Exits 1 if anything is cut off.
import { each, input } from './lib/browser.mjs';
const si = process.argv.indexOf('--spacing');
const spacing = si >= 0;
if (spacing) process.argv.splice(si, 1);
const SPACING = '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }';
const run = input([320, 390, 768, 1024, 1440]);

// Things that sit outside the viewport on purpose.
const SKIP = '.skip, .incomes thead, .incomes thead *, [aria-hidden="true"], [aria-hidden="true"] *, .sr, .sr *, svg, svg *';

const bad = await each(run, { reducedMotion: 'reduce' }, async (page) => {
  if (spacing) await page.addStyleTag({ content: SPACING });
  return page.evaluate((skip) => {
      const vw = document.documentElement.clientWidth;
      const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : '');
      const out = [];
      for (const el of document.body.querySelectorAll('*')) {
        if (el.matches(skip) || (el.closest('details:not([open])') && !el.closest('summary'))) continue;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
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
        //    The home head (.intro) clips the receiver's cord at the screen's edge on
        //    purpose, as in the concept; its words are checked as their own boxes above.
        if (cs.overflowX !== 'visible' && !el.matches('.intro, body, main') && el.scrollWidth > el.clientWidth + 1 && text) {
          out.push(`${name(el)} clips its content: ${el.scrollWidth} wide in ${el.clientWidth}`);
        }
      }
      return out;
    }, SKIP);
});
console.log(bad ? `check-overflow: ${bad} cut-off element(s)` : `check-overflow: nothing is cut off on ${run.paths.length} page(s) at ${run.widths.join(', ')}${spacing ? ' with wider text spacing' : ''}`);
process.exit(bad ? 1 : 0);
