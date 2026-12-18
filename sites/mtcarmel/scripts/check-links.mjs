// Checks the built site, page by page:
//   - every internal link and image is a page or file in the build, is not an
//     address routing.json redirects or one that is gone, and a page's address
//     has no slash at the end (as mtcarmelcenter.org writes its own);
//   - every #anchor exists on the page it points to;
//   - every outside address is https, and is one src/lib/link-hosts.json
//     allows there; every Donate button and form link goes to its own one
//     address, and every page has a Donate button; the Legacy Brick store is
//     linked at its one pinned address, exactly as often as link-hosts.json
//     says on each of its pages, and on no other page; each fixed link
//     is on its own page and goes to its one address; every email is at
//     mtcarmelcenter.org, and every phone link is a plain US number;
//   - no page holds a form, and no page loads a script, frame, image, or
//     style from another site.
//   node scripts/check-links.mjs [--hosts]      (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import { fixed, pinned, pinnedOn, strayLinks, wrongFixed, wrongPinned, wrongSlots } from '../src/lib/links.ts';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const cfg = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const redirects = new Set((cfg.redirects || []).map((r) => r.source.replace('{/}?', '')));
const files = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
const fileOf = (clean) => [path.join(root, clean, 'index.html'), path.join(root, `${clean}.html`)].find(isFile);
const ids = new Map();
const idsOf = (clean) => {
  if (!ids.has(clean)) ids.set(clean, new Set([...fs.readFileSync(fileOf(clean), 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(clean);
};
const pageOf = (f) => `/${f.replace(/\/?index\.html$|\.html$/, '')}`;
const bad = [];
let n = 0, ext = 0, placed = 0;
const MAIL = new RegExp(`^[A-Za-z0-9._%+-]+@(${[...JSON.parse(fs.readFileSync('src/lib/link-hosts.json', 'utf8')).mail, 'rolln.ai'].map((h) => h.replace(/\./g, '\\.')).join('|')})$`, 'i');
const unent = (v) => v.replace(/&amp;/g, '&').replace(/&#38;/g, '&').replace(/&#x26;/gi, '&');
const hosts = new Map();
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const where = `(in ${pageOf(f)})`;
  const own = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const id of own) if ([...html.matchAll(new RegExp(`\\sid="${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'))].length > 1) bad.push(`the id "${id}" is on the page twice  ${where}`);
  for (const m of html.matchAll(/\s(href|src|action|formaction|poster|data|srcset)="([^"]*)"/g)) {
    for (const raw of m[1] === 'srcset' ? m[2].split(',').map((x) => x.trim().split(/\s+/)[0]) : [m[2]]) {
      const v = unent(raw).trim();
      if (v === '') continue;
      if (v.startsWith('#')) { if (!own.has(v.slice(1))) bad.push(`no such anchor: ${v}  ${where}`); continue; }
      if (/^\/(?![/\\])/.test(v)) {
        n++;
        const [p0, hash] = v.split('#');
        const clean = decodeURIComponent(p0.split('?')[0]);
        if (redirects.has(clean)) { bad.push(`links to a redirect: ${v}  ${where}`); continue; }
        if (clean === '/') { if (hash && !idsOf('/').has(hash)) bad.push(`no such anchor: ${v}  ${where}`); continue; }
        if (isFile(path.join(root, clean))) continue;
        if (clean.endsWith('/')) { bad.push(`written with a slash at the end: ${v}  ${where}`); continue; }
        if (!fileOf(clean)) { bad.push(`broken: ${v}  ${where}`); continue; }
        if (hash && !idsOf(clean).has(hash)) bad.push(`no such anchor: ${v}  ${where}`);
        continue;
      }
      ext++;
      let u = null;
      try { u = new URL(v); } catch { /* reported below */ }
      if (!u) bad.push(`not a usable address: ${m[1]}="${raw}"  ${where}`);
      else if (u.protocol === 'https:') { if (u.username || u.port) bad.push(`odd address: ${v}  ${where}`); else if (m[1] !== 'href') bad.push(`outside file loaded by the page: ${v}  ${where}`); else hosts.set(u.hostname, (hosts.get(u.hostname) || 0) + 1); }
      else if (u.protocol === 'mailto:') { if (!MAIL.test(u.pathname)) bad.push(`email outside the approved domains: ${v}  ${where}`); }
      else if (u.protocol === 'tel:') { if (!/^\+1[0-9]{10}$/.test(u.pathname)) bad.push(`not a plain phone number: ${v}  ${where}`); }
      else bad.push(`address scheme not allowed: ${v}  ${where}`);
    }
  }
  // The "About this preview" note and the canonical address are the site's own, not content.
  const content = html.replace(/<p class="note">[\s\S]*?<\/p>/, '').replace(/<link rel="canonical"[^>]*>/, '');
  for (const s of strayLinks(content, pageOf(f))) bad.push(`${s}  ${where}`);
  for (const s of wrongSlots(content)) bad.push(`${s}  ${where}`);
  for (const s of wrongFixed(content, pageOf(f))) bad.push(`${s}  ${where}`);
  for (const s of wrongPinned(content, pageOf(f))) bad.push(`${s}  ${where}`);
  for (const [name, pages] of Object.entries(pinnedOn)) if (pages[pageOf(f)]) placed += pages[pageOf(f)];
  // Nothing on this site collects a visitor's details, and nothing is embedded.
  if (/<form\b/i.test(html)) bad.push(`the page holds a form  ${where}`);
  if (/<(iframe|embed|object)\b/i.test(html)) bad.push(`the page embeds another site  ${where}`);
  for (const m of html.matchAll(/<link\b[^>]*\shref="(https?:[^"]*)"[^>]*>/g)) if (!/rel="canonical"/.test(m[0])) bad.push(`outside file loaded by the page: ${m[1]}  ${where}`);
  // Every phone number a visitor can read is a tel: link, so a tap calls it (design review D12, D13).
  const text = html.replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<a\b[^>]*href="tel:[^"]*"[^>]*>[\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ');
  for (const m of text.matchAll(/\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g)) bad.push(`the phone number ${m[0]} is not a tel: link  ${where}`);
}
for (const r of cfg.redirects || []) {
  if (/^https:/.test(r.destination)) continue;
  const [p0, hash] = r.destination.split('#');
  if (!fileOf(p0) && !isFile(path.join(root, p0))) bad.push(`redirect target missing: ${r.destination}`);
  else if (hash && !idsOf(p0).has(hash)) bad.push(`redirect target has no such anchor: ${r.destination}`);
}
// Every page has a title and a description of its own. /home is the home page at
// the address Squarespace gave it, so it shares all three with /.
const seen = new Map();
for (const f of files.filter((f) => !/^(admin|gone|home)\b|^404/.test(f))) {
  const html = fs.readFileSync(`${root}/${f}`, 'utf8');
  for (const [what, re] of [['title', /<title>([^<]+)<\/title>/], ['description', /<meta name="description" content="([^"]+)"/], ['canonical address', /<link rel="canonical" href="([^"]+)"/]]) {
    const v = re.exec(html)?.[1];
    if (!v) { bad.push(`no ${what}  /${f}`); continue; }
    const k = `${what}: ${v}`;
    if (seen.has(k)) bad.push(`the same ${what} as ${seen.get(k)}: "${v.slice(0, 60)}"  /${f}`); else seen.set(k, `/${f}`);
  }
}
for (const b of [...new Set(bad)]) console.log('check-links: ' + b);
if (process.argv.includes('--hosts')) for (const [h, c] of [...hosts].sort()) console.log(`  ${h}: ${c}`);
console.log(`check-links: ${files.length} pages, ${n} internal links, ${ext} outside addresses on ${hosts.size} hosts, no forms and nothing embedded, every phone number a tel: link, ${Object.keys(fixed).length} fixed links in place, ${placed} Legacy Brick links at ${pinned.bricks} and none elsewhere, ${new Set(bad).size} problem(s)`);
process.exit(bad.length ? 1 : 0);
