// Checks every internal link and image in the built site: each must be a page
// or file in the build, not an old address that vercel.json redirects, and
// (because pages here have no trailing slash) not written with one.
// It also checks every outside address against the approved hosts.
//   node scripts/check-links.mjs           (exit 1 on any broken link)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const redirects = new Set(JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects.map((r) => r.source.replace('{/}?', '')));
const files = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
const exists = (clean) => clean === '/' || isFile(path.join(root, clean)) || isFile(path.join(root, clean + '.html')) || isFile(path.join(root, clean, 'index.html'));
const ids = new Map();
const idsOf = (clean) => {
  if (!ids.has(clean)) {
    const f = [path.join(root, clean, 'index.html'), path.join(root, clean + '.html')].find(isFile);
    ids.set(clean, f ? new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) : null);
  }
  return ids.get(clean);
};
const bad = [];
let n = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//') || href.startsWith('/api/')) continue;
    n++;
    const [p0, hash] = href.split('#');
    const clean = decodeURIComponent(p0.split('?')[0]);
    const where = `(in /${f.replace(/\/?index\.html$|\.html$/, '')})`;
    if (clean !== '/' && clean.endsWith('/')) { bad.push(`trailing slash: ${href}  ${where}`); continue; }
    if (redirects.has(clean)) { bad.push(`links to a redirect: ${href}  ${where}`); continue; }
    if (!exists(clean)) { bad.push(`broken: ${href}  ${where}`); continue; }
    if (hash && idsOf(clean) && !idsOf(clean).has(hash)) bad.push(`no such anchor: ${href}  ${where}`);
  }
  // anchors within the page itself
  const own = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/\shref="#([^"]+)"/g)) if (!own.has(m[1])) bad.push(`no such anchor: #${m[1]}  (in /${f})`);
}
// Every other address in the built pages: an https address on an approved host
// (src/lib/link-hosts.json), an email to an approved mail domain, or the
// organization's phone number. Nothing else, so no javascript:, data:, or http:
// address, and no unknown host, can reach a visitor.
const hosts = JSON.parse(fs.readFileSync('src/lib/link-hosts.json', 'utf8'));
const okHosts = new Set(Object.entries(hosts).filter(([k, v]) => k !== 'mail' && Array.isArray(v)).flatMap(([, v]) => v));
if (process.env.SITE_URL) okHosts.add(new URL(process.env.SITE_URL).hostname);
const unent = (v) => v.replace(/&amp;/g, '&').replace(/&#38;/g, '&').replace(/&#x26;/gi, '&');
let ext = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const where = `(in /${f.replace(/\/?index\.html$|\.html$/, '')})`;
  for (const m of html.matchAll(/\s(href|src|action|formaction|poster|data|srcset)="([^"]*)"/g)) {
    for (const raw of m[1] === 'srcset' ? m[2].split(',').map((x) => x.trim().split(/\s+/)[0]) : [m[2]]) {
      const v = unent(raw).trim();
      if (v === '' || v.startsWith('#') || /^\/(?![/\\])/.test(v)) continue;
      ext++;
      let u = null;
      try { u = new URL(v); } catch { /* reported below */ }
      if (!u) bad.push(`not a usable address: ${m[1]}="${raw}"  ${where}`);
      else if (u.protocol === 'https:') { if (!okHosts.has(u.hostname) || u.username || u.port) bad.push(`host not on the approved list: ${v}  ${where}`); }
      else if (u.protocol === 'mailto:') { if (!hosts.mail.includes(u.pathname.split('@').pop().toLowerCase())) bad.push(`email outside the approved domains: ${v}  ${where}`); }
      else if (u.protocol === 'tel:') { if (!/^\+[0-9]{8,15}$/.test(u.pathname)) bad.push(`not a plain phone number: ${v}  ${where}`); }
      else bad.push(`address scheme not allowed: ${v}  ${where}`);
    }
  }
}
// redirect targets must be real pages and anchors too
for (const r of JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects) {
  const [p0, hash] = r.destination.split('#');
  if (!exists(p0)) bad.push(`redirect target missing: ${r.destination}`);
  else if (hash && idsOf(p0) && !idsOf(p0).has(hash)) bad.push(`redirect target has no such anchor: ${r.destination}`);
}
for (const b of [...new Set(bad)]) console.log('check-links: ' + b);
console.log(`check-links: ${files.length} pages, ${n} internal links, ${ext} outside addresses, ${new Set(bad).size} problem(s)`);
process.exit(bad.length ? 1 : 0);
