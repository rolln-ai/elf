// Turns the crawled pages (docs/crawl/pages/*.md) into content files at
// src/content/pages/<slug>.md. It points images at the local copies, makes
// LYG links relative, unwraps Square's card links, fixes "mailto: " links, and
// replaces em dashes with a colon or a comma. Every changed sentence is listed
// in docs/content-edits.md so LYG can see each light edit.
//   node scripts/migrate/pages.mjs
// Files that already exist are left alone (they may be hand-edited); pass --force to overwrite.
import fs from 'node:fs';
const force = process.argv.includes('--force');
const imgs = JSON.parse(fs.readFileSync('docs/crawl/images.json', 'utf8'));
const pages = JSON.parse(fs.readFileSync('docs/crawl/pages.json', 'utf8'));
const CDNRE = /https:\/\/e1e4c142545787b1aab7\.cdn6\.editmysite\.com\/uploads\/b\/e1e4c142545787b1aab7e39046902c8c4eb9f08616b2d509187a0638e35949a2\/([^?\s"]+?)(?:\?[^)\s"]*)?(?=\)(?!_)|\s|")/g;
const edits = [];
fs.mkdirSync('src/content/pages', { recursive: true });
for (const p of pages) {
  if (p.path.startsWith('/product/') || p.path === '/s/shop') continue;
  const raw = fs.readFileSync(`docs/crawl/pages/${p.slug}.md`, 'utf8');
  let body = raw.split('\n').slice(4).join('\n');
  body = body.replace(CDNRE, (m, n) => (imgs[n] ? `../../assets/lyg/${imgs[n]}` : m));
  // [ ![img](src) ](href) -> image, then the link text cards: [ TEXT ](href) -> [Text](href)
  body = body.replace(/\[\s*\n+\s*(!\[[^\]]*\]\([^)]*\))\s*\n+\s*\]\([^)]*\)/g, '$1');
  body = body.replace(/\[\s*\n+\s*([^\]\n]+?)\s*\n+\s*\]\(([^)]*)\)/g, (m, t, h) => `[${t.trim()}](${h})`);
  body = body.replace(/\]\(mailto:\s+/g, '](mailto:');
  body = body.replace(/(?<!!)\[\]\([^)]*\)/g, '').replace(/^!$/gm, '');
  body = body.replace(/https?:\/\/(?:www\.)?lovelandyouthgardeners\.org(\/[^)\s"]*)?/g, (m, path) => path || '/');
  body = body.replace(/\\\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/ /g, ' ').trim();
  // Em dashes: "**Title** — text" (a list label) takes a colon, anything else a comma.
  body = body.split('\n').map((line) => {
    if (!/[—–]/.test(line)) return line;
    const fixed = line
      .replace(/(\*\*[^*]+\*\*|^-\s+\*\*[^*]+\*\*)\s*[—–]\s*/g, '$1: ')
      .replace(/(\w)\s*—\s*(\w)/g, '$1, $2')
      .replace(/\s+[–]\s+/g, ', ');
    if (fixed !== line) edits.push({ page: p.path, before: line.trim(), after: fixed.trim() });
    return fixed;
  }).join('\n');
  // A paragraph that is only a link (Square's "LEARN MORE" buttons) becomes a real button, in sentence case.
  const sentence = (t) => { const c = t.replace(/[*_]/g, '').replace(/!+$/, '').trim(); return /[a-z]/.test(c) ? c : c.charAt(0) + c.slice(1).toLowerCase(); };
  body = body.split('\n').map((line) => {
    const m = line.match(/^(?:#{1,6}\s*)?\[([^\]]+)\]\(([^)\s]+)\)\s*$/);
    if (!m || m[1].startsWith('!')) return line;
    return `<p class="btn-row"><a class="btn" href="${m[2]}">${sentence(m[1])} <span aria-hidden="true">→</span></a></p>`;
  }).join('\n');
  const title = p.title.replace(/\s*\|\s*Loveland Youth Gardeners\s*$/, '').trim();
  const fm = ['---', `title: ${JSON.stringify(title)}`, `description: ${JSON.stringify((p.description || '').trim())}`, `oldPath: ${JSON.stringify(p.path)}`, p.iframes?.length ? `video: ${JSON.stringify(p.iframes[0])}` : '', '---', ''].filter((l) => l !== '').join('\n');
  const file = `src/content/pages/${p.slug}.md`;
  if (!force && fs.existsSync(file)) continue;
  fs.writeFileSync(file, `${fm}\n\n${body}\n`);
}
const md = ['# Light edits to LYG\'s own words', '', 'The series writing rules ban em dashes. Where LYG\'s migrated text used one, it now uses a colon (after a bold label) or a comma. Each change is listed here.', '', '| Page | Before | After |', '| --- | --- | --- |', ...edits.map((e) => `| ${e.page} | ${e.before.replace(/\|/g, '\\|')} | ${e.after.replace(/\|/g, '\\|')} |`)].join('\n');
fs.writeFileSync('docs/content-edits.md', md + '\n');
console.log(fs.readdirSync('src/content/pages').length, 'pages,', edits.length, 'dash edits');
