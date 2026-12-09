// Turns the crawl (docs/crawl/*.md) into the site's markdown content:
//   blog posts  -> src/content/posts/<slug>.md
//   other pages -> src/content/pages/<path>.md
// Words are never changed. Only this is done mechanically: dashes follow the
// house rule (scripts/lib/text.mjs), the serial comma is added to plain lists,
// old-site links become paths on this site, and headings are leveled.
// Pages are written once and then edited by hand (pass --force to overwrite);
// posts are always rewritten.
//
// usage: node scripts/import-content.mjs [--force] [--wb <dir of archived html>]
// With --wb, inline links are restored from archived copies of the old pages
// (the crawl kept only the text).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseHTML } from 'linkedom';
import { fixDashes, fixSerial } from './lib/text.mjs';
import { internalPath, ALIASES } from './lib/aliases.mjs';
import { urlMap } from './lib/csv.mjs';

// The videos' own titles on YouTube, for the frame's accessible name.
const VIDEO_TITLES = { aMVNcvjN6Qs: 'Happy Tail: Paralyzed dog receives custom wheelchair from engineering students!' };
const args = process.argv.slice(2);
const force = args.includes('--force');
const wbDir = args.includes('--wb') ? args[args.indexOf('--wb') + 1] : null;
const crawl = 'docs/crawl';
const index = JSON.parse(readFileSync(join(crawl, '_index.json'), 'utf8'));

// Pages built by hand in src/pages, or not carried over (docs/url-map.csv says where each goes).
const SKIP = new Set(['/', '/home1/', '/checkout/', '/mega-menu/', '/rh-header/', '/dashboard/', '/portal/', '/petpoint-2/',
  '/givetokittens/', '/hito/', '/lea/', '/luncheon/', '/breakfast/', '/events/',
  '/about/staff/', '/about/board/', '/resources/blog/', '/calendar/']);

const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const serialLog = [];
const linkLog = [];

const yaml = (v) => JSON.stringify(v);
const clean = (s, where) => fixSerial(fixDashes(s.replace(/ /g, ' ').replace(/[ \t]+/g, ' ').trim()), where ? serialLog[where] ??= [] : null);

