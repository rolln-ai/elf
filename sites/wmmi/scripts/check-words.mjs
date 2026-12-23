// WMMI's words stay as they wrote them. This compares the text in src/content
// with the crawl of wmmi.org (docs/crawl/), line by line and then sentence by
// sentence, and stops the build on a word, a capital, or a punctuation mark
// that is not theirs. A spelling slip "fixed" in passing fails here.
//
// Allowed without a listing:
//   - a dash (em, or en with spaces) set as other punctuation. The project's
//     writing rules require it, and docs/copy-changes.md lists each one;
//   - a heading's capitals, and the closing mark of a line;
//   - "to" for the dash in a range ("4:30pm to 6:30pm" for "4:30pm - 6:30pm");
//   - sentence case for a word the old site set in capitals ("Free" for "FREE"),
//     which docs/copy-changes.md lists;
//   - a phone number's punctuation, since each number is kept once in Settings;
//   - a colon after a lead-in the old site set on its own line or in bold
//     ("Phone: (720) 403-8757");
//   - a label listed in docs/labels-ok.txt.
// Everything else is listed in docs/words-ok.txt with its reason. A listed line
// that no page uses any more fails too, so the list cannot go stale.
// Once WMMI edits the site itself, its new words won't be in the crawl. Remove
// this check from "pnpm build" at cutover (HANDOFF.md, "Removing noindex").
//   node scripts/check-words.mjs            (exit 1 on any finding)
//   node scripts/check-words.mjs --dashes   also prints each dash set as other punctuation
//   node scripts/check-words.mjs --caps     also prints each line set in sentence case from capitals
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const OK = 'docs/words-ok.txt';
// The hours line in Settings is a template ({hours}, {street}), and the phone in
// page words fills in from Settings ({phone}); each is compared as a visitor reads it.
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const facts = (s) => s.replace('{hours}', site.hours.regular).replace('{street}', site.address.street).replaceAll('{phone}', site.phone);

