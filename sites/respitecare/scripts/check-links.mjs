// Checks every internal link and image in the built site: each must be a page
// or file in the build, not an old address that vercel.json redirects, and
// (because no page here ends in a slash) written without a trailing slash.
// It also checks every outside address: https only, no user name or port.
//   node scripts/check-links.mjs           (exit 1 on any broken link)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const redirects = new Set(cfg.redirects.map((r) => r.source.replace('{/}?', '').replace(/\\(.)/g, '$1')));
const files = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
const page = (clean) => isFile(path.join(root, clean, 'index.html'));
const pageFile = (clean) => path.join(root, clean, 'index.html');
const ids = new Map();
const idsOf = (clean) => {
  if (!ids.has(clean)) ids.set(clean, page(clean) ? new Set([...fs.readFileSync(path.join(root, clean, 'index.html'), 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) : null);
  return ids.get(clean);
};
const bad = [];
let n = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const where = `(in /${f.replace(/index\.html$|\.html$/, '')})`;
  for (const m of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//') || href.startsWith('/api/')) continue;
    n++;
    const [p0, hash] = href.split('#');
    const clean = decodeURIComponent(p0.split('?')[0]);
    if (redirects.has(clean) || redirects.has(clean.replace(/\/$/, ''))) { bad.push(`links to a redirect: ${href}  ${where}`); continue; }
    if (clean !== '/' && isFile(path.join(root, clean))) continue;
    if (clean.length > 1 && clean.endsWith('/')) { bad.push(`trailing slash (this site has none): ${href}  ${where}`); continue; }
    if (!page(clean)) { bad.push(`broken: ${href}  ${where}`); continue; }
    if (hash && !idsOf(clean).has(hash)) bad.push(`no such anchor: ${href}  ${where}`);
  }
  // anchors within the page itself
  const own = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/\shref="#([^"]+)"/g)) if (!own.has(m[1])) bad.push(`no such anchor: #${m[1]}  ${where}`);
}
// Every other address in the built pages: https, a plain email address, or a
// plain phone number. No javascript:, data:, or http: address can reach a
// visitor. Links an editor can set are held to named hosts before the build
// (src/lib/links.ts); the rest are written in the page files and reviewed there.
const unent = (v) => v.replace(/&amp;/g, '&').replace(/&#38;/g, '&').replace(/&#x26;/gi, '&');
const hosts = new Map();
let ext = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const where = `(in /${f.replace(/index\.html$|\.html$/, '')})`;
  for (const m of html.matchAll(/\s(href|src|action|formaction|poster|data|srcset)="([^"]*)"/g)) {
    for (const raw of m[1] === 'srcset' ? m[2].split(',').map((x) => x.trim().split(/\s+/)[0]) : [m[2]]) {
      const v = unent(raw).trim();
      if (v === '' || v.startsWith('#') || /^\/(?![/\\])/.test(v)) continue;
      ext++;
      let u = null;
      try { u = new URL(v); } catch { /* reported below */ }
      if (!u) bad.push(`not a usable address: ${m[1]}="${raw}"  ${where}`);
      else if (u.protocol === 'https:') { if (u.username || u.port) bad.push(`odd address: ${v}  ${where}`); else if (m[1] !== 'href' && m[1] !== 'action') bad.push(`outside file loaded by the page: ${v}  ${where}`); else hosts.set(u.hostname, (hosts.get(u.hostname) || 0) + 1); }
      else if (u.protocol === 'mailto:') { if (!/^[A-Za-z0-9._%+-]+@(respitecareinc\.org|rolln\.ai)$/.test(u.pathname)) bad.push(`email outside the approved domains: ${v}  ${where}`); }
      else if (u.protocol === 'tel:') { if (!/^\+1[0-9]{10}(,[0-9]{1,4})?$/.test(u.pathname)) bad.push(`not a plain phone number: ${v}  ${where}`); }
      else bad.push(`address scheme not allowed: ${v}  ${where}`);
    }
  }
}
// A form may post to an outside service only in a build made for Respite
// Care's own domain. A preview build
// must never send a visitor's details to the real mailing list.
const own = /^(www\.)?respitecareinc\.org$/.test(new URL(process.env.SITE_URL || 'https://respitecare.elf.rolln.ai').hostname);
for (const f of files) {
  for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/<form\b[^>]*\saction="(https?:[^"]*)"/g)) {
    if (!own) bad.push(`a form posts to an outside service in a preview build: ${unent(m[1]).split('?')[0]}  (in /${f.replace(/index\.html$/, '')})`);
  }
}
// redirect targets on this site must be real pages
for (const r of cfg.redirects) {
  if (/^https:/.test(r.destination)) continue;
  const [p0, hash] = r.destination.split('#');
  if (!page(p0)) bad.push(`redirect target missing: ${r.destination}`);
  else if (hash && !idsOf(p0).has(hash)) bad.push(`redirect target has no such anchor: ${r.destination}`);
}
for (const b of [...new Set(bad)]) console.log('check-links: ' + b);
if (process.argv.includes('--hosts')) for (const [h, c] of [...hosts].sort()) console.log(`  ${h}: ${c}`);
console.log(`check-links: ${files.length} pages, ${n} internal links, ${ext} outside addresses on ${hosts.size} hosts, ${new Set(bad).size} problem(s)`);
process.exit(bad.length ? 1 : 0);
