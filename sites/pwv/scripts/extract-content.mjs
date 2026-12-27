#!/usr/bin/env node
// One-time import from pwv.org (Dec 27, 2026). Reads raw page HTML saved by the kickoff crawl
// (outside the repo, because the raw pages hold personal contact details) and writes:
//   src/content/news/<slug>.md      every news post, in PWV's own words
//   src/content/trails.json         the seven area tables, the A to Z list, and the interest lists
//   docs/crawl/_media.json          every image and file the posts and trail pages link
// Usage: node scripts/extract-content.mjs <dir-of-raw-html>
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';
import TurndownService from 'turndown';
import { newPathFor } from './paths.mjs';

const RAW = process.argv[2];
if (!RAW || !fs.existsSync(RAW)) {
  console.error('usage: node scripts/extract-content.mjs <dir-of-raw-html>');
  process.exit(1);
}
const index = JSON.parse(fs.readFileSync('docs/crawl/_index.json', 'utf8'));

// Personal contact details from two old posts. The crawl already replaced them; so does this import.
export const REDACT = [
  [/[A-Za-z0-9._%+-]+@gmail\.com/g, '[personal contact removed]'],
  [/\(?630\)?[\s.-]*\d{3}[\s.-]*\d{4}/g, '[personal contact removed]'],
  [/\(?970\)?[\s.-]*218[\s.-]*7979/g, '[personal contact removed]'],
];
const redact = (s) => REDACT.reduce((t, [re, to]) => t.replace(re, to), s);

// Posted on pwv.org after the crawl (seen Dec 27).
index.push(['https://pwv.org/news-and-information/news/661-a-year-of-purpose-2025-2026', 'news-and-information__news__661-a-year-of-purpose-2025-2026']);

const newsSlugs = new Set(
  index.map(([u]) => u.match(/\/news-and-information\/news\/([^/?]+)$/)?.[1]).filter(Boolean)
);
const media = { news: {}, trails: [] };

// Links: old pwv.org pages become new paths; files stay on pwv.org until cutover (HANDOFF.md).
function fixHref(href, from) {
  if (!href) return href;
  let u;
  try { u = new URL(href.replace(/&amp;/g, '&'), 'https://pwv.org/'); } catch { return href; }
  if (u.protocol === 'mailto:' || u.protocol === 'tel:') return href;
  if (!/^(www\.)?pwv\.org$/.test(u.hostname)) return u.href;
  if (/^\/images\//i.test(u.pathname)) {
    (from || media.trails).push?.(u.pathname);
    return `https://pwv.org${encodeURI(decodeURI(u.pathname))}`;
  }
  const np = newPathFor(decodeURI(u.pathname), newsSlugs);
  if (np) return np + (u.hash || '');
  return `https://pwv.org${u.pathname}${u.search}`;
}

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '_', strongDelimiter: '**' });
td.remove(['script', 'style', 'iframe', 'form', 'noscript']);
td.addRule('emptyLink', { filter: (n) => n.nodeName === 'A' && !n.textContent.trim() && !n.querySelector('img'), replacement: () => '' });

fs.mkdirSync('src/content/news', { recursive: true });
let posts = 0;
for (const [url, slug] of index) {
  const m = url.match(/\/news-and-information\/news\/([^/?]+)$/);
  if (!m || m[1].startsWith('527-')) continue; // 527 is only the fact sheet list, now /news-and-information/fact-sheets/
  const file = path.join(RAW, `${slug}.html`);
  if (!fs.existsSync(file)) { console.error('missing raw page', slug); process.exit(1); }
  const root = parse(fs.readFileSync(file, 'utf8'));
  const art = root.querySelector('.com-content-article');
  const title = (art.querySelector('.page-header h2, h2[itemprop=headline]')?.text || '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  if (!title || title === 'Latest News') { console.error('no title', slug); process.exit(1); }
  const date = art.querySelector('.article-info time')?.getAttribute('datetime') || '';
  const body = art.querySelector('.com-content-article__body');
  // Images the article shows above its body (Joomla "full article image").
  const leadImg = art.querySelector('.item-image img, figure.item-image img');
  const lead = leadImg && /(^|\.)pwv\.org$/.test(new URL(leadImg.getAttribute('src'), 'https://pwv.org/').hostname) ? leadImg : null;
  const imgs = [];
  for (const img of [lead, ...body.querySelectorAll('img')].filter(Boolean)) {
    const src = img.getAttribute('src');
    if (!src) continue;
    const u = new URL(src.split('#')[0], 'https://pwv.org/');
    if (!/pwv\.org$/.test(u.hostname)) continue;
    imgs.push({ src: decodeURI(u.pathname), alt: (img.getAttribute('alt') || '').trim() });
  }
  const files = [];
  for (const a of body.querySelectorAll('a')) a.setAttribute('href', fixHref(a.getAttribute('href'), files));
  for (const img of body.querySelectorAll('img')) {
    const u = new URL((img.getAttribute('src') || '').split('#')[0], 'https://pwv.org/');
    img.setAttribute('src', `pwv-media:${decodeURI(u.pathname)}`);
  }
  for (const f of body.querySelectorAll('iframe')) {
    const src = f.getAttribute('src') || '';
    const yt = src.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,})/);
    const vm = src.match(/player\.vimeo\.com\/video\/(\d+)/);
    const link = yt ? `https://www.youtube.com/watch?v=${yt[1]}` : vm ? `https://vimeo.com/${vm[1]}` : null;
    f.replaceWith(link ? `<p><a href="${link}">Watch the video</a></p>` : '');
  }
  let md = td.turndown(body.innerHTML.replace(/&nbsp;/g, ' ')).replace(/\n{3,}/g, '\n\n').trim();
  md = redact(md);
  media.news[m[1]] = { images: imgs, files };
  const fm = [
    '---',
    `title: ${JSON.stringify(redact(title))}`,
    `date: ${JSON.stringify(date)}`,
    `oldPath: ${JSON.stringify(`/news-and-information/news/${m[1]}`)}`,
    ...(lead ? [`lead: ${JSON.stringify(decodeURI(new URL(lead.getAttribute('src'), 'https://pwv.org/').pathname))}`] : []),
    '---',
    '',
  ];
  // Personal contacts were taken out by hand in posts 477 and 508, which link to the contact page instead.
  // A picture inside bold tags leaves stray asterisks.
  const clean = md.replace(/\*\*((?:!\[[^\]]*\]\([^)]*\)\s*)+)\*\*/g, '$1\n\n');
  fs.writeFileSync(`src/content/news/${m[1]}.md`, fm.join('\n') + clean + '\n');
  posts++;
}

