// Proves Haydn's rule on every photo on every page: paint never covers a face,
// and no crop cuts a face. For each photo it maps the faces in
// src/lib/faces.json through the photo's real crop (object-fit: cover and its
// object-position) at each screen size, and finds every painted edge that
// reaches into the photo (the brush path's own reach, from its bounding box).
// It fails when:
//   1. any part of a face in frame sits under a painted edge,
//   2. a face is cut by the top or bottom of the frame (eyes or chin lost), or
//   3. a photo with faces shows none of them whole.
// A face cut by the left or right side of the frame is allowed. When a photo
// fails, the check prints the object-position heights that would pass at that
// size, to help choose the photo's pos.
//   node scripts/check-faces.mjs <base-url> <paths.txt | /path/ ...> [--sizes 1440x900,390x844] [--ranges]
// --ranges prints the passing heights for every photo, not only failing ones.
// Exits 1 on any finding.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const ri = args.indexOf('--ranges');
const showRanges = ri >= 0;
if (showRanges) args.splice(ri, 1);
const si = args.indexOf('--sizes');
const sizes = (si >= 0 ? args.splice(si, 2)[1] : '1920x1080,1600x900,1440x900,1366x768,1280x720,1180x820,1024x768,900x1100,768x1024,600x900,390x844,320x568')
  .split(',').map((s) => s.split('x').map(Number));
const [base = 'http://localhost:41130', ...rest] = args;
const paths = rest.length === 1 && existsSync(rest[0]) ? readFileSync(rest[0], 'utf8').split('\n').filter(Boolean) : rest.length ? rest : ['/'];
const faces = JSON.parse(readFileSync(resolve(import.meta.dirname, '../src/lib/faces.json'), 'utf8')).photos;

const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0, photosChecked = 0;
for (const [w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
    const found = await page.evaluate(([faces, showRanges]) => {
      const out = [], info = [];
      let n = 0;
      // Where each painted edge's paint actually reaches, in page coordinates.
      const paint = [...document.querySelectorAll('svg.edge')].filter((e) => getComputedStyle(e).display !== 'none').map((e) => {
        const r = e.getBoundingClientRect();
        const bb = e.querySelector('path').getBBox();
        const k = r.height / 120;
        const down = e.classList.contains('edge--down');
        return down
          ? { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom - bb.y * k + scrollY }
          : { left: r.left, right: r.right, top: r.top + bb.y * k + scrollY, bottom: r.bottom + scrollY };
      });
      const hit = (a, b, t = 0) => a.left < b.right - t && a.right > b.left + t && a.top < b.bottom - t && a.bottom > b.top + t;
      const pct = (v, size) => (v.endsWith('%') ? parseFloat(v) / 100 : size ? parseFloat(v) / size : 0.5);
      // Faces of one photo at one object-position, in page coordinates.
      const place = (img, list, px, py) => {
        const r = img.getBoundingClientRect();
        const W = +img.getAttribute('width'), H = +img.getAttribute('height');
        const s = Math.max(r.width / W, r.height / H);
        const rw = W * s, rh = H * s;
        const ox = r.left + (r.width - rw) * px, oy = r.top + scrollY + (r.height - rh) * py;
        const frame = { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY };
        return { frame, boxes: list.map(([x0, y0, x1, y1]) => ({ left: ox + x0 * rw, right: ox + x1 * rw, top: oy + y0 * rh, bottom: oy + y1 * rh })) };
      };
      const problems = (img, list, px, py) => {
        const { frame, boxes } = place(img, list, px, py);
        const zones = paint.filter((z) => hit(z, frame));
        const errs = [];
        let whole = 0;
        boxes.forEach((b, i) => {
          if (!hit(b, frame)) return;
          if (b.top < frame.top - 0.5 || b.bottom > frame.bottom + 0.5) errs.push(`face ${i} is cut by the ${b.top < frame.top - 0.5 ? 'top' : 'bottom'} of the frame`);
          const vis = { left: Math.max(b.left, frame.left), right: Math.min(b.right, frame.right), top: Math.max(b.top, frame.top), bottom: Math.min(b.bottom, frame.bottom) };
          for (const z of zones) if (hit(vis, z, 1)) { errs.push(`face ${i} is under paint by ${Math.round(Math.min(vis.bottom, z.bottom) - Math.max(vis.top, z.top))}px`); break; }
          if (b.left >= frame.left - 0.5 && b.right <= frame.right + 0.5 && b.top >= frame.top - 0.5 && b.bottom <= frame.bottom + 0.5) whole++;
        });
        if (list.length && !whole) errs.push('no face is whole in the frame');
        return errs;
      };
      for (const img of document.querySelectorAll('img[data-photo]')) {
        if (!img.getClientRects().length) continue;
        const name = img.dataset.photo;
        const list = faces[name];
        if (!list) { out.push(`${name}: not in src/lib/faces.json`); continue; }
        n++;
        const r = img.getBoundingClientRect();
        const [vx, vy] = getComputedStyle(img).objectPosition.split(' ');
        const px = pct(vx, r.width), py = pct(vy, r.height);
        const errs = problems(img, list, px, py);
        if (!errs.length && !showRanges) continue;
        const ok = [];
        for (let y = 0; y <= 100; y++) if (!problems(img, list, px, y / 100).length) ok.push(y);
        const ranges = [];
        for (const y of ok) { const last = ranges.at(-1); if (last && y === last[1] + 1) last[1] = y; else ranges.push([y, y]); }
        const line = `${name} (${Math.round(r.width)}x${Math.round(r.height)}, pos ${vx} ${vy}): ${errs.join('; ') || 'passes'}. Heights that pass here: ${ranges.length ? ranges.map(([a, b]) => (a === b ? `${a}%` : `${a}% to ${b}%`)).join(', ') : 'none, so this frame cannot hold this photo'}`;
        if (errs.length) out.push(line); else if (showRanges) info.push(line);
      }
      return { out, info, n };
    }, [faces, showRanges]);
    if (found.info.length) { console.log(`${p} @${w}x${h} (passing)`); for (const f of found.info) console.log('   ' + f); }
    photosChecked += found.n;
    if (found.out.length) { bad += found.out.length; console.log(`${p} @${w}x${h}`); for (const f of found.out) console.log('   ' + f); }
  }
  await ctx.close();
}
await browser.close();
console.log(`faces: ${photosChecked} photo views on ${paths.length} pages at ${sizes.length} sizes, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
