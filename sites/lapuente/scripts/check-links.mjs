// Checks every internal link and image in the built site: each must be a page
// or file in the build, not an old address that vercel.json redirects, and
// (because every page here ends in a slash) written with its slash.
// It also checks every outside address: https only, no user name or port.
//   node scripts/check-links.mjs           (exit 1 on any broken link)
import fs from 'node:fs';
import path from 'node:path';
import { postHrefOk } from '../src/lib/sanitize.mjs';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const redirects = new Set(cfg.redirects.map((r) => (r.source.endsWith('{/}?') ? r.source.replace('{/}?', '') + '/' : r.source)));
const files = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
const page = (clean) => isFile(path.join(root, clean, 'index.html'));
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
    if (redirects.has(clean) || redirects.has(clean + '/')) { bad.push(`links to a redirect: ${href}  ${where}`); continue; }
    if (isFile(path.join(root, clean))) continue;
    if (!clean.endsWith('/')) { bad.push(`${page(clean) ? 'missing trailing slash' : 'broken'}: ${href}  ${where}`); continue; }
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
// Email: the center's own domains (src/lib/link-hosts.json) and the volunteer's, in the preview note.
const MAIL = new RegExp(`^[A-Za-z0-9._%+-]+@(${[...JSON.parse(fs.readFileSync('src/lib/link-hosts.json', 'utf8')).mail, 'rolln.ai'].map((h) => h.replace(/\./g, '\\.')).join('|')})$`, 'i');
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
      else if (u.protocol === 'mailto:') { if (!MAIL.test(u.pathname)) bad.push(`email outside the approved domains: ${v}  ${where}`); }
      else if (u.protocol === 'tel:') { if (!/^\+1[0-9]{10}$/.test(u.pathname)) bad.push(`not a plain phone number: ${v}  ${where}`); }
      else bad.push(`address scheme not allowed: ${v}  ${where}`);
    }
  }
}
// A form may post to an outside service only in a build made for the
// center's own domain. A preview build must never send a visitor's details
// to the real mailing list.
const own = /^(www\.)?durangoadulted\.org$/.test(new URL(process.env.SITE_URL || 'https://durangoadulted.elf.rolln.ai').hostname);
for (const f of files) {
  for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/<form\b[^>]*\saction="(https?:[^"]*)"/g)) {
    if (!own) bad.push(`a form posts to an outside service in a preview build: ${unent(m[1]).split('?')[0]}  (in /${f.replace(/index\.html$/, '')})`);
  }
}
// Story bodies are the editor's Markdown. The build rebuilds each from an
// allowlist (src/lib/sanitize.mjs); this checks the result as published: only
// the allowed elements, and every link held to src/lib/link-hosts.json.
const POST_TAGS = new Set(['p', 'br', 'hr', 'strong', 'b', 'em', 'i', 's', 'del', 'sup', 'sub', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'h5', 'h6', 'a']);
let postLinks = 0, posts = 0;
const storyIds = new Set(fs.readdirSync('src/content/posts').filter((x) => x.endsWith('.md')).map((x) => x.slice(0, -3)));
// The home page's featured story: its one link must be the address of a story this build made.
{
  const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const at = home.indexOf('<section class="story"');
  const links = at < 0 ? [] : [...home.slice(at, home.indexOf('</section>', at)).matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => unent(m[1]));
  const picked = JSON.parse(fs.readFileSync('src/content/settings/home.json', 'utf8')).story;
  if (links.length !== 1) bad.push(`the home page's story band must hold exactly one link; it holds ${links.length}`);
  for (const href of links) {
    const id = /^\/([a-z0-9-]+)\/$/.exec(href)?.[1];
    if (!id || !storyIds.has(id) || !page(href) || id !== picked) bad.push(`the home page's featured story links to ${href}, which is not the published story picked in home.json`);
  }
}
for (const f of files.filter((x) => storyIds.has(x.replace(/[\\/]index\.html$/, '')))) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const where = `(in /${f.replace(/index\.html$/, '')})`;
  const open = '<div class="post-body flow prose">';
  const start = html.indexOf(open);
  if (start < 0) { bad.push(`post body not found  ${where}`); continue; }
  posts++;
  const body = html.slice(start + open.length, html.indexOf('</div>', start));
  for (const m of body.matchAll(/<\/?([A-Za-z][A-Za-z0-9-]*)([^>]*)>/g)) {
    const name = m[1].toLowerCase();
    if (!POST_TAGS.has(name)) bad.push(`post body holds a <${name}>  ${where}`);
    for (const a of m[2].matchAll(/\s([^\s=]+)(?:="([^"]*)")?/g)) {
      const ok = (name === 'a' && a[1] === 'href') || (/^h[2-6]$/.test(name) && a[1] === 'id') || (name === 'p' && a[1] === 'class' && a[2] === 'line');
      if (!ok) bad.push(`post body has ${a[1]} on a <${name}>  ${where}`);
    }
    if (name === 'a' && !m[0].startsWith('</')) {
      const href = /\shref="([^"]*)"/.exec(m[2]);
      postLinks++;
      if (!href || !postHrefOk(unent(href[1]))) bad.push(`post links outside src/lib/link-hosts.json: ${href ? unent(href[1]) : '(no href)'}  ${where}`);
    }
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
console.log(`check-links: ${files.length} pages, ${n} internal links, ${ext} outside addresses on ${hosts.size} hosts, ${postLinks} links in ${posts} post bodies held to the approved hosts, ${new Set(bad).size} problem(s)`);
process.exit(bad.length ? 1 : 0);
