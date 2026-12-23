// No sentence broken into fragment paragraphs (design review D8). Hard line
// breaks copied from the old site once became paragraph breaks, so sentences
// stopped mid-line and started again as new paragraphs. This reads every list
// of paragraphs in src/content (each a JSON list of strings) and fails on a paragraph
// that ends without closing punctuation when the next one starts in lower case:
// the same sentence, split. Rejoin the lines with a space, changing no word.
// Verse and lettered steps keep their lines on purpose; they are listed below.
// It tries itself first on a made-up split, so it is known to bite.
//   node scripts/check-paragraphs.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import assert from 'node:assert/strict';

// Files whose short lines are the author's own layout, with the reason.
const KEEP = {};
const DIRS = ['src/content/settings', 'src/content/exhibits', 'src/content/people', 'src/content/news', 'src/content/events'];
const block = (s) => /^\s*(#|>|[-*+] |\d+\. |[a-z]\. |!\[|\||```|<)/.test(s);

export function fragments(body) {
  const paras = body.replace(/^---\n[\s\S]*?\n---\n/, '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const out = [];
  for (let i = 1; i < paras.length; i++) {
    const a = paras[i - 1], b = paras[i];
    if (block(a) || block(b)) continue;
    if (!/[.!?:;”"’)\]*_]$/.test(a) && /^[a-z(“"‘]/.test(b)) out.push(`…${a.slice(-40)}¶${b.slice(0, 40)}…`);
  }
  return out;
}

assert.equal(fragments('A sample sentence runs on. Originally\n\nfrom a sample town, it ends here.').length, 1, 'a split sentence must be caught');
assert.equal(fragments('One sentence ends here.\n\nanother starts in lower case.\n\n## A heading\n\nby a writer\n\n- a list').length, 0, 'whole paragraphs pass');

const bad = [];
let n = 0;
// Lists of whole lines (a schedule, a class list, the move's rows) are not paragraphs.
const LINES = /^(lines|curriculum|schedule|logistics|does|benefits|nights|classes|priorities|mailing|titleLines|donations|impact)$/;
function lists(v, at, key = '') {
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x === 'string')) { if (!LINES.test(key)) { n++; for (const x of fragments(v.join('\n\n'))) bad.push(`${at}: a sentence split into two paragraphs: ${x}`); } }
    else v.forEach((x, i) => lists(x, `${at}[${i}]`, key));
  } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) lists(x, `${at}.${k}`, k);
}
for (const d of DIRS) for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.json'))) {
  const p = `${d}/${f}`;
  if (KEEP[p]) continue;
  lists(JSON.parse(fs.readFileSync(p, 'utf8')), p);
}
for (const p of Object.keys(KEEP)) if (!fs.existsSync(p)) bad.push(`${p} is listed as kept by line in scripts/check-paragraphs.mjs, but is gone`);
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-paragraphs: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-paragraphs: ${n} lists of paragraphs, no sentence split into two paragraphs (${Object.keys(KEEP).length} files of verse or steps keep their lines on purpose); the self-test split was caught`);
