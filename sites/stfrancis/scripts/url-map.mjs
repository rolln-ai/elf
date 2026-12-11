// Fills docs/url-map.csv: every old address is `kept` (same path here), `301`
// to one specific page, or `410` with a reason. Nothing is sent to the home
// page as a catch-all. Run: node scripts/url-map.mjs, then node scripts/redirects.mjs
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';

// old page -> why it stays at the same address
const kept = {
  '/': 'home page',
  '/need-help/': 'Get help: the first visit, intake, hours, and services',
  '/programs-services/': 'programs index',
  '/programs-services/day-services/': 'Day Center Services',
  '/programs-services/outreach/': 'Outreach',
  '/programs-services/employment-services/': 'Employment Services',
  '/programs-services/housing/': 'Housing',
  '/programs-services/supplemental-storage/': 'Off-Site Storage',
  '/programs-services/urban-education/': 'kept at its address but left out of the menu: its booking site (sfcdenverurbaned.org) did not answer on Dec 11, 2026, so the page points to info@sfcdenver.org instead (HANDOFF, open questions)',
  '/who-we-are/': 'Who we are',
  '/who-we-are/history/': 'History',
  '/who-we-are/staff/': 'Staff',
  '/who-we-are/staff/job-openings/': 'Job openings, from the CMS',
  '/who-we-are/contact/': 'Contact',
  '/who-we-are/news-publications/': 'News and publications, with the newsletter form',
  '/st-francis-center-core-values/': 'Core values',
  '/donate/': 'Donate, with the online form one tap away',
  '/donate/financial/': 'Financial donations',
  '/donate/in-kind/': 'In-kind donations, with the needs lists from the CMS',
  '/donate/special-events/': 'Special events; the Oct 16, 2026 gala is no longer shown as upcoming',
  '/volunteer/': 'Volunteer',
  '/volunteer-handbook/': 'Volunteer Handbook (links to the PDF)',
  '/volunteer-safety-protocol/': 'Volunteer Safety Protocol, kept as a dated 2022 page (HANDOFF, open questions)',
  '/events/': 'Tours and events, from the CMS',
  '/events/sfc-tour/': 'Day Center tours',
  '/events/thank-you/': 'thank-you page for tour registration',
  '/sfc-events/sfc-tour-9am/': '9 am tour page',
  '/sfc-events/sfc-tour-2pm/': '2 pm tour page',
  '/2025-impact-report/': '2025 Impact Report, as text',
  '/safe-outdoor-space/': 'kept as a dated 2021 page, linked from News and publications only',
  '/construction-updates/': 'kept as a dated 2021 page, linked from News and publications only',
  '/help-resident-move-in-at-saint-francis-warren-residences/': 'kept as a dated 2021 page, linked from News and publications only',
  '/for-further-education-and-advocacy/': 'Education and advocacy links',
  '/initiative-300/': 'kept as a dated 2019 statement, linked from News and publications only; keep or retire is the organization\'s call (HANDOFF, open questions)',
};

