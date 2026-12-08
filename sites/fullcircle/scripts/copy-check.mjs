// Copy check (runs after `astro build`): flags list endings without a serial
// comma (", X and Y" / ", X or Y") and em dashes or spaced en dashes in the text
// visitors see: page text, alt, title, and meta/share text. Full Circle's own
// words are skipped: any sentence that appears in the crawl of their live site
// (docs/crawl), sentences in docs/fc-verbatim.txt, and anything marked
// data-verbatim. HANDOFF.md lists their typos as suggested edits.
//   node scripts/copy-check.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import { parseHTML } from 'linkedom';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const allow = fs.existsSync('docs/fc-verbatim.txt') ? fs.readFileSync('docs/fc-verbatim.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#')) : [];
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const readAll = (d) => fs.readdirSync(d, { recursive: true }).filter((f) => /\.(md|json)$/.test(f)).map((f) => fs.readFileSync(path.join(d, f), 'utf8')).join('\n');
const ent0 = (s) => s.replace(/&amp;/g, '&').replace(/&nbsp;|&#160;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const srcText = ent0(readAll('docs/crawl')).replace(/[*_`#>[\]]|\]\([^)]*\)/g, ' ').replace(/\\"/g, '"');
const srcSentences = srcText.split(/\n|"\s*[,:]\s*"|(?<=[.!?])\s+/).map((t) => norm(t.replace(/^\s*[\w-]+:\s*/, '').replace(/^"|"$/g, ''))).filter((t) => t.length > 8);
const allowed = [...allow.map(norm), ...srcSentences];
const flat = (t) => norm(t).toLowerCase().replace(/[“”"‘’'\\]/g, '');
const blob = flat(srcText.replace(/\n/g, ' '));
const theirs = (sent) => allowed.some((a) => a.includes(sent.replace(/…$/, '')) || sent.includes(a)) || blob.includes(flat(sent).replace(/[.…]+$/, ''));
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(admin|_astro|api)$/.test(f)) walk(p); } else if (p.endsWith('.html')) files.push(p); } };
walk(root);
const ent = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// A list ending without a serial comma: "A, B and C". The item before the comma
// must itself follow a comma or a list start, so "Pueblo, CO" style pairs pass.
const W = "[A-Za-z0-9$’'()/-]+";
const item = `${W}(?: ${W}){0,4}`;
const serial = new RegExp(`(^|[,:(] |\\b)(${item}), (${item}) (and|or) `);
const problems = [];
for (const f of files) {
  let html = fs.readFileSync(f, 'utf8');
  html = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
  if (html.includes('data-verbatim')) { const { document } = parseHTML(html); document.querySelectorAll('[data-verbatim]').forEach((n) => n.remove()); html = document.toString(); }
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|content)="([^"]*)"/g)].map((m) => m[1]);
  const text = html.replace(/<[^>]+>/g, '\n');
  const chunks = [...text.split('\n'), ...attrs].map((t) => norm(ent(t))).filter((t) => t.length > 3);
  for (const c of chunks) {
    for (const sent of c.split(/(?<=[.!?])\s+/)) {
      if (theirs(sent)) continue;
      if (/—| – /.test(sent)) problems.push([f, 'em dash', sent]);
      const m = sent.match(serial);
      // "X and Y" inside a list that already ends ", and"/", or" is one compound item.
      const later = m ? sent.slice(m.index + m[0].length) : '';
      if (m && !/, (and|or) /.test(later)) problems.push([f, 'serial comma', sent]);
    }
  }
}
const uniq = [...new Map(problems.map((p) => [p[1] + p[2], p])).values()];
for (const [f, k, s] of uniq) console.log(`copy-check: ${k}: ${s.slice(0, 160)}  (${path.relative(root, f)})`);
console.log(`copy-check: ${files.length} pages, ${uniq.length} finding(s)`);
process.exit(uniq.length ? 1 : 0);
