// Prints every page in the built site, one path per line (for the checks that
// take a list of pages). node scripts/paths.mjs > paths.txt
// The CMS admin and the pages for a missing or retired address are left out.
import fs from 'node:fs';
const root = '.vercel/output/static';
const paths = fs.readdirSync(root, { recursive: true })
  .filter((f) => f.endsWith('index.html') && !/^(admin|gone)\b/.test(f))
  .map((f) => '/' + f.replace(/\/?index\.html$/, ''))
  .sort();
console.log(paths.join('\n'));
