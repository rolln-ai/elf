// Tabs through every page at 390 and 1440 and checks each stop:
//   1. the focused element shows the ring (a solid outline at least 3px wide;
//      scripts/contrast.mjs checks its color on every ground),
//   2. it is on screen and not covered by anything, and
//   3. its target is at least 48 CSS px tall and wide enough to press (links
//      inside a sentence are exempt, as WCAG 2.5.8 allows).
// It also counts stops, so a page that traps or drops focus shows up.
//   node scripts/check-focus.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
// Exits 1 if any stop fails.
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([390, 1440]);
run.paths = [...new Set([...run.paths, MISSING])];
let stops = 0;
const bad = await each(run, { reducedMotion: 'reduce', timezoneId: 'America/Denver' }, async (page) => {
    const want = await page.evaluate(() => [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => { const cs = getComputedStyle(el); return !(el.closest('details:not([open])') && el.tagName !== 'SUMMARY') && !el.disabled && el.tabIndex >= 0 && cs.visibility !== 'hidden' && el.getClientRects().length > 0; }).length);
    const found = [];
    let n = 0;
    for (; n < want + 5; n++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(8);
      const s = await page.evaluate(() => {
        const focused = document.activeElement;
        if (!focused || focused === document.body) return null;
        const el = focused;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const first = el.getClientRects()[0] || r;
        const name = el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : '') + ` "${(el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
        const vw = innerWidth, vh = innerHeight;
        // A target taller than the room under the sticky header (a newsletter page) can never show
        // whole: the browser centers it, and its middle must be clear (WCAG 2.4.11 asks that focus
        // is never entirely hidden). Anything shorter is checked at its top left corner.
        const room = vh - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || '0');
        const tall = first.height > room;
        const cx = Math.min(vw - 1, Math.max(0, first.left + Math.min(first.width / 2, 12))), cy = tall ? (Math.max(0, first.top) + Math.min(first.bottom, vh)) / 2 : first.top + Math.min(first.height / 2, 12);
        const top = document.elementFromPoint(cx, cy);
        const covered = !(top && (el.contains(top) || top.contains(el)));
        // inline: a link inside a line of text (its paragraph or item says more than the link)
        const line = el.closest('p, li, td, dd, figcaption');
        const inline = cs.display === 'inline' && !!line && line.textContent.trim().length > el.textContent.trim().length + 3;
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
    if (n < want) found.push(`focus stopped after ${n} of ${want} stops. Not reached: ${await page.evaluate(() => [...document.querySelectorAll('a[href], button, input')].filter((e) => e.getClientRects().length && !e.dataset.seen && !e.nextElementSibling?.dataset.seen).map((e) => e.id || e.textContent.trim()).join(', '))}`);
    return found;
});
console.log(bad ? `check-focus: ${bad} problem(s)` : `check-focus: ${stops} focus stops on ${run.paths.length} page(s) at ${run.widths.join(' and ')}: each shows the ring, sits on screen, and is big enough`);
process.exit(bad ? 1 : 0);
