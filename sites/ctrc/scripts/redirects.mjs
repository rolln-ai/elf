#!/usr/bin/env node
// Classify every row of docs/url-map.csv (no blanket redirects to /) and generate routing.json.
import fs from 'node:fs';
import path from 'node:path';

const CSV_PATH = path.resolve('docs/url-map.csv');
const ROUTING_PATH = path.resolve('routing.json');
const INDEXABLE = process.env.INDEXABLE === '1';

if (INDEXABLE) {
  let host = '';
  try {
    host = new URL(process.env.SITE_URL || '').hostname.toLowerCase();
  } catch {
    host = '';
  }
  if (host !== 'ctrcinc.org' && host !== 'www.ctrcinc.org') {
    console.error(`redirects: refusing INDEXABLE=1 build unless SITE_URL is https://ctrcinc.org (got "${process.env.SITE_URL || ''}").`);
    process.exit(1);
  }
}

const KEPT = new Set([
  '/',
  '/rider/',
  '/services/',
  '/therapeuticriding/',
  '/hippotherapy/',
  '/equine-assisted-mental-health/',
  '/session-schedule/',
  '/faqs/',
  '/become-a-volunteer/',
  '/volunteeropportunities/',
  '/volunteer-faqs/',
  '/becomeasupporter/',
  '/2026-paint-the-pony/',
  '/horsehero/',
  '/legacy-giving/',
  '/wishlist/',
  '/becomeasupporter/horsedonations/',
  '/meettheherd/',
  '/retired-horse-sanctuary/',
  '/stories-from-the-saddle/',
  '/about/',
  '/history-of-ctrc/',
  '/meettheteam/',
  '/careers/',
  '/instructortraining/',
  '/contact/',
  '/policies/',
  '/2026/06/23/2025-child-rider-of-the-year-dakota/',
  '/2026/12/14/sarahs-happy-place/',
  '/2026/12/11/zachary-finds-his-light-again/',
  '/2026/10/21/pat-found-hope-on-horseback-at-ctrc/',
  '/2026/11/13/keldons-path-to-empowerment/',
  '/2025/12/16/how-horses-help-abraham-find-his-voice/',
  '/2025/11/06/breaking-barriers-how-abigail-found-strength-at-ctrc/',
  '/2025/10/22/walk-on-how-craig-found-joy-confidence-and-community-at-ctrc/',
  '/2026/11/12/dots-25-years-volunteering-at-ctrc-we-get-more-than-we-give/',
]);

