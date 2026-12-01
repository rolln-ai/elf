#!/usr/bin/env node
// Post-build guard (runs as part of `pnpm build`). Fails the build if:
//  - a page has no CSP <meta>, or any <script> comes before it (security review S1)
//  - a JSON-LD block contains a raw "<" (it must be escaped)
//  - any href/src uses a javascript: or data:text/html URL (security review S4)
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
async function* html(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* html(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

const problems = [];
let pages = 0;
for await (const file of html(DIST)) {
  pages++;
  const s = await readFile(file, 'utf8');
  const rel = file.slice(DIST.length);
  const csp = s.search(/<meta http-equiv="content-security-policy"/i);
  const firstScript = s.search(/<script\b/i);
  if (csp < 0) problems.push(`${rel}: no CSP meta tag`);
  else if (firstScript >= 0 && firstScript < csp) problems.push(`${rel}: <script> at ${firstScript} precedes the CSP meta at ${csp}`);
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    if (m[1].includes('<')) problems.push(`${rel}: unescaped "<" inside JSON-LD`);
  }
  if (/(href|src)\s*=\s*"\s*(javascript:|data:text\/html)/i.test(s)) problems.push(`${rel}: javascript:/data: URL in href or src`);
}
if (problems.length) {
  console.error(`check-dist: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`check-dist: ${pages} pages OK (CSP first, JSON-LD escaped, no script URLs)`);
