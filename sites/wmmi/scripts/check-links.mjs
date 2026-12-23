// Checks the built site, page by page:
//   - every internal link and image is a page or file in the build, written the
//     way wmmi.org writes its addresses (/folder/ or /folder/page.html), and is
//     not an address routing.json redirects or one that is gone;
//   - every #anchor exists on the page it points to;
//   - every outside address is https (one listed exception) on a host
//     src/lib/link-hosts.json allows, never Bloomerang, a file:/// path, a key,
//     or a sign-in link; the FareHarbor donation item sits on the Donate page only;
//   - every Donate link goes to the Donate page, every page has one in its
//     header, and the Donate page puts FareHarbor item 169719 first;
//   - the header holds Museum Tickets (FareHarbor) and Donate on every page;
//   - every email is one mailbox at wmmi.org (the preview note alone may write
//     rolln.ai), and every phone link is the museum's number;
//   - every title, description, and canonical address is the page's own;
//   - no page holds a form, and no page loads a script, frame, image, or style
//     from another site;
//   - every anchor is a known kind (a page here, an #anchor, mailto:, tel:, or an
//     https address; one listed http address), and nothing else (S3);
//   - each booking and sign-up label goes to its own pinned destination in
//     src/lib/link-hosts.json, and every FareHarbor or Emma link carries one of
//     those labels, so no action can quietly open another item (S2);
//   - a wmmi.org page is linked only from this site's page at the same path, and a
//     cutover build (INDEXABLE=1) links no wmmi.org page or file at all (S7).
//   node scripts/check-links.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import { mailOk, telOk, strayLinks, wrongDonate, anchors, mainOf, pinOk, PINS, DONATE_PAGE, DONATE_ONLINE } from '../src/lib/links.ts';
import { urlMap } from './lib/csv.mjs';
import site from '../src/content/settings/site.json' with { type: 'json' };
const root = '.vercel/output/static';
const SITE = (process.env.SITE_URL || 'https://wmmi.elf.rolln.ai').replace(/\/$/, '');
const cfg = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const moved = new Set((cfg.redirects || []).map((r) => r.source.replace('{/}?', '').replace(/\\/g, '')));
const gone = new Set(urlMap().filter((r) => r.status === '410').map((r) => r.old));
const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html') && !/^admin\b/.test(f));
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
/** The public address of a built file: index.html files are folders. */
const addressOf = (f) => '/' + f.replace(/(^|\/)index\.html$/, '$1');
/** The built file for an internal address, or undefined. */
const fileOf = (p) => (p.endsWith('/') ? [path.join(root, p, 'index.html')] : [path.join(root, p)]).find(isFile);
const ids = new Map();
const idsOf = (file) => { if (!ids.has(file)) ids.set(file, new Set([...fs.readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return ids.get(file); };
// Each action's label, and the pin in link-hosts.json it must open (security review S2).
export const ACTIONS = [
  [/^(Museum Tickets|Purchase Tickets|WMMI Museum Tickets)$/, 'tickets'],
  [/^Make a Donation$/, 'donateOnline'],
  [/^Become a Member$/, 'membership'],
  [/^(Book a Reynolds House Tour|Farmhouse Tour: Reserve your space)$/, 'reynoldsTour'],
  [/^Register for Homeschool Days$/, 'homeschool'],
  [/^Winter Break STEAM Camp$/, 'steamCamp'],
  [/^Reserve Online$/, 'lecture'],
  [/^Select Your Tickets$/, 'pumpkinPatch'],
  [/^(Join Our Mailing List|Sign up here)$/, 'newsletter'],
];
const BOOKING = /^https:\/\/(fareharbor\.com|signup\.e2ma\.net)\//;
const INDEXABLE = process.env.INDEXABLE === '1';
const bad = [];
const seen = { title: new Map(), description: new Map() };
let links = 0;
for (const f of files) {
  const page = addressOf(f);
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  // The head's canonical, alternate, and share addresses are checked below; links are read from the body.
  const body = (/<body[\s\S]*<\/body>/.exec(html)?.[0] ?? html).replace(/<script[\s\S]*?<\/script>/g, '');
  const at = (m) => bad.push(`${page}: ${m}`);
  // Internal links and images
  for (const m of body.matchAll(/\s(href|src)="(\/[^"]*)"/g)) {
    links++;
    const [p, hash] = m[2].split('#');
    if (m[2].startsWith('//')) { at(`${m[2]} is another site's address written as a path`); continue; }
    if (m[1] === 'href' && !/^\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+\.html)?$/.test(p) && !/^\/(_astro|fonts|photos|favicon|icons|og|admin)\b|\.(txt|xml|png|ico|svg|webmanifest|json|webp|jpg|woff2)$/.test(p)) at(`${m[2]} is not written as /folder/ or /folder/page.html`);
    if (moved.has(p)) at(`${m[2]} is an old address that redirects; link its new page`);
    if (gone.has(p)) at(`${m[2]} is gone (410)`);
    const file = p === '' ? path.join(root, f) : fileOf(p);
    if (!file && !(m[1] === 'href' && /^\/admin\/$/.test(p))) { at(`${m[2]} is not in the build`); continue; }
    if (hash && file && !idsOf(file).has(hash)) at(`${m[2]}: no #${hash} on that page`);
  }
  for (const m of body.matchAll(/\shref="#([^"]+)"/g)) { links++; if (!idsOf(path.join(root, f)).has(m[1])) at(`#${m[1]} is not on this page`); }
  // Outside links
  for (const s of strayLinks(body, page)) at(s);
  for (const m of body.matchAll(/\shref="(http:[^"]*)"/g)) if (m[1] !== 'http://opac.libraryworld.com/') at(`${m[1]} is not https`);
  // Mail and phone
  const note = /<div class="preview-note">[\s\S]*?<\/div>/.exec(body)?.[0] ?? '';
  for (const m of body.replace(note, '').matchAll(/\shref="(mailto:[^"]*)"/g)) if (!mailOk(m[1])) at(`${m[1]} is not one mailbox at wmmi.org`);
  for (const m of note.matchAll(/\shref="(mailto:[^"]*)"/g)) if (m[1] !== 'mailto:haydn@rolln.ai') at(`the preview note writes ${m[1]}`);
  for (const m of body.matchAll(/\shref="(tel:[^"]*)"/g)) if (!telOk(m[1])) at(`${m[1]} is not the museum's phone`);
  // Donate, and the header
  if (!/^(gone\/|404)/.test(f)) {
    for (const d of wrongDonate(body)) at(d);
    const header = /<header[\s\S]*?<\/header>/.exec(body)?.[0] ?? '';
    const top = anchors(header);
    if (!top.some((a) => a.words === 'Donate' && a.href === DONATE_PAGE)) at('the header has no Donate link to the Donate page');
    if (!top.some((a) => a.words === 'Museum Tickets' && pinOk('tickets', a.href))) at(`the header has no Museum Tickets link to FareHarbor item ${PINS.tickets.fareharbor}`);
  }
  if (page === DONATE_PAGE) {
    const out = anchors(mainOf(body)).filter((a) => /^https:/.test(a.href));
    if (out[0]?.href !== DONATE_ONLINE) at(`the first outside link in the Donate page's main is ${out[0]?.href}, not FareHarbor item 169719`);
  }
  // Every anchor is a known kind, and every action label opens its own pin
  for (const a of anchors(body)) {
    const h = a.href;
    if (!(h.startsWith('/') || /^#[A-Za-z0-9_-]+$/.test(h) || /^mailto:/.test(h) || /^tel:/.test(h) || /^https:\/\//.test(h) || h === 'http://opac.libraryworld.com/')) { at(`the link "${a.words}" goes to ${JSON.stringify(h)}, not a known kind of address`); continue; }
    const act = ACTIONS.find(([re]) => re.test(a.words));
    if (BOOKING.test(h) && !act) at(`${h} carries the label "${a.words}", which is no pinned action`);
    if (act && /^https?:/.test(h) && !pinOk(act[1], h)) at(`"${a.words}" goes to ${h}, not its pinned destination (${act[1]})`);
    const own = /^https:\/\/wmmi\.org(\/[^?#]*)/.exec(h);
    if (own && !note.includes(`href="${h}"`)) {
      if (INDEXABLE) at(`a cutover build links ${h} on the departing host (HANDOFF.md, Cutover)`);
      else if (!own[1].startsWith('/file_download/') && own[1] !== page) at(`${h} is a wmmi.org page linked from ${page}, not from this site's page at the same path`);
    }
  }
  // Forms, and anything loaded from another site
  if (/<form\b/i.test(body)) at('holds a form');
  for (const m of html.matchAll(/<(script|iframe|img|source|link|video|audio|embed|object)\b[^>]*\s(?:src|srcset|href|data)="(?:https?:)?\/\/[^"]*"/gi)) {
    if (/^<link\b[^>]*rel="(canonical|alternate|sitemap)"/i.test(m[0])) continue;
    at(`loads ${m[0].slice(0, 90)} from another site`);
  }
  // Title, description, canonical
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1];
  const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1];
  const canon = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
  if (!title) at('no title');
  if (!desc) at('no description');
  if (!/^(gone\/|404)/.test(f)) {
    for (const [k, v] of [['title', title], ['description', desc]]) {
      if (seen[k].has(v) && !(page === '/welcome.html' || seen[k].get(v) === '/welcome.html')) at(`${k} is the same as ${seen[k].get(v)}'s`);
      seen[k].set(v, page);
    }
    const want = SITE + (page === '/welcome.html' ? '/' : page);
    if (canon !== want) at(`canonical is ${canon}, not ${want}`);
  }
}
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-links: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-links: ${files.length} pages, ${links} internal links and images, each in the build and not moved or gone; every outside address on a listed host; Donate goes to ${DONATE_PAGE} on every page, and that page puts FareHarbor item 169719 first; Museum Tickets (FareHarbor item ${PINS.tickets.fareharbor}) in every header; every anchor a known kind, each booking and sign-up label on its own pinned destination, and each wmmi.org page linked only from its own path${INDEXABLE ? ' (cutover: none at all)' : ''}; no forms, nothing loaded from another site; every title, description, and canonical its page's own`);
