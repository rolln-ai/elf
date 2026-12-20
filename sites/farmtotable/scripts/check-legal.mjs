// Legal text stays word for word (runs after `astro build`). The 501(c)(3)
// line in src/lib/legal.ts must match CFTT's footer exactly as the brief
// quotes it (docs/brief.md; the crawl leaves footers out), and every built
// page, the 404 and the 410 page included, must carry it with the legal name,
// the mailing address, the phone number, and the email address, each exact.
// The editor's contact settings (src/content/settings/site.json) must say the
// same, so a change there cannot quietly change the footer.
// A change of a word, a capital, or a punctuation mark fails the build.
//   node scripts/check-legal.mjs
import fs from 'node:fs';
import path from 'node:path';
import { TAX, LEGAL_NAME, MAILING, PHONE, EMAIL } from '../src/lib/legal.ts';
const root = '.vercel/output/static';
const norm = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;|’/g, "'").replace(/&quot;|[“”]/g, '"').replace(/&nbsp;|&#160;| /g, ' ').replace(/\s+/g, ' ').trim();
const text = (html) => norm(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<(\/?)(a|em|b|i|strong|span)(\s[^>]*)?>/g, '').replace(/<[^>]+>/g, ' '));
const problems = [];
const brief = norm(fs.readFileSync('docs/brief.md', 'utf8'));
for (const s of [TAX, `${LEGAL_NAME}, ${MAILING}`, PHONE]) if (!brief.includes(norm(s))) problems.push(`src/lib/legal.ts no longer matches CFTT's footer as docs/brief.md quotes it: "${s}"`);
if (EMAIL !== 'info@coloradofarmtotable.org') problems.push(`the email must be info@coloradofarmtotable.org; it is ${EMAIL}`);
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
if (site.mailing !== MAILING) problems.push(`settings/site.json: the mailing address must be "${MAILING}"`);
if (site.legalName !== LEGAL_NAME) problems.push(`settings/site.json: the legal name must be "${LEGAL_NAME}"`);
if (site.phone.replace(/^(\d{3})-/, '($1) ') !== PHONE) problems.push(`settings/site.json: the phone must be ${PHONE}`);
if (site.email !== EMAIL) problems.push(`settings/site.json: the email must be ${EMAIL}`);
const files = [path.join(root, '404.html')];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(admin|_astro|api|_files|fonts|js)$/.test(f)) walk(p); } else if (f === 'index.html') files.push(p); } };
walk(root);
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const t = text(html);
  for (const s of [TAX, LEGAL_NAME, MAILING, PHONE, EMAIL]) if (!t.includes(norm(s))) problems.push(`${path.relative(root, f)}: missing or changed: "${s}"`);
  if (!html.includes('href="tel:+17192072209"')) problems.push(`${path.relative(root, f)}: the phone number is not a tel: link`);
}
for (const p of problems) console.log(`check-legal: ${p}`);
console.log(`check-legal: ${files.length} pages carry the 501(c)(3) line, the name, the address, the phone, and the email, word for word; ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
