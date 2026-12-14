// Prints every page in the built site, one path per line (for the checks that
// take a list of pages). node scripts/paths.mjs [--all] > paths.txt
// Without --all, the CMS admin, the 404 page, and the /gone/ page are left out.
import fs from 'node:fs';
const root = '.vercel/output/static';
const all = process.argv.includes('--all');
const paths = fs.readdirSync(root, { recursive: true })
  .filter((f) => f.endsWith('index.html'))
  .map((f) => '/' + f.replace(/index\.html$/, ''))
  .filter((p) => all || !/^\/(admin|gone)\//.test(p))
  .sort();
console.log(paths.join('\n'));
