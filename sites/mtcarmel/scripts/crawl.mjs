// Crawl mtcarmelcenter.org (Squarespace) into docs/crawl/.
// Run from the repo root: node sites/mtcarmel/scripts/crawl.mjs
// One browser page, one request at a time, about 0.7 s apart. Every page in the
// sitemap except the 4,000-odd event pages is saved as markdown; of the events,
// only the most recently changed (RECENT_EVENTS) are saved, and all are listed in
// _sitemap.json for the URL map. Every image, link, form, and embed is indexed.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { redactAll as redact } from './lib/private-links.mjs';

const ROOT = 'https://www.mtcarmelcenter.org';
const OUT = 'sites/mtcarmel/docs/crawl';
const RECENT_EVENTS = Number(process.env.RECENT_EVENTS || 120);
fs.mkdirSync(OUT, { recursive: true });

const smXml = await (await fetch(`${ROOT}/sitemap.xml`, { headers: { 'user-agent': 'Mozilla/5.0' } })).text();
const entries = [...smXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  url: m[1].match(/<loc>([^<]+)<\/loc>/)[1],
  lastmod: m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || null,
  images: [...m[1].matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((x) => x[1]),
}));
const isEvent = (u) => /\/event-calendar\/./.test(u);
const pages = entries.filter((e) => !isEvent(e.url)).map((e) => e.url);
const events = entries.filter((e) => isEvent(e.url)).sort((a, b) => (b.lastmod || '').localeCompare(a.lastmod || ''));
const urls = [ROOT + '/', ...pages.filter((u) => u.replace(/\/$/, '') !== ROOT), ...events.slice(0, RECENT_EVENTS).map((e) => e.url)];
fs.writeFileSync(path.join(OUT, '_sitemap.json'), JSON.stringify({
  fetched: new Date().toISOString(), count: entries.length, pages: pages.length, events: events.length,
  urls: entries.map(({ url, lastmod }) => ({ url, lastmod })),
}, null, 2));

