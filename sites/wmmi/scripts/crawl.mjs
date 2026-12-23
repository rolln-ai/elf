// Crawl wmmi.org (Firespring CMS) into docs/crawl/.
// Run from the repo root: node sites/wmmi/scripts/crawl.mjs
// One browser page, one request at a time, about 0.7 s apart. Every URL in
// wmmi.org/sitemap.xml plus every same-site header and footer link is saved as
// markdown. Every image, link, form, and embed is indexed.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { redactAll } from './lib/private-links.mjs';
const redact = (s) => redactAll(s).replace(/AIza[0-9A-Za-z_-]{30,}/g, 'REDACTED-MAPS-KEY').replace(/(list-manage\.com\/track\/click)\?[^ )"]*/g, '$1?REDACTED');

// Private pages: never fetched or saved, in either pass. The education
// volunteer calendar says it is "private and meant only for the use of WMMI
// Educational Volunteers, Interns, and Staff" and lists booked groups. Only a
// routing record is kept for it and anything under it.
const PRIVATE = [/^\/education\/education-volunteer\.html(\/|$)/i];
const isPrivate = (u) => { try { return PRIVATE.some((re) => re.test(new URL(u).pathname)); } catch { return false; } };
const PRIVATE_NOTE = 'Not kept: this page is marked private for WMMI education volunteers, interns, and staff, and lists booked groups.';
// Saved inventories keep widget origins and paths only, and drop share and
// tracking parameters, so no key, token, or session value is stored.
const stripQuery = (u) => { try { const x = new URL(u); x.search = ''; x.hash = ''; return x.href; } catch { return u; } };
const stripShare = (u) => { try { const x = new URL(u); for (const k of [...x.searchParams.keys()]) if (/^(stkn|igsh|igshid|fbclid|gclid|mc_eid|utm_\w+)$/i.test(k)) x.searchParams.delete(k); return x.href; } catch { return u; } };
const LOCAL_PATH = /(file:\/{0,3}|[a-z]:[\\/])(users|documents and settings)[\\/]/i;

const ROOT = 'https://wmmi.org';
const OUT = 'sites/wmmi/docs/crawl';
fs.mkdirSync(OUT, { recursive: true });
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36';
const get = async (u) => (await fetch(u, { headers: { 'user-agent': UA } })).text();

const xml = await get(`${ROOT}/sitemap.xml`);
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((u) => ({ url: u[1].match(/<loc>([^<]+)<\/loc>/)[1], lastmod: u[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || null }));
fs.writeFileSync(path.join(OUT, '_sitemap.json'), JSON.stringify({ fetched: new Date().toISOString(), sitemap: `${ROOT}/sitemap.xml`, count: entries.length, urls: entries }, null, 2));

const queue = [`${ROOT}/`, ...entries.map((e) => e.url)];
const seenUrl = new Set(queue);
const fileFor = (u) => { const p = new URL(u).pathname.replace(/^\/|\/$/g, '').replace(/\.html/g, ''); return 'page--' + (p ? p.replace(/[^a-z0-9-]+/gi, '--').slice(0, 150) : 'home') + '.md'; };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA });
const page = await ctx.newPage();
const index = [], images = {}, links = {};
for (let qi = 0; qi < queue.length; qi++) {
  const u = queue[qi];
  if (isPrivate(u)) {
    const file = fileFor(u);
    fs.writeFileSync(path.join(OUT, file), `Source: ${u}\n\n${PRIVATE_NOTE}\n`);
    index.push({ url: u, status: 'withheld', file, title: 'Not kept', words: 0, forms: [], embeds: [], note: PRIVATE_NOTE });
    links[u] = [];
    continue;
  }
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
    const main = document.querySelector('main, #main, .main-content, #content') || document.body;
    const lines = [];
    const seen = new Set();
    const walk = (el) => {
      for (const n of el.children) {
        const tag = n.tagName.toLowerCase();
        const cs = getComputedStyle(n);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (['script', 'style', 'noscript', 'svg', 'nav', 'header', 'footer'].includes(tag)) continue;
        if (/^h[1-6]$/.test(tag)) { const t = n.innerText.trim(); if (t) lines.push('#'.repeat(+tag[1]) + ' ' + t.replace(/\s+/g, ' ')); continue; }
        if (tag === 'p' || tag === 'blockquote' || tag === 'figcaption') { const t = n.innerText.trim(); if (t) lines.push((tag === 'blockquote' ? '> ' : '') + t); for (const i of n.querySelectorAll('img')) { const src = i.currentSrc || i.src; if (src && !seen.has(src)) { seen.add(src); lines.push(`![${i.alt || ''}](${abs(src)})`); } } continue; }
        if (tag === 'li') { const t = n.innerText.trim(); if (t) lines.push('- ' + t.replace(/\n+/g, ' / ')); continue; }
        if (tag === 'img') { const src = n.currentSrc || n.src; if (src && !src.startsWith('data:') && !seen.has(src)) { seen.add(src); lines.push(`![${n.alt || ''}](${abs(src)})`); } continue; }
        if (tag === 'a' && !n.querySelector('img, h1, h2, h3, p')) { const t = n.innerText.trim(); if (t) { lines.push(`[${t.replace(/\s+/g, ' ')}](${abs(n.getAttribute('href') || '')})`); continue; } }
        if (tag === 'iframe') { lines.push(`[Embed: ${abs(n.src || n.dataset.src || '')}]`); continue; }
        if (!n.children.length) { const t = n.innerText?.trim(); if (t && ['div', 'span', 'strong', 'em', 'td', 'th', 'button', 'label'].includes(tag)) lines.push(t); continue; }
        walk(n);
      }
    };
    walk(main);
    const imgs = [...document.querySelectorAll('img')].map((i) => ({
      src: abs(i.currentSrc || i.src), srcset: i.getAttribute('srcset') || i.getAttribute('data-srcset') || '', alt: i.alt || '', w: i.naturalWidth, h: i.naturalHeight,
      inHeader: !!i.closest('header'), inFooter: !!i.closest('footer'),
    })).filter((i) => i.src && !i.src.startsWith('data:'));
    const bgs = [...document.querySelectorAll('*')].map((e) => getComputedStyle(e).backgroundImage).filter((b) => b && b.startsWith('url(')).map((b) => abs(b.slice(4, -1).replace(/["']/g, '')));
    const as = [...document.querySelectorAll('a[href]')].map((a) => ({ href: abs(a.getAttribute('href')), text: a.innerText.trim().replace(/\s+/g, ' ').slice(0, 120), where: a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'body' }));
    const forms = [...document.querySelectorAll('form')].map((f) => ({ action: f.action, fields: [...f.querySelectorAll('input,select,textarea')].map((x) => x.name || x.placeholder || x.getAttribute('aria-label') || x.type).slice(0, 25) }));
    const embeds = [...document.querySelectorAll('iframe')].map((e) => e.src || e.dataset.src || '');
    return { title: document.title, h1: document.querySelector('h1')?.innerText.trim() || '', md: lines.join('\n\n'), imgs, bgs: [...new Set(bgs)], as, forms, embeds,
      metaDesc: document.querySelector('meta[name=description]')?.content || '' };
  });
  const file = fileFor(finalUrl.startsWith(ROOT) ? finalUrl : u);
  const words = data.md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(path.join(OUT, file), `Source: ${u}\nFinal URL: ${finalUrl}\nStatus: ${status}\nTitle: ${data.title}\nMeta description: ${data.metaDesc}\n\n---\n\n${redact(data.md)}\n`);
  const lm = entries.find((e) => e.url === u)?.lastmod || null;
  index.push({ url: u, finalUrl, status, file, title: data.title, h1: data.h1, words, forms: data.forms, embeds: data.embeds.filter(Boolean).map(stripQuery), lastmod: lm });
  for (const i of [...data.imgs, ...data.bgs.map((b) => ({ src: b, alt: '(css background)', w: 0, h: 0, srcset: '' }))]) {
    const key = i.src.replace(/\?.*$/, '');
    const rec = (images[key] ||= { src: i.src, srcset: i.srcset, alt: i.alt, shownAt: `${i.w}x${i.h}`, header: !!i.inHeader, footer: !!i.inFooter, pages: [] });
    if (!rec.pages.includes(u)) rec.pages.push(u);
    if (!rec.alt && i.alt) rec.alt = i.alt;
  }
  links[u] = data.as
    .filter((a) => !isPrivate(a.href) || new URL(a.href).pathname.replace(/\/$/, '') === '/education/education-volunteer.html')
    .map((a) => ({ ...a, href: LOCAL_PATH.test((() => { try { return decodeURIComponent(a.href); } catch { return a.href; } })()) ? '[local file path removed]' : stripShare(a.href) }));
  for (const a of data.as) {
    if (a.where === 'body') continue;
    let h; try { h = new URL(a.href); } catch { continue; }
    if (h.hostname !== 'wmmi.org' || h.hash || h.search) continue;
    const n = h.origin + h.pathname;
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
