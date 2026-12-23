// Legal text stays word for word (runs after `astro build`). The name, address,
// and phone in src/lib/legal.ts must be in the crawl of wmmi.org as WMMI writes
// them, and the bequest language must be a line of Legacy Gifts in the crawl.
// Every built page, the 404 and the 410 page included, must carry the name,
// street, city line, and phone in its footer, each exact, with the phone as a
// call link; Legacy Gifts must carry the bequest language exactly. The editor's
// contact settings (src/content/settings/site.json) must say the same, so a
// change there cannot quietly change the footer. A changed word, capital, or
// mark fails the build.
//   node scripts/check-legal.mjs
import fs from 'node:fs';
import path from 'node:path';
import { NAME, STREET, CITY, PHONE, BEQUEST } from '../src/lib/legal.ts';
const root = '.vercel/output/static';
const norm = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;| /g, ' ').replace(/\s+/g, ' ').trim();
const text = (html) => norm(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<(\/?)(a|em|b|i|strong|span)(\s[^>]*)?>/g, '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, ' '));
const problems = [];
const crawl = norm(fs.readdirSync('docs/crawl').filter((f) => f.endsWith('.md') && !f.includes('education-volunteer')).map((f) => fs.readFileSync(`docs/crawl/${f}`, 'utf8')).join('\n'));
for (const s of [NAME, STREET, CITY]) if (!crawl.includes(norm(s))) problems.push(`src/lib/legal.ts: "${s}" is not in the crawl of wmmi.org`);
// The page text writes the number 719-488-0880; the footer writes it "Phone (719) 488-0880"
// (brief section 5, and the footer text in the Machine Videos page's meta description).
if (!fs.readFileSync('docs/brief.md', 'utf8').includes(`Phone ${PHONE}`)) problems.push(`src/lib/legal.ts: "${PHONE}" is not the footer's phone in docs/brief.md`);
const legacy = fs.readFileSync('docs/crawl/page--get-involved--legacy-gifts.md', 'utf8').split('\n').map(norm);
if (!legacy.includes(norm(BEQUEST))) problems.push('src/lib/legal.ts: the bequest language is not a line of Legacy Gifts in the crawl');
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const a = site.address;
if (site.name !== NAME) problems.push(`settings/site.json: the name must be "${NAME}"`);
if (a.street !== STREET || `${a.city}, ${a.region} ${a.zip}` !== CITY) problems.push(`settings/site.json: the address must be "${STREET}", "${CITY}"`);
if (site.phone !== PHONE) problems.push(`settings/site.json: the phone must be ${PHONE}`);
const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html') && !/^admin\b/.test(f));
const tel = `href="tel:+1${PHONE.replace(/\D/g, '')}"`;
let bequest = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const foot = /<footer[\s\S]*?<\/footer>/.exec(html)?.[0] ?? '';
  const t = text(foot);
  for (const s of [NAME, STREET, CITY, PHONE]) if (!t.includes(norm(s))) problems.push(`${f}: the footer is missing or changed: "${s}"`);
  if (!foot.includes(tel)) problems.push(`${f}: the footer phone is not a call link`);
  if (f === 'get-involved/legacy-gifts.html') {
    if (!text(html).includes(norm(BEQUEST))) problems.push(`${f}: the bequest language is missing or changed`);
    bequest++;
  }
}
if (!bequest) problems.push('no Legacy Gifts page was built to carry the bequest language');
for (const p of problems) console.log(`check-legal: ${p}`);
console.log(`check-legal: ${files.length} pages carry the museum's name, street, city line, and phone in the footer, word for word; Legacy Gifts carries the bequest language exactly; ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
