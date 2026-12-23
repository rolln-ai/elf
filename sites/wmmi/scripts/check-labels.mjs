// Lists every heading, link, and button label on the built site that is not in
// the crawl of wmmi.org (docs/crawl), so no one else's words
// stand in for WMMI's. Phone numbers, email addresses, dates,
// and names are data, not labels. docs/labels-ok.txt holds the few working labels
// a visitor needs that the old site has no words for, each with its reason.
// Part of "pnpm build". Once WMMI writes a heading of its own in the editor, the
// old crawl won't have it: take this check out of the build at cutover (HANDOFF.md).
//   node scripts/check-labels.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const ent = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"');
const flat = (s) => ent(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9áéíóúñ$]+/g, ' ').trim();
const crawl = ` ${flat([...fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => /\.(md|txt)$/.test(f) && !f.includes('education-volunteer')).map((f) => fs.readFileSync(`docs/crawl/${f}`, 'utf8').replace(/\]\([^)]*\)/g, '] ')), ...Object.values(JSON.parse(fs.readFileSync('docs/crawl/_links.json', 'utf8'))).flat().map((l) => (typeof l === 'string' ? '' : l.text)),
  // WMMI's own image titles and alt text (a gallery names each room it shows).
  ...[...fs.readFileSync('docs/crawl/_images.json', 'utf8').matchAll(/"(?:alt|title|caption)": "([^"]*)"/g)].map((m) => m[1])].join('\n'))} `;
// docs/words-ok.txt holds the prose lines check-words.mjs allows; a link or heading may carry one.
const ok = new Set(['docs/labels-ok.txt', 'docs/words-ok.txt'].flatMap((f) => fs.readFileSync(f, 'utf8').split('\n')).filter((l) => l && !l.startsWith('#')).map((l) => flat(l.slice(0, l.lastIndexOf(' | ')).replace(/^#+ /, ''))));
const field = (dir, key) => fs.readdirSync(`src/content/${dir}`).map((f) => JSON.parse(fs.readFileSync(`src/content/${dir}/${f}`, 'utf8'))[key]).filter(Boolean).map(flat);
// Event titles and exhibit names are data from the CMS; so are people's names.
const titles = [...field('events', 'title'), ...field('exhibits', 'name'), ...field('news', 'title')];
const people = field('people', 'name');
const strip = (s) => s.replace(/<span class="sr">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
// A name with its role, or a room with its size, is two labels set in one heading or link: each part is checked alone.
const parts = (s) => s.replace(/<span class="sr">[\s\S]*?<\/span>/g, '').replace(/<span class="nb">([^<]*)<\/span>/g, '$1').split(/<\/?(?:span|p|h[1-6]|small|div|a)\b[^>]*>/).map(strip).filter(Boolean);
// Event titles, places, people, dates, amounts, phones, and emails are data, not labels.
const data = (s) => people.includes(flat(s)) || /@|^(Call )?[\d() .-]+( to register)?$/.test(s) || /^([A-Z][a-z]+day, )?[A-Z][a-z]+ \d/.test(s) || /^(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day, \d/.test(ent(s)) || /^(\d{1,2}:\d{2}|noon)( [ap]m)? to (\d{1,2}:\d{2}|noon)( [ap]m)?$/.test(ent(s)) || titles.includes(flat(s));
const fine = (s) => data(s) || ok.has(flat(s)) || crawl.includes(` ${flat(s)} `) || lead(s);
// The old site's own lead-in with a phone number after it ("Phone: 970-699-3886") is the lead-in's label and the number's data.
const lead = (s) => { const m = /^(.+?:)\s*\(?\d{3}\)?[ .-]\d{3}[.-]\d{4}$/.exec(s); return !!m && fine(m[1]); };
// A label that joins two ("Free class · Garden Room"), or a line of sentences, passes when each piece does.
const pieces = (s) => ent(s).split(/ · |(?<=[.!?])\s+(?=[A-Z])/).every(fine);
const found = new Map();
let n = 0;
// No head repeats the page's title, and no h3 repeats the h2 it sits under
// (design review D14): the first bay runs under the title instead.
const repeats = [];
for (const f of fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'))) {
  // The preview note is ours, and says so.
  const html = fs.readFileSync(path.join(root, f), 'utf8').match(/<body[\s\S]*<\/body>/)[0].replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<div class="[^"]*\bpreview\b[^"]*">[\s\S]*?<\/div>/, '').replace(/<script[\s\S]*?<\/script>/g, '');
  const items = [...html.matchAll(/<(h[1-6]|dt|a|button|summary|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/g)].flatMap((m) => parts(m[2]));
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  const heads = [...main.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => [m[1], flat(strip(m[2]))]);
  const title = heads.find(([t]) => t === 'h1')?.[1];
  let h2 = null;
  for (const [t, words] of heads) {
    if (t === 'h2' && words === title) repeats.push(`/${f}: an h2 repeats the title "${words}"`);
    if (t === 'h3' && words === h2) repeats.push(`/${f}: an h3 repeats its h2 "${words}"`);
    if (t === 'h2') h2 = words;
  }
  for (const s of items) {
    if (!s) continue;
    n++;
    if (fine(s) || pieces(s)) continue;
    if (!found.has(s)) found.set(s, new Set());
    found.get(s).add('/' + f.replace(/\/?index\.html$|\.html$/, ''));
  }
}
for (const [s, where] of found) console.log(`check-labels: "${s}" is not in the crawl (${[...where].slice(0, 3).join(', ')}${where.size > 3 ? `, and ${where.size - 3} more` : ''})`);
for (const r of repeats) console.log(`check-labels: ${r}`);
console.log(`check-labels: ${n} headings and labels, ${found.size} not in WMMI's words and not in docs/labels-ok.txt; ${repeats.length} repeated heads`);
process.exit(found.size || repeats.length ? 1 : 0);
