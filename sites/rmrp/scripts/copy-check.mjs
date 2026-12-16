// Copy check (runs after `astro build`) on the text visitors see: page text,
// alt, title, and meta/share text.
//   1. No em dashes or spaced en dashes anywhere, including in RMRP's
//      own words (docs/copy-changes.md lists each one that was replaced).
//   2. No run of three or more words in capitals in anything written for
//      this site.
//   3. List endings without a serial comma (", X and Y") in anything written
//      for this site. RMRP's own sentences are skipped in 2 and 3: any
//      sentence that appears in the crawl of their site (docs/crawl) stays as
//      they wrote it. docs/copy-check-ok.txt holds hand-checked sentences that
//      only look like a list.
//   node scripts/copy-check.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const ent = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// Compare on letters and digits only, so their sentences still match after the
// dash and comma fixes.
const flat = (t) => ent(t).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const crawl = flat(fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => /\.md$/.test(f)).map((f) => fs.readFileSync(path.join('docs/crawl', f), 'utf8')).join('\n'));
const ok = fs.existsSync('docs/copy-check-ok.txt') ? fs.readFileSync('docs/copy-check-ok.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map(flat) : [];
const theirs = (sent) => { const f = flat(sent); return ok.includes(f) || (f.length > 12 && crawl.includes(f)); };
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(admin|_astro|api)$/.test(f)) walk(p); } else if (p.endsWith('.html')) files.push(p); } };
walk(root);
// A list ending without a serial comma: "A, B and C".
const W = "[A-Za-z0-9$’'()/-]+";
const item = `${W}(?: ${W}){0,4}`;
const serial = new RegExp(`(^|[,:(] |\\b)(${item}), (${item}) (and|or) `);
const caps = /\b[A-Z]{2,}(?:[ ,]+[A-Z]{2,}){2,}\b/;
const problems = [];
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|content)="([^"]*)"/g)].map((m) => m[1]);
  const chunks = [...html.replace(/<(\/?)(a|em|b|i|abbr|strong|span)(\s[^>]*)?>/g, '').replace(/<[^>]+>/g, '\n').split('\n'), ...attrs].map((t) => norm(ent(t))).filter((t) => t.length > 3);
  for (const c of chunks) {
    if (/—| – |&mdash;|&#8212;/.test(c)) problems.push([f, 'dash', c]);
    // Capitals are judged by the run itself: their own run of capitals is in the crawl.
    if (caps.test(c) && !theirs(c) && !(c.match(new RegExp(caps, 'g')) ?? []).every((m) => crawl.includes(flat(m)))) problems.push([f, 'capitals', c]);
    for (const sent of c.split(/(?<=[.!?])\s+/)) {
      if (theirs(sent)) continue;
      const m = sent.match(serial);
      // "X and Y" inside a list that already ends ", and"/", or" is one compound item.
      const later = m ? sent.slice(m.index + m[0].length) : '';
      if (m && !/, (and|or) /.test(later)) problems.push([f, 'serial comma', sent]);
    }
  }
}
const uniq = [...new Map(problems.map((p) => [p[1] + p[2], p])).values()];
for (const [f, k, s] of uniq) console.log(`copy-check: ${k}: ${s.slice(0, 200)}  (${path.relative(root, f)})`);
console.log(`copy-check: ${files.length} pages, ${uniq.length} finding(s)`);
process.exit(uniq.length ? 1 : 0);
