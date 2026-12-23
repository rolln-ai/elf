// Checks every row of docs/url-map.csv against a running site and writes
// docs/redirect-check.md. WMMI's addresses are pages ending in .html and
// section folders ending in a slash (/education/), and this site keeps both
// exactly, so:
//   - a `kept` row passes when its exact path answers 200 with no redirect. A
//     folder asked for without its slash (/education) must answer 200 or take
//     one hop to the folder;
//   - a `301` row passes when it answers 301 once, to the mapped address, with
//     or without a slash added. Its target must answer 200 and must not be the
//     home page;
//   - a `410` row passes when it answers 410, with or without a slash added.
// On a preview host every answer (pages, redirects, 410s, and the 404) must
// also carry both "noindex" and "nofollow" in X-Robots-Tag. On wmmi.org, where
// INDEXABLE=1 takes the header off, that part is counted only.
//   node scripts/check-redirects.mjs https://wmmi.elf.rolln.ai
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
import { pointsAtItself } from './lib/self-redirect.mjs';
const base = (process.argv[2] || 'https://wmmi.elf.rolln.ai').replace(/\/$/, '');
const rows = urlMap().filter((r) => r.old.startsWith('/'));
// A 429 or 5xx is retried, except where a 503 is the answer asked for (the
// demo's sign-in addresses, security review S3): there the first answer counts.
const get = async (url, { want503 = false } = {}) => {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { redirect: 'manual' }); await r.arrayBuffer(); if ((r.status !== 429 && r.status < 500) || (want503 && r.status === 503)) return r; } catch {}
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return { status: 0, headers: new Headers() };
};
const s = { total: rows.length, ok200: 0, ok301: 0, ok410: 0, notFound: 0, chains: 0, home: 0, noindex: 0, outside: 0, slashed: 0, slashedOk: 0, asked: 0, hidden: 0, fail: [] };
const loc = (r) => (r.headers.get('location') || '').replace(base, '');
const demo = !/^(www\.)?wmmi\.org$/.test(new URL(base).hostname);
const robots = (r, what) => {
  s.asked++;
  const d = new Set((r.headers.get('x-robots-tag') || '').toLowerCase().split(',').map((x) => x.trim()).filter(Boolean));
  const missing = ['noindex', 'nofollow'].filter((x) => !d.has(x));
  if (!missing.length) { s.hidden++; return true; }
  if (demo) s.fail.push(`${what}: the ${r.status} answer has no ${missing.map((m) => `"${m}"`).join(' or ')} in X-Robots-Tag`);
  return false;
};
{
  const lost = '/no-such-page-redirect-check';
  const r = await get(base + lost);
  if (r.status !== 404) s.fail.push(`${lost}: expected 404, got ${r.status} ${loc(r)}`);
  robots(r, lost);
}
// The editor's sign-in starts and ends at the handlers' own paths, with no
// slash. On a preview host each must answer 503 itself, with no redirect first.
const signIn = { start: 0, ok: 0 };
if (demo) for (const p of ['/api/auth', '/api/callback']) {
  const r = await get(base + p, { want503: true });
  signIn.start++;
  robots(r, p);
  if (r.status === 503 && !r.headers.get('location')) signIn.ok++; else s.fail.push(`${p}: expected 503 with no redirect, got ${r.status} ${loc(r)}`);
}
const hop = (r) => r.status === 301 || r.status === 308;
for (const { old, status, target } of rows) {
  const r = await get(base + old);
  if (robots(r, old)) s.noindex++;
  if (r.status === 404) s.notFound++;
  // The same address with a slash added (a row that already ends in one has no such twin).
  const slashed = old !== '/' && !old.endsWith('/') ? `${old}/` : null;
  // A folder without its slash (/education for /education/).
  const bare = old !== '/' && old.endsWith('/') ? old.slice(0, -1) : null;
  if (status === '410') {
    if (r.status === 410) s.ok410++; else s.fail.push(`${old}: expected 410, got ${r.status}`);
    if (slashed) { s.slashed++; const b = await get(base + slashed); robots(b, slashed); if (b.status === 410) s.slashedOk++; else s.fail.push(`${slashed}: expected 410, got ${b.status} ${loc(b)}`); }
    continue;
  }
  if (status === 'kept') {
    if (r.status === 200) s.ok200++; else s.fail.push(`${old}: expected 200 with no redirect, got ${r.status} ${loc(r)}`);
    if (bare) {
      s.slashed++;
      const b = await get(base + bare);
      robots(b, bare);
      if (b.status === 200 || (hop(b) && loc(b) === old)) s.slashedOk++; else s.fail.push(`${bare}: expected 200 or one hop to ${old}, got ${b.status} ${loc(b)}`);
    }
    continue;
  }
  if (status !== '301') { s.fail.push(`${old}: status "${status}" is not kept, 301, or 410`); continue; }
  if (r.status !== 301 || loc(r) !== target) { s.fail.push(`${old}: expected 301 to ${target}, got ${r.status} ${loc(r)}`); continue; }
  if (slashed) {
    s.slashed++;
    const b = await get(base + slashed);
    robots(b, slashed);
    if (b.status === 301 && loc(b) === target) s.slashedOk++; else s.fail.push(`${slashed}: expected one 301 to ${target}, got ${b.status} ${loc(b)}`);
  }
  if (pointsAtItself(base, old, target)) { s.fail.push(`${old}: redirects to itself (${target})`); continue; }
  if (/^https?:/.test(target)) { s.outside++; s.ok301++; continue; }
  const tp = target.replace(/#.*$/, '');
  const t = await get(base + tp);
  robots(t, tp);
  if (t.status >= 300 && t.status < 400) { s.chains++; s.fail.push(`${old}: ${target} redirects again (${t.status})`); continue; }
  if (t.status !== 200) { s.fail.push(`${old}: ${target} answers ${t.status}`); continue; }
  s.ok301++;
  if (tp === '/') { s.home++; s.fail.push(`${old}: redirects to the home page`); }
}
const n = (st) => rows.filter((r) => r.status === st).length;
const md = `# Redirect check

Checked ${new Date().toISOString().slice(0, 10)} against ${base}. Source: \`docs/url-map.csv\`, all ${s.total} old addresses on wmmi.org: ${n('kept')} kept, ${n('301')} moved, and ${n('410')} gone.

| Measure | Count |
| --- | --- |
| Paths checked | ${s.total} |
| Answer 200 at the exact path, with no redirect | ${s.ok200} of ${n('kept')} kept |
| One 301 to the mapped address, a page here that answers 200 | ${s.ok301} of ${n('301')} moved |
| 410 Gone | ${s.ok410} of ${n('410')} gone |
| 404 | ${s.notFound} |
| Redirect chains | ${s.chains} |
| Redirects that land on the home page | ${s.home} |
| Failures | ${s.fail.length} |
| Paths asked for again with the slash changed (added to a moved or gone path, taken off a kept folder) | ${s.slashed} |
| Of those, the ones that reach the same place (one hop, 200 for a folder, or 410 for a gone path) | ${s.slashedOk} |
| Paths answered with both \`noindex\` and \`nofollow\` in \`X-Robots-Tag\` | ${s.noindex} of ${s.total} |
| Editor sign-in addresses (\`/api/auth\`, \`/api/callback\`) that answer 503 directly, with no redirect | ${demo ? `${signIn.ok} of ${signIn.start}` : 'not asked on the own domain'} |
| Every answer asked for (the paths, the paths with a slash added, the redirect targets, the sign-in addresses, and a made-up address for the 404) with both | ${s.hidden} of ${s.asked} |

WMMI's site writes its pages with .html and its section folders with a slash at the end, and this site keeps both, so every old address answers at its exact path. A folder asked for without its slash still reaches the folder. A moved path takes one 301 with or without a slash added, and a gone path answers 410 either way.

${demo ? 'This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.' : "This is WMMI's own domain, where the header is taken off at cutover, so a missing `noindex` or `nofollow` is counted and not failed."}

The reason for each row is in the notes column of the map.

${s.fail.length ? '## Failures\n\n' + s.fail.map((f) => `- ${f}`).join('\n') + '\n\n' : ''}Rerun: \`node scripts/check-redirects.mjs ${base}\`
`;
fs.writeFileSync('docs/redirect-check.md', md);
console.log(md);
process.exit(s.fail.length ? 1 : 0);
