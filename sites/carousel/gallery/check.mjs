// Independent check of every concept in Chromium and WebKit: node check.mjs <outDir> [key...]
import { chromium, webkit } from 'playwright';
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import { extname, join, resolve } from 'node:path'; import { existsSync } from 'node:fs';
const root = resolve(import.meta.dirname, '../concepts'), out = process.argv[2];
const keys = (process.argv.slice(3).length ? process.argv.slice(3) : ['opus', 'fable', 'gpt', 'muse']).filter((k) => existsSync(join(root, k, 'index.html')));
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; base-uri 'self'; form-action 'none'";
const srv = http.createServer(async (q, r) => { try { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream', 'content-security-policy': CSP }); r.end(await readFile(join(root, p))); } catch { r.writeHead(404); r.end(); } }).listen(0);
await new Promise((r) => srv.on('listening', r)); const base = `http://localhost:${srv.address().port}`;
// Both browsers at once, four pages at a time in each.
const lines = [];
await Promise.all([['chromium', chromium, { channel: 'chrome' }], ['webkit', webkit, {}]].map(async ([n, e, o]) => {
  const b = await e.launch(o);
  const jobs = keys.flatMap((k) => [1440, 1280, 1024, 768, 750, 390, 320].map((w) => [k, w]));
  await Promise.all([0, 1, 2, 3].map(async () => { for (let job; (job = jobs.shift()); ) {
    const [k, w] = job;
    const p = await b.newPage({ viewport: { width: w, height: w === 390 ? 844 : w === 1280 ? 720 : 900 } }); const errs = [];
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 140))); p.on('pageerror', (x) => errs.push(String(x).slice(0, 140))); p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
    await p.goto(`${base}/${k}/`); await p.waitForTimeout(2200);
    if (n === 'chromium' || w === 390) await p.screenshot({ path: `${out}/${k}-${n}-${w}.png` });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); });
    const r = await p.evaluate(() => { const v = (e) => { const s = getComputedStyle(e), b = e.getBoundingClientRect(); return b.width && b.height && s.visibility !== 'hidden' && b.bottom > 0 && b.top < innerHeight; };
      return { over: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length, robots: document.querySelector('meta[name=robots]')?.content, ids: ['visit', 'animals', 'story', 'volunteer', 'donate'].filter((i) => !document.getElementById(i)), broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.getAttribute('src')).map((i) => i.src), noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
        small: [...document.querySelectorAll('a,button')].filter(v).filter((e) => { const b = e.getBoundingClientRect(); return b.height < 40 && getComputedStyle(e).display !== 'inline'; }).map((e) => e.textContent.trim().slice(0, 20)), fonts: [...new Set([...document.querySelectorAll('body *')].filter((e) => [...e.childNodes].some((c) => c.nodeType === 3 && c.data.trim()) && e.getClientRects().length).map((e) => getComputedStyle(e).fontSize))].length, words: document.body.innerText.split(/\s+/).length, height: document.documentElement.scrollHeight }; });
    lines.push([n, k, w, r.over > 0 ? `OVERFLOW ${r.over}` : 'ok', `h1:${r.h1} sizes:${r.fonts} words:${r.words} h:${r.height}`, r.ids.length ? 'missing ids ' + r.ids : '', r.broken.join(), r.noAlt ? 'noalt ' + r.noAlt : '', r.small.length ? 'small: ' + r.small.join('|') : '', r.robots?.includes('noindex') ? '' : 'NO NOINDEX', errs.join(' ; ')].join(' '));
    await p.close();
  } }));
  await b.close();
}));
console.log(lines.sort().join('\n'));
srv.close();
