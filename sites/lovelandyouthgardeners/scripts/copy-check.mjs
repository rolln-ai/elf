// Copy check (runs after `astro build`) over the text visitors see: page text,
// alt, title, aria-label, and meta/share text. It flags
//   - em dashes, and spaced hyphens or en dashes used as dashes,
//   - list endings without a serial comma (", X and Y" / ", X or Y"),
//   - the banned marketing words (empower, unlock, seamless, elevate, transform, journey),
//   - raw markdown left over from the scrape: "](", a line that is only "[" or "]",
//     "**", "__", or a line that starts with "#" and a space.
// LYG's own migrated text (marked data-verbatim) is held to the punctuation rules,
// since those edits are listed in HANDOFF.md, but may keep LYG's own word choices.
//   node scripts/copy-check.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import { parseHTML } from 'linkedom';
const root = '.vercel/output/static';
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const ent = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== '_astro') walk(p); } else if (p.endsWith('.html')) files.push(p); } };
walk(root);
// Items are short noun phrases (up to 3 words). Words that start a clause or a
// phrase rather than a list item ("both in people and", "including X and Y") end
// the match, which keeps sentences like "growth, both in people and in places" out.
const W = "[A-Za-z0-9$’'()/&.-]+";
const stop = "(?!(?:both|not|from|including|such|then|which|who|where|while|as|but|so|because|let|please|there|it|this|that|these|those|the first|we|they|you|she|he|i|from|along|well|etc)\\b)";
const item = `${stop}${W}(?: ${W}){0,2}`;
const serial = new RegExp(`(^|[,:(•] |\\b)(${item}), (${item}) (and|or) `, 'i');
const banned = /\b(empower\w*|unlock\w*|seamless\w*|elevat\w*|transform\w*|journey\w*)\b/i;
const chunksOf = (html) => {
  html = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ');
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|content)="([^"]*)"/g)].map((m) => m[1]);
  const text = html.replace(/<(br|\/p|\/li|\/h\d|\/div|\/td|\/th|\/figcaption|\/a)\b[^>]*>/g, '\n').replace(/<[^>]+>/g, '');
  return [...text.split('\n'), ...attrs].map((t) => norm(ent(t))).filter((t) => t.length > 3);
};
// Sentences that read as a serial-comma miss but are not lists.
const notLists = fs.readFileSync('docs/copy-allow.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#'));
const problems = [];
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  // Markdown artifacts, checked on every rendered text line, LYG's own text included.
  const lines = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/<(br|p|\/p|li|\/li|h\d|\/h\d|div|\/div|td|\/td|th|\/th|figcaption|\/figcaption|a|\/a)\b[^>]*>/g, '\n').replace(/<[^>]+>/g, '')
    .split('\n').map((t) => norm(ent(t))).filter(Boolean);
  for (const l of lines) {
    if (/\]\(|\*\*|(^|\s)__\w|\w__(\s|$)/.test(l) || /^[\[\]]$/.test(l) || /^#{1,6} /.test(l)) problems.push([f, 'markdown artifact', l]);
  }
  const { document } = parseHTML(html);
  const verb = [...document.querySelectorAll('[data-verbatim]')].map((n) => n.outerHTML).join('\n');
  document.querySelectorAll('[data-verbatim]').forEach((n) => n.remove());
  const ours = chunksOf(document.toString());
  const theirs = chunksOf(verb);
  for (const [c, isOurs] of [...ours.map((c) => [c, true]), ...theirs.map((c) => [c, false])]) {
    for (const sent of c.split(/(?<=[.!?])\s+/)) {
      if (/—/.test(sent)) problems.push([f, 'em dash', sent]);
      if (/\S – \S|\S - \S/.test(sent)) problems.push([f, 'spaced dash', sent]);
      const m = sent.match(serial);
      const later = m ? sent.slice(m.index + m[0].length) : '';
      if (m && !/, (and|or) /.test(later) && !notLists.some((a) => sent.includes(a))) problems.push([f, 'serial comma', sent]);
      if (isOurs && banned.test(sent)) problems.push([f, 'banned word', sent]);
    }
  }
}
const uniq = [...new Map(problems.map((p) => [p[1] + p[2], p])).values()];
for (const [f, k, s] of uniq) console.log(`copy-check: ${k}: ${s.slice(0, 170)}  (${path.relative(root, f)})`);
console.log(`copy-check: ${files.length} pages, ${uniq.length} finding(s)`);
process.exit(uniq.length ? 1 : 0);