// Where each old address lives now (docs/url-map.csv), so body links go straight there.
const map = new Map(urlMap().map((r) => [r.old.endsWith('/') ? r.old : `${r.old}/`, r]));
const deadLinks = [];
const ALIASED = new Set(Object.values(ALIASES));
// A link as it should be written on this site, or null when the old page it pointed at is gone.
// The page title is the only H1. Empty headings go, and no heading skips a
// level on the way down (an H4 right after the title becomes an H2).
function fixHeadings(md) {
  let prev = 1;
  return md.split('\n').filter((l) => !/^#{1,6}\s*$/.test(l)).map((l) => {
    const m = l.match(/^(#{1,6}) (.*)$/);
    if (!m) return l;
    if (/^#+$/.test(m[2])) return m[2].replace(/#/g, '\\#'); // a press release's closing "###" is text, not a heading
    prev = Math.max(2, Math.min(m[1].length, prev + 1));
    return `${'#'.repeat(prev)} ${m[2]}`;
  }).join('\n').replace(/\n{3,}/g, '\n\n');
}

function link(url, where = '') {
  let u = url.trim();
  if (/^www\./.test(u)) u = `https://${u}`;
  const p = internalPath(u);
  if (p == null) return u;
  const [path, hash] = p.split('#');
  const row = map.get(path) ?? (ALIASED.has(path) ? { status: 'kept' } : undefined);
  if (!row || row.status === '410') { deadLinks.push(`${where}  ${url}`); return null; }
  return (row.status === '301' ? row.target : path) + (hash ? `#${hash}` : '');
}

// Inline links from an archived copy: [{ text, href }] for links inside the page's own content.
function archivedLinks(file) {
  if (!wbDir) return [];
  const f = join(wbDir, file.replace(/\.md$/, '.html'));
  if (!existsSync(f)) return [];
  const { document } = parseHTML(readFileSync(f, 'utf8'));
  const scope = document.querySelector('#main-content') ?? document.querySelector('article') ?? document.body;
  const out = [];
  for (const a of scope.querySelectorAll('.et_pb_text_inner a[href], .entry-content p a[href], .entry-content li a[href], .et_pb_toggle_content a[href], .et_pb_blurb_description a[href]')) {
    const text = a.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
    const href = a.getAttribute('href').trim();
    if (!text || text.length < 3 || href.startsWith('#') || href.startsWith('javascript')) continue;
    out.push({ text, href });
  }
  return out;
}

function convert(x) {
  const raw = readFileSync(join(crawl, x.file), 'utf8').split('\n## Background images')[0];
  const lines = raw.split('\n');
  const path = new URL(x.url).pathname;
  const title0 = x.title.replace(/\s+-\s+Roice-Hurst Humane Society\s*$/, '').trim();
  const meta = (lines.find((l) => l.startsWith('Meta description:')) ?? '').replace('Meta description:', '').trim();
  let body = lines.slice(lines.findIndex((l) => l.startsWith('Meta description:')) + 1);
  const post = {};
  const out = [];
  const flags = [];
  let h1 = null;
  const heads = body.filter((l) => /^#{1,6} /.test(l)).map((l) => l.match(/^#+/)[0].length);
  for (let i = 0; i < body.length; i++) {
    let l = body[i].trim();
    if (!l) continue;
    let m;
    if ((m = l.match(/^by (.+?) \| ([A-Z][a-z]{2}) (\d+), (\d{4}) \| (.+)$/))) {
      post.author = m[1].trim();
      post.date = `${m[4]}-${String(MONTHS[m[2]]).padStart(2, '0')}-${m[3].padStart(2, '0')}`;
      post.category = m[5].split(',')[0].split('|')[0].trim();
      continue;
    }
    if (l.startsWith('[IMG]') || l.startsWith('[BG]')) continue;
    if (l.startsWith('[FORM]')) { if (!/fields=s,searchsubmit/.test(l)) flags.push(l); continue; }
    if (l.startsWith('[EMBED]')) { flags.push(l); continue; }
    if ((m = l.match(/^\[BUTTON\] (.+?) -> (\S+)$/))) { const to = link(m[2], path); if (to) out.push(`[${clean(m[1])}](${to})`); continue; }
    if ((m = l.match(/^(#{1,6}) (.+)$/))) {
      if (m[1].length === 1 && !h1) { h1 = m[2].trim(); continue; }
      out.push({ h: m[1].length, text: clean(m[2], path) });
      continue;
    }
    if (l.startsWith('- ')) { out.push('- ' + clean(l.slice(2), path)); continue; }
    out.push(clean(l, path));
  }
  // Level the headings: the page title is the h1, so the body starts at h2.
  // Long "headings" on the old site were paragraphs set in a heading style; they become lead paragraphs.
  const hs = out.filter((o) => typeof o === 'object' && o.text.length <= 110).map((o) => o.h);
  const order = [...new Set(hs)].sort((a, b) => a - b);
  // Divi pages often use a smaller heading for the section and a larger one below it; keep the document order instead.
  const md = [];
  let prev = '';
  for (const o of out) {
    if (typeof o === 'object') {
      if (o.text.length > 110) { md.push('', o.text, ''); prev = 'p'; continue; }
      const level = Math.min(4, 2 + order.indexOf(o.h));
      md.push('', `${'#'.repeat(level)} ${o.text}`, ''); prev = 'h'; continue;
    }
    if (o.startsWith('- ')) { if (prev !== 'li') md.push(''); md.push(o); prev = 'li'; continue; }
    md.push('', o); prev = 'p';
  }
  let text = md.join('\n').replace(/\n{3,}/g, '\n\n').trim();

  // Restore inline links. Links come in page order, so each one is matched
  // to the next unlinked occurrence of its text.
  let cursor = 0;
  for (const { text: t, href } of archivedLinks(x.file)) {
    const needle = clean(t);
    if (!needle) continue;
    const to = link(href, path);
    if (!to) continue;
    const linked = (i) => /\[[^\]]*$/.test(text.slice(text.lastIndexOf('\n', i) + 1, i)) || text.slice(i + needle.length, i + needle.length + 2) === '](';
    const heading = (i) => text.slice(text.lastIndexOf('\n', i) + 1).startsWith('#');
    let at = text.indexOf(needle, cursor);
    while (at >= 0 && (linked(at) || heading(at))) at = text.indexOf(needle, at + 1);
    if (at < 0) { at = text.indexOf(needle); while (at >= 0 && (linked(at) || heading(at))) at = text.indexOf(needle, at + 1); }
    if (at < 0) { if (!text.includes(`](${to})`)) linkLog.push(`${path}  "${needle}" -> ${to}`); continue; }
    const md = `[${needle}](${to})`;
    text = text.slice(0, at) + md + text.slice(at + needle.length);
    cursor = at + md.length;
  }
  return { path, title: h1 ? clean(h1) : clean(title0), metaTitle: clean(title0), meta: clean(meta), text, post, flags };
}

let nPosts = 0, nPages = 0, kept = 0;
const flagged = [];
for (const x of index) {
  const path = new URL(x.url).pathname;
  if (SKIP.has(path) || x.status !== 200) continue;
  const c = convert(x);
  const isPost = Boolean(c.post.date);
  const first = (c.text.split('\n').find((l) => l && !/^[#\-\[]/.test(l)) ?? '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  let description = c.meta || first;
  if (description.length > 158) description = description.slice(0, 156).replace(/[\s,;:]+\S*$/, '') + '…';
  let fm, file;
  if (isPost) {
    file = join('src/content/posts', path.replace(/^\/|\/$/g, '') + '.md');
    fm = { title: c.title, date: c.post.date, author: c.post.author, category: c.post.category, description };
    nPosts++;
  } else {
    file = join('src/content/pages', path.replace(/^\/|\/$/g, '') + '.md');
    fm = { title: c.title, description };
    nPages++;
    // A page someone has worked on (anything beyond a title and description in its front matter) is never overwritten.
    const edited = existsSync(file) && /^(?!title:|description:)[a-zA-Z]+:/m.test(readFileSync(file, 'utf8').split('---')[1] ?? '');
    if (existsSync(file) && (!force || edited)) { if (c.flags.length) flagged.push(`${path}\n  ${c.flags.join('\n  ')}`); kept++; continue; }
  }
  // A post's YouTube embeds become its "videos" (shown under the text).
  let videos = '';
  if (isPost) {
    const ids = c.flags.map((f) => f.match(/youtube\.com\/embed\/([\w-]{11})/)?.[1]).filter(Boolean);
    if (ids.length) videos = `\nvideos:\n${ids.map((id) => `  - id: "${id}"\n    title: ${JSON.stringify(VIDEO_TITLES[id] ?? c.title)}`).join('\n')}`;
    c.flags = c.flags.filter((f) => !/youtube\.com\/embed\//.test(f));
  }
  if (c.flags.length) flagged.push(`${path}\n  ${c.flags.join('\n  ')}`);
  mkdirSync(dirname(file), { recursive: true });
  const head = Object.entries(fm).map(([k, v]) => `${k}: ${yaml(v)}`).join('\n') + videos;
  const note = c.flags.length && !isPost ? `\n<!-- from the old page, to place by hand:\n${c.flags.join('\n')}\n-->\n` : '';
  writeFileSync(file, `---\n${head}\n---\n${note}\n${fixHeadings(c.text)}\n`);
}
mkdirSync('docs/import', { recursive: true });
writeFileSync('docs/import/serial-commas.md', `# Serial commas added\n\nEach line is the start of a list in Roice-Hurst's own copy that was missing the comma before "and" or "or". The comma was added; no word changed. The approved lists are in scripts/lib/serial-ok.mjs.\n\n${Object.entries(serialLog).map(([p, a]) => `## ${p}\n\n${[...new Set(a)].map((s) => `- ${s}`).join('\n')}`).join('\n\n')}\n`);
writeFileSync('docs/import/forms-and-embeds.md', `# Forms and embeds found by the crawl\n\nEvery form and embed on the old pages. HANDOFF.md ("Forms and embeds") says what each one became.\n\n${flagged.map((f) => '```\n' + f + '\n```').join('\n\n')}\n`);
writeFileSync('docs/import/links-not-restored.md', `# Inline links to check\n\n## The link text was not found in the page text\n\n${linkLog.map((l) => `- ${l}`).join('\n')}\n\n## The old page the link pointed at no longer exists (the link was left out, the words stay)\n\n${[...new Set(deadLinks)].map((l) => `- ${l}`).join('\n')}\n`);
console.log(`import-content: ${nPosts} posts, ${nPages} pages (${kept} existing pages left alone), ${Object.values(serialLog).flat().length} serial commas, ${linkLog.length} links not placed, ${new Set(deadLinks).size} links to pages that no longer exist`);
