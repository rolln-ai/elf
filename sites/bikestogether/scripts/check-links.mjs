// Checks the built site, page by page:
//   - every internal link and image is a page or file in the build, is not an
//     address routing.json redirects or one that is gone, and a page's address
//     has no slash at the end (as bikestogether.org writes its own);
//   - every #anchor exists on the page it points to;
//   - every outside address is https, and is one src/lib/link-hosts.json
//     allows there; every Donate link goes to Colorado Gives, and every page
//     has one in its header; each page holds the links link-hosts.json places
//     on it; each fixed link is on its own page only, at its exact address; no
//     Form 990 or other filing is ever linked; every email is one mailbox at
//     bikestogether.org with at most a subject (the preview note alone may
//     write rolln.ai), and every phone link is a plain US number;
//   - the header holds Get or fix a bike (to the home page's Learn + Repair
//     block, with the phone) and Donate on every page;
//   - every title, description, and canonical address is the page's own;
//   - no page holds a form, and no page loads a script, frame, image, or
//     style from another site.
//   node scripts/check-links.mjs [--hosts]      (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import { PHONE } from '../src/lib/legal.ts';
const PHONE_DIGITS = PHONE.replace(/\D/g, '');
const TEL = `+1${PHONE_DIGITS}`;
import { fixed, mailOk, pinned, placedOn, region, required, strayLinks, wrongFixed, wrongPlaced, wrongRequired, wrongSlots } from '../src/lib/links.ts';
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
const pageOf = (f) => `/${f.replace(/\/?index\.html$/, '').replace(/\.html$/, '')}`;
const bad = [];
let n = 0, ext = 0, placed = 0, removals = 0, volunteers = 0, calls = 0;
// The preview note names who made it; that one address is the only mail link not at bikestogether.org.
const CREDIT_MAIL = 'mailto:haydn@rolln.ai';
const NOTE = /<div class="[^"]*\bpreview\b[^"]*">[\s\S]*?<\/div>/;
const creditOf = (html) => NOTE.exec(html)?.[0] ?? '';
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
      else if (u.protocol === 'mailto:') { if (!mailOk(v) && !(v === CREDIT_MAIL && creditOf(html).includes(`href="${CREDIT_MAIL}"`))) bad.push(`not one bikestogether.org mailbox with at most a subject: ${v}  ${where}`); }
      else if (u.protocol === 'tel:') { if (!/^\+1[0-9]{10}$/.test(u.pathname)) bad.push(`not a plain phone number: ${v}  ${where}`); }
      else if (u.protocol === 'sms:') { if (!/^\+1[0-9]{10}$/.test(u.pathname)) bad.push(`not a plain text number: ${v}  ${where}`); }
      else bad.push(`address scheme not allowed: ${v}  ${where}`);
    }
  }
  // The "About this preview" note and the canonical address are the site's own, not content.
  const content = html.replace(NOTE, '').replace(/<link rel="canonical"[^>]*>/, '');
  const page = pageOf(f).replace(/^\/$|^\/index$/, '/');
  if (content.includes(CREDIT_MAIL)) bad.push(`${CREDIT_MAIL} is outside the preview note  ${where}`);
  for (const s of [...strayLinks(content, page), ...wrongSlots(content), ...wrongPlaced(content, page), ...wrongRequired(content, page), ...wrongFixed(content, page)]) bad.push(`${s}  ${where}`);
  if ([...html.matchAll(/href="([^"]*)"/g)].some((m) => /990|8879|publicinspection/i.test(m[1].replace(/[0-9a-f]{24,}/gi, '')))) bad.push(`links a tax filing  ${where}`);
  placed += content.split(`href="${pinned.donate}"`).length - 1;
  // Removal tests (security review S5): take each placed body link off this rendered page, in memory,
  // and the check must miss it, so the header, the menu, or the footer can never stand in for it.
  for (const [words] of Object.entries(placedOn(page))) {
    const esc = words.toLowerCase();
    const without = content.replace(/(<main\b[\s\S]*?<\/main>)/i, (m) => m.replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, (a, inner) => (inner.replace(/<span class="sr">[\s\S]*?<\/span>/gi, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().toLowerCase() === esc ? '' : a)));
    if (!wrongPlaced(without, page).some((b) => b.includes(`"${words}"`))) bad.push(`taking the body's "${words}" link away was not caught  ${where}`);
    removals++;
  }
  // And each required action by section (security reviews S4 and S5): take each
  // of its rendered anchors away, one at a time, in memory, and the check must name it.
  for (const r of required.filter((x) => x.page === page)) {
    const part = region(content, r.section);
    if (part === null) continue; // wrongRequired has already said so
    const words = r.words.toLowerCase();
    const label = (attrs, inner) => (/\saria-label="([^"]*)"/i.exec(attrs)?.[1] ?? inner.replace(/<span class="sr">[\s\S]*?<\/span>/gi, '').replace(/<[^>]+>/g, '')).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().toLowerCase();
    const mine = [...part.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].filter((m) => label(m[1], m[2]) === words);
    if (mine.length < (r.count ?? 1)) { bad.push(`the required "${r.words}" in "${r.section}" has ${mine.length} anchor(s), not ${r.count ?? 1}  ${where}`); continue; }
    for (const m of mine) {
      const cut = part.slice(0, m.index) + part.slice(m.index + m[0].length);
      if (!wrongRequired(content.replace(part, cut), page).some((b) => b.includes(`"${r.section}"`) && b.includes(`"${r.words}"`))) bad.push(`taking one required "${r.words}" away from "${r.section}" was not caught  ${where}`);
      removals++;
    }
  }
  // Every call on the page dials the shop's one number, and its label shows that number (S4).
  for (const m of html.matchAll(/<a\b([^>]*\shref="tel:([^"]*)"[^>]*)>([\s\S]*?)<\/a>/gi)) {
    const shown = m[3].replace(/<[^>]+>/g, '').replace(/\D/g, '');
    if (m[2] !== TEL) bad.push(`a call goes to tel:${m[2]}, not ${'tel:' + TEL}  ${where}`);
    if (shown !== PHONE_DIGITS && shown !== '1' + PHONE_DIGITS) bad.push(`a call link reads "${m[3].replace(/<[^>]+>/g, '').trim()}", not the shop's ${PHONE}  ${where}`);
    calls++;
  }
  // The header holds Get or fix a bike and Donate on every page.
  const mast = /<header\b[^>]*class="top"[\s\S]*?<\/header>/.exec(html)?.[0] ?? '';
  const getOrFix = [...mast.matchAll(/<a\b([^>]*)>\s*Get or fix a bike\s*<\/a>/g)];
  const give = [...mast.matchAll(/<a\b([^>]*)>\s*Donate\s*<\/a>/g)];
  if (getOrFix.length !== 1 || !/\shref="\/#get-or-fix"/.test(getOrFix[0][1])) bad.push(`the header's Get or fix a bike must go to /#get-or-fix, once  ${where}`);
  else if (give.length !== 1 || !give[0][1].includes(`href="${pinned.donate}"`)) bad.push(`the header's Donate must go to ${pinned.donate}, once  ${where}`);
  else volunteers++;
  // Nothing on this site collects a visitor's details, and nothing is embedded.
  if (/<form\b/i.test(html)) bad.push(`the page holds a form  ${where}`);
  if (/<(iframe|embed|object)\b/i.test(html)) bad.push(`the page embeds another site  ${where}`);
  for (const m of html.matchAll(/<link\b[^>]*\shref="(https?:[^"]*)"[^>]*>/g)) if (!/rel="canonical"/.test(m[0])) bad.push(`outside file loaded by the page: ${m[1]}  ${where}`);
  // Every phone number a visitor can read is a tel: link, so a tap calls it. A fax number is not.
  const text = html.replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<a\b[^>]*href="(?:tel|sms):[^"]*"[^>]*>[\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ');
  for (const m of text.matchAll(/\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g)) if (!/fax:?\s*$/i.test(text.slice(Math.max(0, m.index - 12), m.index))) bad.push(`the phone number ${m[0]} is not a tel: link  ${where}`);
}
const built = new Set(files.map((f) => pageOf(f).replace(/^\/$|^\/index$/, '/')));
for (const r of required) if (!built.has(r.page)) bad.push(`the required "${r.words}" names ${r.page}, which is not built`);
for (const r of cfg.redirects || []) {
  if (/^https:/.test(r.destination)) continue;
  const [p0, hash] = r.destination.split('#');
  if (!fileOf(p0) && !isFile(path.join(root, p0))) bad.push(`redirect target missing: ${r.destination}`);
  else if (hash && !idsOf(p0).has(hash)) bad.push(`redirect target has no such anchor: ${r.destination}`);
}
// Every page has a title, a description, and a canonical address of its own.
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
console.log(`check-links: ${files.length} pages, ${n} internal links, ${ext} outside addresses on ${hosts.size} hosts, no forms and nothing embedded, every phone number a tel: link, ${calls} calls all to the shop's one number with it as their label, ${placed} Donate links, all to ${pinned.donate}, ${removals} placed and required body links each caught when taken away, Get or fix a bike and Donate in the header of ${volunteers} pages, ${Object.keys(fixed).length} fixed links each on its own page, ${new Set(bad).size} problem(s)`);
process.exit(bad.length ? 1 : 0);
