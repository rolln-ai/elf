// EFAA security review probe: per-page network requests (HAR, content
// omitted), storage, cookies, service workers, prefetch hints, iframes, forms,
// outbound links and processor loads on the live demo. Writes JSON to stdout.
//   PLAYWRIGHT=/path/to/node_modules/playwright/index.mjs \
//   node docs/security-review-evidence/probe/har.mjs https://efaa.elf.rolln.ai docs/security-review-evidence/har > docs/security-review-evidence/probe-results.json
// Read-only: it loads pages, scrolls and hovers links. It never clicks a
// donate button, never submits a form and never follows outbound links.
import { mkdirSync } from 'node:fs';

const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
const base = process.argv[2].replace(/\/$/, '');
const out = process.argv[3];
mkdirSync(out, { recursive: true });
const pages = [
  '/',
  '/get-help/', '/get-help/appointments/', '/get-help/food-bank/', '/get-help/financial-assistance/',
  '/get-help/family-housing/', '/get-help/economic-empowerment/', '/get-help/resources/',
  '/hours-location/',
  '/es/', '/es/recibir-ayuda/', '/es/recibir-ayuda/banco-de-comida/', '/es/horario-y-ubicacion/',
  '/volunteer/', '/volunteer-application/', '/adopt-shelf-form/',
  '/donate/', '/donate/give-now/', '/donate/give-monthly/', '/donate/give-now-paypal/',
  '/donate/farm-to-table-tickets-2026/', '/donate/funds/hctc/', '/donate/food/',
  '/blog/',
];
const browser = await chromium.launch();
const report = [];

for (const p of pages) {
  const slug = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\W+/g, '-');
  const ctx = await browser.newContext({ recordHar: { path: `${out}/${slug}.har`, content: 'omit' } });
  const page = await ctx.newPage();
  const reqs = [];
  const consoleErr = [];
  page.on('request', (r) => reqs.push(`${r.method()} ${r.url()} [${r.resourceType()}]`));
  page.on('console', (m) => { if (m.type() === 'error') consoleErr.push(m.text().slice(0, 300)); });
  const resp = await page.goto(base + p, { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(4000);
  await page.mouse.move(200, 400);
  for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 1500); await page.waitForTimeout(250); }
  for (const a of (await page.$$('a')).slice(0, 60)) {
    try { await a.hover({ timeout: 200 }); } catch {}
  }
  await page.waitForTimeout(1500);
  const st = await page.evaluate(async () => ({
    ls: Object.keys(localStorage),
    ss: Object.keys(sessionStorage),
    cookie: document.cookie,
    sw: navigator.serviceWorker ? (await navigator.serviceWorker.getRegistrations()).length : 'n/a',
    manifest: !!document.querySelector('link[rel=manifest]'),
    prefetch: [...document.querySelectorAll('link[rel~=prefetch],link[rel~=prerender],link[rel~=preconnect],link[rel~=dns-prefetch],script[type=speculationrules]')].map((l) => l.outerHTML),
    iframes: [...document.querySelectorAll('iframe')].map((f) => f.src),
    forms: [...document.querySelectorAll('form')].map((f) => `${f.method} ${f.action}`),
    ext: [...document.querySelectorAll('a[href]')].filter((a) => /^https?:/.test(a.href) && new URL(a.href).host !== location.host).map((a) => ({ href: a.href, rel: a.getAttribute('rel'), target: a.getAttribute('target') })),
    inlineScripts: [...document.querySelectorAll('script:not([src])')].filter((s) => !/json/.test(s.type)).map((s) => s.textContent.slice(0, 80)),
    referrerMeta: document.querySelector('meta[name=referrer]')?.content ?? null,
    robotsMeta: document.querySelector('meta[name=robots]')?.content ?? null,
  }));
  const cookies = await ctx.cookies();
  const thirdParty = reqs.filter((r) => { const u = r.split(' ')[1]; return !u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:'); });
  report.push({ page: p, status: resp.status(), finalUrl: page.url(), nRequests: reqs.length, thirdParty, thirdPartyHosts: [...new Set(thirdParty.map((r) => new URL(r.split(' ')[1]).host))], cookies: cookies.map((c) => `${c.name}@${c.domain}`), consoleErr, ...st });
  await ctx.close();
}

console.log(JSON.stringify({ base, when: new Date().toISOString(), report }, null, 1));
await browser.close();
