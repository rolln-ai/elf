// Every call to the museum on the built site, one by one (security review S8).
// Each tel: link is the museum's number from the one phone setting, labeled as the
// setting writes it, and marked with where it sits (data-call): the footer and the
// menu on every page, the Contact page's visit bay, the hours and location bays on
// the visit pages, and "copy", a {phone} in the museum's words. A page's copy calls
// must match the {phone} marks in the words it is built from, one for one, so a
// call that goes missing on its own fails here; the script proves that first by
// taking a single call out of a page. No page writes the museum's number as bare
// text, apart from the bequest language on Legacy Gifts, which stays literal.
// Runs in "pnpm build", after astro build.
//   node scripts/check-calls.mjs
import fs from 'node:fs';
import path from 'node:path';
import { PHONE, BEQUEST } from '../src/lib/legal.ts';
const root = '.vercel/output/static';
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const pages = JSON.parse(fs.readFileSync('src/content/settings/pages.json', 'utf8'));
const involved = JSON.parse(fs.readFileSync('src/content/settings/involved.json', 'utf8'));
const HREF = `tel:+1${PHONE.replace(/\D/g, '')}`;
const marks = (v) => (JSON.stringify(v ?? '').match(/\{phone\}/g) ?? []).length;
const DEFAULT_NONE = marks(/none = '([^']*)'/.exec(fs.readFileSync('src/components/parts/EventList.astro', 'utf8'))?.[1]);

// Where each page's words come from: its pages.json entry (Inner name="x" or
// page('x')), the involved.json parts it reads, and each event list that keeps
// the default stand-in line (which carries a {phone}).
const expected = new Map();
for (const f of fs.readdirSync('src/pages', { recursive: true }).map(String).filter((f) => f.endsWith('.astro') && !/^(admin|api)\b/.test(f))) {
  const src = fs.readFileSync(path.join('src/pages', f), 'utf8');
  const address = '/' + f.replace(/\.astro$/, '').replace(/(^|\/)index$/, '$1').replace(/([^/])$/, '$1.html');
  let want = 0;
  for (const name of new Set([...src.matchAll(/<Inner name="([\w-]+)"|\bpage\('([\w-]+)'\)/g)].map((m) => m[1] ?? m[2]))) want += marks(pages[name]);
  if (/involved\.json/.test(src)) for (const k of Object.keys(involved)) if (new RegExp(`involved\\.${k}\\b`).test(src)) want += marks(involved[k]);
  want += [...src.matchAll(/<EventList\b[^>]*>/g)].filter((m) => !/\snone=/.test(m[0])).length * DEFAULT_NONE;
  expected.set(address, want);
}

const calls = (html) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].filter((m) => /\shref="tel:/.test(m[1])).map((m) => ({ href: /\shref="([^"]*)"/.exec(m[1])[1], kind: /\sdata-call="([^"]*)"/.exec(m[1])?.[1], label: m[2].replace(/<[^>]+>/g, '').trim() }));
const NUMBER = new RegExp(PHONE.replace(/\D/g, '').replace(/^(\d{3})(\d{3})(\d{4})$/, '\\(?$1\\)?[ .-]?$2[ .-]?$3'));
const VISIT = new Set(['/plan-your-visit/', '/plan-your-visit/admission-hours-tours-location.html']);

/** Every problem with the calls on one built page. */
function problems(f, html) {
  const out = [];
  const address = '/' + f.replace(/(^|\/)index\.html$/, '$1');
  const body = (/<body[\s\S]*<\/body>/.exec(html)?.[0] ?? '').replace(/<script[\s\S]*?<\/script>/g, '');
  const all = calls(body);
  for (const c of all) {
    if (c.href !== HREF) out.push(`a call goes to ${c.href}, not the museum's number`);
    if (c.label !== site.phone) out.push(`a call is labeled "${c.label}", not "${site.phone}"`);
    if (!c.kind) out.push(`a call to ${c.href} is not marked with its place (data-call)`);
  }
  const count = (k) => all.filter((c) => c.kind === k).length;
  const special = /^(404|gone\/)/.test(f);
  if (count('footer') !== 1) out.push(`${count('footer')} footer calls, not 1`);
  if (count('menu') !== 1) out.push(`${count('menu')} calls in the menu, not 1`);
  if (address === '/contact.html' && count('contact') !== 1) out.push('the Contact page has no call in its visit bay');
  if (VISIT.has(address) && count('location') !== 1) out.push('no call beside the address in the location bay');
  if (address === '/plan-your-visit/admission-hours-tours-location.html' && count('hours') !== 1) out.push('no call in the hours bay');
  if (!special && expected.has(address) && count('copy') !== expected.get(address)) out.push(`${count('copy')} calls in the museum's words, where its words hold ${expected.get(address)} {phone} marks`);
  // The number as bare text: take out the calls and the bequest, and look again.
  const flat = (t) => t.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ');
  const bare = flat(body.replace(/<a\b[^>]*\shref="tel:[^"]*"[^>]*>[\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, ' ')).replace(flat(BEQUEST), '');
  if (NUMBER.test(bare)) out.push("the museum's number is written as text, not a call");
  return out;
}

// First the check itself: a single call taken out of a page must be caught.
const sample = fs.readFileSync(path.join(root, 'get-involved/volunteer.html'), 'utf8');
const one = sample.replace(/<a class="tel" data-call="copy"[^>]*>[^<]*<\/a>/, '');
if (one === sample || !problems('get-involved/volunteer.html', one).some((p) => /calls in the museum's words/.test(p))) { console.log('check-calls: the self-test failed: taking one call out of the Volunteer page was not caught'); process.exit(1); }
for (const [why, html] of [['a relabeled call', sample.replace(`>${site.phone}</a>`, '>Call us</a>')], ['a call to another number', sample.replace(`href="${HREF}"`, 'href="tel:+13035550100"')], ['the number as bare text', sample.replace('</main>', `<p>${PHONE}</p></main>`)], ['no footer call', sample.replace('data-call="footer"', 'data-call="x"')]]) {
  if (!problems('get-involved/volunteer.html', html).length) { console.log(`check-calls: the self-test failed: ${why} was not caught`); process.exit(1); }
}

const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html') && !/^admin\b/.test(f));
const found = [];
let total = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  total += calls(html).length;
  for (const p of problems(f, html)) found.push(`${f}: ${p}`);
}
for (const p of found) console.log(`check-calls: ${p}`);
console.log(`check-calls: ${total} calls on ${files.length} pages, each to ${HREF}, labeled ${site.phone}, and in its place (the footer and menu on every page, Contact, the visit bays, and every {phone} in the museum's words, one for one); a single call taken out is caught; ${found.length} problem(s)`);
process.exit(found.length ? 1 : 0);