// Trail areas: one table per page.
const clean = (s) => s.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const AREAS = [
  ['big-thompson-estes-park', 'trails__big-thompson-estes-park'],
  ['lower-poudre-canyon', 'trails__lower-poudre-canyon'],
  ['upper-poudre-canyon', 'trails__upper-poudre-canyon'],
  ['pawnee-buttes', 'trails__pawnee-buttes'],
  ['pingree-park', 'trails__pingree-park'],
  ['rawah-wilderness-trails', 'trails__rawah-wilderness-trails'],
  ['redfeather-lakes', 'trails__redfeather-lakes'],
];
const areas = [];
for (const [key, slug] of AREAS) {
  const root = parse(fs.readFileSync(path.join(RAW, `${slug}.html`), 'utf8'));
  const title = clean(root.querySelector('h1')?.text || '');
  const table = root.querySelector('table');
  const rows = table.querySelectorAll('tr');
  const head = rows[0].querySelectorAll('td,th').map((c) => clean(c.text));
  const col = (re) => head.findIndex((h) => re.test(h));
  const at = { video: col(/video/i), miles: col(/miles/i), hiker: col(/^hiker/i), stock: col(/^stock/i), dogs: col(/^dogs/i), bikes: col(/^bicycles/i), designations: col(/^designations/i) };
  const trails = [];
  for (const tr of rows.slice(1)) {
    const cells = tr.querySelectorAll('td,th');
    if (cells.length < 4) continue;
    if (cells.length !== head.length) { console.error('row width', title, clean(tr.text)); process.exit(1); }
    const a = cells[0].querySelectorAll('a').find((x) => clean(x.text));
    const label = clean(cells[0].text).replace(/&amp;/g, '&');
    const num = label.match(/^(\d+(?:\s*[&,]\s*\d+)*)\s+(?=\D)/)?.[1] || '';
    const vid = at.video < 0 ? null : cells[at.video].querySelector('a');
    const v = (k) => clean(cells[at[k]].text).replace(/&amp;/g, '&');
    trails.push({
      number: num,
      name: label.slice(num.length).trim(),
      pdf: a ? fixHref(a.getAttribute('href')) : '',
      key: a?.getAttribute('href').match(/Public_(.+)\.pdf/)?.[1] || '',
      video: vid ? fixHref(vid.getAttribute('href')) : '',
      miles: v('miles'), hiker: v('hiker'), stock: v('stock'), dogs: v('dogs'), bikes: v('bikes'), designations: v('designations'),
    });
  }
  // The legend lines under the table ("**(W) Wilderness Areas …").
  const legend = [...new Set(root.querySelectorAll('p, div').map((p) => clean(p.text)).filter((t) => /^\*\*\s*\([A-Z]\)/.test(t)))];
  const map = root.querySelector('iframe[src*="google.com/maps"]')?.getAttribute('src') || '';
  areas.push({ key, title, trails, legend, map });
}

// The Trail Finder: A to Z list and the interest lists.
const tf = parse(fs.readFileSync(path.join(RAW, 'trails.html'), 'utf8'));
const az = [];
for (const a of tf.querySelectorAll('a')) {
  const href = a.getAttribute('href') || '';
  const text = clean(a.text);
  if (text && /PublicTrailInformation\/.+\.pdf$/i.test(href) && !a.closest('.sppb-panel')) az.push({ name: text, key: href.match(/Public_(.+)\.pdf/i)?.[1] || '' });
}
// The five interest lists are accordion panels: which trail PDFs each one lists, and its paragraphs.
const interest = tf.querySelectorAll('.sppb-panel').map((p) => {
  const b = p.querySelector('.sppb-panel-body');
  return {
    name: clean(p.querySelector('.sppb-panel-title, .sppb-panel-heading')?.text || ''),
    keys: [...new Set(b.querySelectorAll('a').map((a) => a.getAttribute('href')?.match(/Public_(.+)\.pdf/i)?.[1]).filter(Boolean))],
    items: b.querySelectorAll('li').map((l) => clean(l.text).replace(/&amp;/g, '&')),
    text: b.querySelectorAll('p').map((x) => clean(x.text).replace(/&nbsp;/g, ' ')).filter(Boolean),
  };
});
fs.writeFileSync('src/content/trails.json', JSON.stringify({ areas, az, interest }, null, 2) + '\n');
fs.writeFileSync('docs/crawl/_media.json', JSON.stringify(media, null, 2) + '\n');
console.log(`extract: ${posts} news posts, ${areas.length} areas (${areas.reduce((n, a) => n + a.trails.length, 0)} rows), ${az.length} A to Z links, ${interest.length} interest lists`);
