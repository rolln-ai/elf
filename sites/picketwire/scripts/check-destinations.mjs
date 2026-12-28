#!/usr/bin/env node
// Link allowlist. The built HTML is read with a real parser, each address is resolved the way a browser would, and
// anything that leaves this site must be on the list below: tickets, gifts, phone numbers, and email addresses included.
// A bad link fails the build. The bad links at the bottom (SELF_TEST) must all be caught, or the build fails too.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

const site = JSON.parse(fs.readFileSync('src/content/site.json', 'utf8'));
// site.json's links, pinned: changing where money goes takes a change here too.
const PINNED = new Map(Object.entries({
  tickets: 'https://picketwireplayers.thundertix.com/',
  gift: 'https://picketwireplayers.thundertix.com/gift_certificates/425',
  donate: 'https://picketwireplayers.thundertix.com/campaigns/3270',
  coloradoGives: 'https://www.coloradogives.org/organization/Picketwire-Players',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=802+San+Juan+Ave%2C+La+Junta%2C+CO+81050',
  facebook: 'https://www.facebook.com/picketwire.center',
  official: 'https://www.picketwireplayers.org/',
}));
// Everything else, one by one. Open a new address in a browser before adding it.
const OWN_JS = ['/js/site.js', '/js/curtain.js'];
const LIST = JSON.parse(fs.readFileSync('scripts/approved-links.json', 'utf8'));
const season = JSON.parse(fs.readFileSync('src/content/season.json', 'utf8'));
const ALLOWED = new Set([...PINNED.values(), ...LIST]);
const TICKETS = /^https:\/\/picketwireplayers\.thundertix\.com\/(events\/\d+)?$/; // a show's own ticket page
const PEOPLE = new Set(['info', '50', 'spotlight', 'picketwire'].map((n) => `${n}@picketwireplayers.org`).concat('haydn@rolln.ai'));
// Pages where a link has to be, so one approved address can't quietly stand in for another.
const REQUIRED = [['index.html', 'donate'], ['patron/index.html', 'donate'], ['patron/index.html', 'coloradoGives'], ['gift-certificates/index.html', 'gift'], ['shows/index.html', 'tickets'], ['visit/index.html', 'directions']];

const origin = new URL(process.env.SITE_URL || 'https://picketwire.elf.rolln.ai').origin;
const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'data', 'poster', 'cite', 'ping', 'background', 'manifest', 'xlink:href']);
const text = (n) => (n.nodeName === '#text' ? n.value : `${(n.attrs || []).filter((a) => ['aria-label', 'alt', 'title'].includes(a.name)).map((a) => a.value).join(' ')} ${(n.childNodes || []).map(text).join('')}`);

