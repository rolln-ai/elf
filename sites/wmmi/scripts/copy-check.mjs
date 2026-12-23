// Copy check (runs after `astro build`) on the text visitors see: page text,
// alt, title, and meta/share text.
//   1. No hyphens set as dashes ("word - word") anywhere, Bikes Together's own words
//      included (docs/copy-changes.md lists each one that was replaced). No em
//      dashes or spaced en dashes either, except in Bikes Together's own sentences that
//      have one: each such sentence is listed word for word, as a "dash: " line
//      in docs/copy-check-ok.txt, and must also be in the crawl. A listed
//      sentence that no page shows any more is a finding too, so the list
//      stays exact.
//   2. No run of three or more words in capitals in anything written for
//      this site.
//   3. List endings without a serial comma (", X and Y") in anything written
//      for this site. Bikes Together's own sentences are skipped in 2 and 3: any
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
// Bikes Together's own words: the crawl of bikestogether.org (link addresses dropped).
const crawlText = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => /\.(md|txt)$/.test(f) && !f.includes('education-volunteer')).map((f) => fs.readFileSync(path.join('docs/crawl', f), 'utf8').replace(/\]\([^)]*\)/g, ']'));
const crawl = flat(crawlText.join('\n'));
const okLines = fs.existsSync('docs/copy-check-ok.txt') ? fs.readFileSync('docs/copy-check-ok.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#')) : [];
const ok = okLines.filter((l) => !l.startsWith('dash: ')).map(flat);
const keptDash = new Set(okLines.filter((l) => l.startsWith('dash: ')).map((l) => norm(l.slice(6))));
const seenDash = new Set();
const theirs = (sent) => { const f = flat(sent); return ok.includes(f) || (f.length > 12 && crawl.includes(f)); };
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(admin|_astro|api)$/.test(f)) walk(p); } else if (p.endsWith('.html')) files.push(p); } };
walk(root);
// A list ending without a serial comma: "A, B and C".
const W = "[A-Za-z0-9$’'()/-]+";
const item = `${W}(?: ${W}){0,4}`;
const serial = new RegExp(`(^|[,:(] |\\b)(${item}), (${item}) (and|or) `);
const caps = /\b[A-Z]{2,}(?:[ ,]+[A-Z]{2,}){2,}\b/;
// A hyphen with a space on either side, between words, is a dash. "4:30pm - 6:30pm"
// counts too; "after-school", "3-18", and a list's own "- " do not.
const DASH = /—|\s–|–\s|&mdash;|&#8212;|[^\s-]\s+-{1,2}\s+\S|[\p{L}\p{N}]--[\p{L}\p{N}]/u;
const HYPHEN = /[^\s-]\s+-{1,2}\s+\S|[\p{L}\p{N}]--[\p{L}\p{N}]/u;
for (const s of ['Teaching Artist - Substitute', 'a musician - then', '“one” - two', 'one — two', 'one – two', 'one -- two']) if (!DASH.test(s)) throw new Error(`copy-check should flag "${s}"`);
for (const s of ['after-school', 'ages 3-18', 'September–May', '303-284-3639', '- a list', '3:00 PM–6:00 PM']) if (DASH.test(s)) throw new Error(`copy-check should allow "${s}"`);
const problems = [];
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|content)="([^"]*)"/g)].map((m) => m[1]);
  const chunks = [...html.replace(/<(\/?)(a|em|b|i|abbr|strong|span)(\s[^>]*)?>/g, '').replace(/<[^>]+>/g, '\n').split('\n'), ...attrs].map((t) => norm(ent(t))).filter((t) => t.length > 3);
  for (const c of chunks) {
    if (DASH.test(c)) {
      for (const sent of c.split(/(?<=[.!?])\s+/)) {
        if (!DASH.test(sent)) continue;
        if (HYPHEN.test(sent) || !keptDash.has(sent) || !(flat(sent).length > 12 && crawl.includes(flat(sent)))) problems.push([f, 'dash', sent]);
        else seenDash.add(sent);
      }
    }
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
for (const k of keptDash) if (!seenDash.has(k)) problems.push(['docs/copy-check-ok.txt', 'kept dash no page shows', k]);
const uniq = [...new Map(problems.map((p) => [p[1] + p[2], p])).values()];
for (const [f, k, s] of uniq) console.log(`copy-check: ${k}: ${process.env.FULL ? s : s.slice(0, 200)}  (${path.relative(root, f)})`);
console.log(`copy-check: ${files.length} pages, ${uniq.length} finding(s)`);
process.exit(uniq.length ? 1 : 0);
