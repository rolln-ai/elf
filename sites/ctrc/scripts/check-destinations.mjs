#!/usr/bin/env node
// Independent destination-pinning check (security review S4):
// Verifies that every donation, application, screening, and newsletter URL in src/content/site.json
// and in the built HTML matches the exact approved CTRC service endpoints.
import fs from 'node:fs';
import path from 'node:path';

const PINNED_LINKS = {
  donate: 'https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/donate',
  paintThePonyDonate: 'https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/paintthepony',
  plannedGiving: 'https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/planning-giving-questionnaire',
  volunteerApply: 'https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/createaccount',
  volunteerPortal: 'https://coloradotherapeuticridingcenter.app.neoncrm.com/login',
  backgroundCheck: 'https://app.sterlingvolunteers.com/en',
  participantApply: 'https://form.jotform.com/202873944303961',
  instructorApply: 'https://form.jotform.com/223186601343046',
  newsletter: 'https://visitor.r20.constantcontact.com/d.jsp?llr=ldq9d5cab&p=oi&m=1102669758571&sit=wwdkjlmeb&f=98222e71-0a24-480b-ac0a-1173b8c0e322',
};

const CONTROLLED_HOSTS = new Set([
  'coloradotherapeuticridingcenter.app.neoncrm.com',
  'app.sterlingvolunteers.com',
  'form.jotform.com',
  'visitor.r20.constantcontact.com',
]);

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
console.log(`check-destinations: PASS (${Object.keys(PINNED_LINKS).length} pinned CTRC destinations verified across ${htmlFiles.length} HTML files).`);
