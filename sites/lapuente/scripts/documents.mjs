// The old site's documents (newsletters, policies, job postings) are not in
// this repository: the preview links to the center's own copies, and their old
// addresses redirect to the page that lists them. At cutover, copy the old
// site's wp-content/uploads files into public/wp-content/uploads/ at the same
// paths, then run this. For every document row in docs/url-map.csv whose file
// is now here, the row becomes `kept` (the file answers at its old address),
// and vercel.json is rewritten to match. The pages pick up the local copy by
// themselves (doc() in src/lib/site.ts).
//   node scripts/documents.mjs
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { isFile } from './lib/csv.mjs';
const file = 'docs/url-map.csv';
const lines = fs.readFileSync(file, 'utf8').trim().split('\n');
let changed = 0;
const out = lines.map((line, i) => {
  if (i === 0) return line;
  const m = line.match(/^([^,]+),301,([^,]*),([^,]*),(.*)$/);
  if (!m || !isFile(m[1]) || !fs.existsSync(`public${decodeURIComponent(m[1])}`)) return line;
  changed++;
  return `${m[1]},kept,,${m[3]},"The file is served here at its old address."`;
});
fs.writeFileSync(file, out.join('\n') + '\n');
console.log(`documents: ${changed} row(s) now kept`);
execFileSync('node', ['scripts/redirects.mjs'], { stdio: 'inherit' });
