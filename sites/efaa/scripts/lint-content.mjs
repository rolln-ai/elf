// Runs before every build (`pnpm build`). Fails the build when:
//  - content links to a mail-security wrapper or a private file share
//    (security review, finding 5): urldefense., safelinks.protection.outlook.com,
//    -my.sharepoint.com/personal/, SharePoint sharing links (/:w:/s/ and similar),
//    or a URL shortener (bit.ly, goo.gl, tinyurl, ow.ly) that hides its target
//  - a page has a Blackbaud form but its path is not in the donate-route CSP
//    in vercel.json, or the CSP lists a route with no form (finding 11)
//  - SITE_URL is EFAA's own domain and a redirect still sends a path to
//    www.efaa.org, which would loop after cutover (finding 3)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const errors = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

// 1. Forbidden link types in content and settings
const BAD = [
  [/urldefense\./i, 'Proofpoint URL Defense wrapper'],
  [/safelinks\.protection\.outlook\.com/i, 'Outlook Safe Links wrapper'],
  [/-my\.sharepoint\.com\/personal\//i, 'a personal OneDrive path'],
  [/sharepoint\.com\/:[a-z]:\//i, 'a SharePoint sharing link'],
  [/\/\/(bit\.ly|goo\.gl|tinyurl\.com|ow\.ly)\//i, 'a URL shortener (link to the real page)'],
];
for (const f of walk(path.join(root, 'src/content')).filter((f) => /\.(md|json)$/.test(f))) {
  const s = fs.readFileSync(f, 'utf8');
  for (const [re, what] of BAD) {
    const m = s.match(re);
    if (m) errors.push(`${path.relative(root, f)}: links to ${what} (${m[0]})`);
  }
}

// 2. Blackbaud forms vs the donate-route CSP
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const bbRule = vercel.headers.find((h) => h.source.startsWith('/donate/(') && h.headers.some((x) => x.key === 'Content-Security-Policy' && x.value.includes('blackbaud')));
const listed = new Set(bbRule.source.replace(/^\/donate\/\(|\)$/g, '').split('|').map((x) => `/donate/${x}`));
const withForm = new Set(['/donate/']); // the ledger page
for (const f of walk(path.join(root, 'src/content/pages')).filter((f) => f.endsWith('.md'))) {
  const s = fs.readFileSync(f, 'utf8');
  const fm = s.split('---')[1] || '';
  if (/^form:/m.test(fm)) withForm.add(JSON.parse(fm.match(/^path: (.+)$/m)[1]));
}
for (const p of withForm) if (!listed.has(p)) errors.push(`${p} has a Blackbaud form but is not in vercel.json's donate-route CSP (add it to the "/donate/(…)" source and to the public CSP's exclusion)`);
for (const p of listed) if (!withForm.has(p)) errors.push(`${p} is in vercel.json's donate-route CSP but has no Blackbaud form`);
const publicRule = vercel.headers.find((h) => h.source.startsWith('/((?!admin'));
for (const p of listed) {
  const tail = p.replace(/^\/donate\//, '');
  if (tail && !publicRule.source.includes(tail)) errors.push(`${p} is missing from the public CSP's negative lookahead`);
}

// 3. No redirect to www.efaa.org once the site is www.efaa.org
const siteHost = (() => { try { return new URL(process.env.SITE_URL || 'https://efaa.elf.rolln.ai').hostname; } catch { return ''; } })();
if (/^(www\.)?efaa\.org$/.test(siteHost)) {
  const loops = (vercel.redirects || []).filter((r) => /^https?:\/\/(www\.)?efaa\.org(\/|$)/i.test(r.destination));
  if (loops.length) errors.push(`SITE_URL is ${siteHost} but ${loops.length} redirects still point at www.efaa.org (they would loop). Copy the PDFs in first: python3 scripts/pdfs.py, then python3 scripts/build-url-map.py && pnpm redirects. See HANDOFF.md, "Domain and search".`);
}

if (errors.length) {
  console.error('lint-content failed:\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log(`lint-content: ok (${withForm.size} Blackbaud routes match the CSP; no wrapped, private or shortened links)`);
