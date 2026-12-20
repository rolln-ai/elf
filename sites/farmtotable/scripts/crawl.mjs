// Crawl coloradofarmtotable.org (Wix) into docs/crawl/.
// Run from the repo root: node sites/farmtotable/scripts/crawl.mjs
// One browser page, one request at a time, about 0.7 s apart. Every URL in the
// three Wix sitemaps (pages, posts, categories) plus every same-site header and
// footer link is saved as markdown. Every image (with its full-size Wix media
// URI), link, form, and embed is indexed.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { redactAll } from './lib/private-links.mjs';
// Also cut Wix's Google Maps key and Mailchimp click-tracking ids (subscriber ids).
const redact = (s) => redactAll(s).replace(/AIza[0-9A-Za-z_-]{30,}/g, 'REDACTED-WIX-MAPS-KEY').replace(/(list-manage\.com\/track\/click)\?[^ )"]*/g, '$1?REDACTED');

const ROOT = 'https://www.coloradofarmtotable.org';
const OUT = 'sites/farmtotable/docs/crawl';
fs.mkdirSync(OUT, { recursive: true });
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36';
const get = async (u) => (await fetch(u, { headers: { 'user-agent': UA } })).text();

const idx = await get(`${ROOT}/sitemap.xml`);
const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const entries = [];
for (const m of maps) {
  const xml = await get(m);
  for (const u of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    entries.push({ url: u[1].match(/<loc>([^<]+)<\/loc>/)[1], lastmod: u[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || null, sitemap: m.split('/').pop() });
  }
}
fs.writeFileSync(path.join(OUT, '_sitemap.json'), JSON.stringify({ fetched: new Date().toISOString(), sitemaps: maps, count: entries.length, urls: entries }, null, 2));

const norm = (u) => u.replace(/\/$/, '');
const queue = [ROOT, ...entries.map((e) => norm(e.url)).filter((u) => u !== ROOT)];
const seenUrl = new Set(queue);
const fileFor = (u) => { const p = new URL(u).pathname.replace(/^\/|\/$/g, ''); return (p ? p.replace(/\//g, '__') : 'index') + '.md'; };
const media = (src) => { const m = src.match(/static\.wixstatic\.com\/media\/([^/?#]+)/); return m ? m[1] : null; };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA });
const page = await ctx.newPage();
const index = [], images = {}, links = {};
for (let qi = 0; qi < queue.length; qi++) {
  const u = queue[qi];
  let status = 0, finalUrl = u;
  try {
    const r = await page.goto(u, { waitUntil: 'domcontentloaded', timeout: 40000 });
    status = r?.status() ?? 0; finalUrl = page.url();
    await page.waitForTimeout(1200);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(600);
  } catch (e) { index.push({ url: u, status: 'error', error: e.message.slice(0, 120) }); continue; }
  const data = await page.evaluate(() => {
    const abs = (h) => { try { return new URL(h, location.href).href; } catch { return h; } };
    const main = document.querySelector('#PAGES_CONTAINER, main') || document.body;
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
        if (tag === 'img') { const src = n.currentSrc || n.src; if (src && !src.startsWith('data:') && !seen.has(src)) { seen.add(src); lines.push(`![${n.alt || ''}](${abs(src)})`); } continue; }
        if (tag === 'a' && (n.getAttribute('data-testid') === 'linkElement' || n.classList.contains('wixui-button')) && !n.querySelector('img, h1, h2, h3, p')) { const t = n.innerText.trim(); if (t) { lines.push(`[Button: ${t.replace(/\s+/g, ' ')}](${abs(n.getAttribute('href') || '')})`); continue; } }
        if (tag === 'a' && !n.querySelector('img, h1, h2, h3, p')) { const t = n.innerText.trim(); if (t) { lines.push(`[${t.replace(/\s+/g, ' ')}](${abs(n.getAttribute('href') || '')})`); continue; } }
        if (tag === 'iframe') { lines.push(`[Embed: ${abs(n.src || n.dataset.src || '')}]`); continue; }
        if (!n.children.length) { const t = n.innerText?.trim(); if (t && ['div', 'span', 'strong', 'em', 'td', 'th', 'button'].includes(tag)) lines.push(t); continue; }
        walk(n);
      }
    };
    walk(main);
    const imgs = [...document.querySelectorAll('img')].map((i) => ({
      src: abs(i.currentSrc || i.src), alt: i.alt || '', w: i.naturalWidth, h: i.naturalHeight,
      inHeader: !!i.closest('header, #SITE_HEADER'), inFooter: !!i.closest('footer, #SITE_FOOTER'),
    })).filter((i) => i.src && !i.src.startsWith('data:'));
    const as = [...document.querySelectorAll('a[href]')].map((a) => ({ href: abs(a.getAttribute('href')), text: a.innerText.trim().replace(/\s+/g, ' ').slice(0, 120), where: a.closest('header, #SITE_HEADER') ? 'header' : a.closest('footer, #SITE_FOOTER') ? 'footer' : 'body' }));
    const forms = [...document.querySelectorAll('form')].map((f) => ({ action: f.action, fields: [...f.querySelectorAll('input,select,textarea')].map((x) => x.name || x.placeholder || x.getAttribute('aria-label') || x.type).slice(0, 20) }));
    const embeds = [...document.querySelectorAll('iframe')].map((e) => e.src || e.dataset.src || '');
    return { title: document.title, h1: document.querySelector('h1')?.innerText.trim() || '', md: lines.join('\n\n'), imgs, as, forms, embeds,
      metaDesc: document.querySelector('meta[name=description]')?.content || '' };
  });
  const file = fileFor(finalUrl.startsWith(ROOT) ? finalUrl : u);
  const words = data.md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(path.join(OUT, file), `Source: ${u}\nFinal URL: ${finalUrl}\nStatus: ${status}\nTitle: ${data.title}\nMeta description: ${data.metaDesc}\n\n---\n\n${redact(data.md)}\n`);
  const lm = entries.find((e) => norm(e.url) === u)?.lastmod || null;
  index.push({ url: u, finalUrl, status, file, title: data.title, h1: data.h1, words, forms: data.forms, embeds: data.embeds.filter(Boolean), lastmod: lm });
  for (const i of data.imgs) {
    const key = media(i.src) || i.src;
    const rec = (images[key] ||= { uri: key, alt: i.alt, shownAt: `${i.w}x${i.h}`, header: i.inHeader, footer: i.inFooter, pages: [] });
    if (!rec.pages.includes(u)) rec.pages.push(u);
    if (!rec.alt && i.alt) rec.alt = i.alt;
  }
  links[u] = data.as;
  // Same-site header and footer links not in the sitemap get crawled too.
  for (const a of data.as) {
    if (a.where === 'body') continue;
    let h; try { h = new URL(a.href); } catch { continue; }
    if (h.hostname !== 'www.coloradofarmtotable.org' || h.hash || h.search) continue;
    const n = norm(h.origin + h.pathname);
    if (!seenUrl.has(n)) { seenUrl.add(n); queue.push(n); }
  }
  process.stdout.write(`${status} ${words}w ${u}\n`);
  await page.waitForTimeout(700);
}
const save = (name, value) => fs.writeFileSync(path.join(OUT, name), redact(JSON.stringify(value, null, 2)));
save('_index.json', index);
save('_images.json', Object.values(images));
save('_links.json', links);
await browser.close();
console.log('pages', index.length, 'images', Object.keys(images).length);
