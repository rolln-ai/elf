// Builds docs/old-urls.txt and docs/url-map.csv from the crawl of the live site
// (.crawl/live-status.csv: every path from the sitemaps, internal links, and
// the Wayback Machine, with its live status on Dec 5, 2026) and the paths the
// new build serves (dist/client). Run after `pnpm astro build`:
//   node scripts/build-url-map.mjs
// Every old path is "kept" (the new site serves it), "301" (one hop to the most
// relevant new page), or "410" (dead files and WordPress internals; never home).
import fs from 'node:fs';

const rows = fs.readFileSync('.crawl/live-status.csv', 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
// Paths not in the crawl: standard WordPress URLs (probed on the demo by the
// manager or expected on any WordPress site) and the ?p= shortlink of every
// crawled page (docs/shortlinks.json, from each page's rel=shortlink).
const EXTRA = ['/hello-world/', '/sample-page/', '/wp-login.php', '/wp-admin/', '/xmlrpc.php', '/wp-json/', '/feed/', '/comments/feed/', '/?s=low+vision'];
const shortlinks = JSON.parse(fs.readFileSync('docs/shortlinks.json', 'utf8'));
for (const p of EXTRA) if (!rows.some((r) => r[0] === p)) rows.push([p, 'not crawled', '']);
for (const id of Object.keys(shortlinks).sort((a, b) => a - b)) rows.push([`/?p=${id}`, 'not crawled', '']);
const built = new Set();
const walk = (d, rel) => { for (const f of fs.readdirSync(d)) { const p = `${d}/${f}`; const r = `${rel}/${f}`; if (fs.statSync(p).isDirectory()) walk(p, r); else built.add(f === 'index.html' ? `${rel}/` : r); } };
walk('dist/client', '');
const serves = (p) => built.has(p) || (p.endsWith('/') ? false : built.has(`${p}/`));
const postSlugs = new Set(fs.readdirSync('src/content/posts').map((f) => f.replace(/\.md$/, '')));
const posts = [...postSlugs];
const blogPages = [...built].filter((p) => /^\/blog\/page\/\d+\/$/.test(p)).length + 1;

const PROGRAMS = '/comprehensive-vision-rehabilitation-program-and-services/';
const SUPPORTERS = '/about/our-supporters/';
const CSC = '/curtis-strong-center-low-vision-specialists/';
// Hand-picked targets, from the old page's title or content where known.
const manual = {
  '/assistive-technology/': [`${PROGRAMS}#assistive-technology`, 'Empty page on the live site; the assistive technology program section'],
  '/about-ensight-skills/': ['/about/', 'Old About section'],
  '/history/': ['/about/', 'Old About section (history)'],
  '/teaching-low-vision-skills/': [PROGRAMS, 'Old programs section'],
  '/low-vision-programs/': [PROGRAMS, 'Old programs page'],
  '/programs.htm': [PROGRAMS, 'Pre-WordPress programs page'],
  '/services.htm': [PROGRAMS, 'Pre-WordPress services page'],
  '/serv01.htm': [PROGRAMS, 'Pre-WordPress service page'],
  '/serv02.htm': [PROGRAMS, 'Pre-WordPress service page'],
  '/serv03.htm': [PROGRAMS, 'Pre-WordPress service page'],
  '/serv04.htm': [PROGRAMS, 'Pre-WordPress service page'],
  '/daily%20living.htm': [`${PROGRAMS}#occupational-therapy`, 'Pre-WordPress daily living skills page'],
  '/support_group.htm': [`${PROGRAMS}#support-and-education`, 'Pre-WordPress support group page'],
  '/follow%20up.htm': [PROGRAMS, 'Pre-WordPress follow-up services page'],
  '/products.htm': [`${PROGRAMS}#assistive-technology`, 'Pre-WordPress products page'],
  '/prod01.htm': [`${PROGRAMS}#assistive-technology`, 'Pre-WordPress product page'],
  '/pr01.htm': [`${PROGRAMS}#assistive-technology`, 'Pre-WordPress product page'],
  '/pr02.htm': [`${PROGRAMS}#assistive-technology`, 'Pre-WordPress product page'],
  '/pr03.htm': [`${PROGRAMS}#assistive-technology`, 'Pre-WordPress product page'],
  '/store/': [`${PROGRAMS}#assistive-technology`, 'Old device store'],
  '/guarantee.htm': [`${PROGRAMS}#assistive-technology`, 'Pre-WordPress product guarantee page'],
  '/index.php/products': [`${PROGRAMS}#assistive-technology`, 'Old device store'],
  '/index.php/products/video-magnifiers': [`${PROGRAMS}#assistive-technology`, 'Old device store page'],
  '/index.php/programs': [PROGRAMS, 'Old programs page'],
  '/index.php/our-staff': ['/about/our-staff/', 'Old staff page'],
  '/about_us.htm': ['/about/', 'Pre-WordPress About page'],
  '/staff.htm': ['/about/our-staff/', 'Pre-WordPress staff page'],
  '/staff_and_bod.htm': ['/about/our-staff/', 'Pre-WordPress staff and board page'],
  '/who_we_serve.htm': ['/get-services/', 'Pre-WordPress who we serve page'],
  '/referals.htm': ['/doctors-refer-patients-to-ensight/', 'Pre-WordPress referrals page'],
  '/referral-doctors/': ['/doctors-refer-patients-to-ensight/', 'Old doctor referral page'],
  '/contact.htm': ['/contact-us/', 'Pre-WordPress contact page'],
  '/how_to_reach_us.htm': ['/contact-us/', 'Pre-WordPress directions page'],
  '/feedback.htm': ['/contact-us/', 'Pre-WordPress feedback page'],
  '/how_to_help.htm': ['/donate/', 'Pre-WordPress how to help page'],
  '/how-you-can-help/': ['/donate/', 'Old how you can help page'],
  '/sponsors.htm': [SUPPORTERS, 'Pre-WordPress sponsors page'],
  '/sponsors/': [SUPPORTERS, 'Old sponsors page'],
  '/supporters.htm': [SUPPORTERS, 'Pre-WordPress supporters page'],
  '/links.htm': ['/low-vision-resources/', 'Pre-WordPress links page'],
  '/web_resources.htm': ['/low-vision-resources/', 'Pre-WordPress web resources page'],
  '/curtis_strong.htm': [CSC, 'Pre-WordPress Curtis Strong Center page'],
  '/the-curtis-strong-center/': [CSC, 'Old Curtis Strong Center page'],
  '/new/the-curtis-strong-center/': [CSC, 'Linked from the live site menu but 404 there'],
  '/news.htm': ['/blog/', 'Pre-WordPress news page'],
  '/news/': ['/blog/', 'Old news page'],
  '/articles.htm': ['/blog/', 'Pre-WordPress articles page'],
  '/blog-2/': ['/blog/', 'Old blog page'],
  '/events/': ['/halloween-eye-ball/', 'Old events page (the Halloween Eye Ball)'],
  '/halloween-eye-ball-2015/': ['/halloween-eye-ball/', 'Old 2015 Eye Ball page'],
  '/pictures/': ['/blog/', 'Old photo page'],
  '/upload-pictures/': ['/blog/', 'Old photo upload page'],
  '/images/Album/album_index.html': ['/blog/', 'Pre-WordPress photo album'],
  '/home/': ['/', 'Old home page'],
  '/index.htm': ['/', 'Pre-WordPress home page'],
  '/index.php': ['/', 'WordPress front controller'],
  '/toc.htm': ['/', 'Pre-WordPress table of contents'],
  '/Conclusion.htm': ['/about/', 'Pre-WordPress page on why Ensight started (a Fort Collins Lions Club project)'],
  '/volunteering-with-ensight/': ['/volunteer-opportunities-with-ensight/', 'Old volunteer page'],
  '/ensight-101/volunteering-with-ensight/': ['/volunteer-opportunities-with-ensight/', 'Old volunteer page'],
  '/patientsandfamilies/': ['/low-vision-education-for-family/', 'Old patients and families page'],
  '/patientsandfamilies/1314-2/': ['/low-vision-education-for-family/', 'Old patients and families subpage'],
  '/new/teaching-low-vision-skills/our-staff/': ['/about/our-staff/', 'Old staff page'],
  '/ensights-2014-2015-annual-report/': ['/ensight-101/ensights-public-financials-990/', 'Old annual report page'],
  '/ensight-101/ensights-public-financials-990/ensightannualrpt2019-2020-ver1-0/': ['/ensight-101/ensights-public-financials-990/', 'Old annual report attachment page'],
  '/history/our-supporters/ncmcf-logo/': [SUPPORTERS, 'Supporter logo attachment page'],
  '/sitemap.xml': ['/sitemap-index.xml', 'Sitemap'],
  '/wp-sitemap.xml': ['/sitemap-index.xml', 'WordPress sitemap'],
  '/?wpsc_action=rss': ['/blog/', 'Old store news feed'],
  '/hello-world/': ['/blog/', 'WordPress sample post'],
  '/sample-page/': ['/about/', 'WordPress sample page'],
  '/feed/': ['/blog/', 'WordPress news feed; the blog lists the same posts'],
  '/comments/feed/': ['/blog/', 'WordPress comments feed; comments are not carried over'],
  '/?s=low+vision': ['/blog/', 'WordPress search (any ?s= query); search is not rebuilt, the blog has categories and tags'],
  '/painting-class/': ['/support-and-education/', 'Photo attachment page (the file is gone); the page that lists adaptive painting classes'],
  '/new/low-vision-education-for-family/types-of-eye-diseases/': ['/low-vision-education-for-family/types-of-eye-diseases/', 'Same page, old /new/ prefix'],
  // Posts that are gone from the live site: the closest topic.
  '/2010/12/29/support-group-facilitator-needed/': ['/volunteer-opportunities-with-ensight/', 'Removed post asking for a volunteer facilitator'],
  '/2011/02/02/do-you-know-how-to-check-to-see-if-you-might-be-suffering-from-macular-degeneration/': ['/category/macular-degeneration/', 'Removed post on checking for macular degeneration'],
  '/2020/11/02/how-to-check-to-see-if-you-might-be-suffering-from-macular-degeneration/': ['/category/macular-degeneration/', 'Removed post on checking for macular degeneration'],
  '/2011/11/15/e-newsletter/': ['/blog/', 'Removed newsletter post'],
  '/2011/12/07/collaboration-efforts-help-to-bring-us-closer-to-our-goal/': ['/blog/', 'Removed fundraising news post'],
  '/2012/06/12/ensights-onsite-low-vision-assessments/': [`${PROGRAMS}#assessments`, 'Removed post on low vision assessments'],
  '/2012/11/20/ensight-and-the-colorado-youth-chorale/': ['/blog/', 'Removed news post'],
  '/2017/06/30/needed-sighted-help-get-demand-apps/': ['/tag/app/', 'Removed post on sighted-help apps'],
  '/needed-sighted-help-get-demand-apps/': ['/tag/app/', 'Removed post on sighted-help apps'],
  '/2017/07/14/coping-vision-loss/': ['/cope-with-vision-loss/', 'Same post, earlier slug'],
  '/2020/09/28/access-low-vision-tips-from-the-blind-life-youtube-channel/': ['/low-vision-education-provides-helpful-tips/', 'Removed post on low vision tips videos'],
  '/2020/10/20/new-assistive-technology-devices-for-people-with-vision-impairments/': ['/category/assistive-technology/', 'Removed post on new assistive technology'],
  '/2020/11/24/ensight-thanks-its-2020-eye-ball-sponsors/': ['/halloween-eye-ball/', 'Removed Eye Ball sponsor thank-you'],
  '/2020/12/01/tools-to-help-you-stay-connected-during-the-coronavirus-pandemic/': ['/category/covid19-safety/', 'Removed pandemic tools post'],
  '/2021/02/05/in-need-of-accessible-covid-information/': ['/category/covid19-safety/', 'Removed accessible COVID information post'],
  '/2021/03/30/starbucks-is-focusing-on-accessibility-for-blind-low-vision-customers-at-all-u-s-stores/': ['/tag/accessible-technologies/', 'Removed post on accessible store technology'],
};
const gone = [
  [/^\/wpa-stats-type\//, 'WordPress analytics plugin taxonomy, not a page'],
  [/^\/wp-content\/plugins\//, 'WordPress plugin file'],
  [/^\/(db85ea67|e636e30c)/, 'Stray WordPress id, never a page'],
  [/^\/ads\.txt$/, 'No ad sellers'],
  [/^\/_derived\//, 'FrontPage editor file'],
  [/^\/index\.php\?wpsc_user_dynamic/, 'WordPress store plugin script'],
  [/^\/wp-login\.php$/, 'WordPress sign-in; this site is not WordPress (its editor is /admin/)'],
  [/^\/wp-admin\//, 'WordPress admin; this site is not WordPress (its editor is /admin/)'],
  [/^\/xmlrpc\.php$/, 'WordPress remote API'],
  [/^\/wp-json\//, 'WordPress REST API'],
  [/^\/\?sccss=/, 'WordPress custom CSS file'],
];

const out = [];
const finalOf = {}; // filled after the first pass, for shortlinks to pages that moved
const findPost = (slug) => {
  if (postSlugs.has(slug)) return `/${slug}/`;
  // Same post, slug changed slightly (for example "iphone-12-pro" and "iphone-pro-12").
  const words = new Set(slug.split('-'));
  let best = null, score = 0;
  for (const p of posts) { const w = p.split('-'); const s = w.filter((x) => words.has(x)).length / Math.max(w.length, words.size); if (s > score) { score = s; best = p; } }
  return score >= 0.6 ? `/${best}/` : null;
};
const resolve = (p, status, loc) => {
  const path = decodeURIComponent(p);
  if (manual[p]) return ['301', ...manual[p]];
  const sl = p.match(/^\/\?p=(\d+)$/);
  if (sl) { const t = shortlinks[sl[1]]; return ['301', serves(t) ? t : (finalOf[t] ?? t), 'WordPress shortlink of this page']; }
  if (/^\/wp-sitemap-/.test(p)) return ['301', '/sitemap-index.xml', 'WordPress sitemap part; the new sitemap index'];
  for (const [re, note] of gone) if (re.test(p)) return ['410', '', note];
  // Live 301s: map the destination.
  if (loc) {
    const dest = loc.replace(/^https?:\/\/(www\.)?ensightskills\.org/, '');
    if (serves(decodeURIComponent(dest))) return ['301', dest, 'Same destination as the live redirect'];
    if (/^\/wp-content\/uploads\//.test(dest) && built.has(decodeURIComponent(dest))) return ['301', dest, 'Attachment page; the live site redirects it to the file'];
    if (/^\/wp-content\//.test(dest)) return null;
  }
  // WordPress date permalinks: /2017/07/14/slug/ and /new/2016/09/05/slug/.
  let m = path.match(/^\/(?:new\/)?\d{4}\/\d{2}\/\d{2}\/([^/]+)\/$/);
  if (m) { const t = findPost(m[1]); if (t) return ['301', t, 'Old date permalink of this post']; }
  m = path.match(/^\/(\d{4})\/(\d{2})\/(?:\d{2}\/)?$/);
  if (m) { if (serves(`/${m[1]}/${m[2]}/`)) return ['301', `/${m[1]}/${m[2]}/`, 'Date archive; posts from that month']; return ['301', '/blog/', 'Date archive with no surviving posts']; }
  m = path.match(/^\/blog\/page\/(\d+)\/$/);
  if (m) return ['301', `/blog/page/${blogPages}/`, `Blog page past the end (the blog has ${blogPages} pages of 10); the oldest posts`];
  m = path.match(/^\/tag\/([^/]+)\/page\/\d+\/$/);
  if (m && serves(`/tag/${m[1]}/`)) return ['301', `/tag/${m[1]}/`, 'Tag archive page past the end'];
  m = path.match(/^\/([^/]+)\/$/);
  if (m) { const t = findPost(m[1]); if (t) return ['301', t, 'Same post at its current address']; }
  if (/^\/wp-content\/uploads\/.+\.(jpe?g|png|gif|webp)$/i.test(path)) return ['410', '', 'Image already missing on the live site'];
  if (/^\/wp-content\/uploads\/.+\.pdf$/i.test(path)) return ['410', '', 'Document already missing on the live site'];
  if (/^\/images\/Products\//.test(path)) return ['301', `${PROGRAMS}#assistive-technology`, 'Pre-WordPress product catalog page'];
  return null;
};

// Attachment pages (sponsor logos and photos) redirected by the live site.
const attachment = (p, loc) => {
  if (/^\/(welcome|halloween-eye-ball)\//.test(p) || /^\/(qps-logo|sponsor-thank-you)/.test(p)) return [SUPPORTERS, 'Sponsor logo attachment page; Ensight’s supporters'];
  if (/^\/curtis-strong-center\//.test(p)) return [CSC, 'Curtis Strong Center attachment page'];
  if (/^\/patientsandfamilies\//.test(p)) return ['/low-vision-education-for-family/', 'Patients and families attachment page'];
  if (/^\/ensight-101\/ensights-public-financials-990\//.test(p)) return ['/ensight-101/ensights-public-financials-990/', 'Financials attachment page'];
  if (/^\/(donate|painting-class)\//.test(p)) return null;
  return null;
};
const tagTargets = {
  'accessible-apps': '/tag/app/', apps: '/tag/app/', 'phone-apps': '/tag/app/',
  'pandemic-tools': '/category/covid19-safety/', 'social-connection': '/tag/social-support/', 'web-platforms': '/tag/accessible-technologies/',
  'accessible-voting': '/find-out-about-accessible-voting-including-large-print-and-braile-ballots-as-well-as-adapted-machines/',
};

const unresolved = [];
for (const [p, status, loc] of rows) {
  const now = status === '301' || status === '302' ? `${status} to ${loc.replace(/^https?:\/\/(www\.)?ensightskills\.org/, '')}` : status;
  const dec = decodeURIComponent(p);
  if (!p.includes('?') && (built.has(dec) || built.has(dec + '/'))) { out.push([p, now, 'kept', dec.endsWith('/') || /\.[a-z0-9]+$/i.test(dec) ? dec : `${dec}/`, '']); continue; }
  let r = resolve(p, status, loc);
  if (!r) { const a = attachment(p, loc); if (a) r = ['301', ...a]; }
  if (!r) { const t = p.match(/^\/tag\/([^/]+)\/$/); if (t && tagTargets[t[1]]) r = ['301', tagTargets[t[1]], 'Tag with no posts on the new site; the closest tag, category, or post']; }
  if (!r && loc) {
    const dest = loc.replace(/^https?:\/\/(www\.)?ensightskills\.org/, '');
    if (/^\/wp-content\/uploads\//.test(dest) && built.has(decodeURIComponent(dest))) r = ['301', dest, 'Attachment page; the live site redirects it to the file'];
  }
  if (!r) { unresolved.push([p, now]); continue; }
  out.push([p, now, ...r]);
  if (r[0] === '301') finalOf[p] = r[1];
}
if (unresolved.length) { console.log('Unresolved:'); for (const u of unresolved) console.log(u.join('  ')); }
const q = (s) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
fs.writeFileSync('docs/url-map.csv', 'old_path,status_now,status,new_path,notes\n' + out.map((r) => r.map(q).join(',')).join('\n') + '\n');
fs.writeFileSync('docs/old-urls.txt', rows.map((r) => r[0]).join('\n') + '\n');
const c = {}; for (const r of out) c[r[2]] = (c[r[2]] || 0) + 1;
console.log(`url-map: ${out.length} rows`, c, `${unresolved.length} unresolved`);