const REDIRECTS = {
  '/donate': ['/becomeasupporter/', 'Donate shortcut to Ways to Give'],
  '/donate/': ['/becomeasupporter/', 'Donate shortcut to Ways to Give'],
  '/riderregistration/': ['/rider/', 'Merged into Become a Participant'],
  '/participant-application/': ['/rider/', 'Participant intake and JotForm link moved to Become a Participant'],
  '/participant-health-questionnaire/': ['/rider/', 'Participant forms moved to Become a Participant'],
  '/volunterregistration/': ['/become-a-volunteer/', 'Typo URL redirected to Become a Volunteer'],
  '/volunteer-portal/': ['/become-a-volunteer/', 'Volunteer Portal link lives on Become a Volunteer'],
  '/current-volunteer-needs/': ['/become-a-volunteer/', 'Volunteer needs and portal link live on Become a Volunteer'],
  '/volunteer-health-questionnaire/': ['/become-a-volunteer/', 'Volunteer onboarding lives on Become a Volunteer'],
  '/volunteer-salutes-2/': ['/stories-from-the-saddle/', 'Volunteer recognition moved to Stories from the Saddle'],
  '/volunteer-of-the-month/': ['/stories-from-the-saddle/', 'Volunteer highlights moved to Stories from the Saddle'],
  '/category/volunteer-of-the-month/': ['/stories-from-the-saddle/', 'Volunteer archive moved to Stories from the Saddle'],
  '/news-and-blog/': ['/stories-from-the-saddle/', 'News and stories hub'],
  '/newsandevents/': ['/session-schedule/', 'Sessions and upcoming training dates'],
  '/category/news-and-blog/': ['/stories-from-the-saddle/', 'Blog category archive'],
  '/category/uncategorized/': ['/stories-from-the-saddle/', 'General story archive'],
  '/meettheherd-2/': ['/meettheherd/', 'Duplicate herd page'],
  '/rhs/': ['/retired-horse-sanctuary/', 'Retired Horse Sanctuary shorthand URL'],
  '/meettheteam-2/': ['/meettheteam/', 'Duplicate team page'],
  '/planned-giving/': ['/legacy-giving/', 'Planned giving consolidated under Legacy Giving'],
  '/sponsor/': ['/becomeasupporter/', 'Sponsorship options under Ways to Give'],
  '/sponsors/': ['/becomeasupporter/', 'Sponsorship options under Ways to Give'],
  '/medicaid-gap-fund-featuring-the-jim-barber-scholarship-fund/': ['/becomeasupporter/', 'Scholarship giving under Ways to Give'],
  '/donna-gisle-scholarship-fund/': ['/becomeasupporter/', 'Scholarship giving under Ways to Give'],
  '/peter-schmutz-memorial-endowment/': ['/legacy-giving/', 'Endowment giving under Legacy Giving'],
  '/apply-for-head-equine-therapy-riding-instructor/': ['/careers/', 'Consolidated into Careers'],
  '/become-a-riding-instructor-for-the-colorado-therapeutic-riding-center/': ['/careers/', 'Consolidated into Careers'],
  '/working-for-colorado-therapeutic-riding-center/': ['/careers/', 'Consolidated into Careers'],
  '/internships/': ['/volunteeropportunities/', 'Internships covered under Volunteer Opportunities'],
  '/about/media/': ['/about/', 'Media and farm overview under About CTRC'],
  '/in-the-media/': ['/about/', 'Media overview under About CTRC'],
  '/in-the-media-2/': ['/about/', 'Duplicate media page under About CTRC'],
  '/partnerships/': ['/about/', 'Community partnerships under About CTRC'],
  '/links/': ['/about/', 'Helpful resources under About CTRC'],
  '/wpms-html-sitemap/': ['/about/', 'Old HTML sitemap replaced by XML sitemap and site navigation'],
  '/minitroopers/': ['/retired-horse-sanctuary/', 'Mini horse Carmella lives in the Retired Horse Sanctuary'],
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
  const [oldPath, source] = parseCsvLine(line);
  if (!oldPath || seen.has(oldPath)) continue;
  seen.add(oldPath);

  if (KEPT.has(oldPath)) {
    rows.push({ old_path: oldPath, source, status: 'kept', new_path: oldPath, notes: 'Served at original path' });
  } else if (REDIRECTS[oldPath]) {
    const [target, note] = REDIRECTS[oldPath];
    rows.push({ old_path: oldPath, source, status: '301', new_path: target, notes: note });
  } else if (/^\/20\d\d\//.test(oldPath)) {
    rows.push({ old_path: oldPath, source, status: '410', new_path: '', notes: 'Archived dated WordPress blog or volunteer-of-the-month post not carried over' });
  } else if (/^\/wp-content\/uploads\/.*\.pdf$/i.test(oldPath)) {
    rows.push({ old_path: oldPath, source, status: '410', new_path: '', notes: 'Legacy uploaded PDF flyer or form retired from site' });
  } else {
    rows.push({ old_path: oldPath, source, status: '410', new_path: '', notes: 'Past fundraiser, retired event, author archive, or placeholder WordPress page' });
  }
}

// Ensure /donate is mapped too (live homepage Donate Now! button pointed to /donate)
if (!seen.has('/donate')) {
  rows.push({ old_path: '/donate', source: 'home-link', status: '301', new_path: '/becomeasupporter/', notes: 'Donate shortcut to Ways to Give' });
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
    source: '/((?!api/callback).*)',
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
    redirects.push({
      source: `${clean}{/}?`,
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
