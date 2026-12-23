// No photo is shown wider than its file (design review D14), counting the
// enlargement object-fit: cover makes when a box is a taller shape than the
// file, and the browser never picks a srcset file narrower than the photo is
// drawn while a wider one is on offer (its sizes attribute matches the layout). On every page at
// 1440 and 390, in Chrome, each picture's drawn width in CSS pixels is held to
// the width of the file it was made from (its width attribute, which the build
// sets from the file in src/assets/photos). A small photo in a wide band, or
// a pair stretched past its originals, fails. Run it with the other browser
// checks; it tries itself first on a stretched photo, so it is known to bite.
// Team portraits are held to 300 px drawn width as well (D15).
//   node scripts/check-sizes.mjs [base-url] [paths.txt | /path/ ...] [--widths 1440,390]
import { each, input, launch } from './lib/browser.mjs';
const run = input([1440, 390]);
const find = () => {
  const out = [];
  for (const img of document.querySelectorAll('img[width]')) {
    if (img.offsetParent === null || img.closest('[hidden]')) continue;
    const name = (img.currentSrc || img.src).split('/').pop().split('?')[0];
    const file = +img.getAttribute('width'), fileH = +img.getAttribute('height');
    const box = img.getBoundingClientRect();
    // With object-fit: cover, a box taller than the file's shape scales the file up past the box's width.
    const cover = getComputedStyle(img).objectFit === 'cover' && fileH ? Math.max(1, (box.height / box.width) / (fileH / file)) : 1;
    const need = box.width * cover;
    // Team portraits are small files: each is drawn 300 px wide at most (design review D15).
    if (img.closest('.portrait') && box.width > 300.5) { out.push(`${name} is a portrait drawn ${Math.round(box.width)}px wide, over 300`); continue; }
    if (need > file + 1) { out.push(`${name} is drawn ${Math.round(need)}px wide from a ${file}px file`); continue; }
    // The file the browser chose from the srcset is at least as wide as the photo is drawn (D14).
    const set = (img.getAttribute('srcset') || '').split(',').map((c) => c.trim().split(/\s+/)).filter((c) => c[1]?.endsWith('w')).map(([u, w]) => ({ u: new URL(u, location.href).href, w: parseInt(w, 10) }));
    const chosen = img.currentSrc && set.find((c) => c.u === img.currentSrc);
    if (chosen && chosen.w + 1 < need && set.some((c) => c.w > chosen.w)) out.push(`${name}: the browser chose the ${chosen.w}w file for a photo drawn ${Math.round(need)}px wide (its sizes attribute is "${img.getAttribute('sizes')}")`);
  }
  return out;
};
{
  const b = await launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.setContent('<main><div style="width:1300px;height:500px"><img width="640" height="360" style="width:100%;height:100%;object-fit:cover" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div></main>');
  if (!(await p.evaluate(find)).length) { console.log('check-sizes: the self-test stretched photo was not caught'); process.exit(1); }
  await p.setContent('<main><div style="width:300px;height:400px"><img width="400" height="300" style="width:100%;height:100%;object-fit:cover" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div></main>');
  if (!(await p.evaluate(find)).length) { console.log('check-sizes: the self-test photo scaled up by object-fit: cover was not caught'); process.exit(1); }
  await p.setContent('<main><div style="width:1300px"><img width="640" height="360" style="width:100%;max-width:640px" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div></main>');
  if ((await p.evaluate(find)).length) { console.log('check-sizes: the self-test capped photo was refused'); process.exit(1); }
  await b.close();
}
let pages = 0, seen = 0;
const bad = await each(run, {}, async (page) => { pages++;
  // Scroll through, so every lazy photo has chosen its file.
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } await Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.addEventListener('load', r); i.addEventListener('error', r); setTimeout(r, 4000); }))); scrollTo(0, 0); });
  seen += await page.evaluate(() => document.querySelectorAll('img[width]').length); return page.evaluate(find); });
console.log(bad ? `check-sizes: ${bad} problem(s)` : `check-sizes: ${pages} page views at ${run.widths.join(' and ')} pixels, ${seen} pictures, none drawn wider than its file or from a srcset file narrower than drawn; the self-tests' stretched and cover-scaled photos were caught`);
process.exit(bad ? 1 : 0);
