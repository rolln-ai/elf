// One-time migration of lakewoodarts.org (Squarespace) into this site's content folders.
// Reads a crawl made on Dec 6, 2026: <crawl>/json/*.json (each URL with ?format=json-pretty)
// and <crawl>/html/*.html (top-level pages). Writes:
//   src/content/events/*.md   every /event/<slug>
//   src/content/shop/*.md     every /store/<slug>
//   src/content/pages/*.json  every top-level page, as an ordered list of blocks
// LAC's words are copied as they wrote them. Nothing is rewritten here.
// usage (from sites/lakewoodarts): node scripts/migrate/content.mjs <crawl-dir>
import fs from 'node:fs';
import path from 'node:path';
import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';

const crawl = process.argv[2];
const media = JSON.parse(fs.readFileSync('src/lib/media.json', 'utf8'));
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*' });

const clean = (s) => (s || '').replace(/&amp;/g, '&').replace(/\u00a0/g, ' ').replace(/[\u200b\ufeff]/g, '').replace(/[ \t]+/g, ' ').trim();
const local = (u) => {
  if (!u) return null;
  const key = u.split('?')[0].replace(/^\/\//, 'https://');
  const m = media[key];
  return m ? { src: `/media/${m.file}.webp`, thumb: `/media/${m.file}-440.webp`, w: m.w, h: m.h } : null;
};
// Links to their own hosts become site-relative paths, so the URL map can route them.
const href = (h) => {
  if (!h) return '';
  h = h.trim().replace(/&amp;/g, '&');
  h = h.replace(/^https?:\/\/(www\.)?lakewoodarts\.org/i, '').replace(/^https?:\/\/sunfish-yellow-f2dz\.squarespace\.com/i, '');
  if (h === '') return '/';
  return h;
};

const ALLOWED = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'A', 'STRONG', 'EM', 'B', 'I', 'UL', 'OL', 'LI', 'BR', 'BLOCKQUOTE']);
function sanitize(node, document) {
  const walk = (n) => {
    for (const c of [...n.childNodes]) {
      if (c.nodeType === 1) {
        walk(c);
        if (!ALLOWED.has(c.tagName)) { c.replaceWith(...c.childNodes); continue; }
        const h = c.tagName === 'A' ? href(c.getAttribute('href')) : null;
        for (const a of [...c.attributes]) c.removeAttribute(a.name);
        if (c.tagName === 'A') { if (h) c.setAttribute('href', h); else c.replaceWith(...c.childNodes); }
      } else if (c.nodeType !== 3) c.remove();
    }
  };
  walk(node);
  let html = node.innerHTML.replace(/\u00a0|&nbsp;|&#160;/g, ' ').replace(/[\u200b\ufeff]/g, '');
  html = html.replace(/<(p|h[1-4]|strong|em|b|i|li)>\s*<\/\1>/g, '').replace(/<p>\s*(<br\s*\/?>\s*)*<\/p>/g, '').replace(/\s+/g, ' ').trim();
  return html;
}

function blockOf(el, document) {
  const type = el.getAttribute('data-sqsp-block') || '';
  if (type === 'text') {
    const c = el.querySelector('.sqs-html-content') || el;
    const html = sanitize(c, document);
    return html && clean(html.replace(/<[^>]+>/g, '')) ? { type: 'text', html } : null;
  }
  if (type === 'image-classic' || type === 'image') {
    const img = el.querySelector('img[data-src], img[src]');
    if (!img) return null;
    const l = local(img.getAttribute('data-src') || img.getAttribute('src'));
    if (!l) return null;
    const cap = el.querySelector('.image-caption, figcaption');
    const a = el.querySelector('a[href]');
    const alt = clean(img.getAttribute('alt'));
    const b = { type: 'image', ...l };
    // Squarespace fills alt with the file name when the editor leaves it empty.
    if (alt && !/\.(jpe?g|png|gif|webp|heic)$/i.test(alt)) b.alt = alt;
    if (cap && clean(cap.textContent)) b.caption = clean(cap.textContent);
    if (a && href(a.getAttribute('href'))) b.href = href(a.getAttribute('href'));
    const title = el.querySelector('.image-title'); const sub = el.querySelector('.image-subtitle');
    if (title && clean(title.textContent)) b.title = clean(title.textContent);
    if (sub && clean(sub.textContent)) b.text = clean(sub.textContent);
    return b;
  }
  if (type === 'gallery') {
    const items = [];
    for (const s of el.querySelectorAll('.slide, .sqs-gallery-design-grid-slide')) {
      const img = s.querySelector('img[data-src]'); if (!img) continue;
      const l = local(img.getAttribute('data-src')); if (!l) continue;
      const alt = clean(img.getAttribute('alt'));
      const cap = s.querySelector('.image-slide-title, .meta-title');
      const it = { ...l };
      const c = clean(cap?.textContent) || (alt && !/\.(jpe?g|png|gif|webp|heic)$/i.test(alt) ? alt : '');
      if (c) it.caption = c;
      items.push(it);
    }
    return items.length ? { type: 'gallery', items } : null;
  }
  if (type === 'button') {
    const a = el.querySelector('a');
    const label = clean(a?.textContent);
    return label ? { type: 'button', label, href: href(a.getAttribute('href')) } : null;
  }
  if (type === 'form') {
    const ctx = el.querySelector('script.sqs-form-block-context');
    let name = '';
    try { const j = JSON.parse(ctx.textContent); name = j.formName || j.form?.name || ''; } catch {}
    const m = (ctx?.textContent || '').match(/"formName":"([^"]*)"/);
    return { type: 'form', name: clean(name || (m && m[1]) || '') };
  }
  if (type === 'video') {
    const w = el.querySelector('.sqs-video-wrapper');
    const m = (w?.getAttribute('data-html') || '').match(/youtube\.com%2Fembed%2F([\w-]+)|youtube\.com\/embed\/([\w-]+)/);
    return m ? { type: 'video', id: m[1] || m[2] } : null;
  }
  if (type === 'code') {
    const c = el.querySelector('.sqs-code-container');
    const t = clean(c?.textContent);
    const id = c?.querySelector('[id]')?.getAttribute('id');
    return t ? { type: 'text', html: `<h2${id ? ` id="${id}"` : ''}>${t}</h2>` } : null;
  }
  if (type === 'line') return { type: 'rule' };
  return null; // newsletter, social-links, spacers: handled by the site footer
}

