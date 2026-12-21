// One-time importer: turns the crawl's posts and one-off Wix pages into
// src/content/posts/*.md and src/content/articles/*.md, keeping CFTT's words as
// written. It strips Wix's furniture (bylines, read times, view counts, "Recent
// Posts"), turns buttons into links, points links at this site's own pages, and
// keeps a photo only when the site has it (src/assets/photos). It never
// overwrites a file that exists, since each was tightened by hand afterwards.
//   node scripts/import-crawl.mjs [--force]
import fs from 'node:fs';
import { EXTRA } from './images.mjs';
const force = process.argv.includes('--force');
const photos = JSON.parse(fs.readFileSync('docs/photos/_photos.json', 'utf8'));
const byUri = new Map();
for (const p of photos) byUri.set(p.src.split('/media/')[1], `/photos/${p.file.replace(/\.jpg$/, '.webp')}`);
for (const [raw, name] of Object.entries(EXTRA)) byUri.set(raw.replace(/_mv2/, '~mv2').replace(/\.jpg$/, ''), `/photos/${name}.webp`);
const local = (src) => {
  const m = /static\.wixstatic\.com\/media\/([^/]+)/.exec(src);
  if (!m) return null;
  const uri = decodeURIComponent(m[1]);
  if (byUri.has(uri)) return byUri.get(uri);
  const bare = uri.replace(/\.(jpe?g|png)$/i, '');
  return byUri.get(bare) ?? null;
};
const PINNED = { 'https://www.coloradogives.org/donate/ColoradoFarmtoTable': 'pinned:donate', 'https://www.coloradogives.org/story/0w7lze': 'pinned:campaign', 'https://www.coloradogives.org/organization/ColoradoFarmtoTable': 'pinned:organization', 'https://www.chaffeevolunteers.org/agency/detail/?agency_id=121250': 'pinned:volunteer' };
const href = (u) => {
  u = u.trim();
  if (PINNED[u]) return PINNED[u];
  const m = /^https?:\/\/(?:www\.)?coloradofarmtotable\.org(\/[^?#]*)?/.exec(u);
  if (m) return (m[1] || '/').replace(/(.)\/$/, '$1');
  return u;
};
const dropped = [];
function body(md, where) {
  return md
    .replace(/!\[([^\]]*)\]\(([^)]*)\)/g, (all, alt, src) => { const p = local(src); if (p) return `![${alt.trim() || 'PHOTO'}](${p})`; dropped.push(`${where}: ${alt || src.slice(0, 60)}`); return ''; })
    .replace(/\[Button: ([^\]]*)\]\(([^)]*)\)/g, (_, t, u) => `[${t}](${href(u)})`)
    .replace(/\[Embed: [^\]]*\]/g, '')
    .replace(/\]\((https?:[^)]*)\)/g, (_, u) => `](${href(u)})`)
    .replace(/^[​\s]*$/gm, '')
    .replace(/​/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
const yaml = (v) => JSON.stringify(v);
const MON = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
const day = (s) => { const m = /^([A-Z][a-z]{2}) (\d{1,2})(?:, (\d{4}))?$/.exec(s.trim()); return m ? `${m[3] ?? '2026'}-${MON[m[1]]}-${m[2].padStart(2, '0')}` : null; };

// Tags, by post title, from the tag pages.
const tagPages = fs.readdirSync('docs/crawl').filter((f) => f.startsWith('blog__tags__'));
const tagsOf = new Map();
for (const f of tagPages) {
  const t = fs.readFileSync(`docs/crawl/${f}`, 'utf8');
  const id = f.replace(/^blog__tags__|\.md$/g, '');
  for (const m of t.matchAll(/^## (.+)$/gm)) { const k = m[1].trim(); if (!tagsOf.has(k)) tagsOf.set(k, []); tagsOf.get(k).push(id); }
}
const cats = JSON.parse(fs.readFileSync('src/content/settings/categories.json', 'utf8')).categories;
let n = 0;
fs.mkdirSync('src/content/posts', { recursive: true });
for (const f of fs.readdirSync('docs/crawl').filter((x) => x.startsWith('post__'))) {
  const slug = f.replace(/^post__|\.md$/g, '');
  const out = `src/content/posts/${slug}.md`;
  if (fs.existsSync(out) && !force) continue;
  const t = fs.readFileSync(`docs/crawl/${f}`, 'utf8');
  const title = /^# (.+)$/m.exec(t)[1].trim();
  const lines = t.split('\n');
  const prof = lines.findIndex((l) => /profile\/[^)]*\/profile\)$/.test(l));
  const author = /^\[([^\]]*)\]/.exec(lines[prof])[1];
  const date = day(lines[prof + 2]);
  let i = prof + 3;
  let updated;
  while (i < lines.length && (/^\s*$/.test(lines[i]) || /min read$/.test(lines[i]) || /^Updated: /.test(lines[i]))) { if (/^Updated: /.test(lines[i])) updated = day(lines[i].slice(9)); i++; }
  const end = lines.findIndex((l, k) => k > i && /^\d+ views?$/.test(l.trim()));
  let rest = lines.slice(i, end > 0 ? end : undefined);
  const categories = [];
  while (rest.length && (/^\s*$/.test(rest.at(-1)) || /^- /.test(rest.at(-1)))) { const l = rest.pop(); if (/^- /.test(l)) { const c = cats.find((x) => x.label === l.slice(2).trim()); if (c) categories.unshift(c.id); } }
  let md = body(rest.join('\n'), `/post/${slug}`);
  // The first photo is the cover.
  let cover, coverAlt;
  const pic = /^!\[([^\]]*)\]\(([^)]*)\)\s*$/m.exec(md);
  if (pic && md.indexOf(pic[0]) < 400) { cover = pic[2]; coverAlt = pic[1]; md = md.replace(pic[0], '').replace(/\n{3,}/g, '\n\n').trim(); }
  const front = [
    `title: ${yaml(title)}`, `date: ${yaml(date)}`, updated && `updated: ${yaml(updated)}`, author !== 'Colorado Farm to Table' && `author: ${yaml(author)}`,
    `categories: ${yaml(categories)}`, `tags: ${yaml(tagsOf.get(title) ?? [])}`,
    cover && `cover: ${yaml(cover)}`, cover && `coverAlt: ${yaml(coverAlt === 'PHOTO' ? '' : coverAlt)}`,
  ].filter(Boolean).join('\n');
  fs.writeFileSync(out, `---\n${front}\n---\n\n${md}\n`);
  n++;
}
// The one-off pages kept as newsletter articles, issues, and committee pages.
const ARTICLES = JSON.parse(fs.readFileSync('scripts/articles.json', 'utf8'));
fs.mkdirSync('src/content/articles', { recursive: true });
for (const [slug, a] of Object.entries(ARTICLES)) {
  const out = `src/content/articles/${slug}.md`;
  if (fs.existsSync(out) && !force) continue;
  const t = fs.readFileSync(`docs/crawl/${slug}.md`, 'utf8');
  let md = body(t.slice(t.indexOf('\n---\n') + 5), `/${slug}`);
  const head = /^#{1,6} (.+)$/m.exec(md);
  const title = a.title ?? head?.[1].trim() ?? slug;
  if (head && head[1].trim() === title) md = md.replace(head[0], '').trim();
  const contents = [];
  if (a.kind === 'issue') md = md.replace(/^\[([^\]]+)\]\(([^)]+)\)$/gm, (_, l, h) => { contents.push({ label: l, href: h }); return ''; }).trim();
  const front = [`title: ${yaml(title)}`, `kind: ${yaml(a.kind ?? 'article')}`, a.date && `date: ${yaml(a.date)}`, a.issue && `issue: ${yaml(a.issue)}`, contents.length && `contents:\n${contents.map((c) => `  - label: ${yaml(c.label)}\n    href: ${yaml(c.href)}`).join('\n')}`].filter(Boolean).join('\n');
  fs.writeFileSync(out, `---\n${front}\n---\n\n${md}\n`);
  n++;
}
console.log(`import-crawl: ${n} files written`);
if (dropped.length) console.log(`import-crawl: photos the site does not have, left out:\n  ${dropped.join('\n  ')}`);
