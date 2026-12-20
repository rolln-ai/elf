// No stat strip (design review D2; the brief: "numbers in sentences"). On
// every page at 1440 and 390, in Chrome, this finds each big-number figure: an
// element whose own text is a number with at most a short unit ("98,000",
// "+29,718 more pounds", "$32,298", "100+", "2025") set at 32 pixels or more.
// Three or more of them in a row, with fewer than 25 words of other text
// between each and the next, is a stat strip, a ledger, or a counter row, and
// fails. A year heading over a list of posts passes: the list is words.
// It tries itself first on a made-up strip, so it is known to bite.
//   node scripts/check-figures.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
import { each, input, launch } from './lib/browser.mjs';
const run = input([1440, 390]);
const BIG = 32, GAP = 25, RUN = 3;
const find = ([big, gap, run]) => {
  const FIG = /^[+−-]?\$?\d[\d,.]*\+?%?(\s+\S+){0,3}$/;
  const figs = new Set();
  const items = [];
  const walk = document.createTreeWalker(document.querySelector('main') ?? document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    if (n.nodeType === 3) {
      if ([...figs].some((f) => f.contains(n))) continue;
      const el = n.parentElement;
      if (!el || el.closest('[hidden]') || el.offsetParent === null) continue;
      const w = n.textContent.trim().split(/\s+/).filter(Boolean).length;
      if (w) items.push({ words: w });
      continue;
    }
    const el = n, text = el.textContent.replace(/\s+/g, ' ').trim();
    if (!text || !FIG.test(text) || [...figs].some((f) => f.contains(el))) continue;
    if (el.closest('[hidden]') || el.offsetParent === null) continue;
    // The outermost element that holds just the figure, at the size it is drawn.
    const size = Math.max(...[el, ...el.querySelectorAll('*')].map((x) => parseFloat(getComputedStyle(x).fontSize)));
    if (size >= big) { figs.add(el); items.push({ figure: text, size }); }
  }
  const runs = [];
  let cur = [], words = 0;
  for (const it of items) {
    if (!it.figure) { words += it.words; continue; }
    if (cur.length && words >= gap) { if (cur.length >= run) runs.push(cur); cur = []; }
    cur.push(`${it.figure} (${Math.round(it.size)}px)`); words = 0;
  }
  if (cur.length >= run) runs.push(cur);
  return runs.map((r) => `a run of ${r.length} big-number figures: ${r.join(', ')}`);
};

// Self-test on a made-up page: a ledger fails, the same numbers in sentences pass.
{
  const b = await launch(); const p = await b.newPage();
  await p.setContent('<main><h2 style="font-size:60px">98,000</h2><p>pounds donated</p><h2 style="font-size:60px">+29,718</h2><p>more pounds</p><h2 style="font-size:60px">940</h2><p>volunteer hours</p></main>');
  if (!(await p.evaluate(find, [BIG, GAP, RUN])).length) { console.log('check-figures: the self-test strip was not caught'); process.exit(1); }
  await p.setContent('<main><p style="font-size:20px">In 2025, the farm yielded 39,756 pounds of cabbage, 38,800 pounds of broccoli, and 15,173 pounds of winter squash, totaling 98,999 pounds.</p><h2 style="font-size:60px">2025</h2><ol><li>A season of impact, with the whole crew in the field, every morning of the week, rain or shine, from the first frost to the last harvest of the year</li></ol><h2 style="font-size:60px">2024</h2><ol><li>Another season, with the whole crew in the field, every morning of the week, rain or shine, from the first frost to the last harvest of the year</li></ol><h2 style="font-size:60px">2023</h2></main>');
  const fine = await p.evaluate(find, [BIG, GAP, RUN]);
  if (fine.length) { console.log(`check-figures: the self-test sentences were caught: ${fine}`); process.exit(1); }
  await b.close();
}
let pages = 0;
const bad = await each(run, {}, async (page) => { pages++; return page.evaluate(find, [BIG, GAP, RUN]); });
console.log(bad ? `check-figures: ${bad} problem(s)` : `check-figures: ${pages} page views at ${run.widths.join(' and ')} pixels, no run of ${RUN} or more big-number figures (${BIG}px and up, under ${GAP} words apart); the self-test strip was caught and sentences passed`);
process.exit(bad ? 1 : 0);
