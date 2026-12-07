// Checks every row of docs/url-map.csv against a running site and writes
// docs/redirect-check.md. A row passes when a 200 row answers 200, or a 301
// row answers 301 once, to the mapped path, and that path answers 200.
//   node scripts/check-redirects.mjs https://lyg.elf.rolln.ai
import fs from 'node:fs';
const base = (process.argv[2] || 'https://lyg.elf.rolln.ai').replace(/\/$/, '');
const lines = fs.readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1);
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
const rows = lines.map(parse);
// HOST_IP (optional) pins the host to an IP while new DNS settles locally.
import https from 'node:https';
const pinned = (url) => new Promise((ok, no) => {
  const req = https.get(url, { lookup: (h, o, cb) => (o && o.all ? cb(null, [{ address: process.env.HOST_IP, family: 4 }]) : cb(null, process.env.HOST_IP, 4)) }, (res) => {
    res.resume(); res.on('end', () => ok({ status: res.statusCode, headers: new Headers(Object.entries(res.headers).map(([k, v]) => [k, String(v)])) }));
  });
  req.on('error', no);
});
const get = async (p) => {
  for (let i = 0; i < 4; i++) {
    try {
      if (process.env.HOST_IP) { const r = await pinned(base + encodeURI(decodeURI(p))); if (r.status !== 429 && r.status < 500) return r; continue; }
      const r = await fetch(base + p, { redirect: 'manual', method: 'GET' }); await r.arrayBuffer(); if (r.status !== 429 && r.status < 500) return r;
    } catch {}
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return { status: 0, headers: new Headers() };
};
const stats = { total: rows.length, ok200: 0, ok301: 0, notFound: 0, chains: 0, home: 0, noindex: 0, fail: [] };
const targets = new Map();
let i = 0;
const work = async () => {
  while (i < rows.length) {
    const [old, , status, target] = rows[i++];
    const r = await get(old);
    if (r.headers.get('x-robots-tag')?.includes('noindex')) stats.noindex++;
    if (r.status === 404) stats.notFound++;
    if (status === '200') {
      if (r.status === 200) stats.ok200++; else stats.fail.push(`${old}: expected 200, got ${r.status}`);
      continue;
    }
    const loc = (r.headers.get('location') || '').replace(base, '');
    if (r.status !== 301 || loc !== target) { stats.fail.push(`${old}: expected 301 to ${target}, got ${r.status} ${loc}`); continue; }
    const tp = target.replace(/#.*$/, '');
    if (!targets.has(tp)) targets.set(tp, get(tp).then((t) => t.status));
    const ts = await targets.get(tp);
    if (ts >= 300 && ts < 400) { stats.chains++; stats.fail.push(`${old}: ${target} redirects again (${ts})`); continue; }
    if (ts !== 200) { stats.fail.push(`${old}: ${target} answers ${ts}`); continue; }
    stats.ok301++;
    if (tp === '/') stats.home++;
  }
};
await Promise.all(Array.from({ length: 8 }, work));
const homeRows = rows.filter((r) => r[2] === '301' && r[3] === '/').map((r) => `\`${r[0]}\` (${r[4]})`);
const md = `# Redirect check

Checked ${new Date().toISOString().slice(0, 10)} against ${base}. Source: \`docs/url-map.csv\`, built from \`docs/old-urls.txt\` (the 67 sitemap URLs, Wayback Machine paths that once answered 200, and likely typed paths).

| Measure | Count |
| --- | --- |
| Old URLs checked | ${stats.total} |
| Answer 200 at the same path | ${stats.ok200} |
| One 301 to a page that answers 200 | ${stats.ok301} |
| 404 | ${stats.notFound} |
| Redirect chains | ${stats.chains} |
| Redirects that land on the home page | ${stats.home} |
| Failures | ${stats.fail.length} |
| Responses with \`X-Robots-Tag: noindex\` | ${stats.noindex} of ${stats.total} |

${stats.home ? `The home page landings are old copies or aliases of the home page itself: ${homeRows.join(', ')}.` : 'No redirect lands on the home page.'}

Wayback Machine junk is not mapped: feeds, WordPress attachment and comment URLs, numbered query pages, and \`.well-known\` files. LYG's linked documents under \`/uploads/\` are served at the same path.

${stats.fail.length ? '## Failures\n\n' + stats.fail.map((f) => `- ${f}`).join('\n') + '\n' : ''}Rerun: \`node scripts/check-redirects.mjs ${base}\`
`;
fs.writeFileSync('docs/redirect-check.md', md);
console.log(md);
process.exit(stats.fail.length ? 1 : 0);
