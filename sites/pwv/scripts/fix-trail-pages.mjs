#!/usr/bin/env node
// Corrections to the 62 trail descriptions where PDF text came out mixed. Each was read against the printed page.
// Run once, right after import-trail-pdfs.py. The list is scripts/trail-fixes.json.
import fs from 'node:fs';
const fixes = JSON.parse(fs.readFileSync('scripts/trail-fixes.json', 'utf8'));
for (const [key, fix] of Object.entries(fixes)) {
  const file = `src/content/trail-pages/${key}.json`;
  const page = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [label, value] of Object.entries(fix.facts ?? {})) {
    const row = page.facts.find((f) => f[0] === label);
    if (!row) throw new Error(`${key}: no fact "${label}"`);
    row[1] = value;
  }
  for (const [i, j] of fix.join ?? []) { const b = page.sections[i].blocks; b[j].text = `${b[j].text} ${b[j + 1].text}`; b.splice(j + 1, 1); }
  for (const [from, to] of fix.text ?? []) for (const s of page.sections) for (const b of s.blocks) b.text = from[0] === '^' ? (b.text.startsWith(from.slice(1)) ? to + b.text.slice(from.length - 1) : b.text) : b.text.replaceAll(from, to);
  for (const [i, heading] of Object.entries(fix.heading ?? {})) page.sections[i].heading = heading;
  for (const [r, c, value] of fix.cells ?? []) page.mileage[r][c] = value;
  for (const i of fix.drop ?? []) { if (page.sections[i].heading) throw new Error(`${key}: section ${i} is not a stray`); page.sections.splice(i, 1); }
  fs.writeFileSync(file, JSON.stringify(page, null, 1));
}
console.log(`fix-trail-pages: ${Object.keys(fixes).length} trails`);
