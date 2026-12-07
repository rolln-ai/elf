// Security review probe: network requests (HAR), storage, prefetch, outbound
// links and Quick exit behaviour on the live demo. Writes JSON to stdout.
//   node docs/security-review-evidence/probe/har.mjs https://safehousedenver.elf.rolln.ai docs/security-review-evidence/har > docs/security-review-evidence/probe-results.json
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const base = process.argv[2].replace(/\/$/, '');
const out = process.argv[3];
mkdirSync(out, { recursive: true });
const host = new URL(base).host;
const pages = ['/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/what-is-dv/', '/get-help/', '/es/', '/donate/', '/browse-safely/', '/contact-us/'];
const browser = await chromium.launch();
const report = [];

for (const p of pages) {
  const slug = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\W+/g, '-');
  const ctx = await browser.newContext({ recordHar: { path: `${out}/${slug}.har`, content: 'omit' } });
  const page = await ctx.newPage();
  const reqs = [];
  page.on('request', (r) => reqs.push(`${r.method()} ${r.url()} [${r.resourceType()}]`));
  const resp = await page.goto(base + p, { waitUntil: 'networkidle' });
  await page.mouse.move(200, 400);
  await page.mouse.wheel(0, 4000);
  await page.waitForTimeout(800);
  // Hover links to catch hover/viewport prefetching.
  for (const a of (await page.$$('a')).slice(0, 60)) {
    try { await a.hover({ timeout: 200 }); } catch {}
  }
  await page.waitForTimeout(800);
  const st = await page.evaluate(async () => ({
    ls: Object.keys(localStorage),
    ss: Object.keys(sessionStorage),
    cookie: document.cookie,
    sw: navigator.serviceWorker ? (await navigator.serviceWorker.getRegistrations()).length : 'n/a',
    manifest: !!document.querySelector('link[rel=manifest]'),
    prefetch: [...document.querySelectorAll('link[rel~=prefetch],link[rel~=prerender],link[rel~=preconnect],link[rel~=dns-prefetch],script[type=speculationrules]')].map((l) => l.outerHTML),
    iframes: document.querySelectorAll('iframe').length,
    forms: [...document.querySelectorAll('form')].map((f) => f.action),
    ext: [...document.querySelectorAll('a[href^="http"]')].filter((a) => new URL(a.href).host !== location.host).map((a) => `${a.href} rel=${a.getAttribute('rel')} target=${a.getAttribute('target')}`),
    inlineScripts: [...document.querySelectorAll('script:not([src])')].filter((s) => s.type !== 'application/ld+json').map((s) => s.textContent.length),
    referrerMeta: document.querySelector('meta[name=referrer]')?.content ?? null,
  }));
  const cookies = await ctx.cookies();
  const thirdParty = reqs.filter((r) => { const u = r.split(' ')[1]; return !u.startsWith(base) && !u.startsWith('data:'); });
  report.push({ page: p, status: resp.status(), finalUrl: page.url(), requests: reqs, thirdParty, cookies: cookies.map((c) => c.name), ...st });
  await ctx.close();
}

const qe = {};
for (const mode of ['click', 'esc', 'shift3', 'nojs']) {
  const ctx = await browser.newContext({ javaScriptEnabled: mode !== 'nojs' });
  const page = await ctx.newPage();
  const ext = [];
  // Never hit the real exit destination; record what would be sent.
  await ctx.route((u) => u.host !== host, (r) => {
    ext.push(`${r.request().url()} referer=${r.request().headers()['referer'] || 'none'}`);
    r.fulfill({ status: 200, body: '<title>neutral</title>', contentType: 'text/html' });
  });
  await page.goto(base + '/');
  await page.goto(base + '/im-experiencing-abuse/');
  const before = await page.evaluate(() => history.length);
  const t0 = Date.now();
  if (mode === 'esc') { await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); }
  else if (mode === 'shift3') { for (let i = 0; i < 3; i++) await page.keyboard.press('Shift'); }
  else await page.click('#quick-exit');
  await page.waitForURL((u) => u.host !== host, { timeout: 5000 });
  const ms = Date.now() - t0;
  const after = await page.evaluate(() => history.length);
  await page.goBack().catch(() => {});
  qe[mode] = { dest: ext[0], histBefore: before, histAfter: after, urlAfterBack: page.url(), ms };
  await ctx.close();
}

console.log(JSON.stringify({ base, when: new Date().toISOString(), report, qe }, null, 1));
await browser.close();
