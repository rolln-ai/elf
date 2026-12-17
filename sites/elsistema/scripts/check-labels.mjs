// Lists every heading, link, and button label on the built site that is not in
// the crawl of elsistemacolorado.org (docs/crawl), so no one else's words stand in
// for ESC's. Phone numbers, email addresses, dates, and event names are data, not labels. docs/labels-ok.txt holds the few
// working labels a visitor needs that ESC's site has no words for, each
// with its reason.
// Part of "pnpm build". Once ESC writes a heading of its own in the editor, the
// old crawl won't have it: take this check out of the build at cutover (HANDOFF.md).
//   node scripts/check-labels.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const ent = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"');
const flat = (s) => ent(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9áéíóúñ$]+/g, ' ').trim();
const crawl = ` ${flat(fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => fs.readFileSync(`docs/crawl/${f}`, 'utf8')).join('\n'))} ${[...fs.readFileSync('docs/crawl/_links.json', 'utf8').matchAll(/"text": "(.*?)",?$/gm)].map((m) => flat(m[1])).join(' | ')} `;
const ok = new Set(fs.readFileSync('docs/labels-ok.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => flat(l.split(' | ')[0])));
const titles = fs.readdirSync('src/content/events').map((f) => flat(fs.readFileSync(`src/content/events/${f}`, 'utf8').match(/^title: "?(.*?)"?$/m)[1]));
const strip = (s) => s.replace(/<span class="visually-hidden">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
// Event titles, places, people, dates, amounts, phones, and emails are data, not labels.
const people = fs.readdirSync('src/content/people').map((f) => flat(fs.readFileSync(`src/content/people/${f}`, 'utf8').match(/^name: "?(.*?)"?$/m)[1]));
const data = (s) => people.includes(flat(s)) || /@|^(Call )?[\d() .-]+$/.test(s) || /^([A-Z][a-z]+day, )?[A-Z][a-z]+ \d/.test(s) || titles.includes(flat(s));
const found = new Map();
let n = 0;
for (const f of fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'))) {
  // The preview note is ours, and says so.
  const html = fs.readFileSync(path.join(root, f), 'utf8').match(/<body[\s\S]*<\/body>/)[0].replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<div class="preview"[\s\S]*?<\/div>/, '').replace(/<script[\s\S]*?<\/script>/g, '');
  const items = [...html.matchAll(/<(h[1-6]|dt|a|button|summary|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => strip(m[2]));
  for (const s of items) {
    if (!s) continue;
    n++;
    if (data(s) || ok.has(flat(s)) || crawl.includes(` ${flat(s)} `)) continue;
    if (!found.has(s)) found.set(s, new Set());
    found.get(s).add('/' + f.replace(/\/?index\.html$|\.html$/, ''));
  }
}
for (const [s, where] of found) console.log(`check-labels: "${s}" is not in the crawl (${[...where].slice(0, 3).join(', ')}${where.size > 3 ? `, and ${where.size - 3} more` : ''})`);
console.log(`check-labels: ${n} headings and labels, ${found.size} not in ESC's words and not in docs/labels-ok.txt`);
process.exit(found.size ? 1 : 0);
