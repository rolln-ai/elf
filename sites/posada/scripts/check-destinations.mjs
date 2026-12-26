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
const PINNED = new Map([
  ['donate', 'https://www.coloradogives.org/organization/Posada'],
  ['registry', 'https://www.walmart.com/registry/RR/bb4a17f3-483c-48c0-b947-48ae8edb6ddc'],
  ['taxCredit', 'https://cdola.colorado.gov/hctc'],
  ['facebook', 'https://www.facebook.com/PosadaPuebloCO'],
  ['directorVideo', 'https://www.posadapueblo.org/our-team'],
  ['maps', 'https://www.google.com/maps/search/?api=1&query=501+Belmont+Ave%2C+Pueblo%2C+CO+81004'],
]);
// Annual reports stay on Posada's own site until the PDFs have been read and moved (HANDOFF.md, "Cutover").
const REPORTS = [
  '7b2a71_3b8b33111bd6407ea0ecb8e1c4a403fa', '7b2a71_6f4814650d964e8eb780125f35d32eed', '7b2a71_b4a4c24b3d4f494ab5bb28d1dfd9d150',
  '7b2a71_cb204bbc17b64f4a89b1d0e204b9eedd', '7b2a71_2bfbfec369ca430a9b7d8030dfc450aa', '7b2a71_3182d6e837a949a7a6191791cfcc1ffa',
].map((id) => `https://www.posadapueblo.org/_files/ugd/${id}.pdf`);
const OTHER = [
  'https://www.posadapueblo.org/', 'https://github.com/rolln-ai/elf/tree/main/sites/posada', 'https://elf.rolln.ai/',
  'tel:7195458776', 'tel:7195458776,5', 'mailto:Lili.Avalos@posadapueblo.org', 'mailto:haydn@rolln.ai',
];
const ALLOWED = new Set([...PINNED.values(), ...REPORTS, ...OTHER]);
// Pages where a link has to be, so one approved address can't quietly stand in for another.
const REQUIRED = [
  ['index.html', 'donate'], ['donate/index.html', 'donate'], ['get-involved/index.html', 'donate'],
  ['donate/index.html', 'registry'], ['donate/index.html', 'taxCredit'], ['our-team/index.html', 'directorVideo'], ['contact/index.html', 'maps'],
];

const origin = new URL(process.env.SITE_URL || 'https://posada.elf.rolln.ai').origin;
const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'data', 'poster', 'cite', 'ping', 'background', 'manifest', 'xlink:href']);

const text = (node) => (node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join(''));

/** Every problem in one page, and the outside addresses it links to. */
export function checkHtml(html, page) {
  const problems = [];
  const outside = new Set();
  const check = (raw, where) => {
    if (/[\u0000-\u001f\u007f\\]/.test(raw)) return problems.push(`${where}: control character or backslash in "${raw}"`);
    let u;
    try { u = new URL(raw, `${origin}/${page.replace(/index\.html$/, '')}`); } catch { return problems.push(`${where}: unreadable address "${raw}"`); }
    if (u.origin === origin && u.protocol === 'https:' && !u.username && !u.password) return;
    if (!ALLOWED.has(raw)) return problems.push(`${where}: address is not on the approved list "${raw}"`);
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
    if (node.nodeName === 'base') problems.push(`${page}: <base> changes every link on the page`);
    if (node.nodeName === 'meta' && /^refresh$/i.test(attrs.get('http-equiv') || '')) problems.push(`${page}: meta refresh`);
    // Whatever says "donate" and leaves the site must go to Posada's Colorado Gives page.
    const href = attrs.get('href') || '';
    if (node.nodeName === 'a' && ALLOWED.has(href) && /^https:/.test(href) && /\bdonate\b/i.test(text(node)) && href !== PINNED.get('donate')) {
      problems.push(`${page}: "${text(node).trim()}" goes to ${href}`);
    }
    (node.childNodes || []).forEach(walk);
    if (node.content) walk(node.content); // <template>
  };
  walk(parse(html));
  return { problems, outside };
}

