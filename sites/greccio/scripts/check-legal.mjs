// Legal text stays word for word (runs after `astro build`). Each notice in
// src/lib/legal.ts must match Greccio's own text in the crawl of greccio.org,
// and each must be on the built pages that carry it:
//   the Colorado law notice and the 504 notice: every page;
//   the portable tenant screening notice: the pages whose property sets screening;
//   the Habitability Request text: /habitabilityrequest.
// A change of a word, a capital, or a punctuation mark fails the build.
//   node scripts/check-legal.mjs
import fs from 'node:fs';
import path from 'node:path';
import { LAW, NOTICE_HEAD, NOTICE, COORDINATOR_HEAD, SCREENING, HABITABILITY } from '../src/lib/legal.ts';
const root = '.vercel/output/static';
const norm = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;|’/g, "'").replace(/&quot;|[“”]/g, '"').replace(/&nbsp;|&#160;| /g, ' ').replace(/\s+/g, ' ').trim();
const text = (html) => norm(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<(\/?)(a|em|b|i|strong|span)(\s[^>]*)?>/g, '').replace(/<[^>]+>/g, ' '));
const crawl = norm(fs.readdirSync('docs/crawl').filter((f) => f.endsWith('.md')).map((f) => fs.readFileSync(`docs/crawl/${f}`, 'utf8').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_]{1,3}|^#{1,6} |^- /gm, '').replace(/\*\*/g, '')).join('\n'));
const problems = [];
const hab = [HABITABILITY.heading, HABITABILITY.english, HABITABILITY.spanish, HABITABILITY.listHeading, HABITABILITY.intro, HABITABILITY.a, HABITABILITY.b, ...HABITABILITY.items, HABITABILITY.c, HABITABILITY.formNote];
// The whole list, through (XVI) and (c), as greccio.org has it (design review D3).
const ROMAN = ['I', 'II', 'III', 'IV', 'VII', 'VIII', 'IX', 'X', 'XIII', 'XV', 'XVI'];
if (HABITABILITY.items.map((i) => i.match(/^\(([IVX]+)\)/)?.[1]).join() !== ROMAN.join()) problems.push(`the Warranty of Habitability list must run ${ROMAN.join(', ')}, as greccio.org has it`);
for (const s of [LAW, NOTICE_HEAD, NOTICE, COORDINATOR_HEAD, SCREENING, ...hab]) if (!crawl.includes(norm(s))) problems.push(`src/lib/legal.ts no longer matches greccio.org: "${s.slice(0, 90)}..."`);
const page = (p) => text(fs.readFileSync(path.join(root, p === '/' ? 'index.html' : `${p}/index.html`), 'utf8'));
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(admin|_astro|api|gone)$/.test(f)) walk(p); } else if (f === 'index.html') files.push(p); } };
walk(root);
for (const f of files) {
  const t = text(fs.readFileSync(f, 'utf8'));
  for (const s of [LAW, NOTICE_HEAD, NOTICE, COORDINATOR_HEAD]) if (!t.includes(norm(s))) problems.push(`${path.relative(root, f)}: missing or changed: "${s.slice(0, 70)}..."`);
}
const screened = fs.readdirSync('src/content/properties').filter((f) => /^screening: true$/m.test(fs.readFileSync(`src/content/properties/${f}`, 'utf8'))).map((f) => `/${path.basename(f, '.md')}`);
if (!screened.includes('/villageatsolidrock')) problems.push('Village at Solid Rock must carry the screening notice (screening: true)');
for (const p of screened) if (!page(p).includes(norm(SCREENING))) problems.push(`${p}: the screening notice is missing or changed`);
const h = page('/habitabilityrequest');
if (/continue on Greccio|rest of the list/i.test(h)) problems.push('/habitabilityrequest: the list is whole now; drop the note that sends readers elsewhere for the rest');
for (const s of hab) if (!h.includes(norm(s))) problems.push(`/habitabilityrequest: missing or changed: "${s.slice(0, 70)}..."`);
for (const p of problems) console.log(`check-legal: ${p}`);
console.log(`check-legal: ${files.length} pages, ${screened.length} with the screening notice, ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
