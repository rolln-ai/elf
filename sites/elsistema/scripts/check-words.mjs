// ESC's words stay as El Sistema Colorado wrote them. This compares the text in src/content
// with the crawl of elsistemacolorado.org (docs/crawl/), line by line and then sentence by
// sentence, and stops the build on a word, a capital, or a punctuation mark
// that is not theirs. A spelling slip "fixed" in passing fails here.
//
// Allowed without a listing:
//   - a dash (em, or en with spaces) set as other punctuation. The project's
//     writing rules require it, and docs/copy-changes.md lists each one;
//   - a heading's capitals, and the closing mark of a line;
//   - "to" for the dash in a range ("4:30pm to 6:30pm" for "4:30pm - 6:30pm");
//   - a phone number's punctuation, since each number is kept once in Settings;
//   - a label listed in docs/labels-ok.txt.
// Everything else is listed in docs/words-ok.txt with its reason. A listed line
// that no page uses any more fails too, so the list cannot go stale.
// Once ESC edits the site itself, its new words won't be in the crawl. Remove
// this check from "pnpm build" at cutover (HANDOFF.md, "Removing noindex").
//   node scripts/check-words.mjs            (exit 1 on any finding)
//   node scripts/check-words.mjs --dashes   also prints each dash set as other punctuation
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const OK = 'docs/words-ok.txt';
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const FACTS = { programs: site.programs, development: site.development, email: site.email, ein: site.ein, address: `${site.street}, ${site.city}, ${site.region} ${site.zip}` };