const clean = (s) => facts(s)
  .replace(/!\[((?:[^\]\\]|\\.)*)\]\((?:[^()]|\([^()]*\))*\)/g, ' ')
  .replace(/\[((?:[^\[\]\\]|\\.)*)\]\((?:[^()]|\([^()]*\))*\)/g, '$1')
  .replace(/<(https?:[^>]+)>/g, '$1')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/\\([\\`*_{}[\]()#+.!|-])/g, '$1')
  .replace(/[*_]{1,3}/g, ' ')
  .replace(/[\u200b\u200c\u200d\ufeff]/g, '')
  .replace(/[\u2010\u2011]/g, '-')
  .replace(/[’‘]/g, "'").replace(/[“”″]/g, '"').replace(/…/g, '...')
  .replace(/\(?(\d{3})\)?[ -.](\d{3})[-.](\d{4})/g, '$1-$2-$3')
  .replace(/ /g, ' ');
// Words, each with the punctuation after it. A dash that the rules replace reads as "~".
const WORD = /[\p{L}\p{N}]+(?:['.,/:@&-][\p{L}\p{N}]+)*/gu;
const WEEKDAY = '(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day', MONTH = '(?:January|February|March|April|May|June|July|August|September|October|November|December)';
// A dash between two times, dates, years, temperatures, weekdays, or months is a range, and reads "to".
const RANGE = new RegExp(`(\\d(?:st|nd|rd|th|F)?(?:\\s?[ap]\\.?m\\.?)?)\\s?[–-]\\s?(?=\\d{1,2}(?:[:\\s,.;)]|[ap]m|st|nd|rd|th|F\\b|$)|\\d{4}\\b|present\\b|${MONTH}|${WEEKDAY})|\\b(${WEEKDAY})\\s?[–-]\\s?(?=${WEEKDAY})|\\b(${MONTH})\\s?[–-]\\s?(?=${MONTH})`, 'gi');
const split = (s) => {
  const t = clean(s).replace(/\s\|\s/g, ' ').replace(RANGE, '$1$2$3 to ').replace(/—|(^|\s)[–-]+(?=\s|$)|(?<=\D)–(?=\D)/g, ' ~ ');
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

// WMMI's image titles and captions, by page (the history on Mission & History is in lightbox captions).
const url = (text) => text.match(/^Source: https?:\/\/(?:www\.)?wmmi\.org([^\s?#]*)/m)?.[1] || '/';
const captions = {};
for (const im of JSON.parse(fs.readFileSync('docs/crawl/_images.json', 'utf8'))) for (const pg of im.pages ?? []) {
  const u = pg.replace(/^https?:\/\/(?:www\.)?wmmi\.org/, '') || '/';
  (captions[u] ??= []).push(...[im.alt, im.title, im.caption].filter(Boolean));
}
// The private volunteer page is in the crawl for the record only: nothing here may match it.
// docs/crawl/full-text holds each page's whole text, the lightbox and accordion text the page view hides included.
const crawl = [...fs.readdirSync('docs/crawl').filter((f) => f.endsWith('.md')), ...fs.readdirSync('docs/crawl/full-text').filter((f) => f.endsWith('.txt')).map((f) => `full-text/${f}`)].filter((f) => !f.includes('education-volunteer')).map((f) => {
  const text = fs.readFileSync(`docs/crawl/${f}`, 'utf8');
  const alts = [...text.matchAll(/!\[([^\]]+)\]/g)].map((m) => m[1]).concat(captions[url(text)] ?? []).join('\n\n');
  const { words } = split(`${text}\n\n${alts}`.replace(/^<!--.*-->$/gm, ' ').replace(/^#{1,6} /gm, ' ').replace(/^\s*(?:[*+-]|\d+\.) /gm, ' ').replace(/^\s*\|?[-| ]{5,}$/gm, ' ').replace(/\|/g, ' '));
  const at = new Map();
  words.forEach((w, i) => { const k = w.word.toLowerCase(); if (!at.has(k)) at.set(k, []); at.get(k).push(i); });
  return { url: (text.match(/^Source: https?:\/\/(?:www\.)?wmmi\.org([^\s?#]*)/m)?.[1] || '/'), words, at };
});
/** How much of a line is in one page of the crawl, by its runs of four words. */
function near(words, c) {
  const w = words.map((x) => x.word.toLowerCase());
  if (w.length < 8) return 0;
  c.runs ??= new Set(c.words.map((_, i) => c.words.slice(i, i + 4).map((x) => x.word.toLowerCase()).join(' ')));
  const runs = w.slice(3).map((_, i) => w.slice(i, i + 4).join(' '));
  return runs.filter((r) => c.runs.has(r)).length / runs.length;
}
const dashes = new Map(), caps = new Map();
/** null when WMMI wrote it; otherwise the nearest thing they wrote. */
function differs(line, url, heading) {
  const { words } = split(line);
  if (!words.length) return null;
  let best = null;
  const own = crawl.filter((c) => c.url === url);
  // A page is held to its own wording. Another page's counts only where this one
  // has nothing close: the old site says some things twice, and not always the same way.
  const close = own.some((c) => near(words, c) > 0.6);
  for (const c of close ? own : [...own, ...crawl.filter((c) => c.url !== url)]) {
    next: for (const i of c.at.get(words[0].word.toLowerCase()) ?? []) {
      let why = null;
      const swaps = [], cased = [];
      for (let k = 0; k < words.length; k++) {
        const mine = words[k], theirs = c.words[i + k];
        if (!theirs || mine.word.toLowerCase() !== theirs.word.toLowerCase()) continue next;
        // A word the old site set in capitals, and the first word of a line, may change case.
        const recased = (/\p{Lu}/u.test(theirs.word) && theirs.word === theirs.word.toUpperCase()) || k === 0;
        if (mine.word !== theirs.word && /\p{Lu}{2}/u.test(theirs.word) && theirs.word === theirs.word.toUpperCase()) cased.push(k);
        if (!heading && !recased && mine.word !== theirs.word) why ??= `"${mine.word}" for "${theirs.word}"`;
        if (k < words.length - 1 && theirs.after.includes('~') && !mine.after.includes('~')) swaps.push(`${mine.word}${mine.after} ${words[k + 1].word}`);
        if (k < words.length - 1 && mine.after !== theirs.after && !theirs.after.includes('~') && !(mine.after === ':' && theirs.after === '') && !(heading && /^[()]*$/.test(mine.after + theirs.after))) why ??= `"${mine.word}${mine.after} ${words[k + 1].word}" for "${theirs.word}${theirs.after} ${c.words[i + k + 1]?.word}"`;
      }
      if (!why) {
        for (const d of swaps) dashes.set(`${url} ${d}`, [url, d]);
        if (cased.length) caps.set(`${url} ${line}`, [url, c.words.slice(i, i + words.length).map((x) => x.word).join(' '), words.map((x) => x.word).join(' ')]);
        return null;
      }
      best ??= why;
    }
  }
  return best ?? 'not in the crawl';
}
const sentences = (s) => s.split(/(?<!\b(?:Mt|St|Ave|Sr|Jr|Dr|Mr|Mrs|Ms|N|S|E|W|Nov|Dec|Jan|Feb|Aug|Sept|Oct)\.)(?<=[.!?][”"’')*_]*)\s+(?=[\p{Lu}\d“"*_[(])/u);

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
  // A heading inside a page's body ("## Photos") is held to a heading's rules.
  if (/^#{1,6} /.test(text.trim())) heading = true;
  // A fact kept once in Settings ({{phone}}) is the old site's own, word for word (check-legal.mjs).
  if (/^\{\{\s*\w+\s*\}\}$/.test(text.trim())) return;
  // "(PDF)" after a link says what the link opens; the link itself is a label.
  const t = text.trim().replace(/^#{1,6} +(?:\d+\. +)?/, '').replace(/(\))\s*\(PDF\)$/, '$1');
  // A line of links alone (buttons) is checked on the built pages by check-labels.mjs.
  if (!t || /^[-| :]+$/.test(t) || !t.replace(/\[(?:[^\[\]\\]|\\.)*\]\((?:[^()]|\([^()]*\))*\)/g, '').trim()) return;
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
// Photo descriptions are ours (they say what a photo shows), facts are kept
// once in Settings, and links and buttons are checked on the built pages by
// check-labels.mjs. A newsletter transcript is checked against its images, not
// the crawl (the crawl has no text for them).
const SKIP = /^(_.*|pos|mapLabel|copyLabel|until|reopens|show|sold|price|size|category|pronouns|order|streetsShow|documents|quoteBy|line|band|title|description|label|href|id|photo|photos|alt|src|width|height|pages|start|end|order|group|kind|address|phone|email|emailSubject|street|city|region|regionCode|zip|mailing|links|link|date|updated|categories|tags|category|cover|coverAlt|coverPosition|altLang|campaign|issue|contents|ground|position|lang|fixed|allDay|name|author|goal|farm|short|legalName|pageTitle|since|contact|card|key|icon|.+(?:Photo|Alt|Href|Link|Email|Phone|Label))$/;
const HEAD = /^(heading|kicker|first|last|role|.+(?:Heading|HeadingFirst|HeadingLast|First|Last))$/;
function fields(v, url, where, key = '') {
  if (typeof v === 'string') { if (!SKIP.test(key)) for (const l of v.split('\n')) look(l.replace(/^\s*(?:[-*>]|\d+\.) +/, ''), url, where, HEAD.test(key)); }
  else if (Array.isArray(v)) { if (!SKIP.test(key)) v.forEach((x) => fields(x, url, where, key)); }
  else if (v && typeof v === 'object') { if (!SKIP.test(key)) for (const [k, x] of Object.entries(v)) fields(x, url, where, k); }
}
const body = (text, url, where) => { for (const line of text.split('\n')) look(line.replace(/^\s*(?:(?:[-*>]|\d+\.|#{2,6}) +)+/, '').replace(/^\*\*([^*]+)\*\*$/, '$1'), url, where, /^#{2,6} /.test(line)); };
// The page of the old site that each file's words come from. A line not close to
// its own page is matched against the whole crawl (WMMI says some things twice).
const URL_OF = {
  exhibits: (d) => (d.place === 'outdoor' ? '/plan-your-visit/outdoor-exhibits-and-historic-campus.html' : '/plan-your-visit/'),
  people: (d) => (d.group === 'board' ? '/who-we-are/board-members.html' : '/who-we-are/team.html'),
  news: () => '/who-we-are/wmmi-news-and-notes.html',
  events: () => '/plan-your-visit/calendar-of-events.html',
};
for (const dir of Object.keys(URL_OF)) for (const f of fs.readdirSync(`src/content/${dir}`).filter((f) => f.endsWith('.json')).sort()) {
  const data = JSON.parse(fs.readFileSync(`src/content/${dir}/${f}`, 'utf8'));
  fields(data, URL_OF[dir](data), `${dir}/${f}`);
}
const SETTINGS = { 'home.json': '/', 'site.json': '/', 'visit.json': '/plan-your-visit/', 'involved.json': '/get-involved/membership.html' };
// pages.json holds one page's words under each key; the page file that reads a key
// (<Inner name="key">) says which old address it is.
const PAGES = {};
for (const f of fs.readdirSync('src/pages', { recursive: true }).filter((f) => f.endsWith('.astro'))) {
  const m = /<Inner name="([^"]+)"/.exec(fs.readFileSync(`src/pages/${f}`, 'utf8'));
  if (m) PAGES[m[1]] = '/' + f.replace(/index\.astro$/, '').replace(/\.astro$/, '.html');
}
for (const f of fs.readdirSync('src/content/settings').filter((f) => f.endsWith('.json')).sort()) {
  const data = JSON.parse(fs.readFileSync(`src/content/settings/${f}`, 'utf8'));
  if (f === 'pages.json') {
    for (const [k, v] of Object.entries(data)) {
      if (k.startsWith('_')) continue;
      if (!(k in PAGES)) { console.log(`check-words: pages.json has "${k}", with no page of the old site in PAGES`); process.exit(1); }
      fields(v, PAGES[k], `settings/pages.json: ${k}`);
    }
    continue;
  }
  if (!(f in SETTINGS)) { console.log(`check-words: src/content/settings/${f} has no page of the old site in SETTINGS`); process.exit(1); }
  fields(data, SETTINGS[f], `settings/${f}`);
}
// A time range is written with "to" (5:30 to 8:00 pm): a hyphen breaks the line
// mid-range, and the range reads as one thing (design review D3).
const HYPHEN_TIME = /\b\d{1,2}(?::\d{2})?\s?(?:[ap]\.?m\.?)?\s?[-–]\s?\d{1,2}:\d{2}(?!\d)/i;
for (const f of fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f)).sort()) {
  for (const [i, l] of fs.readFileSync(`src/content/${f}`, 'utf8').split('\n').entries()) {
    const m = HYPHEN_TIME.exec(l.replace(/\(?\d{3}\)?[ -]\d{3}-\d{4}/g, ' '));
    if (m) bad.push({ where: `${f}:${i + 1}`, text: m[0], why: 'a time range with a hyphen: write it with "to" (5:30 to 8:00 pm) and list it in docs/copy-changes.md' });
  }
}
if (process.argv.includes('--dashes')) for (const [u, d] of dashes.values()) console.log(`  ${u}: ${d}`);
if (process.argv.includes('--caps')) for (const [u, a, b] of caps.values()) console.log(`  ${u} | ${a} | ${b}`);
for (const b of bad) console.log(`check-words: ${b.where}: ${b.why}\n    ${b.text}`);
for (const [l, v] of listed) if (!v.used) { bad.push(l); console.log(`check-words: ${OK} lists a line no page uses: "${l.slice(0, 90)}"`); }
console.log(`check-words: ${n} lines compared with the crawl of wmmi.org, ${listed.size - labels} listed in ${OK}, ${bad.length} problem(s)`);
process.exit(bad.length ? 1 : 0);
