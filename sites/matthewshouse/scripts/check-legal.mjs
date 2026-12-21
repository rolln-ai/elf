// Legal text stays word for word (runs after `astro build`). The EIN line in
// src/lib/legal.ts must match the old site's footer in the crawl, and the
// office address, phone, and email must match /contact/ in the crawl. Every
// built page, the 404 and the 410 page included, must carry all four, each
// exact, with the phone as a call link. The editor's contact settings
// (src/content/settings/site.json) must say the same, so a change there cannot
// quietly change the footer. A changed word, capital, or mark fails the build.
//   node scripts/check-legal.mjs
import fs from 'node:fs';
import path from 'node:path';
import { EIN, OFFICE, PHONE, EMAIL } from '../src/lib/legal.ts';
const root = '.vercel/output/static';
const norm = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;|’/g, "'").replace(/&quot;|[“”]/g, '"').replace(/&nbsp;|&#160;| /g, ' ').replace(/\s+/g, ' ').trim();
const text = (html) => norm(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<(\/?)(a|em|b|i|strong|span)(\s[^>]*)?>/g, '').replace(/<[^>]+>/g, ' '));
const problems = [];
const footer = norm(fs.readFileSync('docs/crawl/page--home.md', 'utf8'));
const contact = norm(fs.readFileSync('docs/crawl/page--contact.md', 'utf8'));
if (!footer.includes(`## ${EIN}`)) problems.push(`src/lib/legal.ts: "${EIN}" is not the old footer's EIN line`);
for (const s of [OFFICE, PHONE]) if (!contact.includes(`- ${s}`)) problems.push(`src/lib/legal.ts: "${s}" is not as /contact/ gives it`);
if (!norm(fs.readFileSync('docs/crawl/page--shelter.md', 'utf8')).includes(EMAIL)) problems.push(`src/lib/legal.ts: the email ${EMAIL} is not the old site's`);
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const o = site.office;
if (site.ein !== EIN) problems.push(`settings/site.json: ein must be "${EIN}"`);
if (`${o.street}, ${o.city}, ${o.region} ${o.zip}` !== OFFICE) problems.push(`settings/site.json: the office address must be "${OFFICE}"`);
if (o.phone !== PHONE) problems.push(`settings/site.json: the office phone must be ${PHONE}`);
if (site.email !== EMAIL) problems.push(`settings/site.json: the email must be ${EMAIL}`);
const files = [path.join(root, '404.html')].filter((f) => fs.existsSync(f));
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(admin|_astro|api|fonts|js)$/.test(f)) walk(p); } else if (f === 'index.html') files.push(p); } };
walk(root);
const tel = `href="tel:+1${PHONE.replace(/\D/g, '')}"`;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const t = text(html);
  for (const s of [EIN, OFFICE, PHONE, EMAIL]) if (!t.includes(norm(s))) problems.push(`${path.relative(root, f)}: missing or changed: "${s}"`);
  if (!html.includes(tel)) problems.push(`${path.relative(root, f)}: the office phone is not a call link`);
}
for (const p of problems) console.log(`check-legal: ${p}`);
console.log(`check-legal: ${files.length} pages carry the EIN line, the office address, the phone, and the email, word for word; ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
