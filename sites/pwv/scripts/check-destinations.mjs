#!/usr/bin/env node
// Link allowlist. The built HTML is read with a real parser, each address is resolved the way a browser would,
// and anything that leaves this site must match an approved address exactly: money, sign-ups, reports, phone numbers,
// and email addresses included. A bad link fails the build.
// The bad links at the bottom (SELF_TEST) must all be caught, or the build fails too.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

const site = JSON.parse(fs.readFileSync(path.resolve('src/content/site.json'), 'utf8'));

// site.json links, pinned exactly.
const PINNED = new Map(Object.entries({
  donate: 'https://www.coloradogives.org/organization/PoudreWildernessVolunteers',
  donateByMail: 'https://pwv.org/images/get-involved/Mailin-Donation-Form-20220825a.pdf',
  memberLogin: 'https://pwv.org/members',
  conditions: 'https://clrdvol.org/groups/trail-conditions',
  facebook: 'https://www.facebook.com/PoudreWildernessVolunteers/',
  instagram: 'https://instagram.com/poudre_wilderness_volunteers',
  form990: 'https://projects.propublica.org/nonprofits/organizations/841333391',
  forestService: 'https://www.fs.usda.gov/r02/arp',
  officialSite: 'https://pwv.org/',
}));
// Every other outside address, one by one: sponsors, news links, videos, and PWV's PDFs. When a new one belongs on the
// site, read where it goes, then run `node scripts/check-destinations.mjs --approve <that exact address>`.
const LIST = path.resolve('scripts/approved-links.json');
const APPROVE = process.argv.includes('--approve') ? process.argv[process.argv.indexOf('--approve') + 1] || '' : null;
const LISTED = JSON.parse(fs.readFileSync(LIST, 'utf8'));
const ALLOWED = new Set([...PINNED.values(), ...LISTED]);
// Pages where a link has to be, so one approved address can't quietly stand in for another.
const REQUIRED = [
  ['index.html', 'donate'], ['donate/index.html', 'donate'], ['donate/index.html', 'donateByMail'],
  ['trails/trail-conditions/index.html', 'conditions'], ['about-us/documents-minutes/index.html', 'form990'],
];
// Google Calendar links are built from events.json, so they are checked by shape.
const calendar = (u) => u.origin === 'https://calendar.google.com' && u.pathname === '/calendar/render' && !u.hash
  && [...u.searchParams.keys()].join() === 'action,text,dates,ctz,location' && u.searchParams.get('action') === 'TEMPLATE';
const fresh = new Set();

const origin = new URL(process.env.SITE_URL || 'https://pwv.elf.rolln.ai').origin;
const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'data', 'poster', 'cite', 'ping', 'background', 'manifest', 'xlink:href']);

const attr = (node, name) => (node.attrs || []).find((a) => a.name === name)?.value || '';
// What a visitor sees or hears for a link: its text, picture descriptions, and aria-label.
const text = (node) => (node.nodeName === '#text' ? node.value : `${attr(node, 'aria-label')} ${attr(node, 'alt')} ${attr(node, 'title')} ${(node.childNodes || []).map(text).join('')}`);

