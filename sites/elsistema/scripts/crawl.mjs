// Crawl elsistemacolorado.org (Squarespace) into docs/crawl/.
// Run from the repo root: node sites/elsistema/scripts/crawl.mjs
// One browser page, one request at a time, ~0.7 s apart. Text pages are saved as
// markdown; every image, link, form, and embed is indexed. Event pages are saved too.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'https://www.elsistemacolorado.org';
const OUT = 'sites/elsistema/docs/crawl';
fs.mkdirSync(OUT, { recursive: true });

const smXml = await (await fetch(`${ROOT}/sitemap.xml`, { headers: { 'user-agent': 'Mozilla/5.0' } })).text();
const sitemap = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const lastmod = Object.fromEntries([...smXml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<changefreq>[^<]*<\/changefreq>)?(?:<priority>[^<]*<\/priority>)?<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
const urls = [ROOT + '/', ...sitemap.filter((u) => u.replace(/\/$/, '') !== ROOT)];
fs.writeFileSync(path.join(OUT, '_sitemap.json'), JSON.stringify({ fetched: new Date().toISOString(), count: sitemap.length, urls: sitemap, lastmod }, null, 2));

const REDACT = /(autologin|auto_login|session|token=|sid=|key=)/i;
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
    // close popups so they don't pollute text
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
        if (tag === 'a' && n.classList.contains('sqs-block-button-element') || n.classList?.contains('btn')) { const t = n.innerText.trim(); if (t) lines.push(`[Button: ${t}](${abs(n.getAttribute('href') || '')})`); continue; }
        if (tag === 'iframe') { lines.push(`[Embed: ${abs(n.src || n.dataset.src || '')}]`); continue; }
        walk(n);
      }
    };
    walk(main);
    const imgs = [...document.querySelectorAll('img')].map((i) => ({
      src: abs(i.dataset.src || i.dataset.image || i.currentSrc || i.src), alt: i.alt || '',
      dims: i.dataset.imageDimensions || `${i.naturalWidth}x${i.naturalHeight}`,
      inHeader: !!i.closest('header'), inFooter: !!i.closest('footer'),
    })).filter((i) => i.src && !i.src.startsWith('data:'));
    // background images on sections
    for (const el of document.querySelectorAll('[data-src], .section-background img')) {
      const s = el.dataset.src; if (s && !imgs.find((x) => x.src === abs(s))) imgs.push({ src: abs(s), alt: el.alt || '', dims: el.dataset.imageDimensions || '', bg: true });
    }
    const as = [...document.querySelectorAll('a[href]')].map((a) => ({ href: abs(a.getAttribute('href')), text: a.innerText.trim().replace(/\s+/g, ' ').slice(0, 120), where: a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'body' }));
    const forms = [...document.querySelectorAll('form')].map((f) => ({ action: f.action, fields: [...f.querySelectorAll('input,select,textarea')].map((x) => x.name || x.placeholder || x.type).slice(0, 20) }));
    const embeds = [...document.querySelectorAll('iframe, script[src*="donorbox"], script[src*="givebutter"], script[src*="paypal"]')].map((e) => e.src || e.dataset.src || '');
    return { title: document.title, h1: document.querySelector('h1')?.innerText.trim() || '', md: lines.join('\n\n'), imgs, as, forms, embeds,
      metaDesc: document.querySelector('meta[name=description]')?.content || '' };
  });
  const redactedLinks = data.as.map((l) => (REDACT.test(l.href) ? { ...l, href: '[redacted: session or login link]' } : l));
  const file = fileFor(u);
  const words = data.md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(path.join(OUT, file), `Source: ${u}\nFinal URL: ${finalUrl}\nStatus: ${status}\nTitle: ${data.title}\nMeta description: ${data.metaDesc}\n\n---\n\n${data.md.replace(/https?:\/\/\S*(autologin|token=|session)\S*/gi, '[redacted]')}\n`);
  index.push({ url: u, finalUrl, status, file, title: data.title, h1: data.h1, words, forms: data.forms, embeds: data.embeds.filter(Boolean), lastmod: lastmod[u] || null });
  for (const i of data.imgs) { (images[i.src] ||= { alt: i.alt, dims: i.dims, pages: [] }).pages.push(u); if (!images[i.src].alt && i.alt) images[i.src].alt = i.alt; }
  links[u] = redactedLinks;
  process.stdout.write(`${status} ${words}w ${u}\n`);
  await page.waitForTimeout(700);
}
fs.writeFileSync(path.join(OUT, '_index.json'), JSON.stringify(index, null, 2));
fs.writeFileSync(path.join(OUT, '_images.json'), JSON.stringify(images, null, 2));
fs.writeFileSync(path.join(OUT, '_links.json'), JSON.stringify(links, null, 2));
await browser.close();
console.log('pages', index.length, 'images', Object.keys(images).length);
