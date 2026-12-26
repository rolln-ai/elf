#!/usr/bin/env node
// Classify every row of docs/url-map.csv (no blanket redirects to /) and generate routing.json.
import fs from 'node:fs';
import path from 'node:path';

const CSV_PATH = path.resolve('docs/url-map.csv');
const ROUTING_PATH = path.resolve('routing.json');
const INDEXABLE = process.env.INDEXABLE === '1';

if (INDEXABLE) {
  const origin = (process.env.SITE_URL || '').replace(/\/+$/, '');
  if (origin !== 'https://www.posadapueblo.org') {
    console.error(`redirects: refusing INDEXABLE=1 build unless SITE_URL is https://www.posadapueblo.org (got "${process.env.SITE_URL || ''}").`);
    process.exit(1);
  }
}

// Pages built on the new site. Posada's old Wix paths have no trailing slash; the new site
// serves every page with one, so each old page path gets one exact-match 301 to its slashed address.
const PAGES = new Set([
  '/get-help/', '/programs/', '/services/', '/housing/', '/donate/', '/get-involved/', '/events/', '/about-us/',
  '/our-team/', '/annual-reports/', '/contact/', '/privacy-policy/',
]);

// Paths served as-is (200).
const KEPT = new Set(['/']);

// Old paths whose content now lives at a different page: [target, why].
const REPORT = 'Annual report PDF; the reports page links to the original. Host the reviewed PDF at cutover (HANDOFF.md)';
const REDIRECTS = {
  '/copy-of-our-team': ['/annual-reports/', 'The Annual Reports page, at a leftover Wix copy path'],
  '/event-list': ['/events/', 'Wix events list ("No events at the moment")'],
  '/_files/ugd/7b2a71_3b8b33111bd6407ea0ecb8e1c4a403fa.pdf': ['/annual-reports/', `2025. ${REPORT}`],
  '/_files/ugd/7b2a71_6f4814650d964e8eb780125f35d32eed.pdf': ['/annual-reports/', `2024. ${REPORT}`],
  '/_files/ugd/7b2a71_b4a4c24b3d4f494ab5bb28d1dfd9d150.pdf': ['/annual-reports/', `2023. ${REPORT}`],
  '/_files/ugd/7b2a71_cb204bbc17b64f4a89b1d0e204b9eedd.pdf': ['/annual-reports/', `2022. ${REPORT}`],
  '/_files/ugd/7b2a71_2bfbfec369ca430a9b7d8030dfc450aa.pdf': ['/annual-reports/', `2021. ${REPORT}`],
  '/_files/ugd/7b2a71_3182d6e837a949a7a6191791cfcc1ffa.pdf': ['/annual-reports/', `2020. ${REPORT}`],
};

// Content that is truly gone: [why].
const GONE = {
  '/play-around': 'Empty Wix test page with only the header and footer',
};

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

  if (KEPT.has(oldPath)) {
    rows.push({ old_path: oldPath, source, status: 'kept', new_path: oldPath, notes: notesIn || 'Served at the same address' });
  } else if (REDIRECTS[oldPath]) {
    const [target, note] = REDIRECTS[oldPath];
    rows.push({ old_path: oldPath, source, status: '301', new_path: target, notes: note });
  } else if (PAGES.has(`${oldPath}/`)) {
    rows.push({ old_path: oldPath, source, status: '301', new_path: `${oldPath}/`, notes: 'Same page; the new address ends in a slash' });
  } else if (GONE[oldPath]) {
    rows.push({ old_path: oldPath, source, status: '410', new_path: '', notes: GONE[oldPath] });
  } else {
    console.error(`redirects: no decision for ${oldPath}. Add it to KEPT, REDIRECTS, PAGES, or GONE.`);
    process.exit(1);
  }
}

const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
const csvOut = [header, ...rows.map((r) => [r.old_path, r.source, r.status, r.new_path, r.notes].map(esc).join(','))].join('\n') + '\n';
fs.writeFileSync(CSV_PATH, csvOut);

// Build Vercel headers + redirects (single-hop, matching both with and without trailing slash)
const secHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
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
        value: "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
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
