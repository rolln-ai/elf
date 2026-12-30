#!/usr/bin/env node
// Runs at the end of every build and stops it when something is wrong:
// 1. Links: the built HTML is read with a real parser, and every address that leaves this site must be approved, money and crisis links above all.
//    scripts/links.json holds every outside link as page, words, and address. A new or swapped one stops the build. After opening it in a
//    browser, approve it with: node scripts/check-output.mjs --approve   (then read the difference in links.json before committing)
//    Links inside the site must lead to a page or a redirect, and redirects may go only to this site or the WordPress site (WP_ORIGIN).
// 2. Copy: no em dashes, placeholders, or markup left in the words.
// 3. Numbers: every phone number shown or dialed is one of the org's own.
// 4. Contrast: every color pair the site uses.
// The bad links in SELF_TEST must all be caught, or the build stops too.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parse } from 'parse5';
// Settings come from the shell, then .env. A value set in the shell wins.
if (fs.existsSync('.env')) process.loadEnvFile('.env');

const json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const site = json('src/content/site.json'), approved = json('scripts/approved-links.json');
const origin = new URL(process.env.SITE_URL || 'https://servicios.elf.rolln.ai').origin;
const WP = (process.env.WP_ORIGIN || 'https://serviciosdelaraza.org').replace(/\/+$/, '');
// Pinned: changing where money, people, or directions go takes a change here too.
const PINNED = {
  official: 'https://serviciosdelaraza.org', tel: '3034585851', phone: '303.458.5851', crisisTel: '3039535930', crisisLine: '303.953.5930', email: 'info@serviciosdelaraza.org',
  donate: 'https://www.coloradogives.org/organization/serviciosdelaraza', volunteerForm: 'https://forms.gle/yDJASqVmic8hmTnm8',
  newsletter: 'https://mailchi.mp/serviciosdelaraza/servicios-de-la-raza-newsletter', jobs: 'https://www.indeed.com/cmp/Servicios-De-La-Raza',
};
const DEMO = { repo: 'https://github.com/rolln-ai/elf/tree/t3/day-30-servicios/sites/servicios', email: 'haydn@rolln.ai', hub: 'https://elf.rolln.ai/' };
const APPROVE = process.argv.includes('--approve'), INDEXABLE = process.env.INDEXABLE === '1';
const ALLOWED = new Set([...Object.entries(PINNED).filter(([, v]) => v.startsWith('https:')).map(([, v]) => v), `${PINNED.official}/`, DEMO.repo, DEMO.hub, ...approved.web]);
// Every number a person may be asked to call: the offices, the crisis lines, STAR, and the quit line.
const TEL = new Set(['3034585851', '3039535930', '7204107108', '7193594240', '18444938255', '7209132000', '18007848669'].map((n) => `tel:${n}`));
const PEOPLE = new Set([PINNED.email, 'jamesg@serviciosdelaraza.org', 'bhinternship@serviciosdelaraza.org', 'jennys@serviciosdelaraza.org', 'VanessaM@serviciosdelaraza.org', DEMO.email]);
const OWN_JS = '/js/site.js';
const EXIT = 'https://www.google.com/';
// Words that promise one thing, and the only places they may go.
const PROMISES = [
  [/^donate( on colorado gives)?$/i, [PINNED.donate]], [/^donate to the lrylc$/i, ['https://www.coloradogives.org/story/82v2mf']],
  [/^quick exit$/i, [EXIT]], [/^(click here to )?volunteer$/i, [PINNED.volunteerForm, '/get-involved/']], [/^work with us$/i, [PINNED.jobs]],
  [/^(join youth initiatives|join the program)$/i, [site.youthForm]],
];
const REQUIRED = [['index.html', PINNED.donate], ['index.html', `tel:${PINNED.tel}`], ['index.html', `tel:${PINNED.crisisTel}`], ['victim-support/index.html', `tel:${PINNED.crisisTel}`], ['victim-support/index.html', EXIT], ['behavioral-health/index.html', 'tel:18444938255'], ['star/index.html', 'tel:7209132000']];

