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
  // PWV's own posts, trail descriptions, and history stay word for word, dashes included.
  const doc = parse(html, { blockTextElements: { script: false, style: false } });
  const all = doc.text.replace(/\s+/g, ' ');
  for (const el of doc.querySelectorAll('[data-verbatim]')) el.remove();
  const text = doc.text.replace(/\s+/g, ' ');
  if (text.includes('—')) findings.push(`${f}: em dash found`);
  if (text.includes(' – ')) findings.push(`${f}: spaced en dash found`);
  if (/spambots|personal contact removed|\]\(|\*\*|pwv-media:|undefined|\bNaN\b|\[object|TODO|Lorem ipsum/.test(all)) findings.push(`${f}: raw markup or placeholder found`);
  // Names from the earlier Elf Days site this scaffold came from.
  if (/\bposada\b/i.test(html)) findings.push(`${f}: another organization's name found`);
}

if (findings.length) {
  console.error('copy-check FAILED:\n' + findings.join('\n'));
  process.exit(1);
}
console.log(`copy-check: ${files.length} built HTML pages clean (0 em dashes, 0 spaced en dashes, 0 leaks).`);

// CMS uploads must be raster images only (security review S3): an uploaded HTML or script file would run on the site's origin.
const uploads = 'public/images/uploads';
if (fs.existsSync(uploads)) {
  const bad = fs.readdirSync(uploads, { recursive: true }).filter((f) => !fs.statSync(path.join(uploads, f)).isDirectory() && !/\.(jpe?g|png|webp|gif|avif)$/i.test(f));
  if (bad.length) {
    console.error('copy-check FAILED: non-image files in public/images/uploads:\n' + bad.join('\n'));
    process.exit(1);
  }
}
