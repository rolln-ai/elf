#!/usr/bin/env node
// Classify every row of docs/url-map.csv (no blanket redirects to /) and generate routing.json.
import fs from 'node:fs';
import path from 'node:path';

const CSV_PATH = path.resolve('docs/url-map.csv');
const ROUTING_PATH = path.resolve('routing.json');
const INDEXABLE = process.env.INDEXABLE === '1';

if (INDEXABLE) {
  const origin = (process.env.SITE_URL || '').replace(/\/+$/, '');
  if (origin !== 'https://www.mannasoupkitchen.org') {
    console.error(`redirects: refusing INDEXABLE=1 build unless SITE_URL is https://www.mannasoupkitchen.org (got "${process.env.SITE_URL || ''}").`);
    process.exit(1);
  }
}

// Pages built on the new site. Manna's old Squarespace paths have no trailing slash; the new site
// serves every page with one, so each old page path gets one exact-match 301 to its slashed address.
const PAGES = new Set([
  '/take-out-meals/', '/resource-center/', '/community-expectations/', '/community-kitchen/', '/culinary-program/',
  '/garden/', '/housing/', '/wagees/', '/events/', '/volunteer/', '/donate/', '/resilience-housing-initiatives/',
  '/legacy-giving/', '/our-story/', '/board/', '/manna-staff/', '/our-supporters/', '/careers/', '/contact/', '/thank-you/',
]);

// Paths served as-is (200).
const KEPT = new Set([
  '/', '/resource-center/#food-market', '/s/2025-Manna-Food-Drive-Donation-Needs.pdf',
  // Culinary Program PDFs (Manna's own public flyers, re-hosted at their old paths after a content check)
  '/s/Cul-Website-Version-One-Pager.pdf', '/s/guest-chef-blurb.pdf', '/s/DO-YOU-NEED-A-KITCHEN.pdf', '/s/2026-Events-7eb8.pdf', '/s/culinary-faqs.pdf',
]);

// Old paths whose content now lives at a different page: [target, why].
const REDIRECTS = {
  '/home': ['/', 'Squarespace homepage alias'],
  '/about-us': ['/our-story/', 'Nav folder "About Us"; Our Story is its first page'],
  '/services': ['/resource-center/', 'Nav folder "Services"; the Resource Center is its first page'],
  '/programs': ['/community-kitchen/', 'Nav folder "Programs"; the Community Kitchen is its first page'],
  '/get-involved': ['/volunteer/', 'Nav folder "Get Involved"; Volunteer is its first page'],
  '/our-team': ['/manna-staff/', 'Footer "Our Team" link returned 404 on the live site; the team page is Manna Staff'],
};

// Content that is truly gone: [why].
const GONE = {
  '/cart': 'Squarespace commerce cart; Manna sells nothing on its own site (merchandise is on Bonfire)',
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
