#!/usr/bin/env node
// Classify every row of docs/url-map.csv (no blanket redirects to /) and generate routing.json.
import fs from 'node:fs';
import path from 'node:path';
import { MOVED, newPathFor, pageForFile } from './paths.mjs';

const CSV_PATH = path.resolve('docs/url-map.csv');
const ROUTING_PATH = path.resolve('routing.json');
const INDEXABLE = process.env.INDEXABLE === '1';

if (INDEXABLE) {
  const origin = (process.env.SITE_URL || '').replace(/\/+$/, '');
  if (origin !== 'https://pwv.org') {
    console.error(`redirects: refusing INDEXABLE=1 build unless SITE_URL is https://pwv.org (got "${process.env.SITE_URL || ''}").`);
    process.exit(1);
  }
}

// Old files stay on pwv.org for the preview. At cutover, copy pwv.org's /images/ files into public/images/ at the
// same paths (HANDOFF.md): a file found there is served at its old address instead of being redirected.
const hosted = (p) => fs.existsSync(path.resolve(`public${decodeURIComponent(p)}`));
const newsSlugs = new Set(fs.readdirSync('src/content/news').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)));

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') {
      cur += '"';
      i++;
    } else if (ch === '"') {
      inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

const rawLines = fs.readFileSync(CSV_PATH, 'utf8').trim().split('\n');
const header = rawLines[0];
const rows = [];
const seen = new Set();

for (const line of rawLines.slice(1)) {
  const [oldPath, source, , , notesIn] = parseCsvLine(line);
  if (!oldPath || seen.has(oldPath)) continue;
  seen.add(oldPath);

  const [bare, query] = oldPath.split('?');
  const to = newPathFor(bare, newsSlugs);
  const file = to ? null : pageForFile(bare);
  if (oldPath === '/') {
    rows.push({ old_path: oldPath, source, status: 'kept', new_path: oldPath, notes: 'Served at the same address' });
  } else if (file && hosted(bare)) {
    rows.push({ old_path: oldPath, source, status: 'kept', new_path: oldPath, notes: 'File served at the same address' });
  } else if (to || file) {
    const notes = file ? file[1] : query ? 'Older page of the news list, now one list' : MOVED[bare]?.[1] ?? (to === `${bare}/` ? 'Same page; the new address ends in a slash' : 'Old Joomla address for this content');
    rows.push({ old_path: oldPath, source, status: '301', new_path: to || file[0], notes });
  } else {
    console.error(`redirects: no decision for ${oldPath}. Add it to scripts/paths.mjs.`);
    process.exit(1);
  }
}

const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
const csvOut = [header, ...rows.map((r) => [r.old_path, r.source, r.status, r.new_path, r.notes].map(esc).join(','))].join('\n') + '\n';
fs.writeFileSync(CSV_PATH, csvOut);

// Build Vercel headers + redirects (single-hop, matching both with and without trailing slash)
// HSTS starts at 30 days for this host only. Lengthen it once every pwv.org subdomain is known to use HTTPS (HANDOFF.md).
const secHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=2592000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];
if (!INDEXABLE) {
  secHeaders.unshift({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
}

const headerRules = [
  { source: '/(.*)', headers: secHeaders },
  {
    source: '/((?!api/callback/?$).*)',
    headers: [
      {
        key: 'Content-Security-Policy',
        value: "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self' https://s3.us-west-2.amazonaws.com; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
      },
    ],
  },
  // Always keep attached preview/Vercel hosts noindexed, even after production cutover (INDEXABLE=1).
  {
    source: '/(.*)',
    has: [{ type: 'host', value: '(.*\\.)?(elf\\.rolln\\.ai|vercel\\.app)' }],
    headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
  },
];

const redirects = [];
const gone = [];
for (const r of rows) {
  // A path's redirect also covers its ?start=N pages.
  if (r.old_path.includes('?')) continue;
  const clean = r.old_path.length > 1 ? r.old_path.replace(/\/+$/, '') : r.old_path;
  if (r.status === '301') {
    const slashOnly = r.new_path === `${clean}/`;
    redirects.push({
      source: slashOnly ? clean : `${clean}{/}?`,
      destination: r.new_path,
      statusCode: 301,
    });
  } else if (r.status === '410') {
    gone.push(clean);
  }
}

fs.writeFileSync(
  ROUTING_PATH,
  JSON.stringify(
    {
      headers: headerRules,
      redirects,
      gone,
    },
    null,
    2
  ) + '\n'
);

const counts = { kept: 0, '301': 0, '410': 0 };
for (const r of rows) counts[r.status]++;
console.log(`url-map.csv & routing.json updated: ${rows.length} rows (${counts.kept} kept, ${counts['301']} 301s, ${counts['410']} 410s)`);