/** Site scripts may read the address bar, but never leave the site. */
export function checkScript(js, name) {
  const code = js.replace(/^\s*\/\/.*$/gm, '');
  return /https?:|["'`]\s*\/\/|\blocation\s*=|\blocation\s*\.\s*(?:href\s*=|assign|replace)|\bwindow\s*\.\s*open\b/.test(code) ? [`${name}: script that can leave the site`] : [];
}

// Bad links from the Day 25 and Day 26 security reviews. Each must be caught.
const evil = 'evil.example/x';
const SELF_TEST = [
  `<a href="https://${evil}">x</a>`, `<a href="http://www.coloradogives.org/organization/Posada">x</a>`, `<a href="//${evil}">x</a>`,
  `<a href="/&#47;${evil}">x</a>`, `<a href="/&#x2f;${evil}">x</a>`, `<a href="/&sol;${evil}">x</a>`, `<a href="/\t/${evil}">x</a>`, `<a href="/&#9;/${evil}">x</a>`,
  `<a href="/\\${evil}">x</a>`, `<a title="a"href="https://${evil}">x</a>`, `<a/href="https://${evil}">x</a>`, `<a href='javascript:alert(1)'>x</a>`, `<a href=https://${evil}>x</a>`,
  `<meta http-equiv="refresh" content="0;url=https://${evil}">`, `<img srcset="/a.webp 1x, https://${evil} 2x">`, `<object data="https://${evil}"></object>`,
  `<svg><use xlink:href="https://${evil}#a"></use></svg>`, `<base href="https://${evil}">`, `<form action="https://${evil}"></form>`, `<template><a href="https://${evil}">x</a></template>`,
  `<a href="mailto:someone@evil.example">x</a>`, `<a href="tel:19005550100">x</a>`, `<a href="https://github.com/someone/else">x</a>`, `<a href="https://elf.rolln.ai:8443/">x</a>`,
  `<a href="${origin}:8443/">x</a>`, `<a href="https://www.coloradogives.org/organization/Other">x</a>`, `<a href="https://www.coloradogives.org.evil.example/organization/Posada">x</a>`,
  `<a href="https://www.posadapueblo.org/_files/ugd/7b2a71_00000000000000000000000000000000.pdf">x</a>`, `<a href="${PINNED.get('registry')}">Donate now</a>`, `<a href="/" onclick="x()">x</a>`,
];
const SCRIPT_TEST = [`location.href = 'https://${evil}'`, `location = "/x"`, `window.location.assign('/x')`, `fetch('//${evil}')`, `window.open(x)`];

const failures = [];
for (const bad of SELF_TEST) if (!checkHtml(bad, 'self-test/index.html').problems.length) failures.push(`self-test: not caught: ${bad}`);
for (const bad of SCRIPT_TEST) if (!checkScript(bad, 'self-test').length) failures.push(`self-test: not caught: ${bad}`);
if (checkHtml(`<a href="/donate/">Donate</a><a href="${PINNED.get('donate')}">Donate</a><a href="#main">x</a>`, 'self-test/index.html').problems.length) failures.push('self-test: a good link was refused');

for (const [key, url] of PINNED) if (site.links?.[key] !== url) failures.push(`site.json links.${key} is "${site.links?.[key]}", expected "${url}"`);
if (site.reports.length !== REPORTS.length || site.reports.some((r, i) => r.href !== REPORTS[i])) failures.push('site.json reports: expected the six reviewed addresses, newest first');
if (process.env.INDEXABLE === '1') failures.push('INDEXABLE=1: posadapueblo.org/_files and /our-team links would point back at this site. Move the PDFs and the director video first (HANDOFF.md, "Cutover").');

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

if (failures.length) {
  console.error('check-destinations FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
const total = new Set([...found.values()].flatMap((s) => [...s])).size;
console.log(`check-destinations: PASS (${pages.length} pages, ${total} approved outside addresses, ${SELF_TEST.length + SCRIPT_TEST.length} bad links caught in the self-test).`);
