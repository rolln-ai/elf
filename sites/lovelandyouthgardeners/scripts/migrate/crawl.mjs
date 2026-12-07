// Crawls every URL in docs/crawl/sitemap-urls.txt (LYG's own sitemap.xml) with
// headless Chromium. It writes the rendered page body (header, footer, nav, and
// pop-ups removed) as Markdown to docs/crawl/pages/<slug>.md, and the title,
// description, links, and images to docs/crawl/pages.json.
//   node scripts/migrate/crawl.mjs   (from sites/lovelandyouthgardeners)
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
import TurndownService from 'turndown';
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' });
td.remove(['button', 'form', 'iframe']);
const require = createRequire(resolve(import.meta.dirname, '../../../../package.json'));
const { chromium } = require('playwright');
const urls = fs.readFileSync('docs/crawl/sitemap-urls.txt', 'utf8').trim().split('\n');
fs.mkdirSync('docs/crawl/pages', { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const out = [];
for (const url of urls) {
  const page = await ctx.newPage();
  const path = new URL(url).pathname;
  const slug = path === '/' ? 'home' : path.slice(1).replace(/\//g, '__');
  try {
    const res = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } });
    await page.waitForTimeout(1200);
    const data = await page.evaluate(() => {
      const root = document.querySelector('main') || document.body;
      const clone = root.cloneNode(true);
      clone.querySelectorAll('header, footer, nav, script, style, noscript, svg, [role=dialog]').forEach((n) => n.remove());
      clone.querySelectorAll('img').forEach((i) => { const s = i.currentSrc || i.src; if (s) i.setAttribute('src', s); });
      clone.querySelectorAll('a[href]').forEach((a) => a.setAttribute('href', a.href));
      const html = clone.innerHTML;
      const iframes = [...root.querySelectorAll('iframe')].map((f) => f.src).filter(Boolean);
      // keep links inside paragraphs too
      const links = [...root.querySelectorAll('a[href]')].map((a) => ({ text: a.innerText.trim(), href: a.href })).filter((l) => l.href && !l.href.startsWith('javascript'));
      const imgs = [...root.querySelectorAll('img')].map((i) => ({ src: i.currentSrc || i.src, alt: i.alt })).filter((i) => i.src && !i.src.startsWith('data:'));
      return { title: document.title, description: document.querySelector('meta[name=description]')?.content || '', html, links, imgs, iframes };
    });
    const body = td.turndown(data.html).replace(/\n{3,}/g, '\n\n');
    const md = [`<!-- ${url} -->`, `TITLE: ${data.title}`, `DESCRIPTION: ${data.description}`, data.iframes.length ? `IFRAMES: ${data.iframes.join(' ')}` : '', '', body].join('\n');
    fs.writeFileSync(`docs/crawl/pages/${slug}.md`, md);
    out.push({ url, path, slug, status: res.status(), title: data.title, description: data.description, links: data.links, imgs: data.imgs, iframes: data.iframes });
    console.log(res.status(), path, body.length);
  } catch (e) { console.log('ERR', path, e.message.split('\n')[0]); out.push({ url, path, slug, error: e.message }); }
  await page.close();
}
fs.writeFileSync('docs/crawl/pages.json', JSON.stringify(out, null, 1));
await browser.close();