/** Every problem in one page, and the outside addresses it links to. */
export function checkHtml(html, page) {
  const problems = [], outside = new Set();
  const check = (raw, where) => {
    if (/[\u0000-\u001f\u007f\\]/.test(raw)) return problems.push(`${where}: control character or backslash in "${raw}"`);
    let u;
    try { u = new URL(raw, `${origin}/${page.replace(/index\.html$/, '')}`); } catch { return problems.push(`${where}: unreadable address "${raw}"`); }
    if (u.origin === origin && u.protocol === 'https:' && !u.username && !u.password) return;
    const ok = ALLOWED.has(raw) || TICKETS.test(raw) || raw === `tel:${site.tel}`
      || (u.protocol === 'mailto:' && PEOPLE.has(decodeURIComponent(u.pathname).toLowerCase()) && [...u.searchParams].every(([k, v]) => k === 'subject' ? !/[\r\n]/.test(v) : k === 'body' && !/https?:|www\./i.test(v)));
    if (!ok) return problems.push(`${where}: address is not on the approved list "${raw}"`);
    outside.add(raw);
  };
  const walk = (node) => {
    const attrs = new Map((node.attrs || []).map((a) => [a.prefix ? `${a.prefix}:${a.name}` : a.name, a.value]));
    for (const [name, value] of attrs) {
      const where = `${page} <${node.nodeName} ${name}>`;
      if (URL_ATTRS.has(name)) check(value, where);
      if (name === 'srcset' || name === 'imagesrcset') for (const part of value.split(',')) check(part.trim().split(/\s+/)[0], where);
      if (/^on/.test(name)) problems.push(`${where}: inline event handler`);
      if (name === 'srcdoc') problems.push(`${where}: srcdoc`);
    }
    if (['iframe', 'embed', 'object', 'set', 'animate', 'base'].includes(node.nodeName)) problems.push(`${page}: <${node.nodeName}> is not used on this site`);
    if (node.nodeName === 'script' && !OWN_JS.includes(attrs.get('src')) && attrs.get('type') !== 'application/ld+json') problems.push(`${page}: script that isn't this site's own`);
    if (node.nodeName === 'form' && !attrs.has('data-jobs')) problems.push(`${page}: a form this site doesn't have`);
    if (node.nodeName === 'input' && !(attrs.get('type') === 'checkbox' && attrs.get('name') === 'job') && !(attrs.get('type') === 'radio' && attrs.get('name') === 'level')) problems.push(`${page}: an input that asks for something`);
    if (['textarea', 'select'].includes(node.nodeName)) problems.push(`${page}: <${node.nodeName}> asks for something`);
    if (node.nodeName === 'form' && attrs.has('action')) problems.push(`${page}: form that goes to ${attrs.get('action')}`);
    if (node.nodeName === 'meta' && /^refresh$/i.test(attrs.get('http-equiv') || '')) problems.push(`${page}: meta refresh`);
    const href = attrs.get('href') || '';
    const says = node.nodeName === 'a' ? text(node).replace(/\s+/g, ' ').trim() : '';
    const giving = [PINNED.get('donate'), PINNED.get('coloradoGives'), `${PINNED.get('coloradoGives')}/`];
    for (const [words, ok] of [
      [/^(donate|give (online|through)|make a gift)\b/i, giving],
      [/^become a patron$/i, ['/patron/', ...giving]],
      [/^get tickets\b/i, [href.match(TICKETS)?.[0]]],
      [/^(buy|give) a gift certificate$/i, ['/gift-certificates/', PINNED.get('gift')]],
    ]) if (words.test(says) && !ok.includes(href)) problems.push(`${page}: "${says}" goes to ${href}`);
    (node.childNodes || []).forEach(walk);
    if (node.content) walk(node.content);
  };
  walk(parse(html, { scriptingEnabled: false }));
  return { problems, outside };
}
/** The site's script may write a mailto link, and nothing else that leaves the site. */
export function checkScript(js, name) {
  const code = js.replace(/^\s*\/\/.*$/gm, '');
  return /https?:|["'`]\s*\/\/|\blocation\b|\bopen\s*\(|\.\s*(?:action|formAction)\s*=|\.\s*submit\s*\(|\bfetch\b|\bimport\b|innerHTML|outerHTML|insertAdjacent|setAttribute|document\s*\.\s*write|requestSubmit|sendBeacon|WebSocket|\beval\b/.test(code) ? [`${name}: script that can leave the site or write HTML`] : [];
}

const evil = 'evil.example/x';
const SELF_TEST = [
  `<a href="https://${evil}">x</a>`, `<a href="//${evil}">x</a>`, `<a href="/&#47;${evil}">x</a>`, `<a href="/&sol;${evil}">x</a>`, `<a href="/\t/${evil}">x</a>`, `<a href="/\\${evil}">x</a>`,
  `<a title="a"href="https://${evil}">x</a>`, `<a/href="https://${evil}">x</a>`, `<a href='javascript:alert(1)'>x</a>`, `<a href=https://${evil}>x</a>`, `<meta http-equiv="refresh" content="0;url=https://${evil}">`,
  `<img srcset="/a.webp 1x, https://${evil} 2x">`, `<object data="https://${evil}"></object>`, `<svg><use xlink:href="https://${evil}#a"></use></svg>`, `<base href="https://${evil}">`, `<form action="https://${evil}"></form>`,
  `<form action="/x/"></form>`, `<template><a href="https://${evil}">x</a></template>`, `<noscript><a href="https://${evil}">x</a></noscript>`, `<iframe srcdoc="x"></iframe>`, `<svg><a><set attributeName="href" to="https://${evil}"/></a></svg>`,
  `<a href="mailto:someone@evil.example">x</a>`, `<a href="mailto:${site.email}?bcc=someone@evil.example">x</a>`, `<a href="mailto:${site.email},someone@evil.example">x</a>`, `<a href="tel:19005550100">x</a>`, `<a href="https://github.com/someone/else">x</a>`,
  `<a href="https://picketwireplayers.thundertix.com/campaigns/1">x</a>`, `<a href="https://picketwireplayers.thundertix.com.evil.example/">x</a>`, `<a href="https://www.coloradogives.org/organization/Other">x</a>`, `<a href="${origin}:8443/">x</a>`,
  `<a href="${PINNED.get('facebook')}">Donate now</a>`, `<a href="${PINNED.get('tickets')}">Give online</a>`, `<a href="${PINNED.get('facebook')}"><img src="/a.webp" alt="Donate"></a>`, `<a href="/" onclick="x()">x</a>`, `<script src="/images/x.js"></script>`, `<script>x()</script>`,
  `<a href="${PINNED.get('facebook')}">Get tickets</a>`, `<a href="${PINNED.get('facebook')}">Buy a gift certificate</a>`, `<a href="${PINNED.get('facebook')}">Become a Patron</a>`, `<a href="mailto:${site.email}">Donate</a>`, `<a href="/concepts/x/">Donate</a>`,
  `<form><input name="card"></form>`, `<input type="password">`, `<a href="mailto:${site.email}?body=https%3A%2F%2F${evil}">x</a>`, `<a href="mailto:${site.email}?subject=a%0D%0Ab">x</a>`,
];
const SCRIPT_TEST = [`location.href = 'https://${evil}'`, `location = "/x"`, `window.location.assign('/x')`, `fetch('//${evil}')`, `window.open(x)`, `form.action = x`, `form.submit()`, `el.innerHTML = x`, `el.outerHTML = x`, `document.write(x)`, `a.setAttribute('href', x)`, `form.requestSubmit()`, `navigator.sendBeacon(x)`];

const failures = [];
for (const bad of SELF_TEST) if (!checkHtml(bad, 'self-test/index.html').problems.length) failures.push(`self-test: not caught: ${bad}`);
for (const bad of SCRIPT_TEST) if (!checkScript(bad, 'self-test').length) failures.push(`self-test: not caught: ${bad}`);
if (checkHtml(`<a href="${PINNED.get('donate')}">Give online</a><a href="mailto:${site.email}?subject=Hi">x</a><a href="#main">x</a>`, 'self-test/index.html').problems.length) failures.push('self-test: a good link was refused');
for (const [key, url] of PINNED) if (site.links?.[key] !== url) failures.push(`site.json links.${key} is "${site.links?.[key]}", expected "${url}"`);
for (const s of season.next) if (!s.title || !s.dates || Number.isNaN(Date.parse(s.until)) || !/T.*[-+]\d\d:\d\d$/.test(s.until)) failures.push(`season.json: "${s.title}" needs a title, dates, and an "until" like 2027-04-18T18:00:00-06:00`);
// On Picketwire's own domain, links to its old files must be files this site serves (HANDOFF.md, "Cutover").
if (process.env.INDEXABLE === '1') for (const u of LIST) if (u.startsWith(PINNED.get('official')) && !fs.existsSync(`public${decodeURIComponent(new URL(u).pathname)}`)) failures.push(`INDEXABLE=1: ${u} will be this site. Move the file into public/, or change the link.`);

const dir = path.resolve('.vercel/output/static');
// Only the kinds of file this site uses. A stray .htm or .svg would be a page nobody checked.
for (const f of fs.readdirSync(dir, { recursive: true }).map(String)) if (!fs.statSync(path.join(dir, f)).isDirectory() && !/\.(html|webp|png|jpg|woff2|xml|txt)$/.test(f) && !OWN_JS.includes(`/${f}`)) failures.push(`${f}: a kind of file this site doesn't use`);
const files = fs.readdirSync(dir, { recursive: true }).map(String), pages = files.filter((f) => f.endsWith('.html')), found = new Map();
for (const f of pages) {
  const { problems, outside } = checkHtml(fs.readFileSync(path.join(dir, f), 'utf8'), f);
  failures.push(...problems);
  found.set(f, outside);
}
for (const f of files.filter((f) => /\.m?js$/.test(f))) failures.push(...checkScript(fs.readFileSync(path.join(dir, f), 'utf8'), f));
for (const [page, key] of REQUIRED) if (!found.get(page)?.has(PINNED.get(key))) failures.push(`${page} is missing the ${key} link ${PINNED.get(key)}`);
if (failures.length) { console.error('check-destinations FAILED:\n' + failures.join('\n')); process.exit(1); }
console.log(`check-destinations: PASS (${pages.length} pages, ${new Set([...found.values()].flatMap((s) => [...s])).size} approved outside addresses, ${SELF_TEST.length + SCRIPT_TEST.length} bad links caught in the self-test).`);