const clean = (s) => s
  .replace(/\{\{\s*([^{}]*?)\s*\}\}/g, (m, k) => FACTS[k] ?? m)
  .replace(/!\[((?:[^\]\\]|\\.)*)\]\((?:[^()]|\([^()]*\))*\)/g, ' ')
  .replace(/\[((?:[^\[\]\\]|\\.)*)\]\((?:[^()]|\([^()]*\))*\)/g, ' $1 ')
  .replace(/<(https?:[^>]+)>/g, '$1')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/\\([\\`*_{}[\]()#+.!|-])/g, '$1')
  .replace(/[*_]{1,3}/g, ' ')
  .replace(/[\u200b\u200c\u200d\ufeff]/g, '')
  // Squarespace runs an event's address together: "7480 BroadwayDenver, CO, 80221United States".
  .replace(/([a-z])Denver, CO,? (\d{5})(?:United States|USA)?/g, '$1, Denver, CO $2 ')
  .replace(/[’‘]/g, "'").replace(/[“”″]/g, '"').replace(/…/g, '...')
  .replace(/\(?(\d{3})\)?[ -.](\d{3})[-.](\d{4})/g, '$1-$2-$3')
  .replace(/ /g, ' ');
// Words, each with the punctuation after it. A dash that the rules replace reads as "~".
const WORD = /[\p{L}\p{N}]+(?:['.,/:@&-][\p{L}\p{N}]+)*/gu;
const RANGE = /(\d(?:\s?[ap]\.?m\.?)?|\bMonday|\bKindergarten|\bgrade)\s?[–-]\s?(?=\d{1,2}(?:[:\s]|[ap]m)|Friday|Thursday|Grade)/gi;
const split = (s) => {
  const t = clean(s).replace(RANGE, '$1 to ').replace(/—|(^|\s)[–-]+(?=\s|$)|(?<=\D)–(?=\D)/g, ' ~ ');
  const out = [];
  let last = 0, lead = '';
  for (const m of t.matchAll(WORD)) {
    const gap = t.slice(last, m.index).replace(/\s+/g, '');
    if (out.length) out.at(-1).after = gap; else lead = gap;
    out.push({ word: m[0], after: '' });
    last = m.index + m[0].length;
  }
  if (out.length) out.at(-1).after = t.slice(last).replace(/\s+/g, '');
  return { words: out, lead };
};

const crawl = fs.readdirSync('docs/crawl').filter((f) => f.endsWith('.md')).map((f) => {
  const text = fs.readFileSync(`docs/crawl/${f}`, 'utf8');
  const alts = [...text.matchAll(/!\[([^\]]+)\]/g)].map((m) => m[1]).join('\n\n');
  const { words } = split(`${text}\n\n${alts}`.replace(/^Source: .*$/m, ' ').replace(/^#{1,6} /gm, ' ').replace(/^\s*(?:[*+-]|\d+\.) /gm, ' ').replace(/^\s*\|?[-| ]{5,}$/gm, ' ').replace(/\|/g, ' '));
  const at = new Map();
  words.forEach((w, i) => { const k = w.word.toLowerCase(); if (!at.has(k)) at.set(k, []); at.get(k).push(i); });
  return { url: text.match(/^Source: https?:\/\/www\.elsistemacolorado\.org([^\s,]*)/m)?.[1] ?? '', words, at };
});
/** How much of a line is in one page of the crawl, by its runs of four words. */
function near(words, c) {
  const w = words.map((x) => x.word.toLowerCase());
  if (w.length < 8) return 0;
  c.runs ??= new Set(c.words.map((_, i) => c.words.slice(i, i + 4).map((x) => x.word.toLowerCase()).join(' ')));
  const runs = w.slice(3).map((_, i) => w.slice(i, i + 4).join(' '));
  return runs.filter((r) => c.runs.has(r)).length / runs.length;
}
const dashes = new Map();
/** null when ESC wrote it; otherwise the nearest thing they wrote. */
function differs(line, url, heading) {
  const { words } = split(line);
  if (!words.length) return null;
  let best = null;
  const own = crawl.filter((c) => c.url === url);
  // A page is held to its own wording. Another page's counts only where this one
  // has nothing close: ESC says some things twice, and not always the same way.
  const close = own.some((c) => near(words, c) > 0.6);
  for (const c of close ? own : [...own, ...crawl.filter((c) => c.url !== url)]) {
    next: for (const i of c.at.get(words[0].word.toLowerCase()) ?? []) {
      let why = null;
      const swaps = [];
      for (let k = 0; k < words.length; k++) {
        const mine = words[k], theirs = c.words[i + k];
        if (!theirs || mine.word.toLowerCase() !== theirs.word.toLowerCase()) continue next;
        if (!heading && mine.word !== theirs.word) why ??= `"${mine.word}" for "${theirs.word}"`;
        if (k < words.length - 1 && theirs.after.includes('~') && !mine.after.includes('~')) swaps.push(`${mine.word}${mine.after} ${words[k + 1].word}`);
        if (k < words.length - 1 && mine.after !== theirs.after && !theirs.after.includes('~') && !(heading && /^[()]*$/.test(mine.after + theirs.after))) why ??= `"${mine.word}${mine.after} ${words[k + 1].word}" for "${theirs.word}${theirs.after} ${c.words[i + k + 1]?.word}"`;
      }
      if (!why) { for (const d of swaps) dashes.set(`${url} ${d}`, [url, d]); return null; }
      best ??= why;
    }
  }
  return best ?? 'not in the crawl';
}
const sentences = (s) => s.split(/(?<=[.!?][”"’')*_]*)\s+(?=[\p{Lu}\d“"*_[(])/u);

const plain = (s) => clean(s).replace(/\s+/g, ' ').trim();
const listed = new Map();
// Headings, links, buttons, and captions already listed for check-labels.mjs.
for (const l of fs.readFileSync('docs/labels-ok.txt', 'utf8').split('\n')) if (l.includes(' | ') && !l.startsWith('#')) listed.set(plain(l.slice(0, l.lastIndexOf(' | '))), { used: true });
const labels = listed.size;
for (const l of fs.existsSync(OK) ? fs.readFileSync(OK, 'utf8').split('\n') : []) {
  if (!l.trim() || l.startsWith('#')) continue;
  const i = l.lastIndexOf(' | ');
  if (i < 0) { console.log(`check-words: ${OK}: no reason given for "${l.slice(0, 80)}"`); process.exit(1); }
  listed.set(l.slice(0, i).trim(), { reason: l.slice(i + 3), used: false });
}
const bad = [];
let n = 0;
function look(text, url, where, heading = false) {
  const t = text.trim();
  if (!t || /^[-| :]+$/.test(t)) return;
  n++;
  if (!differs(t, url, heading)) return;
  for (const s of heading ? [t] : sentences(clean(t))) {
    const why = differs(s, url, heading);
    if (!why) continue;
    const hit = listed.get(plain(s));
    if (hit) { hit.used = true; continue; }
    bad.push({ where, text: plain(s), why });
  }
}
// Photo descriptions are ours (they say what a photo shows), and links and
// buttons are checked on the built pages by check-labels.mjs.
const SKIP = /^(title|description|label|href|lang|id|home|photo|alt|fact|start|end|more|list|order|photoPos|.+(?:Photo|Alt|Action)|wide)$/;
const HEAD = /^(heading|name|names|role|place|amount|month|year|who|.+(?:Heading|Name))$/;
function fields(v, url, where, key = '') {
  if (typeof v === 'string') { if (!SKIP.test(key)) for (const l of v.split('\n')) look(l.replace(/^\s*(?:[-*]|\d+\.) +/, ''), url, where, HEAD.test(key)); }
  else if (Array.isArray(v)) v.forEach((x) => fields(x, url, where, key));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { if (!(k === 'more' && typeof x !== 'string')) fields(x, url, where, k === 'more' || (k === 'list' && Array.isArray(x)) ? 'text' : k); }
}
// The page of the old site that each file's words come from.
const FROM = { home: '/', 'community-partners': '/partners', 'partner-preschools': '/early-childhood-music' };
for (const f of fs.readdirSync('src/content/pages').sort()) { const id = path.basename(f, '.json'); fields(JSON.parse(fs.readFileSync(`src/content/pages/${f}`, 'utf8')), FROM[id] ?? `/${id}`, `pages/${f}`); }
for (const dir of ['events', 'people']) for (const f of fs.readdirSync(`src/content/${dir}`).sort()) {
  const [, front, body] = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(fs.readFileSync(`src/content/${dir}/${f}`, 'utf8'));
  const d = parse(front);
  const url = dir === 'events' ? `/concerts-events/${path.basename(f, '.md')}` : `/${d.list}`;
  fields({ ...d, more: undefined, list: undefined }, url, `${dir}/${f}`);
  if (dir === 'events') look(d.title, url, `${dir}/${f}`, true);
  for (const line of body.split('\n')) look(line.replace(/^\s*(?:(?:[-*>]|\d+\.|#{2,6}) +)+/, ''), url, `${dir}/${f}`, /^#{2,6} /.test(line));
}
const docs = JSON.parse(fs.readFileSync('src/content/settings/documents.json', 'utf8'));
for (const g of Object.values(docs)) for (const x of g) look(x.name, '/newsletters', 'settings/documents.json', true);
for (const x of [site.name, site.street, ...site.hours]) look(x, '/contact-us', 'settings/site.json');
if (process.argv.includes('--dashes')) for (const [u, d] of dashes.values()) console.log(`  ${u}: ${d}`);
for (const b of bad) console.log(`check-words: ${b.where}: ${b.why}\n    ${b.text}`);
for (const [l, v] of listed) if (!v.used) { bad.push(l); console.log(`check-words: ${OK} lists a line no page uses: "${l.slice(0, 90)}"`); }
console.log(`check-words: ${n} lines compared with the crawl of elsistemacolorado.org, ${listed.size - labels} listed in ${OK}, ${bad.length} problem(s)`);
process.exit(bad.length ? 1 : 0);
