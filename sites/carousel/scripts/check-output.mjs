#!/usr/bin/env node
// Runs at the end of every build and stops it when something is wrong:
// 1. Links: the built HTML is read with a real parser, and every address that leaves this site must be approved, money links above all.
//    scripts/links.json holds every outside link as page, words, and address. A new or swapped one stops the build. After opening it in a
//    browser, approve it with: node scripts/check-output.mjs --approve   (then read the difference in links.json before committing)
//    Links inside the site must lead to a page or a redirect, and redirects may go only to this site or the Carousel's store.
// 2. Copy: no em dashes, placeholders, or markup left in the words (the Carousel's own words, [data-verbatim], keep theirs).
// 3. Contrast: every color pair, and every animal's paint against the wood.
// The bad links in SELF_TEST must all be caught, or the build stops too.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parse } from 'parse5';
import sharp from 'sharp';

const json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const site = json('src/content/site.json'), approved = json('scripts/approved-links.json');
const origin = new URL(process.env.SITE_URL || 'https://carousel.elf.rolln.ai').origin;
const STORE = (process.env.STORE_ORIGIN || 'https://carouselofhappiness.org').replace(/\/+$/, '');
// Pinned: changing where money, people, or directions go takes a change here too.
const PINNED = {
  official: 'https://carouselofhappiness.org', tel: '+13032583457', email: 'info@carouselofhappiness.org', outreach: 'outreach@carouselofhappiness.org',
  everyOrg: 'https://www.every.org/carousel-of-happiness', vehicles: 'https://www.vehiclesforcharity.org/',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Carousel+of+Happiness+20+Lakeview+Dr+Nederland+CO+80466',
  volunteerForm: 'https://docs.google.com/forms/d/e/1FAIpQLSfxvFWm4cnP99gNHEPONJdCs-a6KeIBmRG51np9N86ZRNuvTA/viewform?usp=sf_link',
  facebook: 'https://www.facebook.com/CarouselofHappiness', instagram: 'https://www.instagram.com/carouselofhappiness/',
  phone: '303-258-3457', street: '20 Lakeview Dr', city: 'Nederland, CO 80466', mail: 'P.O. Box 1811, Nederland, CO 80466',
};
const DEMO = { repo: 'https://github.com/rolln-ai/elf/tree/main/sites/carousel', email: 'haydn@rolln.ai', hub: 'https://elf.rolln.ai/' };
const TAX_ID = '20-3584335', BOX = '1811', APPROVE = process.argv.includes('--approve'), INDEXABLE = process.env.INDEXABLE === '1';
const STORE_LINKS = new Set(approved.store.map((p) => STORE + p));
const ALLOWED = new Set([...Object.entries(PINNED).filter(([, v]) => v.startsWith('https:')).map(([, v]) => v), `${PINNED.official}/`, DEMO.repo, DEMO.hub, ...approved.web]);
const TEL = new Set([`tel:${PINNED.tel}`, 'tel:+18666282277']);
const PEOPLE = new Set([PINNED.email, PINNED.outreach, 'bod@carouselofhappiness.org', DEMO.email]);
const OWN_JS = '/js/site.js';
// Words that promise one thing, and the only places they may go.
const PROMISES = [
  [/^(donate once|make a donation)$/i, [`${STORE}/once-donate/`]], [/^donate monthly$/i, [`${STORE}/monthly-donate/`]], [/^donate$/i, ['/getinvolved/', `${STORE}/once-donate/`]],
  [/^buy ride tickets$/i, [`${STORE}/product/tickets-to-ride/`]], [/^adopt one$/i, [`${STORE}/adoption-donation-form/`]], [/^sign up to volunteer$/i, [PINNED.volunteerForm]],
  [/^join as a rabbit$/i, [`${STORE}/register/rabbit-one/`]], [/^join as a gorilla$/i, [`${STORE}/register/gorilla-membership/`]], [/^join as a moose$/i, [`${STORE}/register/moose-membership/`]], [/^join as a lion$/i, [`${STORE}/register/lion-membersihp/`]],
  [/^(open in google maps|get directions)$/i, [PINNED.directions]],
];
const REQUIRED = [['index.html', '/once-donate/'], ['getinvolved/index.html', '/once-donate/'], ['getinvolved/index.html', '/monthly-donate/'], ['visit-the-carousel/index.html', '/product/tickets-to-ride/'], ['party/index.html', '/schedule-a-rental/'], ['group-visits/index.html', '/schedule-a-group-visit/'], ['join/index.html', '/register/lion-membersihp/']].map(([p, s]) => [p, STORE + s]);

