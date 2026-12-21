// One-time importer: turns the 31 blog posts in the crawl (docs/crawl/post--*.md)
// into src/content/posts/*.md, keeping each post's path, title, text, and
// headings as the old site has them. Nothing is fetched. Run from
// sites/matthewshouse/:
//   node scripts/import-posts.mjs            writes only posts that are not there yet
//   node scripts/import-posts.mjs --force    rewrites every post (hand edits are lost)
// After it runs, posts are edited by hand or in the CMS; docs/copy-changes.md
// lists every change made to the old site's words.
import fs from 'node:fs';
import path from 'node:path';

const force = process.argv.includes('--force');
const OUT = 'src/content/posts';
// Only six posts show a date on the old site (the blog index); the others have none.
const DATES = {
  'wild-west-relay-2025-fundraiser': '2025-08-08',
  '2024-gary-darling-grant-award-matthews-house': '2024-11-06',
  'noco-style': '2024-11-04',
  'celebrating-generosity-noco-unify': '2024-04-04',
  'nutrien-5-year-partnership': '2024-03-01',
  'you-are-the-fuel': '2021-02-26',
};
// The post's own photo where it is in src/assets/photos (docs/photos.md).
// Old posts point at images that are gone from the live site too; those posts stay text only.
const COVERS = {
  '2024-gary-darling-grant-award-matthews-house': ['darling-award-group.jpg', 'Staff and county commissioners with the Gary A. Darling award plaque.'],
  'celebrating-generosity-noco-unify': ['noco-unify-check.jpg', 'Five people hold a big check on the porch steps of a green house.'],
  'noco-style': ['noco-style-volunteers-steps.jpg', 'NoCO Style volunteers together on the front steps.'],
  'nutrien-5-year-partnership': ['landing-exterior-street.jpg', 'The Landing, seen from the street.'],
  'wild-west-relay-2025-fundraiser': ['wild-west-relay-2025.jpg', 'A relay team under the Run Windsor arch, with mountains behind.'],
};
// Kept whole (build task): no cuts, ever.
const WHOLE = new Set(['from-day-one', 'the-story-behind-our-logo']);
// Headings the old site set in capitals, in sentence case (docs/copy-changes.md).
const RECASE = {
  'LEARN, ADAPT, AND OVERCOME': 'Learn, adapt, and overcome',
  'BREAKING BARRIERS': 'Breaking barriers',
  'A COLLABORATIVE COMMUNITY': 'A collaborative community',
};

const q = (s) => JSON.stringify(s);
let wrote = 0, kept = 0;
for (const f of fs.readdirSync('docs/crawl').filter((f) => f.startsWith('post--')).sort()) {
  const text = fs.readFileSync(`docs/crawl/${f}`, 'utf8');
  const slug = new URL(/^# SOURCE (\S+)/m.exec(text)[1]).pathname.replace(/^\/|\/$/g, '');
  const meta = JSON.parse(/^# META (.*)$/m.exec(text)?.[1] ?? '{}');
  const lines = text.split('\n');
  const start = lines.findIndex((l, i) => i > 3 && /^# \S/.test(l));
  const end = lines.findIndex((l, i) => i > start && /^## The Matthews House\s*$/.test(l));
  const title = lines[start].replace(/^# /, '').trim();
  const body = [];
  for (let l of lines.slice(start + 1, end)) {
    l = l.replace(/\s+$/, '').replace(/^\s+/, '');
    if (/^#{2,6}\s*$/.test(l) || l === '**') continue; // empty headings and a stray "**"
    const h = /^#{2,6} (.*)$/.exec(l);
    if (h) {
      const t = h[1].trim();
      if (/^https?:\/\/\S+$/.test(t)) { body.push(`[${t}](${t})`, ''); continue; }
      body.push(`## ${RECASE[t] ?? t}`, '');
      continue;
    }
    if (!l) continue;
    body.push(l, '');
  }
  const file = path.join(OUT, `${slug}.md`);
  if (fs.existsSync(file) && !force) { kept++; continue; }
  const front = [
    `title: ${q(title)}`,
    DATES[slug] && `date: ${q(DATES[slug])}`,
    `description: ${q(meta.description || body.find((l) => l && !l.startsWith('#')).split(/(?<=[.!?])\s/)[0])}`,
    COVERS[slug] && `cover: /photos/${COVERS[slug][0]}`,
    COVERS[slug] && `coverAlt: ${q(COVERS[slug][1])}`,
    WHOLE.has(slug) && 'whole: true',
  ].filter(Boolean);
  fs.writeFileSync(file, `---\n${front.join('\n')}\n---\n${body.join('\n').trim()}\n`);
  wrote++;
}
console.log(`import-posts: ${wrote} written, ${kept} already there`);