const fileFor = (u) => {
  const p = new URL(u).pathname.replace(/^\/|\/$/g, '');
  return (p ? p.replace(/\//g, '__') : 'index') + '.md';
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36' });
const page = await ctx.newPage();
const index = [], images = {}, links = {};
for (const u of urls) {
  let status = 0, finalUrl = u;
  try {
    const r = await page.goto(u, { waitUntil: 'domcontentloaded', timeout: 30000 });
    status = r?.status() ?? 0; finalUrl = page.url();
    await page.waitForTimeout(900);
    await page.evaluate(() => document.querySelectorAll('.sqs-popup-overlay, .sqs-cookie-banner-v2').forEach((e) => e.remove()));
  } catch (e) { index.push({ url: u, status: 'error', error: e.message.slice(0, 120) }); continue; }
  const data = await page.evaluate(() => {
    const abs = (h) => { try { return new URL(h, location.href).href; } catch { return h; } };
    const main = document.querySelector('main, #page, #sections') || document.body;
    const lines = [];
    const seen = new Set();
    const walk = (el) => {
      for (const n of el.children) {
        const tag = n.tagName.toLowerCase();
        const cs = getComputedStyle(n);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (['script', 'style', 'noscript', 'svg', 'nav'].includes(tag)) continue;
        if (/^h[1-6]$/.test(tag)) { const t = n.innerText.trim(); if (t) lines.push('#'.repeat(+tag[1]) + ' ' + t.replace(/\s+/g, ' ')); continue; }
        if (tag === 'p' || tag === 'blockquote' || tag === 'figcaption') { const t = n.innerText.trim(); if (t) lines.push((tag === 'blockquote' ? '> ' : '') + t); continue; }
        if (tag === 'li') { const t = n.innerText.trim(); if (t) lines.push('- ' + t.replace(/\n+/g, ' / ')); continue; }
        if (tag === 'img') { const src = n.dataset.src || n.currentSrc || n.src; if (src && !seen.has(src)) { seen.add(src); lines.push(`![${n.alt || ''}](${abs(src)})`); } continue; }
        if ((tag === 'a' && n.classList.contains('sqs-block-button-element')) || n.classList?.contains('btn')) { const t = n.innerText.trim(); if (t) lines.push(`[Button: ${t}](${abs(n.getAttribute('href') || '')})`); continue; }
        if (tag === 'a' && !n.querySelector('img, h1, h2, h3, p')) { const t = n.innerText.trim(); if (t) { lines.push(`[${t.replace(/\s+/g, ' ')}](${abs(n.getAttribute('href') || '')})`); continue; } }
        if (tag === 'iframe') { lines.push(`[Embed: ${abs(n.src || n.dataset.src || '')}]`); continue; }
        if (tag === 'time') { const t = n.innerText.trim(); if (t) lines.push(`[Time: ${t}]`); continue; }
        if (!n.children.length) { const t = n.innerText?.trim(); if (t && ['div', 'span', 'strong', 'em', 'td', 'th'].includes(tag)) lines.push(t); continue; }
        walk(n);
      }
    };
    walk(main);
    const imgs = [...document.querySelectorAll('img')].map((i) => ({
      src: abs(i.dataset.src || i.dataset.image || i.currentSrc || i.src), alt: i.alt || '',
      dims: i.dataset.imageDimensions || `${i.naturalWidth}x${i.naturalHeight}`,
      inHeader: !!i.closest('header'), inFooter: !!i.closest('footer'),
    })).filter((i) => i.src && !i.src.startsWith('data:'));
    for (const el of document.querySelectorAll('[data-src], .section-background img')) {
      const s = el.dataset.src; if (s && !imgs.find((x) => x.src === abs(s))) imgs.push({ src: abs(s), alt: el.alt || '', dims: el.dataset.imageDimensions || '', bg: true });
    }
    const as = [...document.querySelectorAll('a[href]')].map((a) => ({ href: abs(a.getAttribute('href')), text: a.innerText.trim().replace(/\s+/g, ' ').slice(0, 120), where: a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'body' }));
    const forms = [...document.querySelectorAll('form')].map((f) => ({ action: f.action, fields: [...f.querySelectorAll('input,select,textarea')].map((x) => x.name || x.placeholder || x.type).slice(0, 20) }));
    const embeds = [...document.querySelectorAll('iframe, script[src*="donorbox"], script[src*="givebutter"], script[src*="paypal"], script[src*="zeffy"]')].map((e) => e.src || e.dataset.src || '');
    return { title: document.title, h1: document.querySelector('h1')?.innerText.trim() || '', md: lines.join('\n\n'), imgs, as, forms, embeds,
      metaDesc: document.querySelector('meta[name=description]')?.content || '' };
  });
  const file = fileFor(u);
  const words = data.md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(path.join(OUT, file), `Source: ${u}\nFinal URL: ${finalUrl}\nStatus: ${status}\nTitle: ${data.title}\nMeta description: ${data.metaDesc}\n\n---\n\n${redact(data.md)}\n`);
  const lm = entries.find((e) => e.url === u)?.lastmod || null;
  index.push({ url: u, finalUrl, status, file, title: data.title, h1: data.h1, words, forms: data.forms, embeds: data.embeds.filter(Boolean), lastmod: lm });
  for (const i of data.imgs) { (images[i.src] ||= { alt: i.alt, dims: i.dims, pages: [] }).pages.push(u); if (!images[i.src].alt && i.alt) images[i.src].alt = i.alt; }
  links[u] = data.as;
  process.stdout.write(`${status} ${words}w ${u}\n`);
  await page.waitForTimeout(700);
}
const save = (name, value) => fs.writeFileSync(path.join(OUT, name), redact(JSON.stringify(value, null, 2)));
save('_index.json', index);
save('_images.json', images);
save('_links.json', links);
await browser.close();
console.log('pages', index.length, 'images', Object.keys(images).length);