const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'data', 'poster', 'cite', 'ping', 'background', 'manifest', 'xlink:href']);
const text = (n) => (n.nodeName === '#text' ? n.value : n.nodeName === 'wbr' ? '' : `${(n.attrs || []).filter((a) => ['aria-label', 'alt', 'title'].includes(a.name)).map((a) => a.value).join(' ')} ${(n.childNodes || []).map(text).join('')}`);
export function checkHtml(html, page) {
  const problems = [], outside = new Set(), links = [], inside = [];
  const check = (raw, where) => {
    if (/[\u0000-\u001f\u007f\\]/.test(raw)) return problems.push(`${where}: control character or backslash in "${raw}"`);
    let u;
    try { u = new URL(raw, `${origin}/${page.replace(/index\.html$/, '')}`); } catch { return problems.push(`${where}: unreadable address "${raw}"`); }
    if (u.origin === origin && u.protocol === 'https:' && !u.username && !u.password) { inside.push(u.pathname + u.hash); return; }
    const ok = ALLOWED.has(raw) || raw === EXIT || TEL.has(raw) || (u.protocol === 'mailto:' && PEOPLE.has(raw.slice(7)));
    if (!ok) return problems.push(`${where}: address is not on the approved list "${raw}"`);
    outside.add(raw);
  };
  const walk = (node) => {
    const attrs = new Map((node.attrs || []).map((a) => [a.prefix ? `${a.prefix}:${a.name}` : a.name, a.value]));
    for (const [name, value] of attrs) {
      const where = `${page} <${node.nodeName} ${name}>`;
      if (URL_ATTRS.has(name)) check(value, where);
      if (name === 'srcset' || name === 'imagesrcset') for (const part of value.split(',')) check(part.trim().split(/\s+/)[0], where);
      if (name === 'style' && !/^object-position: \d+% \d+%$/.test(value)) problems.push(`${where}: a style this site doesn't use`);
      if (/^on/.test(name) || name === 'srcdoc') problems.push(`${where}: inline code`);
    }
    if (['iframe', 'embed', 'object', 'set', 'animate', 'base', 'form', 'input', 'textarea', 'select'].includes(node.nodeName)) problems.push(`${page}: <${node.nodeName}> is not used on this site`);
    if (node.nodeName === 'style' && (node.parentNode?.nodeName !== 'head' || /url\(\s*(?!["']?\/(?!\/)|["']?data:)|@import/i.test(text(node)))) problems.push(`${page}: a <style> that isn't this site's own`);
    if (node.nodeName === 'script' && attrs.get('src') !== OWN_JS && !(['application/ld+json', 'application/json'].includes(attrs.get('type')) && !attrs.has('src'))) problems.push(`${page}: script that isn't this site's own`);
    if (node.nodeName === 'meta' && /^refresh$/i.test(attrs.get('http-equiv') || '')) problems.push(`${page}: meta refresh`);
    if (node.nodeName === 'a') {
      const says = text(node).replace(/\s+/g, ' ').trim(), href = attrs.get('href') || '';
      if (!href) problems.push(`${page}: "${says}" goes nowhere`);
      if (/[\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff]/.test(says)) problems.push(`${page}: hidden character in "${says}"`);
      const digits = says.toUpperCase().replace(/-TALK \(8255\)/, '8255').replace(/-QUIT-NOW/, '7848669').replace(/\D/g, '');
      if (href.startsWith('tel:') && digits.length > 6 && !href.endsWith(digits)) problems.push(`${page}: "${says}" dials ${href}`);
      if (href.startsWith('mailto:') && says.includes('@') && says.toLowerCase() !== href.slice(7).toLowerCase()) problems.push(`${page}: "${says}" writes to ${href}`);
      if (/^(https?|tel|mailto):/i.test(href) || href.startsWith('//')) links.push([says, href]);
      if (href === EXIT && (attrs.get('rel') !== 'noreferrer' || !attrs.has('data-exit'))) problems.push(`${page}: quick exit without data-exit and rel="noreferrer"`);
      if (href === EXIT) for (let n = node; n; n = n.parentNode) if (['hidden', 'inert', 'aria-hidden'].some((h) => (n.attrs || []).some((a) => a.name === h))) problems.push(`${page}: quick exit is hidden`);
      for (const [words, ok] of PROMISES) if (words.test(says) && !ok.includes(href)) problems.push(`${page}: "${says}" goes to ${href}`);
    }
    (node.childNodes || []).forEach(walk);
    if (node.content) walk(node.content);
  };
  walk(parse(html, { scriptingEnabled: false }));
  return { problems, outside, links, inside };
}
export const checkScript = (js, name) => (/https?:|["'`]\s*\/\/|\blocation\b|\bopen\s*\(|\bfetch\b|\bimport\b|innerHTML|outerHTML|insertAdjacent|setAttribute|document\s*\.\s*write|\.\s*(?:href|src|action)\s*=|\bsubmit\b|sendBeacon|WebSocket|XMLHttpRequest|\beval\b|\bFunction\b/.test(js.replace(/^\s*\/\/.*$/gm, '')) ? [`${name}: script that can leave the site or write HTML`] : []);

// Numbers shown in the words, not only the ones behind links: a wrong phone sends people in crisis astray.
// So are the crisis words and any email address written out.
export const checkFacts = (words, page) => [
  ...[...words.matchAll(/\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b|\b1?\d{10}\b/g)].filter((m) => ![...TEL].some((t) => t.endsWith(m[0].replace(/\D/g, '')))).map((m) => `${page}: "${m[0]}" is not an approved phone number`),
  ...[...words.matchAll(/\btext\W+\w+\W+to (\d+)/gi)].filter((m) => m[1] !== '38255').map((m) => `${page}: "${m[0]}" is not the crisis text line`),
  ...[...words.matchAll(/\b9-1-\d+\b|\b9\.1\.1\b/g)].filter((m) => m[0] !== '9-1-1').map((m) => `${page}: "${m[0]}" is not 9-1-1`),
  ...[...words.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)].filter((m) => ![...PEOPLE].some((e) => e.toLowerCase() === m[0].toLowerCase())).map((m) => `${page}: "${m[0]}" is not an approved email address`),
];
// The words people act on in a crisis or to get tested, pinned where they appear.
const CRISIS = ['call 9-1-1 immediately', 'text “TALK” to 38255'];
const PINNED_WORDS = [
  ...['index.html', 'victim-support/index.html', 'behavioral-health/index.html', 'what-we-do/index.html'].flatMap((f) => CRISIS.map((w) => [f, w])),
  ['star/index.html', 'call 9-1-1 immediately'],
  ['sexual-health/index.html', 'Wednesdays, 1 to 5 PM, 200 S Sheridan Blvd'], ['sexual-health/index.html', 'Mondays, 1 to 5 PM, 805 W 4th St'],
];
// The security headers, exactly. X-Robots-Tag drops only in a cutover build, and stays on the demo hosts by the host rule.
const HEADERS = {
  ...(INDEXABLE ? {} : { 'X-Robots-Tag': 'noindex, nofollow' }),
  'Strict-Transport-Security': 'max-age=2592000', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Cross-Origin-Opener-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};
const CONCEPTS = 'https://elf-servicios-concepts.vercel.app/';
export const checkRedirect = (to) => (to.startsWith('/') && !/^\/[/\\]/.test(to)) || to.startsWith(`${WP}/`) || (!INDEXABLE && to.startsWith(CONCEPTS)) ? [] : [`redirect to ${to}`];
const hash = (f) => createHash('sha256').update(fs.readFileSync(f)).digest('hex');

const failures = [], evil = 'evil.example/x';
const SELF_TEST = [
  `<a href="https://${evil}">x</a>`, `<a href="//${evil}">x</a>`, `<a href="/&#47;${evil}">x</a>`, `<a href="/&sol;${evil}">x</a>`, `<a href="/\t/${evil}">x</a>`, `<a href="/\\${evil}">x</a>`, `<a title="a"href="https://${evil}">x</a>`, `<a/href="https://${evil}">x</a>`,
  `<a href='javascript:alert(1)'>x</a>`, `<a href=https://${evil}>x</a>`, `<meta http-equiv="refresh" content="0;url=https://${evil}">`, `<img srcset="/a.webp 1x, https://${evil} 2x">`, `<object data="/x"></object>`, `<svg><use xlink:href="https://${evil}#a"></use></svg>`,
  `<base href="/x/">`, `<form action="/x/"></form>`, `<input name="card">`, `<template><a href="https://${evil}">x</a></template>`, `<noscript><a href="https://${evil}">x</a></noscript>`, `<iframe srcdoc="x"></iframe>`, `<p style="background:url(https://${evil})">x</p>`,
  `<a href="mailto:someone@evil.example">x</a>`, `<a href="mailto:${PINNED.email}?bcc=someone@evil.example">x</a>`, `<a href="tel:19005550100">x</a>`, `<a href="https://github.com/someone/else">x</a>`, `<a href="${origin}:8443/">x</a>`, `<a>x</a>`,
  `<a href="${WP}/wp-admin/">x</a>`, `<a href="${PINNED.donate}.evil.example/">x</a>`, `<a href="https://www.coloradogives.org/organization/other">x</a>`, `<a href="${PINNED.newsletter}">Donate</a>`, `<a href="${PINNED.newsletter}"><img src="/a.webp" alt="Donate"></a>`,
  `<a href="https://www.google.com.evil.example/">Quick exit</a>`, `<a href="${EXIT}">Quick exit</a>`, `<a href="/">Volunteer</a>`, `<a href="/" onclick="x()">x</a>`, `<script src="/images/x.js"></script>`, `<script>x()</script>`, `<script type="application/json" src="/x"></script>`,
  `<body><style>.button{display:none}</style>`, `<head><style>a{background:url(https://${evil})}</style></head>`, `<head><style>a{background:url('https://${evil}')}</style></head>`, `<head><style>a{background:url("//${evil}")}</style></head>`, `<head><style>@import "//${evil}";</style></head>`, `<a style="position:fixed;inset:0" href="${PINNED.newsletter}">x</a>`,
  `<a href="tel:${PINNED.crisisTel}">303.458.5851</a>`, `<a href="tel:${PINNED.tel}">303-953-5930</a>`, `<a href="mailto:${PINNED.email}">someone@evil.example</a>`, `<a href="${PINNED.newsletter}">Donate\u200b</a>`,
];
const SCRIPT_TEST = [`location.href = 'https://${evil}'`, `location = "/x"`, `fetch('//${evil}')`, `window.open(x)`, `a.href = x`, `img.src = x`, `form.submit()`, `el.innerHTML = x`, `el.outerHTML = x`, `document.write(x)`, `a.setAttribute('href', x)`, `navigator.sendBeacon(x)`];
SELF_TEST.push(`<a href="${EXIT}" data-exit rel="noreferrer" hidden>Quick exit</a>`, `<div aria-hidden="true"><a href="${EXIT}" data-exit rel="noreferrer">Quick exit</a></div>`);
for (const bad of SELF_TEST) if (!checkHtml(bad, 'self-test/index.html').problems.length) failures.push(`self-test: not caught: ${bad}`);
for (const bad of SCRIPT_TEST) if (!checkScript(bad, 'self-test').length) failures.push(`self-test: not caught: ${bad}`);
if (checkHtml(`<a href="${PINNED.donate}">Donate</a><a href="mailto:${PINNED.email}">x</a><a href="#main">x</a><a href="${EXIT}" data-exit rel="noreferrer">Quick exit</a>`, 'self-test/index.html').problems.length) failures.push('self-test: a good link was refused');
for (const bad of ['call 303-458-5852', 'crisis line 303.953.5931', 'call 3039535931', 'or text “TALK” to 38256', 'call 9-1-2 immediately', 'write to help@evil.example']) if (!checkFacts(bad, 'self-test').length) failures.push(`self-test: not caught: ${bad}`);
for (const bad of [`https://${evil}`, `//${evil}`, `${WP}.evil.example/`, 'https://elf-servicios-concepts.vercel.app.evil.example/']) if (!checkRedirect(bad).length) failures.push(`self-test: redirect not caught: ${bad}`);
const siteTs = fs.readFileSync('src/lib/site.ts', 'utf8');
for (const [k, v] of Object.entries(DEMO)) if (!siteTs.includes(`'${v}'`)) failures.push(`src/lib/site.ts demo.${k} isn't "${v}"`);
for (const [k, v] of Object.entries(PINNED)) if (k !== 'official' && site[k] !== v) failures.push(`site.json ${k} is "${site[k]}", expected "${v}"`);

const dir = path.resolve('.vercel/output/static');
const files = fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => !fs.statSync(path.join(dir, f)).isDirectory());
for (const f of files) if (!/\.(html|webp|png|jpg|woff2|xml|txt)$/.test(f) && `/${f}` !== OWN_JS) failures.push(`${f}: a kind of file this site doesn't use`);
failures.push(...checkScript(fs.readFileSync(path.join(dir, OWN_JS), 'utf8').replace(/location\.replace\(a\.href\)/, ''), OWN_JS));

// This site's own script can't change by accident. It may leave the site in one way only: quick exit replaces this page with a[data-exit].
const OWN = { [OWN_JS]: hash(path.join(dir, OWN_JS)) };
for (const f of fs.readdirSync('src/content')) if (/<\/?[a-z!][a-z]*[\s>]/i.test(fs.readFileSync(`src/content/${f}`, 'utf8'))) failures.push(`src/content/${f}: HTML in the content`);
const routes = json('.vercel/output/config.json').routes, redirects = routes.filter((r) => r.headers?.Location);
for (const r of redirects) failures.push(...checkRedirect(r.headers.Location));
const main = routes.find((r) => r.src === '^(?:/(.*))$' && r.headers && !r.has);
if (JSON.stringify(main?.headers) !== JSON.stringify(HEADERS)) failures.push(`config.json: security headers changed: ${JSON.stringify(main?.headers)}`);
if (!routes.some((r) => r.has?.[0]?.type === 'host' && r.headers?.['X-Robots-Tag'] === 'noindex, nofollow' && /elf\\\.rolln/.test(r.has[0].value))) failures.push('config.json: the demo hosts lost their noindex header');

const attr = (n, name) => (n.attrs || []).find((a) => a.name === name)?.value;
const words = (n, skip) => (n.nodeName === '#text' ? n.value : ['script', 'style'].includes(n.nodeName) || skip(n) ? ' ' : `${attr(n, 'alt') || ''}${(n.childNodes || []).map((c) => words(c, skip)).join('')}`);
const spaced = (n) => (n.nodeName === '#text' ? n.value : ['script', 'style'].includes(n.nodeName) ? ' ' : ` ${attr(n, 'alt') || ''} ${(n.childNodes || []).map(spaced).join(' ')} `);
const pages = files.filter((f) => f.endsWith('.html')), found = new Map(), links = new Map(), inside = new Map(), ids = new Map();
for (const f of pages) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8'), doc = parse(html), { problems, outside, links: out, inside: within } = checkHtml(html, f);
  failures.push(...problems, ...checkFacts(spaced(doc).replace(/\s+/g, ' '), f)); found.set(f, outside); inside.set(f, within);
  ids.set(`/${f.replace(/index\.html$/, '')}`, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  for (const [says, to] of out) { const k = JSON.stringify([says, to]); links.set(k, (links.get(k) || new Set()).add(f)); }
  for (const m of html.matchAll(/"telephone":"([^"]*)"/g)) if (![...TEL].some((t) => t.endsWith(m[1].replace(/\D/g, '').replace(/^1/, '')))) failures.push(`${f}: "${m[1]}" in the search engine data`);
  const ours = words(doc, () => false).replace(/\s+/g, ' ');
  if (ours.includes('\u2014')) failures.push(`${f}: em dash`);
  if (ours.includes(' \u2013 ')) failures.push(`${f}: spaced en dash`);
  if (/\]\(|\*\*|undefined|\bNaN\b|\[object|TODO|Lorem ipsum/.test(words(doc, () => false))) failures.push(`${f}: raw markup or placeholder`);
  if (/carousel of happiness|picketwire|posada|nederland/i.test(html)) failures.push(`${f}: another organization's name`);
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
for (const [page, w] of PINNED_WORDS) if (!words(parse(fs.readFileSync(path.join(dir, page), 'utf8')), () => false).replace(/\s+/g, ' ').includes(w)) failures.push(`${page} is missing "${w}"`);
for (const [page, url] of REQUIRED) if (!found.get(page)?.has(url)) failures.push(`${page} is missing ${url}`);

const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const hex = (h) => h.match(/\w\w/g).map((x) => parseInt(x, 16)), ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const C = { gold: 'ffc62c', teal: '034548', red: '931a1d', paper: 'fff9e9' };
let worst = 99;
for (const [a, b] of [['teal', 'paper'], ['red', 'paper'], ['paper', 'teal'], ['gold', 'teal'], ['teal', 'gold'], ['paper', 'red'], ['red', 'gold']]) {
  const r = ratio(lum(hex(C[a])), lum(hex(C[b]))); worst = Math.min(worst, r);
  if (r < 4.5) failures.push(`contrast: ${a} on ${b} is ${r.toFixed(2)}`);
}
if (failures.length) { console.error('check-output FAILED:\n' + failures.join('\n')); process.exit(1); }
console.log(`check-output: PASS. ${pages.length} pages, ${new Set([...found.values()].flatMap((s) => [...s])).size} approved outside addresses, ${links.size} outside links and ${redirects.length} redirects as approved, ${SELF_TEST.length + SCRIPT_TEST.length} bad links caught in the self-test, every color pair at ${worst.toFixed(2)}:1 or better.`);
