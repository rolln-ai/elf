#!/usr/bin/env node
// Crawls a deployed hub and proves every internal link, share-card URL,
// sitemap URL, and day route answers 200 directly: no redirects, no 404s.
//
//   pnpm check:links https://elf-day-hub.vercel.app
//
// Absolute URLs on the canonical host (https://elf.rolln.ai) are rewritten to
// the base URL being tested, so the check works before the domain is attached.
const base = new URL(process.argv[2] ?? 'http://localhost:4321');
const CANONICAL = 'https://elf.rolln.ai';
const toBase = (u) => {
  const url = new URL(u, base);
  if (url.origin === CANONICAL) return new URL(url.pathname + url.search, base);
  return url;
};

const seen = new Map(); // url -> status
const queue = ['/', '/robots.txt', '/sitemap-index.xml'].map((p) => new URL(p, base).href);
const failures = [];

async function check(href) {
  const res = await fetch(href, { redirect: 'manual', signal: AbortSignal.timeout(15_000) });
  seen.set(href, res.status);
  if (res.status !== 200) {
    failures.push(`${res.status} ${href}${res.headers.get('location') ? ` -> ${res.headers.get('location')}` : ''}`);
    return;
  }
  const type = res.headers.get('content-type') ?? '';
  if (!/text\/html|xml|text\/plain/.test(type)) return;
  const body = await res.text();
  const found = new Set();
  for (const m of body.matchAll(/\s(?:href|src)="([^"]+)"/g)) found.add(m[1]);
  for (const m of body.matchAll(/\ssrcset="([^"]+)"/g)) for (const c of m[1].split(',')) found.add(c.trim().split(/\s+/)[0]);
  // Share-card and canonical URLs live in meta content attributes.
  for (const m of body.matchAll(/<meta (?:property|name)="(?:og:url|og:image|twitter:image)" content="([^"]+)"/g)) found.add(m[1]);
  for (const m of body.matchAll(/<loc>([^<]+)<\/loc>/g)) found.add(m[1]);
  for (const m of body.matchAll(/^Sitemap:\s*(\S+)/gm)) found.add(m[1]);
  for (const raw of found) {
    if (raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('data:')) continue;
    let url;
    try {
      url = toBase(raw);
    } catch {
      continue;
    }
    if (url.origin !== base.origin) continue; // external links are not ours to check here
    url.hash = '';
    if (!seen.has(url.href) && !queue.includes(url.href)) queue.push(url.href);
  }
}

while (queue.length) {
  const next = queue.shift();
  if (!seen.has(next)) await check(next);
}
const rows = [...seen].sort(([a], [b]) => a.localeCompare(b));
for (const [u, s] of rows) console.log(`${s}  ${new URL(u).pathname}`);
if (failures.length) {
  console.error(`\ncheck-links: ${failures.length} failure(s)\n  ` + failures.join('\n  '));
  process.exit(1);
}
console.log(`\ncheck-links: ${rows.length} URLs, all 200 with no redirects`);