/** Every problem in one page, and the outside addresses it links to. */
export function checkHtml(html, page) {
  const problems = [];
  const outside = new Set();
  const check = (raw, where) => {
    if (/[\u0000-\u001f\u007f\\]/.test(raw)) return problems.push(`${where}: control character or backslash in "${raw}"`);
    let u;
    try { u = new URL(raw, `${origin}/${page.replace(/index\.html$/, '')}`); } catch { return problems.push(`${where}: unreadable address "${raw}"`); }
    if (u.origin === origin && u.protocol === 'https:' && !u.username && !u.password) return;
    if (!ALLOWED.has(raw) && !calendar(u)) {
      if (/^https?:\/\//.test(raw) && !page.startsWith('self-test')) fresh.add(raw);
      return problems.push(`${where}: address is not on the approved list "${raw}"`);
    }
    outside.add(raw);
  };
  const walk = (node) => {
    const attrs = new Map((node.attrs || []).map((a) => [a.prefix ? `${a.prefix}:${a.name}` : a.name, a.value]));
    for (const [name, value] of attrs) {
      const where = `${page} <${node.nodeName} ${name}>`;
      if (URL_ATTRS.has(name)) check(value, where);
      if (name === 'srcset' || name === 'imagesrcset') for (const part of value.split(',')) check(part.trim().split(/\s+/)[0], where);
      if (/^on/.test(name)) problems.push(`${where}: inline event handler`);
    }
    if (attrs.has('srcdoc')) problems.push(`${page} <${node.nodeName}>: srcdoc`);
    if (['iframe', 'embed', 'object', 'set', 'animate'].includes(node.nodeName)) problems.push(`${page}: <${node.nodeName}> is not used on this site`);
    if (node.nodeName === 'script' && attrs.get('src') !== '/js/site.js' && attrs.get('type') !== 'application/ld+json') problems.push(`${page}: script that isn't this site's own`);
    if (node.nodeName === 'form' && !['/api/message/', undefined].includes(attrs.get('action'))) problems.push(`${page}: form that goes to ${attrs.get('action')}`);
    if (node.nodeName === 'base') problems.push(`${page}: <base> changes every link on the page`);
    if (node.nodeName === 'meta' && /^refresh$/i.test(attrs.get('http-equiv') || '')) problems.push(`${page}: meta refresh`);
    // Whatever says "donate" and leaves the site must go to PWV's Colorado Gives page.
    const href = attrs.get('href') || '';
    if (node.nodeName === 'a' && ALLOWED.has(href) && /^https:/.test(href) && /\bdonate\b/i.test(text(node)) && href !== PINNED.get('donate') && href !== PINNED.get('donateByMail')) {
      problems.push(`${page}: "${text(node).trim()}" goes to ${href}`);
    }
    (node.childNodes || []).forEach(walk);
    if (node.content) walk(node.content); // <template>
  };
  walk(parse(html, { scriptingEnabled: false }));
  return { problems, outside };
}

/** Site scripts may read the address bar, but never leave the site. */
export function checkScript(js, name) {
  const code = js.replace(/^\s*\/\/.*$/gm, '');
  return /https?:|["'`]\s*\/\/|\blocation\s*=|\blocation\s*\.\s*(?:href\s*=|assign|replace)|\b(?:window|self|globalThis)\s*\.\s*open\b|\.\s*(?:action|formAction)\s*=|\.\s*submit\s*\(/.test(code) ? [`${name}: script that can leave the site`] : [];
}

// Bad links from the Day 25 and Day 26 security reviews. Each must be caught.
const evil = 'evil.example/x';
const SELF_TEST = [
  `<a href="https://${evil}">x</a>`, `<a href="http://www.coloradogives.org/organization/PoudreWildernessVolunteers">x</a>`, `<a href="//${evil}">x</a>`,
  `<a href="/&#47;${evil}">x</a>`, `<a href="/&#x2f;${evil}">x</a>`, `<a href="/&sol;${evil}">x</a>`, `<a href="/\t/${evil}">x</a>`, `<a href="/&#9;/${evil}">x</a>`,
  `<a href="/\\${evil}">x</a>`, `<a title="a"href="https://${evil}">x</a>`, `<a/href="https://${evil}">x</a>`, `<a href='javascript:alert(1)'>x</a>`, `<a href=https://${evil}>x</a>`,
  `<meta http-equiv="refresh" content="0;url=https://${evil}">`, `<img srcset="/a.webp 1x, https://${evil} 2x">`, `<object data="https://${evil}"></object>`,
  `<svg><use xlink:href="https://${evil}#a"></use></svg>`, `<base href="https://${evil}">`, `<form action="https://${evil}"></form>`, `<template><a href="https://${evil}">x</a></template>`,
  `<a href="mailto:someone@evil.example">x</a>`, `<a href="tel:19005550100">x</a>`, `<a href="https://github.com/someone/else">x</a>`, `<a href="https://elf.rolln.ai:8443/">x</a>`,
  `<a href="${origin}:8443/">x</a>`, `<a href="https://www.coloradogives.org/organization/Other">x</a>`, `<a href="https://www.coloradogives.org.evil.example/organization/PoudreWildernessVolunteers">x</a>`,
  `<a href="https://pwv.org/images/news-info/newsletters/unknown.pdf">x</a>`, `<a href="${PINNED.get('facebook')}">Donate now</a>`, `<a href="/" onclick="x()">x</a>`,
];
SELF_TEST.push(
  `<noscript><a href="https://${evil}">x</a></noscript>`, `<iframe srcdoc="<a href='https://${evil}'>x</a>"></iframe>`, `<svg><a><set attributeName="href" to="https://${evil}"/></a></svg>`,
  `<script src="/images/uploads/x.js"></script>`, `<script>x()</script>`, `<form action="/other/"></form>`, `<a href="${PINNED.get('facebook')}"><img src="/a.webp" alt="Donate"></a>`, `<a href="${PINNED.get('facebook')}">Donate with this form</a>`,
);
const SCRIPT_TEST = [`location.href = 'https://${evil}'`, `location = "/x"`, `window.location.assign('/x')`, `fetch('//${evil}')`, `window.open(x)`, `self.open(x)`, `form.action = x`, `form.submit()`];

const failures = [];
for (const bad of SELF_TEST) if (!checkHtml(bad, 'self-test/index.html').problems.length) failures.push(`self-test: not caught: ${bad}`);
for (const bad of SCRIPT_TEST) if (!checkScript(bad, 'self-test').length) failures.push(`self-test: not caught: ${bad}`);
if (checkHtml(`<a href="/donate/">Donate</a><a href="${PINNED.get('donate')}">Donate</a><a href="#main">x</a>`, 'self-test/index.html').problems.length) failures.push('self-test: a good link was refused');

for (const [key, url] of PINNED) if (site.links?.[key] !== url) failures.push(`site.json links.${key} is "${site.links?.[key]}", expected "${url}"`);
if (process.env.INDEXABLE === '1') {
  // On pwv.org itself, links to pwv.org files must be files this site serves (HANDOFF.md, "Cutover").
  for (const u of ALLOWED) if (u.startsWith('https://pwv.org/images/') && !fs.existsSync(path.resolve(`public${decodeURIComponent(new URL(u).pathname)}`))) failures.push(`INDEXABLE=1: move this file into public/ first: ${u}`);
  if (new URL(PINNED.get('memberLogin')).hostname === 'pwv.org') failures.push('INDEXABLE=1: the member site needs its own address before this site takes over pwv.org.');
}

const staticDir = path.resolve('.vercel/output/static');
const files = fs.readdirSync(staticDir, { recursive: true }).map(String);
const pages = files.filter((f) => f.endsWith('.html'));
const found = new Map();
for (const f of pages) {
  const { problems, outside } = checkHtml(fs.readFileSync(path.join(staticDir, f), 'utf8'), f);
  failures.push(...problems);
  found.set(f, outside);
}
for (const f of files.filter((f) => /\.m?js$/.test(f))) failures.push(...checkScript(fs.readFileSync(path.join(staticDir, f), 'utf8'), f));
for (const [page, key] of REQUIRED) if (!found.get(page)?.has(PINNED.get(key))) failures.push(`${page} is missing the ${key} link ${PINNED.get(key)}`);

if (APPROVE !== null) {
  if (!fresh.has(APPROVE)) { console.error(`check-destinations: "${APPROVE}" is not a new address on the site. New ones:\n${[...fresh].join('\n') || '(none)'}`); process.exit(1); }
  fs.writeFileSync(LIST, JSON.stringify([...LISTED, APPROVE].sort(), null, 1) + '\n');
  console.log(`check-destinations: approved ${APPROVE}. Build again.`);
  process.exit(0);
}
if (failures.length) {
  console.error('check-destinations FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
const total = new Set([...found.values()].flatMap((s) => [...s])).size;
console.log(`check-destinations: PASS (${pages.length} pages, ${total} approved outside addresses, ${SELF_TEST.length + SCRIPT_TEST.length} bad links caught in the self-test).`);
