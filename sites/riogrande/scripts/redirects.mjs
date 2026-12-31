#!/usr/bin/env node
// Decides every row of docs/url-map.csv (no blanket redirects to /) and writes routing.json for finalize-output.mjs.
import fs from 'node:fs';
// Settings come from the shell, then .env. A value set in the shell wins.
if (fs.existsSync('.env')) process.loadEnvFile('.env');

const CSV = 'docs/url-map.csv';
const INDEXABLE = process.env.INDEXABLE === '1';
const HOME = 'https://riograndeheadwaters.org';
const site = (process.env.SITE_URL || 'https://riogrande.elf.rolln.ai').replace(/\/+$/, '');
const stop = (m) => { console.error(`redirects: ${m}`); process.exit(1); };
if (INDEXABLE && site !== HOME) stop(`refusing INDEXABLE=1 unless SITE_URL is ${HOME} (got "${process.env.SITE_URL || ''}").`);

// Every page the build makes: the home page plus one per YAML file.
const yaml = fs.readdirSync('src/content/pages').filter((f) => f.endsWith('.yaml')).map((f) => `/${f.replace(/\.yaml$/, '')}/`);
const kept = new Set(['/', ...yaml]);

// [old address, new address, why]
const MOVED = new Map([
  ['rg-teacup', ['/rg-diversion-improvements/', 'An older copy of the Rio Grande Infrastructure Improvements page']],
  ['sitemap.xml', ['/sitemap-index.xml', 'The sitemap moved. Search engines follow the 301']],
  ['sitemap.website.xml', ['/sitemap-index.xml', 'The sitemap moved. Search engines follow the 301']],
]);
const GONE = {};

const parse = (line) => {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && q && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = !q; else if (c === ',' && !q) { out.push(cur); cur = ''; } else cur += c;
  }
  return [...out, cur];
};
const key = (p) => p.split('#')[0].replace(/^\/|\/$/g, '');
const [head, ...lines] = fs.readFileSync(CSV, 'utf8').trim().split(/\r?\n/);
const cols = parse(head);
const at = (r, name) => r[cols.indexOf(name)] ?? '';
const undecided = [];
// Rows marked "new" are written below from the page list, so a second run gives the same file.
const rows = lines.map(parse).filter((r) => at(r, 'source') !== 'new').map((r) => {
  const old = at(r, 'old_path'), source = at(r, 'source'), k = key(old);
  const path = k ? `/${k}/` : '/';
  const row = (status, to, why) => [old, status, to, source, why];
  if (kept.has(path)) return row('kept', path, 'Same address');
  if (GONE[k]) return row('410', '', GONE[k]);
  const to = MOVED.get(k);
  if (!to) { undecided.push(old); return row('', '', ''); }
  if (!to[0].endsWith('.xml') && !kept.has(to[0].split('#')[0])) stop(`${old} goes to ${to[0]}, which isn't a page`);
  return row('301', to[0], to[1]);
});
if (undecided.length) stop(`no decision for:\n${undecided.join('\n')}`);
const known = new Set(rows.map((r) => key(r[0])));
for (const k of [...MOVED.keys(), ...Object.keys(GONE)]) if (!known.has(k)) stop(`"${k}" isn't in ${CSV}`);
const added = [...kept].filter((p) => !known.has(key(p)));
const esc = (s) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
fs.writeFileSync(CSV, ['old_path,status,new_path,source,why', ...rows.map((r) => r.map(esc).join(',')), ...added.map((p) => [p.replace(/\/$/, ''), 'new', p, 'new', 'A new page'].join(','))].join('\n') + '\n');

const always = [['Strict-Transport-Security', 'max-age=2592000'], ['X-Content-Type-Options', 'nosniff'], ['X-Frame-Options', 'DENY'], ['Referrer-Policy', 'no-referrer'], ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()'], ['Cross-Origin-Opener-Policy', 'same-origin'],
  ['Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"]];
if (!INDEXABLE) always.unshift(['X-Robots-Tag', 'noindex, nofollow']);
const kv = (a) => a.map(([k, value]) => ({ key: k, value }));
fs.writeFileSync('routing.json', JSON.stringify({
  headers: [
    { source: '/(.*)', headers: kv(always) },
    { source: '/(fonts|photos|images|og)/(.*)', headers: kv([['Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400']]) },
    // Preview hosts stay out of search even after cutover.
    { source: '/(.*)', has: [{ type: 'host', value: '(.*\\.)?(elf\\.rolln\\.ai|vercel\\.app)' }], headers: kv([['X-Robots-Tag', 'noindex, nofollow']]) },
  ],
  redirects: [
    // Links to the homepage concepts from the first night, which moved to their own archive.
    ...(INDEXABLE ? [] : [{ source: '/concepts{/}?', destination: 'https://elf-riogrande-concepts.vercel.app/', statusCode: 301 }, { source: '/concepts/:key{/}?', destination: 'https://elf-riogrande-concepts.vercel.app/concepts/:key/', statusCode: 301 }]),
    ...rows.filter((r) => r[1] === '301').map((r) => ({ source: `/${key(r[0])}{/}?`, destination: r[2], statusCode: 301 })),
  ],
  gone: rows.filter((r) => r[1] === '410').map((r) => `/${key(r[0])}`),
}, null, 1) + '\n');
const n = (s) => rows.filter((r) => r[1] === s).length;
console.log(`redirects: ${rows.length} old addresses: ${n('kept')} kept, ${n('301')} moved, ${n('410')} gone. ${added.length} new page(s).`);