function blocksOf(root, document) {
  const out = [];
  for (const el of root.querySelectorAll('.sqs-block')) {
    const b = blockOf(el, document);
    if (b) out.push(b);
  }
  return out;
}

const mdOf = (blocks) => blocks.map((b) => {
  if (b.type === 'text') return td.turndown(b.html);
  if (b.type === 'image') return `![${(b.alt || b.caption || '').replace(/[\[\]]/g, '')}](${b.src})` + (b.caption ? `\n\n*${b.caption}*` : '');
  if (b.type === 'gallery') return b.items.map((i) => `![${(i.caption || '').replace(/[\[\]]/g, '')}](${i.src})`).join('\n\n');
  if (b.type === 'button') return b.href ? `[${b.label}](${b.href})` : '';
  return '';
}).filter(Boolean).join('\n\n');

const yaml = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) =>
  Array.isArray(v) ? (v.length ? `${k}:\n${v.map((x) => `  - ${JSON.stringify(x)}`).join('\n')}` : `${k}: []`) : `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`).join('\n');

// Squarespace stores event times as UTC milliseconds. The gallery is on Denver time.
const denver = (ms) => {
  const d = new Date(Number(ms));
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'longOffset' }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00${p.timeZoneName.replace('GMT', '') || '+00:00'}`;
};

for (const d of ['events', 'shop', 'pages', 'artists']) { fs.rmSync(`src/content/${d}`, { recursive: true, force: true }); fs.mkdirSync(`src/content/${d}`, { recursive: true }); }

let nE = 0, nS = 0, nP = 0;
for (const f of fs.readdirSync(`${crawl}/json`).sort()) {
  const raw = fs.readFileSync(`${crawl}/json/${f}`, 'utf8');
  if (raw[0] !== '{') continue;
  const j = JSON.parse(raw);
  const it = j.item;
  if (!it) continue;
  const { document } = parseHTML(`<html><body><div id="r">${it.body || ''}</div></body></html>`);
  const blocks = blocksOf(document.getElementById('r'), document);
  if (it.recordTypeLabel === 'event') {
    const loc = it.location || {};
    const firstImg = blocks.find((b) => b.type === 'image');
    const fm = {
      title: clean(it.title).replace(/&amp;/g, '&'),
      start: denver(it.startDate), end: denver(it.endDate),
      place: clean(loc.addressTitle), address: clean([loc.addressLine1, loc.addressLine2].filter(Boolean).join(', ')),
      image: firstImg?.src, imageW: firstImg?.w, imageH: firstImg?.h,
      oldPath: it.fullUrl,
    };
    fs.writeFileSync(`src/content/events/${it.urlId}.md`, `---\n${yaml(fm)}\n---\n\n${mdOf(blocks)}\n`);
    nE++;
  } else if (it.recordTypeLabel === 'store-item') {
    const v = (it.variants || [])[0] || {};
    const imgs = (it.items || []).map((x) => local(x.assetUrl)).filter(Boolean);
    const fm = {
      title: clean(it.title).replace(/&amp;/g, '&'),
      price: Number(v.priceMoney?.value ?? it.priceMoney?.value ?? 0),
      sku: v.sku || '',
      available: Boolean(v.unlimited || (v.qtyInStock ?? 0) > 0),
      images: imgs.map((i) => i.src), imageW: imgs[0]?.w, imageH: imgs[0]?.h,
      tags: it.tags || [],
      order: it.displayIndex ?? 999,
      oldPath: it.fullUrl,
    };
    const body = mdOf(blocks) || (it.excerpt ? td.turndown(it.excerpt) : '');
    fs.writeFileSync(`src/content/shop/${it.urlId}.md`, `---\n${yaml(fm)}\n---\n\n${body}\n`);
    nS++;
  }
}

for (const f of fs.readdirSync(`${crawl}/html`).sort()) {
  const slug = f.replace(/\.html$/, '');
  const raw = fs.readFileSync(`${crawl}/html/${f}`, 'utf8');
  if (/couldn.t find the page you were looking for/.test(raw)) continue;
  const { document } = parseHTML(raw);
  const main = document.querySelector('main'); if (!main) continue;
  const title = clean((document.querySelector('title')?.textContent || '').replace(/\s+[—-]\s+Lakewood Arts.*$/, ''));
  const secs = [...main.querySelectorAll('section[data-section-id]')];
  const sections = (secs.length ? secs : [main]).map((s) => ({ id: s.getAttribute?.('id') || '', blocks: blocksOf(s, document) })).filter((s) => s.blocks.length);
  // some index pages name their sections in an in-page nav
  fs.writeFileSync(`src/content/pages/${slug === '_home' ? 'home' : slug}.json`, JSON.stringify({ title, oldPath: slug === '_home' ? '/' : '/' + slug, sections }, null, 1) + '\n');
  nP++;
}

// Co-op artists: /coop-member-pages lists each artist as name, portrait, their words, then a gallery.
// /partners is the newer, shorter list, so its order and wording win where both have an artist.
const slugify = (n) => n.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const coop = JSON.parse(fs.readFileSync('src/content/pages/coop-member-pages.json', 'utf8')).sections.flatMap((s) => s.blocks);
const artists = [];
let cur = null;
for (const b of coop) {
  const m = b.type === 'text' && b.html.match(/^(?:<p>\s*<\/p>)?\s*<p>\s*<strong>([^<]{3,60}?)(?:<br\s*\/?>)?<\/strong>/);
  if (m) {
    cur = { name: clean(m[1]), bio: [], works: [], portrait: null };
    artists.push(cur);
    const rest = b.html.replace(m[0], '<p>').replace(/^<p>\s*<\/p>/, '');
    if (clean(rest.replace(/<[^>]+>/g, ''))) cur.bio.push(rest);
    continue;
  }
  if (!cur) continue;
  if (b.type === 'text') { if (clean(b.html.replace(/<[^>]+>/g, ''))) cur.bio.push(b.html); }
  else if (b.type === 'image') { if (!cur.portrait && !cur.works.length) cur.portrait = b; else cur.works.push(b); }
  else if (b.type === 'gallery') cur.works.push(...b.items);
}
const current = JSON.parse(fs.readFileSync('src/content/pages/partners.json', 'utf8')).sections.flatMap((s) => s.blocks).filter((b) => b.type === 'image' && b.title).map((b) => b.title);
let nA = 0;
for (const a of artists) {
  const idx = current.findIndex((n) => a.name.includes(n) || n.includes(a.name.split(' & ')[0]));
  const links = [...a.bio.join(' ').matchAll(/<a href="([^"]+)">([^<]*)<\/a>/g)].map((m) => ({ label: clean(m[2]), href: m[1] }));
  const fm = {
    name: a.name,
    portrait: a.portrait?.src, portraitW: a.portrait?.w, portraitH: a.portrait?.h,
    order: idx >= 0 ? idx : 100 + nA,
    works: a.works.map((w) => JSON.stringify({ src: w.src, thumb: w.thumb, w: w.w, h: w.h, caption: w.caption || '' })),
  };
  const fmText = yaml({ ...fm, works: undefined }) + '\nworks:\n' + a.works.map((w) => `  - { src: ${JSON.stringify(w.src)}, thumb: ${JSON.stringify(w.thumb)}, w: ${w.w}, h: ${w.h}, caption: ${JSON.stringify(w.caption || '')} }`).join('\n') + (a.works.length ? '' : ' []');
  fs.writeFileSync(`src/content/artists/${slugify(a.name)}.md`, `---\n${fmText}\n---\n\n${td.turndown(a.bio.join('\n'))}\n`);
  nA++;
}
console.log(`events ${nE}, shop ${nS}, pages ${nP}, artists ${nA}`);
