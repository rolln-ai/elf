// No long page leaves its right side empty. On a wide screen, for every page
// with more than a screen and a half under its title band, this takes every row of text and every photo
// between the title band and the footer and counts the rows with nothing to
// the right of the eighth of the twelve columns, the measure the design
// review used. The last line of a paragraph and a short point in a list count
// too. No more than 48% of a page's rows may stop short (the review asked for
// "about 40%"; its worst page was at 96%).
//   node scripts/check-right.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,1280] [--list]
// --list prints every long page's share. Exits 1 on any finding.
import { each, input } from './lib/browser.mjs';
const li = process.argv.indexOf('--list');
if (li >= 0) process.argv.splice(li, 1);
const run = input([1440, 1280]);
const LIMIT = 0.48;
const shares = [];
const bad = await each(run, { reducedMotion: 'reduce' }, async (page, path, w) => {
  const r = await page.evaluate(() => {
    const main = document.querySelector('main'), grid = document.querySelector('.foot .grid');
    const cs = getComputedStyle(grid), tracks = cs.gridTemplateColumns.split(/\s+/).map(parseFloat);
    const line = grid.getBoundingClientRect().left + parseFloat(cs.paddingLeft) + tracks.slice(0, 8).reduce((a, b) => a + b, 0) + 7 * parseFloat(cs.columnGap); // the edge and eight columns
    const title = main.querySelector('.title, .scene')?.getBoundingClientRect();
    const top = title ? title.bottom : 0, boxes = [];
    const add = (b) => { if (b.width > 2 && b.height > 2 && b.top >= top - 1) boxes.push(b); };
    const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const t = walk.currentNode, el = t.parentElement;
      if (!t.data.trim() || el.closest('script, style, .sr-only, [hidden]') || !el.getClientRects().length) continue;
      const range = document.createRange(); range.selectNodeContents(t);
      for (const b of range.getClientRects()) add(b);
    }
    for (const el of main.querySelectorAll('img, video, iframe, .btn')) if (el.getClientRects().length && !el.closest('[aria-hidden="true"]')) add(el.getBoundingClientRect());
    // rows: every 12px step that has something in it
    const rows = new Map();
    for (const b of boxes) for (let y = Math.floor(b.top / 12); y <= Math.floor((b.bottom - 4) / 12); y++) rows.set(y, (rows.get(y) ?? false) || b.right > line + 2);
    const all = [...rows.values()];
    return { tall: document.documentElement.scrollHeight > innerHeight * 2 && main.getBoundingClientRect().bottom - top > innerHeight * 1.5, share: all.length ? all.filter((x) => !x).length / all.length : 0 };
  });
  if (!r.tall) return [];
  shares.push({ path, w, share: r.share });
  return r.share > LIMIT ? [`${Math.round(r.share * 100)}% of its rows have nothing to the right of column 8`] : [];
});
shares.sort((a, b) => b.share - a.share);
if (li >= 0) for (const s of shares) console.log(`${String(Math.round(s.share * 100)).padStart(3)}%  ${s.path} @${s.w}`);
const worst = shares[0];
console.log(bad ? `check-right: ${bad} problem(s)` : `check-right: ${shares.length} long page views at ${run.widths.join(' and ')} use their right side${worst ? `; the emptiest is ${worst.path} with ${Math.round(worst.share * 100)}% of its rows short of column 8` : ''}`);
process.exit(bad ? 1 : 0);
