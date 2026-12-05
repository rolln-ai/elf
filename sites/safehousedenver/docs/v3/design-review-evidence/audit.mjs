// Independent design-review audit of the deployed v3 demo.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const base = 'https://safehousedenver.elf.rolln.ai';
const out = path.resolve('../sites/safehousedenver/docs/v3/design-review-evidence');
fs.mkdirSync(out, { recursive: true });
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const pages = ['/', '/help/in-danger/', '/help/safe-place/', '/help/talk/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/services/', '/what-is-dv/', '/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/about/', '/contact-us/', '/careers/', '/resources/', '/news/', '/news/word-of-thanks/', '/es/', '/es/peligro/', '/es/lugar-seguro/', '/es/hablar/', '/es/ayudar/', '/browse-safely/', '/eoy-appeal/', '/search/', '/no-such-page-xyz/'];
const shotPages = new Set(['/', '/help/in-danger/', '/help/safe-place/', '/help/talk/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/services/', '/what-is-dv/', '/donate/', '/about/', '/news/', '/news/word-of-thanks/', '/es/', '/es/peligro/', '/browse-safely/', '/contact-us/', '/resources/', '/eoy-appeal/', '/in-kind-donations/', '/no-such-page-xyz/']);
const fullPages = new Set(['/', '/help/safe-place/', '/services/', '/donate/', '/es/', '/im-experiencing-abuse/']);
const slug = (p) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
let browser;
try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: 'chrome' }); }
const host = new URL(base).host;
const report = { pages: {}, notes: [] };

const probe = () => {
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0; };
  const inView = (r) => r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth;
  const rect = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), r: Math.round(r.right), b: Math.round(r.bottom) }; };
  const onTop = (el) => { const r = el.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!t && (el.contains(t) || t.contains(el)); };
  const ex = document.querySelector('.quick-exit');
  const tels = [...document.querySelectorAll('a[href^="tel:"]')].filter(vis);
  const crisis = tels.filter((a) => a.getAttribute('href').replace(/\D/g, '').endsWith('3033189989'));
  const crisisIn = crisis.filter((a) => inView(a.getBoundingClientRect()) && onTop(a));
  const demo = document.querySelector('.demo-note, [class*="demo"]');
  const strip = document.querySelector('.safety-strip, [class*="safety"]');
  const overlaps = (a, b) => !(a.r <= b.x || b.r <= a.x || a.b <= b.y || b.b <= a.y);
  // fixed/sticky elements
  const fixed = [...document.querySelectorAll('body *')].filter((e) => ['fixed', 'sticky'].includes(getComputedStyle(e).position) && vis(e)).map((e) => ({ sel: e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''), pos: getComputedStyle(e).position, z: getComputedStyle(e).zIndex, rect: rect(e) }));
  const exR = ex ? rect(ex) : null;
  // small targets
  const small = [];
  for (const el of document.querySelectorAll('a[href], button, input, select, summary, [role=button]')) {
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width >= 44 && r.height >= 44) continue;
    const inline = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.parentElement && /^(P|LI|SPAN|EM|STRONG|DD|TD|FIGCAPTION|BLOCKQUOTE|H[1-6])$/.test(el.parentElement.tagName) && el.parentElement.textContent.trim().length > el.textContent.trim().length + 12;
    small.push({ t: (el.textContent || el.getAttribute('aria-label') || el.name || '').trim().replace(/\s+/g, ' ').slice(0, 50), tag: el.tagName.toLowerCase(), cls: typeof el.className === 'string' ? el.className : '', w: Math.round(r.width), h: Math.round(r.height), inline, where: el.closest('header,footer,nav,main,aside')?.tagName.toLowerCase() });
  }
  const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(vis).map((h) => h.tagName[1] + ' ' + h.textContent.trim().replace(/\s+/g, ' ').slice(0, 70));
  const landmarks = ['header', 'nav', 'main', 'footer', 'aside'].map((t) => t + ':' + document.querySelectorAll(t).length).join(' ');
  const anims = document.getAnimations().map((a) => (a.animationName || a.transitionProperty || a.constructor.name) + ' on ' + (a.effect?.target?.className || a.effect?.target?.tagName));
  const animCss = [...document.querySelectorAll('*')].filter((e) => getComputedStyle(e).animationName !== 'none').map((e) => e.tagName + '.' + e.className + ':' + getComputedStyle(e).animationName).slice(0, 10);
  const trans = {};
  for (const e of document.querySelectorAll('*')) { const s = getComputedStyle(e); if (s.transitionDuration && s.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) { const k = s.transitionProperty + ' ' + s.transitionDuration; trans[k] = (trans[k] || 0) + 1; } }
  const imgs = [...document.querySelectorAll('img, picture source, video, iframe')].map((i) => ({ tag: i.tagName, src: (i.currentSrc || i.src || i.srcset || '').slice(0, 120), alt: i.alt, w: Math.round(i.getBoundingClientRect().width), h: Math.round(i.getBoundingClientRect().height) }));
  const bg = getComputedStyle(document.body).backgroundColor;
  const mainBg = document.querySelector('main') ? getComputedStyle(document.querySelector('main')).backgroundColor : null;
  const fonts = [...new Set([...document.querySelectorAll('h1,h2,p,a,button')].map((e) => getComputedStyle(e).fontFamily.split(',')[0]))];
  const h1 = document.querySelector('h1');
  return {
    title: document.title, lang: document.documentElement.lang, bg, mainBg, fonts,
    h1: h1 ? { text: h1.textContent.trim().slice(0, 80), size: getComputedStyle(h1).fontSize, rect: rect(h1) } : null,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    exit: ex ? { text: ex.textContent.trim().replace(/\s+/g, ' '), rect: exR, inView: inView(ex.getBoundingClientRect()), onTop: onTop(ex), tag: ex.tagName, href: ex.getAttribute('href'), pos: getComputedStyle(ex).position, bg: getComputedStyle(ex).backgroundColor, color: getComputedStyle(ex).color } : null,
    crisisVisible: crisis.length, crisisInView: crisisIn.map((a) => ({ t: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 50), rect: rect(a), cls: a.className, bg: getComputedStyle(a).backgroundColor })),
    tels: [...new Set(tels.map((a) => a.getAttribute('href')))],
    smsEtc: [...new Set([...document.querySelectorAll('a[href^="sms:"],a[href^="mailto:"]')].map((a) => a.getAttribute('href')))],
    demo: demo ? { cls: demo.className, rect: rect(demo), pos: getComputedStyle(demo).position, text: demo.textContent.trim().replace(/\s+/g, ' ').slice(0, 160), overlapsExit: exR ? overlaps(rect(demo), exR) : null } : null,
    strip: strip ? { cls: strip.className, rect: rect(strip), text: strip.textContent.trim().replace(/\s+/g, ' ').slice(0, 200), overlapsExit: exR ? overlaps(rect(strip), exR) : null } : null,
    fixed, small, heads, h1count: document.querySelectorAll('h1').length, landmarks, anims, animCss, trans, imgs,
    skip: document.querySelector('a[href^="#"]')?.textContent.trim().slice(0, 60),
    langAttrs: [...document.querySelectorAll('[lang]')].map((e) => e.tagName + ':' + e.getAttribute('lang')).slice(0, 12),
    words: document.querySelector('main')?.innerText.trim().split(/\s+/).length,
    docH: document.documentElement.scrollHeight,
  };
};

