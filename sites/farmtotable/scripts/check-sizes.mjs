// No photo is shown wider than its file (design review D14). On every page at
// 1440 and 390, in Chrome, each picture's drawn width in CSS pixels is held to
// the width of the file it was made from (its width attribute, which the build
// sets from the file in src/assets/photos). A small photo in a wide band, or
// a pair stretched past its originals, fails. Run it with the other browser
// checks; it tries itself first on a stretched photo, so it is known to bite.
//   node scripts/check-sizes.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
import { each, input, launch } from './lib/browser.mjs';
const run = input([1440, 390]);
const find = () => [...document.querySelectorAll('img[width]')]
  .filter((img) => img.offsetParent !== null && !img.closest('[hidden]'))
  .map((img) => ({ name: (img.currentSrc || img.src).split('/').pop().split('?')[0], file: +img.getAttribute('width'), drawn: img.getBoundingClientRect().width }))
  .filter((x) => x.drawn > x.file + 1)
  .map((x) => `${x.name} is drawn ${Math.round(x.drawn)}px wide from a ${x.file}px file`);

{
  const b = await launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.setContent('<main><div style="width:1300px;height:500px"><img width="640" height="360" style="width:100%;height:100%;object-fit:cover" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div></main>');
  if (!(await p.evaluate(find)).length) { console.log('check-sizes: the self-test stretched photo was not caught'); process.exit(1); }
  await p.setContent('<main><div style="width:1300px"><img width="640" height="360" style="width:100%;max-width:640px" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div></main>');
  if ((await p.evaluate(find)).length) { console.log('check-sizes: the self-test capped photo was refused'); process.exit(1); }
  await b.close();
}
let pages = 0, seen = 0;
const bad = await each(run, {}, async (page) => { pages++; seen += await page.evaluate(() => document.querySelectorAll('img[width]').length); return page.evaluate(find); });
console.log(bad ? `check-sizes: ${bad} problem(s)` : `check-sizes: ${pages} page views at ${run.widths.join(' and ')} pixels, ${seen} pictures, none drawn wider than its file; the self-test stretched photo was caught`);
process.exit(bad ? 1 : 0);
