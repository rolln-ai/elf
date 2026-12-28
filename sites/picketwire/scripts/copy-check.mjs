#!/usr/bin/env node
// Check built HTML pages for em dashes, spaced en dashes, raw markdown, or shortcode leaks.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const root = '.vercel/output/static';
if (!fs.existsSync(root)) {
  console.error('copy-check: missing .vercel/output/static');
  process.exit(1);
}

const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) files.push(p);
  }
};
walk(root);

const findings = [];
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  // Picketwire's own posts and history stay word for word, dashes included.
  const doc = parse(html, { blockTextElements: { script: false, style: false } });
  const all = doc.text.replace(/\s+/g, ' ');
  if (doc.querySelector('h1[data-verbatim]')) doc.querySelector('title').remove();
  for (const el of doc.querySelectorAll('[data-verbatim]')) el.remove();
  const text = doc.text.replace(/\s+/g, ' ');
  if (text.includes('—')) findings.push(`${f}: em dash found`);
  if (text.includes(' – ')) findings.push(`${f}: spaced en dash found`);
  if (/spambots|removed\]|\]\(|\*\*|undefined|\bNaN\b|\[object|TODO|Lorem ipsum/.test(all)) findings.push(`${f}: raw markup or placeholder found`);
  // Names from the earlier Elf Days site this scaffold came from.
  if (/\bposada\b|\bpwv\b|poudre/i.test(html)) findings.push(`${f}: another organization's name found`);
}

if (findings.length) {
  console.error('copy-check FAILED:\n' + findings.join('\n'));
  process.exit(1);
}
console.log(`copy-check: ${files.length} built HTML pages clean (0 em dashes, 0 spaced en dashes, 0 leaks).`);