const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'data', 'poster', 'cite', 'ping', 'background', 'manifest', 'xlink:href']);
const text = (n) => (n.nodeName === '#text' ? n.value : `${(n.attrs || []).filter((a) => ['aria-label', 'alt', 'title'].includes(a.name)).map((a) => a.value).join(' ')} ${(n.childNodes || []).map(text).join('')}`);
export function checkHtml(html, page) {
  const problems = [], outside = new Set(), links = [], inside = [];
  const check = (raw, where) => {
    if (/[\u0000-\u001f\u007f\\]/.test(raw)) return problems.push(`${where}: control character or backslash in "${raw}"`);
    let u;
    try { u = new URL(raw, `${origin}/${page.replace(/index\.html$/, '')}`); } catch { return problems.push(`${where}: unreadable address "${raw}"`); }
    if (u.origin === origin && u.protocol === 'https:' && !u.username && !u.password) { inside.push(u.pathname + u.hash); return; }
    const ok = ALLOWED.has(raw) || STORE_LINKS.has(raw) || TEL.has(raw) || (u.protocol === 'mailto:' && PEOPLE.has(raw.slice(7)));
    if (!ok) return problems.push(`${where}: address is not on the approved list "${raw}"`);
    outside.add(raw);
  };
  const walk = (node) => {
    const attrs = new Map((node.attrs || []).map((a) => [a.prefix ? `${a.prefix}:${a.name}` : a.name, a.value]));
    for (const [name, value] of attrs) {
      const where = `${page} <${node.nodeName} ${name}>`;
      if (URL_ATTRS.has(name)) check(value, where);
      if (name === 'srcset' || name === 'imagesrcset') for (const part of value.split(',')) check(part.trim().split(/\s+/)[0], where);
      if (name === 'style' && !/^--fill:url\(\/paint\/[a-z-]+\.webp\)$/.test(value)) problems.push(`${where}: a style this site doesn't use`);
      if (/^on/.test(name) || name === 'srcdoc') problems.push(`${where}: inline code`);
    }
    if (['iframe', 'embed', 'object', 'set', 'animate', 'base', 'form', 'input', 'textarea', 'select'].includes(node.nodeName)) problems.push(`${page}: <${node.nodeName}> is not used on this site`);
    if (node.nodeName === 'style' && (node.parentNode?.nodeName !== 'head' || /url\(\s*["']?(?!\/(?!\/)|data:)|@import/i.test(text(node)))) problems.push(`${page}: a <style> that isn't this site's own`);
    if (node.nodeName === 'script' && attrs.get('src') !== OWN_JS && !(['application/ld+json', 'application/json'].includes(attrs.get('type')) && !attrs.has('src'))) problems.push(`${page}: script that isn't this site's own`);
    if (node.nodeName === 'meta' && /^refresh$/i.test(attrs.get('http-equiv') || '')) problems.push(`${page}: meta refresh`);
    if (node.nodeName === 'a') {
      const says = text(node).replace(/\s+/g, ' ').trim(), href = attrs.get('href') || '';
      if (!href) problems.push(`${page}: "${says}" goes nowhere`);
      if (/[\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff]/.test(says)) problems.push(`${page}: hidden character in "${says}"`);
      const digits = says.toUpperCase().replace(/\bCARS\b/, '2277').replace(/\D/g, '');
      if (href.startsWith('tel:') && digits.length > 6 && !href.endsWith(digits)) problems.push(`${page}: "${says}" dials ${href}`);
      if (href.startsWith('mailto:') && says.includes('@') && says !== href.slice(7)) problems.push(`${page}: "${says}" writes to ${href}`);
      if (/^(https?|tel|mailto):/i.test(href) || href.startsWith('//')) links.push([says, STORE_LINKS.has(href) ? `store:${href.slice(STORE.length)}` : href]);
      for (const [words, ok] of PROMISES) if (words.test(says) && !ok.includes(href)) problems.push(`${page}: "${says}" goes to ${href}`);
    }
    (node.childNodes || []).forEach(walk);
    if (node.content) walk(node.content);
  };
  walk(parse(html, { scriptingEnabled: false }));
  return { problems, outside, links, inside };
}
export const checkScript = (js, name) => (/https?:|["'`]\s*\/\/|\blocation\b|\bopen\s*\(|\bfetch\b|\bimport\b|innerHTML|outerHTML|insertAdjacent|setAttribute|document\s*\.\s*write|\.\s*(?:href|src|action)\s*=|\bsubmit\b|sendBeacon|WebSocket|XMLHttpRequest|\beval\b|\bFunction\b/.test(js.replace(/^\s*\/\/.*$/gm, '')) ? [`${name}: script that can leave the site or write HTML`] : []);

// Numbers shown in the words, not only the ones behind links: a wrong phone or P.O. box sends people or checks astray.
export const checkFacts = (words, page) => [
  ...[...words.matchAll(/P\.?\s?O\.?\s?Box\s+(\d+)/gi)].filter((m) => m[1] !== BOX).map((m) => `${page}: "${m[0]}" is not the Carousel's P.O. box`),
  ...[...words.matchAll(/\b\d{2}-\d{7}\b/g)].filter((m) => m[0] !== TAX_ID).map((m) => `${page}: "${m[0]}" is not the Carousel's tax ID`),
  ...[...words.matchAll(/\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b/g)].filter((m) => ![...TEL].some((t) => t.endsWith(m[0].replace(/\D/g, '')))).map((m) => `${page}: "${m[0]}" is not an approved phone number`),
];
const CONCEPTS = 'https://elf-carousel-concepts.vercel.app/concepts/';
export const checkRedirect = (to) => (to.startsWith('/') && !/^\/[/\\]/.test(to)) || to.startsWith(`${STORE}/`) || (!INDEXABLE && to.startsWith(CONCEPTS)) ? [] : [`redirect to ${to}`];
const hash = (f) => createHash('sha256').update(fs.readFileSync(f)).digest('hex');

const failures = [], evil = 'evil.example/x';
const SELF_TEST = [
  `<a href="https://${evil}">x</a>`, `<a href="//${evil}">x</a>`, `<a href="/&#47;${evil}">x</a>`, `<a href="/&sol;${evil}">x</a>`, `<a href="/\t/${evil}">x</a>`, `<a href="/\\${evil}">x</a>`, `<a title="a"href="https://${evil}">x</a>`, `<a/href="https://${evil}">x</a>`,
  `<a href='javascript:alert(1)'>x</a>`, `<a href=https://${evil}>x</a>`, `<meta http-equiv="refresh" content="0;url=https://${evil}">`, `<img srcset="/a.webp 1x, https://${evil} 2x">`, `<object data="/x"></object>`, `<svg><use xlink:href="https://${evil}#a"></use></svg>`,
  `<base href="/x/">`, `<form action="/x/"></form>`, `<input name="card">`, `<template><a href="https://${evil}">x</a></template>`, `<noscript><a href="https://${evil}">x</a></noscript>`, `<iframe srcdoc="x"></iframe>`, `<p style="background:url(https://${evil})">x</p>`,
  `<a href="mailto:someone@evil.example">x</a>`, `<a href="mailto:${PINNED.email}?bcc=someone@evil.example">x</a>`, `<a href="tel:19005550100">x</a>`, `<a href="https://github.com/someone/else">x</a>`, `<a href="${origin}:8443/">x</a>`, `<a>x</a>`,
  `<a href="${STORE}/wp-admin/">x</a>`, `<a href="${STORE}.evil.example/once-donate/">x</a>`, `<a href="https://www.every.org/other">x</a>`, `<a href="${PINNED.facebook}">Donate once</a>`, `<a href="${PINNED.facebook}"><img src="/a.webp" alt="Donate"></a>`,
  `<a href="${STORE}/register/moose-membership/">Join as a Lion</a>`, `<a href="/">Buy ride tickets</a>`, `<a href="/">Sign up to volunteer</a>`, `<a href="/" onclick="x()">x</a>`, `<script src="/images/x.js"></script>`, `<script>x()</script>`, `<script type="application/json" src="/x"></script>`,
  `<body><style>.button{display:none}</style>`, `<head><style>a{background:url(https://${evil})}</style></head>`, `<head><style>@import "//${evil}";</style></head>`, `<a style="position:fixed;inset:0" href="${PINNED.facebook}">x</a>`,
  `<a href="tel:${PINNED.tel}">303-258-0000</a>`, `<a href="mailto:${PINNED.email}">someone@evil.example</a>`, `<a href="${PINNED.facebook}">Donate\u200b once</a>`,
];
const SCRIPT_TEST = [`location.href = 'https://${evil}'`, `location = "/x"`, `fetch('//${evil}')`, `window.open(x)`, `a.href = x`, `img.src = x`, `form.submit()`, `el.innerHTML = x`, `el.outerHTML = x`, `document.write(x)`, `a.setAttribute('href', x)`, `navigator.sendBeacon(x)`];
for (const bad of SELF_TEST) if (!checkHtml(bad, 'self-test/index.html').problems.length) failures.push(`self-test: not caught: ${bad}`);
for (const bad of SCRIPT_TEST) if (!checkScript(bad, 'self-test').length) failures.push(`self-test: not caught: ${bad}`);
if (checkHtml(`<a href="${STORE}/once-donate/">Donate once</a><a href="mailto:${PINNED.email}">x</a><a href="#main">x</a>`, 'self-test/index.html').problems.length) failures.push('self-test: a good link was refused');
for (const bad of ['P.O. Box 1812', 'tax ID 20-3584336', 'call 303-258-0000']) if (!checkFacts(bad, 'self-test').length) failures.push(`self-test: not caught: ${bad}`);
for (const bad of [`https://${evil}`, `//${evil}`, `${STORE}.evil.example/`, 'https://elf-carousel-concepts.vercel.app.evil.example/']) if (!checkRedirect(bad).length) failures.push(`self-test: redirect not caught: ${bad}`);
for (const [k, v] of Object.entries(DEMO)) if (site.demo[k] !== v) failures.push(`site.json demo.${k} is "${site.demo[k]}", expected "${v}"`);
for (const [k, v] of Object.entries(PINNED)) if (site[k] !== v) failures.push(`site.json ${k} is "${site[k]}", expected "${v}"`);

const dir = path.resolve('.vercel/output/static');
const files = fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => !fs.statSync(path.join(dir, f)).isDirectory());
for (const f of files) if (!/\.(html|webp|png|jpg|woff2|xml|txt)$/.test(f) && `/${f}` !== OWN_JS && f !== 'images/sprig.svg') failures.push(`${f}: a kind of file this site doesn't use`);
failures.push(...checkScript(fs.readFileSync(path.join(dir, OWN_JS), 'utf8'), OWN_JS));
if (/<script|<a\b|on\w+=|href|foreignObject/i.test(fs.readFileSync(path.join(dir, 'images/sprig.svg'), 'utf8'))) failures.push('sprig.svg: more than a drawing');

// This site's own script and drawing can't change by accident.
const OWN = { [OWN_JS]: hash(path.join(dir, OWN_JS)), '/images/sprig.svg': hash(path.join(dir, 'images/sprig.svg')) };
for (const f of fs.readdirSync('src/content/news')) if (/<\/?[a-z!]/i.test(fs.readFileSync(`src/content/news/${f}`, 'utf8'))) failures.push(`${f}: HTML in a news post`);
const routes = json('.vercel/output/config.json').routes, redirects = routes.filter((r) => r.headers?.Location);
for (const r of redirects) failures.push(...checkRedirect(r.headers.Location));

const attr = (n, name) => (n.attrs || []).find((a) => a.name === name)?.value;
const words = (n, skip) => (n.nodeName === '#text' ? n.value : ['script', 'style'].includes(n.nodeName) || skip(n) ? ' ' : `${attr(n, 'alt') || ''}${(n.childNodes || []).map((c) => words(c, skip)).join('')}`);
const pages = files.filter((f) => f.endsWith('.html')), found = new Map(), links = new Map(), inside = new Map(), ids = new Map();
for (const f of pages) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8'), doc = parse(html), { problems, outside, links: out, inside: within } = checkHtml(html, f);
  failures.push(...problems, ...checkFacts(words(doc, () => false).replace(/\s+/g, ' '), f)); found.set(f, outside); inside.set(f, within);
  ids.set(`/${f.replace(/index\.html$/, '')}`, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  for (const [says, to] of out) { const k = JSON.stringify([says, to]); links.set(k, (links.get(k) || new Set()).add(f)); }
  for (const m of html.matchAll(/"telephone":"([^"]*)"/g)) if (m[1].replace(/\D/g, '') !== PINNED.tel.slice(1)) failures.push(`${f}: "${m[1]}" in the search engine data`);
  const theirs = /<h1[^>]*data-verbatim/.test(html);
  const ours = words(doc, (n) => attr(n, 'data-verbatim') !== undefined || (theirs && n.nodeName === 'title')).replace(/\s+/g, ' ');
  if (ours.includes('\u2014')) failures.push(`${f}: em dash`);
  if (ours.includes(' \u2013 ')) failures.push(`${f}: spaced en dash`);
  if (/\]\(|\*\*|undefined|\bNaN\b|\[object|TODO|Lorem ipsum/.test(words(doc, () => false))) failures.push(`${f}: raw markup or placeholder`);
  if (/picketwire|posada/i.test(html)) failures.push(`${f}: another organization's name`);
}
const built = new Set(files.map((f) => `/${f}`));
for (const [f, list] of inside) for (const to of new Set(list)) {
  const [p, id] = to.split('#'), page = ids.get(p);
  if (!page && !built.has(p) && !redirects.some((r) => new RegExp(r.src).test(p))) failures.push(`${f}: ${p} isn't on this site`);
  if (id && page && !page.has(decodeURIComponent(id))) failures.push(`${f}: no "${id}" on ${p}`);
}
const LINKS = 'scripts/links.json', demo = (k) => [...Object.values(DEMO), `${PINNED.official}/`].some((v) => JSON.parse(k)[1].endsWith(v));
const now = Object.fromEntries([...links].map(([k, on]) => [k, on.size === pages.length ? ['every page'] : [...on].sort()]).sort(([a], [b]) => (a < b ? -1 : 1)));
if (APPROVE) fs.writeFileSync(LINKS, JSON.stringify({ files: OWN, links: Object.entries(now).map(([k, on]) => [...JSON.parse(k), on]) }, null, 1) + '\n');
const saved = json(LINKS), was = new Map(saved.links.map(([a, b, on]) => [JSON.stringify([a, b]), on.join()]));
for (const [k, on] of Object.entries(now)) if (was.get(k) !== on.join()) failures.push(`${LINKS}: new or moved link ${k} on ${on.join(', ')}`);
for (const k of was.keys()) if (!now[k] && !(INDEXABLE && demo(k))) failures.push(`${LINKS}: missing link ${k}`);
for (const [f, h] of Object.entries(OWN)) if (saved.files[f] !== h) failures.push(`${f} changed. Read the change, then run node scripts/check-output.mjs --approve`);
for (const [page, url] of REQUIRED) if (!found.get(page)?.has(url)) failures.push(`${page} is missing ${url}`);

const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const hex = (h) => h.match(/\w\w/g).map((x) => parseInt(x, 16)), ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const C = { wood: 'f0c18f', ink: '251912', red: '942019', paint: 'd11f2f', white: 'ffffff' };
for (const [a, b, min] of [['ink', 'wood', 4.5], ['red', 'wood', 4.5], ['white', 'paint', 4.5], ['white', 'red', 4.5]]) { const r = ratio(lum(hex(C[a])), lum(hex(C[b]))); if (r < min) failures.push(`contrast: ${a} on ${b} is ${r.toFixed(2)}`); }
let worst = 99;
await Promise.all([...fs.readdirSync('public/paint').map((f) => `public/paint/${f}`), 'public/images/paint.webp'].map(async (f) => {
  const d = await sharp(f).resize(300).removeAlpha().raw().toBuffer(), l = [];
  for (let i = 0; i < d.length; i += 3) l.push(lum([d[i], d[i + 1], d[i + 2]]));
  l.sort((a, b) => a - b);
  const r = ratio(l[Math.floor(l.length * 0.99)], lum(hex(C.wood)));
  worst = Math.min(worst, r);
  if (r < 3) failures.push(`contrast: ${f} is ${r.toFixed(2)} on wood (headlines need 3)`);
}));
if (failures.length) { console.error('check-output FAILED:\n' + failures.join('\n')); process.exit(1); }
console.log(`check-output: PASS. ${pages.length} pages, ${new Set([...found.values()].flatMap((s) => [...s])).size} approved outside addresses, ${links.size} outside links and ${redirects.length} redirects as approved, ${SELF_TEST.length + SCRIPT_TEST.length} bad links caught in the self-test, painted headlines at ${worst.toFixed(2)}:1 or better.`);
