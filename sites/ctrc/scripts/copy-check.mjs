#!/usr/bin/env node
// Check built HTML pages for em dashes, spaced en dashes, raw markdown, or shortcode leaks.
import fs from 'node:fs';
import path from 'node:path';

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
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  if (text.includes('—')) findings.push(`${f}: em dash found`);
  if (text.includes(' – ')) findings.push(`${f}: spaced en dash found`);
  if (/\[\/?fusion_|\]\(|TODO|Lorem ipsum/i.test(text)) findings.push(`${f}: raw markup or placeholder found`);
}

if (findings.length) {
  console.error('copy-check FAILED:\n' + findings.join('\n'));
  process.exit(1);
}
console.log(`copy-check: ${files.length} built HTML pages clean (0 em dashes, 0 spaced en dashes, 0 leaks).`);
