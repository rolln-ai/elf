#!/usr/bin/env node
// Independent destination-pinning check (security review S4):
// Verifies that every donation, application, screening, and newsletter URL in src/content/site.json
// and in the built HTML matches the exact approved Manna service endpoints.
import fs from 'node:fs';
import path from 'node:path';

const PINNED_LINKS = {
  donate: 'https://donorbox.org/manna-soup-kitchen-donation-campaign',
  donateCulinary: 'https://donorbox.org/manna-culinary-kitchen-donation',
  wishlist: 'https://www.amazon.com/hz/wishlist/ls/3CTU08L8HQD31',
  wishlistBusiness: 'https://www.amazon.com/hz/wishlist/ls/2C2ED5Z2NSRFG/ref=hz_ls_biz_ex',
  gardenWorkday: 'https://app.vomo.org/opportunity/manna-garden-weekly-workday',
  gardenThursday: 'https://app.vomo.org/opportunity/thursday-morning-manna-garden-care',
  merch: 'https://www.bonfire.com/store/manna-1/',
};

// Hosts that take money, sign-ups, or orders. Every link to them must be one of the pinned URLs above.
const CONTROLLED_HOSTS = new Set(['donorbox.org', 'www.amazon.com', 'amazon.com', 'app.vomo.org', 'www.bonfire.com', 'bonfire.com']);

const ALLOWED_URLS = new Set(Object.values(PINNED_LINKS));
const failures = [];

const site = JSON.parse(fs.readFileSync(path.resolve('src/content/site.json'), 'utf8'));
for (const [key, expected] of Object.entries(PINNED_LINKS)) {
  const actual = site.links?.[key];
  if (actual !== expected) {
    failures.push(`site.json links.${key}: expected "${expected}", got "${actual}"`);
  }
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else if (ent.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const staticDir = path.resolve('.vercel/output/static');
const htmlFiles = walk(staticDir);
const seen = new Set();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (!raw.startsWith('https://') && !raw.startsWith('http://')) continue;
    let u;
    try {
      u = new URL(raw);
    } catch {
      continue;
    }
    if (CONTROLLED_HOSTS.has(u.hostname.toLowerCase())) {
      seen.add(raw);
      if (!ALLOWED_URLS.has(raw)) {
        failures.push(`${path.relative(staticDir, file)}: unapproved action URL "${raw}"`);
      }
    }
  }
}

for (const [key, expected] of Object.entries(PINNED_LINKS)) {
  if (!seen.has(expected)) {
    failures.push(`Built HTML is missing pinned destination for ${key}: ${expected}`);
  }
}

if (failures.length) {
  console.error('check-destinations FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`check-destinations: PASS (${Object.keys(PINNED_LINKS).length} pinned Manna destinations verified across ${htmlFiles.length} HTML files).`);
