// Copy check (runs after `astro build`): flags list endings without a serial
// comma (", X and Y" / ", X or Y") and em dashes or spaced en dashes in the text
// visitors see: page text, alt, title, and meta/share text. PCCC's own verbatim
// sentences (docs/pccc-verbatim.txt) and the archived story bodies are skipped;
// those are listed in HANDOFF.md as suggested edits for PCCC.
//   node scripts/copy-check.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('dist/client') ? 'dist/client' : '.vercel/output/static';
const allow = fs.readFileSync('docs/pccc-verbatim.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#'));
const norm = (s) => s.replace(/\s+/g, ' ').trim();
// PCCC's archived stories (titles, summaries, bodies) are PCCC's text too.
const storyText = fs.readdirSync('src/content/stories').map((f) => fs.readFileSync(path.join('src/content/stories', f), 'utf8')).join('\n');
const storySentences = storyText.replace(/^(title|summary|imageAlt): "?(.*?)"?$/gm, '$2').split(/\n|(?<=[.!?])\s+/).map(norm).filter((t) => t.length > 20);
const allowed = [...allow.map(norm), ...storySentences];
const pcccish = (sent) => allowed.some((a) => a.includes(sent.replace(/…$/, '')) || sent.includes(a));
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
  if (/\/stories\/[^/]+\/index\.html$/.test(f)) html = html.replace(/<div class="prose">[\s\S]*?<\/div>/, ' ');
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|content)="([^"]*)"/g)].map((m) => m[1]);
  const text = html.replace(/<[^>]+>/g, '\n');
  const chunks = [...text.split('\n'), ...attrs].map((t) => norm(ent(t))).filter((t) => t.length > 3);
  for (const c of chunks) {
    for (const sent of c.split(/(?<=[.!?])\s+/)) {
      if (pcccish(sent)) continue;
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