for (const [w, h] of [[390, 844], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500, bypassCSP: true });
  const page = await ctx.newPage();
  const third = new Set(); const reqs = {};
  page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.host !== host) third.add(u.host + ' (from ' + page.url() + ')'); });
  for (const p of pages) {
    const resp = await page.goto(base + p, { waitUntil: 'networkidle' });
    const key = `${w} ${p}`;
    const r = await page.evaluate(probe);
    r.status = resp.status();
    if (shotPages.has(p)) await page.screenshot({ path: `${out}/${slug(p)}-${w}-first.png` });
    if (fullPages.has(p)) await page.screenshot({ path: `${out}/${slug(p)}-${w}-full.jpg`, fullPage: true, type: 'jpeg', quality: 70 });
    await page.addScriptTag({ content: axeSrc });
    const ax = await page.evaluate(async () => { const res = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }); return res.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' | ' + (n.failureSummary || '').split('\n').slice(1, 2).join(' ').slice(0, 160)) })); });
    r.axe = ax;
    // scrolled state
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
    await page.waitForTimeout(120);
    const mid = await page.evaluate(probe);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(120);
    const end = await page.evaluate(probe);
    r.scrolled = { midExit: mid.exit && { inView: mid.exit.inView, onTop: mid.exit.onTop, rect: mid.exit.rect }, midCrisis: mid.crisisInView.length, endExit: end.exit && { inView: end.exit.inView, onTop: end.exit.onTop, rect: end.exit.rect }, endCrisis: end.crisisInView.length, endFixed: end.fixed, midAnims: mid.anims };
    if (p === '/' || p === '/services/') await page.screenshot({ path: `${out}/${slug(p)}-${w}-scrolled-end.png` });
    report.pages[key] = r;
  }
  report[`cookies${w}`] = (await ctx.cookies()).map((c) => c.name);
  report[`third${w}`] = [...third];
  report[`storage${w}`] = await page.evaluate(() => ({ ls: Object.keys(localStorage), ss: Object.keys(sessionStorage) }));
  await ctx.close();
}
fs.writeFileSync('audit.json', JSON.stringify(report, null, 1));
await browser.close();
console.log('done');
