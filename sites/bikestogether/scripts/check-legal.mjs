// Legal text stays word for word (runs after `astro build`). The EIN and
// legal-name lines in src/lib/legal.ts must match /donate in the crawl, and
// the address, phone, and email must match /contact in the crawl. Every built
// page, the 404 and the 410 page included, must carry the address, phone, and
// email (the footer), each exact, with the phone as a call link; /donate must
// carry the four EIN and legal-name lines. The editor's contact settings
// (src/content/settings/site.json) must say the same, so a change there cannot
// quietly change the footer. A changed word, capital, or mark fails the build.
//   node scripts/check-legal.mjs
import fs from 'node:fs';
import path from 'node:path';
import { EIN, ENTITY, STRUCTURE, PAYABLE, STREET, CITY, PHONE, EMAIL } from '../src/lib/legal.ts';
const root = '.vercel/output/static';
const norm = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;|’/g, "'").replace(/&quot;|[“”]/g, '"').replace(/&nbsp;|&#160;| /g, ' ').replace(/\s+/g, ' ').trim();
const text = (html) => norm(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<(\/?)(a|em|b|i|strong|span)(\s[^>]*)?>/g, '').replace(/<[^>]+>/g, ' '));
const lines = (f) => fs.readFileSync(f, 'utf8').split('\n').map(norm);
const problems = [];
const donate = lines('docs/crawl/page--donate.md');
const contact = lines('docs/crawl/page--contact.md');
for (const s of [EIN, ENTITY, STRUCTURE, PAYABLE]) if (!donate.includes(s)) problems.push(`src/lib/legal.ts: "${s}" is not a line of /donate`);
for (const s of [STREET, CITY, PHONE, EMAIL]) if (!contact.includes(s)) problems.push(`src/lib/legal.ts: "${s}" is not a line of /contact`);
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const a = site.address;
if (a.street !== STREET || `${a.city}, ${a.region} ${a.zip}` !== CITY) problems.push(`settings/site.json: the address must be "${STREET}", "${CITY}"`);
if (site.phone !== PHONE) problems.push(`settings/site.json: the phone must be ${PHONE}`);
if (site.email !== EMAIL) problems.push(`settings/site.json: the email must be ${EMAIL}`);
const files = [path.join(root, '404.html')].filter((f) => fs.existsSync(f));
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(admin|_astro|api|fonts|js)$/.test(f)) walk(p); } else if (f === 'index.html') files.push(p); } };
walk(root);
const tel = `href="tel:+1${PHONE.replace(/\D/g, '')}"`;
let ein = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const t = text(html);
  for (const s of [STREET, CITY, PHONE, EMAIL]) if (!t.includes(norm(s))) problems.push(`${path.relative(root, f)}: missing or changed: "${s}"`);
  if (!html.includes(tel)) problems.push(`${path.relative(root, f)}: the phone is not a call link`);
  if (path.relative(root, f) === 'donate/index.html') {
    for (const s of [EIN, ENTITY, STRUCTURE, PAYABLE]) if (!t.includes(norm(s))) problems.push(`donate/index.html: missing or changed: "${s}"`);
    ein++;
  }
}
if (!ein) problems.push('no /donate page was built to carry the EIN lines');
for (const p of problems) console.log(`check-legal: ${p}`);
console.log(`check-legal: ${files.length} pages carry the address, the phone, and the email, word for word; /donate carries the EIN and legal-name lines; ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
