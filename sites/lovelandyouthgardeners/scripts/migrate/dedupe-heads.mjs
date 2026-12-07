// When a page head already shows a photo and a title, the body should not open
// with the same photo or a heading that repeats the title. This removes, near
// the top of each migrated page, (1) an image that is the page head's photo and
// (2) a first heading that repeats the page title. Logged to docs/content-edits.md.
//   node --experimental-strip-types scripts/migrate/dedupe-heads.mjs
import fs from 'node:fs';
import { pageConf } from '../../src/data/pages.ts';
const dir = 'src/content/pages';
// Near-matches count too: "LYG" is ignored, "&" reads as "and", and LYG's
// "position descriptions" is the same as this site's "roles".
const norm = (t) => t.replace(/[*_#]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/\blyg\b/g, '').replace(/position descriptions/g, 'roles').replace(/[^a-z0-9]/g, '');
const rows = [];
for (const f of fs.readdirSync(dir)) {
  const slug = f.replace(/\.md$/, '');
  const conf = pageConf[slug];
  if (!conf) continue;
  const file = `${dir}/${f}`;
  const src = fs.readFileSync(file, 'utf8');
  const [, fm, body] = src.match(/^(---\n[\s\S]*?\n---\n)([\s\S]*)$/);
  const title = (fm.match(/^title: "(.*)"$/m) || [])[1] || '';
  const lines = body.split('\n');
  // Only look at the opening: up to the first paragraph of real text.
  let firstText = lines.findIndex((l) => l.trim() && !/^!\[|^#{1,6} |^<p class="btn-row">/.test(l.trim()));
  if (firstText < 0) firstText = lines.length;
  const limit = Math.min(firstText + 1, 14);
  const drop = new Set();
  if (conf.photo) {
    lines.forEach((l, n) => { if (/^!\[/.test(l.trim()) && l.includes(`/${conf.photo})`)) { drop.add(n); rows.push([slug, 'the page head photo, repeated in the body', 'the page head already shows it']); } });
  }
  const h = lines.findIndex((l, n) => n < limit && /^#{1,6} /.test(l));
  if (h >= 0) {
    const t = norm(lines[h]);
    const keys = [conf.h1, title].filter(Boolean).map(norm).filter((k) => k.length >= 3);
    // The FAQ and Repair to Grow programs pages open with a real section heading.
    if (t && !['faqs', 'repair-to-grow-programs'].includes(slug) && keys.some((k) => t === k || t.startsWith(k) || k.startsWith(t))) { drop.add(h); rows.push([slug, `heading "${lines[h].replace(/^#+ /, '')}"`, 'repeats the page title']); }
  }
  if (drop.size) fs.writeFileSync(file, fm + lines.filter((_, n) => !drop.has(n)).join('\n').replace(/^\n+/, '\n'));
}
if (rows.length) fs.appendFileSync('docs/content-edits.md', '\n## Openings (design review round 2)\n\n| Page | Removed | Why |\n| --- | --- | --- |\n' + rows.map(([p, a, w]) => `| /${p} | ${a.replace(/\|/g, '\\|')} | ${w} |`).join('\n') + '\n');
for (const r of rows) console.log(r.join('  |  '));
console.log(`dedupe: ${rows.length} removal(s)`);