// old page -> [new page, why]
const moved = {
  '/2017path/': ['/donate/special-events/', 'the 2017 PATH Lunch is over; Special events describes the annual lunch and gala'],
  '/2019gala/': ['/donate/special-events/', 'the 2019 gala is over; Special events describes the annual lunch and gala'],
  '/2020-path-lunch/': ['/donate/special-events/', 'the 2020 PATH Lunch is over; Special events describes the annual lunch and gala'],
  '/2020-gala-save-date/': ['/donate/special-events/', 'the page body is empty and the 2020 gala is over'],
  '/who-we-are/news-publications/covid-19-update/': ['/who-we-are/news-publications/', 'COVID-19 update from 2020 and 2021; current news is on News and publications'],
  '/october-cv-19-update-page/': ['/who-we-are/news-publications/', 'COVID-19 update from October 2020'],
  '/november-covid-19-update/': ['/who-we-are/news-publications/', 'COVID-19 update from November 2020'],
  '/december-cv-19-update/': ['/who-we-are/news-publications/', 'COVID-19 update from December 2020'],
  '/march-cv-19-update/': ['/who-we-are/news-publications/', 'COVID-19 update from March 2021'],
  '/advo/': ['/for-further-education-and-advocacy/', 'an older copy of the advocacy links page (it still names the previous mayor)'],
  '/events/locations/': ['/events/', 'empty events-plugin page; Tours and events lists every date with its place'],
  '/sfc-events/': ['/events/', 'events-plugin archive; Tours and events lists every date'],
  '/mec-form/sfc-tour-reservation-form/': ['/events/sfc-tour/', 'events-plugin form page; Day Center tours holds the dates and registration links'],
  '/mec-category/tours/': ['/events/sfc-tour/', 'events-plugin category page; Day Center tours holds the dates'],
  '/who-we-are/staff/job-openings/job-opening-outreach-deparment/': ['/who-we-are/staff/job-openings/', 'old posting; current openings are on Job openings'],
  '/who-we-are/staff/job-openings/job-opening-social-services/': ['/who-we-are/staff/job-openings/', 'old posting; current openings are on Job openings'],
  '/who-we-are/staff/job-openings/position-basic-services-staff-winter-call/': ['/who-we-are/staff/job-openings/', 'old posting (wages of $15 to $17 an hour); current openings are on Job openings'],
  '/who-we-are/staff/job-openings/job-opening-basic-service-full-time/': ['/who-we-are/staff/job-openings/', 'old posting; current openings are on Job openings'],
  '/who-we-are/staff/job-openings/director-volunteers-community-engagement/': ['/who-we-are/staff/job-openings/', 'old posting (applications closed March 1, 2020; the role is filled); current openings are on Job openings'],
  '/wp-content/uploads/2026/10/2025-SFC-990-Public-Copy.pdf': ['https://www.sfcdenver.org/wp-content/uploads/2026/10/2025-SFC-990-Public-Copy.pdf', 'the PDF is not in the crawl, so the demo points to the live file; at cutover copy it to public/wp-content/uploads/ and delete this row (HANDOFF, before cutover)'],
  '/wp-content/uploads/2018/06/hmis_privacy_en.pdf': ['https://www.sfcdenver.org/wp-content/uploads/2018/06/hmis_privacy_en.pdf', 'the PDF is not in the crawl, so the demo points to the live file; at cutover copy it to public/wp-content/uploads/ and delete this row (HANDOFF, before cutover)'],
};
const gone = {
  '/1854-2/': 'an untitled page that held only a 2021 gala flyer image',
};

const rows = urlMap();
// Old addresses the sitemaps leave out but the old pages link to.
const extra = [
  ...['img_9225', 'img_9228', 'img_9237', 'img_9243', 'img_9248', 'img_9348', 'img_9374'].map((s) => [`/${s}/`, '/donate/special-events/', 'WordPress attachment page for a single photo, with no text; sent to Special events, whose banner photo (IMG_9056) is from the same numbered series']),
  ['/who-we-are/job-openings/', '/who-we-are/staff/job-openings/', 'the Current job openings link on the old Staff page pointed here'],
];
for (const [old, target, why] of extra) {
  if (!rows.some((r) => r.old === old)) rows.push({ old, status: '', target: '', source: 'crawl:_links.txt', notes: '' });
  moved[old] = [target, why];
}
const unknown = [];
for (const r of rows) {
  const p = r.old;
  // Keep the old page's title from the crawl beside the reason.
  const title = r.notes.match(/title: [^;)]*/)?.[0].trim();
  const set = (status, target, why) => { r.status = status; r.target = target; r.notes = title ? `${why} (${title})` : why; };
  if (kept[p]) { set('kept', p, `same address: ${kept[p]}`); continue; }
  if (moved[p]) { set('301', moved[p][0], `moved: ${moved[p][1]}`); continue; }
  if (gone[p]) { set('410', '', `gone: ${gone[p]}`); continue; }
  unknown.push(p);
}
if (unknown.length) { console.error('url-map: no rule for\n  ' + unknown.join('\n  ')); process.exit(1); }
const q = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
fs.writeFileSync('docs/url-map.csv', 'old_path,status,new_path,source,notes\n' + rows.map((r) => [r.old, r.status, r.target, r.source, r.notes].map(q).join(',')).join('\n') + '\n');
const n = (s) => rows.filter((r) => r.status === s).length;
console.log(`url-map: ${rows.length} rows: ${n('kept')} kept, ${n('301')} redirected, ${n('410')} gone`);
