// Probe each old path on the live site without following redirects.
// usage: node scripts/probe-live.mjs <paths.txt> <out.csv> [origin]
// Writes: path,status,location,final_status (final_status follows one hop).
import { readFileSync, writeFileSync } from 'node:fs';

const [, , inFile, outFile, origin = 'https://ensightskills.org'] = process.argv;
const paths = readFileSync(inFile, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
const UA = 'Mozilla/5.0 (Macintosh) elf-day-inventory';

async function head(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { redirect: 'manual', headers: { 'user-agent': UA } });
      await r.arrayBuffer().catch(() => {});
      return { status: r.status, location: r.headers.get('location') || '' };
    } catch (e) {
      if (i === 2) return { status: 0, location: String(e.message) };
      await new Promise((r) => setTimeout(r, 800));
    }
  }
}

const rows = [];
let next = 0;
async function worker() {
  while (next < paths.length) {
    const p = paths[next++];
    const a = await head(origin + p);
    let final = '';
    if (a.status >= 300 && a.status < 400 && a.location) {
      const b = await head(new URL(a.location, origin + p).href);
      final = String(b.status);
    }
    rows.push([p, a.status, a.location, final]);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
rows.sort((x, y) => (x[0] < y[0] ? -1 : 1));
const esc = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
writeFileSync(outFile, 'path,status,location,final_status\n' + rows.map((r) => r.map(esc).join(',')).join('\n') + '\n');
const counts = {};
for (const r of rows) counts[r[1]] = (counts[r[1]] || 0) + 1;
console.log(rows.length, counts);
