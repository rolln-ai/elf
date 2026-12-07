// Removes scraped Square Online artifacts that survived the first migration
// (multi-line image-link tiles, a broken link pasted eight times, escaped
// footnote stars, empty bold) and fixes a few typos. Each change is appended to
// docs/content-edits.md. Safe to rerun.
//   node scripts/migrate/cleanup.mjs
import fs from 'node:fs';
const dir = 'src/content/pages';
const BROKEN = '[Click here to see our volunteer opportunities](http://<a href=) ">';
const ops = [
  // [file, find (string or RegExp), replace, note]
  ['plan-your-visit', /\[\n\n!\[\]\([^)]*\)\n\n[^\n]*\n\n\]\(\/plan-your-visit#\w+\)\n\n/g, '', 'removed six Square image-link tiles that jumped within the page'],
  ['events', /\[\n\n\]\(\/garden-and-art-tour\)\n\n/g, '', 'removed an empty Square image-link tile'],
  ['volunteer-position-descriptions', `${BROKEN}**Farm volu** ${BROKEN}**nteers**`, '**Farm volunteers**', 'broken link and split label'],
  ['volunteer-position-descriptions', BROKEN, '', 'broken link (the URL was a fragment of HTML)'],
  ['volunteer-position-descriptions', 'Click on the title of each description to be directed to the volunteer activity you are interested in.', '[See the volunteer opportunities and sign up](/volunteer-opportunities).', 'the titles linked nowhere; one working link instead'],
  ['repair-to-grow', '**.**', '.', 'empty bold'],
  ['donate', '**.**', '.', 'empty bold'],
  ['s__stories__what-is-an-oxymel', '\\*\\*\\*(', '(', 'stray footnote stars'],
  ['community-programs', '**2026 DATES -**', '**2026 DATES:**', 'dash'],
  ['history', 'DevelopmentTimeline', 'Development Timeline', 'missing space'],
  ['s__stories__horticultural-therapy', '[Erica Wharton](mailto:programdirector@lovelandyouthgardeners.org)', 'Erica Wharton', 'retired address; the story is archived'],
  ['s__stories__volunteer-spotlight-january-2021', '[Erica Wharton](mailto:programdirector@lovelandyouthgardeners.org) for more information!.', 'Erica Wharton for more information!', 'retired address; the story is archived'],
];
const rows = [];
for (const [slug, find, rep, note] of ops) {
  const file = `${dir}/${slug}.md`;
  let s = fs.readFileSync(file, 'utf8');
  const before = s;
  s = typeof find === 'string' ? s.split(find).join(rep) : s.replace(find, rep);
  if (s !== before) { fs.writeFileSync(file, s); rows.push([slug, typeof find === 'string' ? find : 'Square tile markup', rep || '(removed)', note]); }
}
if (rows.length) {
  const esc = (t) => t.replace(/\|/g, '\\|').replace(/\n/g, ' ');
  fs.appendFileSync('docs/content-edits.md', '\n## Scraped artifacts (design review round 1)\n\n| Page | Before | After | Why |\n| --- | --- | --- | --- |\n' + rows.map(([p, a, b, w]) => `| /${p.replace(/__/g, '/')} | ${esc(a)} | ${esc(b)} | ${w} |`).join('\n') + '\n');
}
console.log(`cleanup: ${rows.length} edit(s)`);
