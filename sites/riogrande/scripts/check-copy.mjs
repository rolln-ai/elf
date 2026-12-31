// Flags sentences on built pages that do not appear in the crawl of the org's site.
// The crawl is gitignored, so this check runs only where docs/crawl exists.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const crawl = 'docs/crawl';
const out = '.vercel/output/static';
if (!existsSync(crawl)) { console.log('check-copy: no crawl here, skipped'); process.exit(0); }
const norm = (s) => s.toLowerCase().replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, ' ').replace(/&#39;|&#x27;|[’‘]/g, "'").replace(/[“”]/g, '"')
  .replace(/[—–]/g, ' ').replace(/[^a-z0-9áéíóúñü&]+/g, ' ').trim();
const htmlDir = join(crawl, 'html');
const htmlText = existsSync(htmlDir) ? readdirSync(htmlDir).map((f) => readFileSync(join(htmlDir, f), 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')) : [];
const corpus = norm([...readdirSync(crawl).filter((f) => f.endsWith('.md') || f.endsWith('.txt') || f.endsWith('.json')).map((f) => readFileSync(join(crawl, f), 'utf8')), ...htmlText].join(' \n '));
const extra = existsSync('scripts/copy-allow.txt') ? readFileSync('scripts/copy-allow.txt', 'utf8').split("\n").filter((l) => !l.startsWith("#")).map(norm).filter(Boolean) : [];
const pages = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name === 'index.html') pages.push(p); } };
walk(out);
const only = process.argv[2];
let misses = 0;
for (const p of pages.sort()) {
  if (only && !p.includes(only)) continue;
  let html = readFileSync(p, 'utf8');
  const m = html.match(/<main[\s\S]*?<\/main>/); if (!m) continue;
  // Photo captions and stamps describe the photo, like alt text; the design review reads them instead.
  html = m[0].replace(/<(script|style|svg|figcaption)[\s\S]*?<\/\1>/g, ' ').replace(/<span class="stamp">[^<]*<\/span>/g, ' ');
  const blocks = html.split(/<\/?(?:p|h[1-6]|li|dt|dd|a|blockquote|small|figcaption|td|th|summary|strong|span|div|section)[^>]*>/).map((b) => b.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  const bad = [];
  for (const b of blocks) {
    for (const s of b.split(/(?<=[.!?:])\s+/)) {
      const n = norm(s);
      if (n.split(' ').length < 3) continue;
      // Times, dates, and addresses are facts set in a new format, not copy.
      if (/\b\d{1,2}(:\d\d)? ?(am|pm)\b|\b\d{2,5} [nsew]?\.? ?[\w ]{2,24}\b(st|ave|blvd|pkwy|dr)\b/i.test(s)) continue;
      if (/^(go to|learn more about|read|see|call|visit|join|watch|meet) /.test(n) && n.split(' ').length < 9) continue; // link labels
      if (corpus.includes(n) || extra.some((x) => n === x || x.includes(n))) continue;
      bad.push(s);
    }
  }
  if (bad.length) { misses += bad.length; console.log(`\n${p.replace(out, '')}`); for (const s of [...new Set(bad)]) console.log('  · ' + s); }
}
console.log(`\ncheck-copy: ${misses} sentence(s) not found in the crawl`);
