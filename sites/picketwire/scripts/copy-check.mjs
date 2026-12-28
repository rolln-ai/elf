#!/usr/bin/env node
// Checks every built page for em dashes, spaced en dashes, and leftovers. Picketwire's own posts and history stay
// word for word, dashes included ([data-verbatim]).
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

const root = '.vercel/output/static';
const attr = (n, name) => (n.attrs || []).find((a) => a.name === name)?.value;
const find = (n, ok) => (ok(n) ? n : (n.childNodes || []).reduce((hit, c) => hit || find(c, ok), null));
const words = (n, skip) => (n.nodeName === '#text' ? n.value : ['script', 'style'].includes(n.nodeName) || skip(n) ? ' ' : (n.childNodes || []).map((c) => words(c, skip)).join(''));
const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html')), findings = [];
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8'), doc = parse(html);
  const theirs = !!find(doc, (n) => n.nodeName === 'h1' && attr(n, 'data-verbatim') !== undefined);
  const ours = words(doc, (n) => attr(n, 'data-verbatim') !== undefined || (theirs && n.nodeName === 'title')).replace(/\s+/g, ' ');
  if (ours.includes('\u2014')) findings.push(`${f}: em dash`);
  if (ours.includes(' \u2013 ')) findings.push(`${f}: spaced en dash`);
  if (/removed\]|\]\(|\*\*|undefined|\bNaN\b|\[object|TODO|Lorem ipsum/.test(words(doc, () => false))) findings.push(`${f}: raw markup or placeholder`);
  if (/\bposada\b|\bpwv\b|poudre/i.test(html)) findings.push(`${f}: another organization's name`);
}
if (findings.length) { console.error('copy-check FAILED:\n' + findings.join('\n')); process.exit(1); }
console.log(`copy-check: ${files.length} pages clean.`);
