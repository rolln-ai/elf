// LYG's pages start their sections at h3, h4, or h6. Under each page's own h1,
// this makes the first Markdown heading an h2 and stops any level from being
// skipped after that. Safe to rerun.
//   node scripts/migrate/headings.mjs
import fs from 'node:fs';
const dir = 'src/content/pages';
let changed = 0;
for (const f of fs.readdirSync(dir)) {
  const file = `${dir}/${f}`;
  const src = fs.readFileSync(file, 'utf8');
  let prevIn = 1, prevOut = 1, fence = false;
  const out = src.split('\n').map((line) => {
    if (/^```/.test(line)) fence = !fence;
    const m = !fence && line.match(/^(#{1,6}) (.*)$/);
    if (!m) return line;
    const lvl = m[1].length;
    let o = lvl > prevIn ? Math.min(prevOut + 1, 6) : lvl === prevIn ? prevOut : Math.max(2, prevOut - (prevIn - lvl));
    if (o < 2) o = 2;
    prevIn = lvl; prevOut = o;
    return '#'.repeat(o) + ' ' + m[2];
  }).join('\n');
  if (out !== src) { fs.writeFileSync(file, out); changed++; }
}
console.log(`headings: ${changed} file(s) changed`);
