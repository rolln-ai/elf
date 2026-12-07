#!/usr/bin/env python3
"""Write docs/url-map.csv and docs/old-urls.txt from the crawl.

Every URL the live safehouse-denver.org answered (sitemap, nav, links one
level deep, and the Squarespace extras that returned 200 or a redirect) gets
exactly one row: kept (same path is a 200 page here) or 301 (one hop to one
specific page). Paths that were already 404 on the live site are listed in
docs/inventory.md and not mapped.

  python3 scripts/build-url-map.py   (after scripts/crawl.py)
"""
import csv, json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
crawl = json.loads((ROOT / 'docs/crawl/results.json').read_text())
results = crawl['results']
sitemap_paths = set()
import re
raw = ROOT / 'docs/crawl/raw/sitemap.xml'
if raw.exists():
    sitemap_paths = {re.sub(r'^https://www\.safehouse-denver\.org', '', u) or '/' for u in re.findall(r'<loc>([^<]+)</loc>', raw.read_text())}

KEPT_PAGES = {
    '/', '/about', '/careers', '/community-events-and-initiatives', '/contact-us', '/donate', '/eoy-appeal',
    '/im-experiencing-abuse', '/in-kind-donations', '/news', '/resources', '/services',
    '/someone-i-know-is-experiencing-abuse', '/what-is-dv', '/search',
}
MOVED = {
    '/home': ('/', 'Squarespace duplicate of the homepage'),
    '/contact-us-1': ('/contact-us/', 'Squarespace copy of Contact Us ("Contact Us (Copy)")'),
    '/test': ('/in-kind-donations/', 'Test page whose only content was the 2026 holiday wish list link, now on In-Kind Donations'),
    '/about-1': ('/about/', 'Nav folder "About"; live site 302s to /about'),
    '/get-help': ('/im-experiencing-abuse/', 'Nav folder "Get Help"; live site 302s to /im-experiencing-abuse'),
    '/get-involved': ('/donate/', 'Nav folder "Get Involved"; live site 302s to /donate'),
    '/prevention-education': ('/what-is-dv/', 'Nav folder "Prevention & Education"; live site 302s to /what-is-dv'),
    '/services-folder': ('/services/', 'Nav folder "Services"; live site 302s to /services#crisis-line'),
    '/cart': ('/donate/', 'Squarespace shop cart (no shop); giving is the only checkout'),
    '/sitemap.xml': ('/sitemap-index.xml', 'Squarespace sitemap; the new sitemap index'),
    '/news?format=rss': ('/news/rss.xml', 'Squarespace RSS feed for News'),
    '/news?offset=0': ('/news/', 'News pagination (one page here)'),
    '/services/crisis-line.html': ('/services/#crisis-line', 'Old-site link still used in their safety-planning lists (404 on the live site); now goes to the crisis line section'),
}
FILES = {'/robots.txt': 'robots.txt', '/s/HCTC-Two-Pager-StorySpring.docx': 'HCTC explainer, re-hosted on this site', '/s/SAFEHOUSE-DENVER-HOLIDAY-WISHLIST-2026-docx.pdf': 'Holiday wish list 2026, re-hosted on this site'}

rows = []
seen = set()
def add(old, status, new, source, notes):
    if old in seen:
        return
    seen.add(old)
    rows.append({'old_path': old, 'status': status, 'new_path': new, 'source': source, 'notes': notes})

for p in sorted(results, key=lambda x: (x.count('/'), x)):
    r = results[p]
    if r['status'] not in (200, 301, 302):
        continue
    src = 'sitemap' if p in sitemap_paths else 'crawl'
    if p in KEPT_PAGES:
        add(p, 'kept', '/' if p == '/' else p + '/', src, 'Same page, same path (with the trailing slash)')
    elif p.startswith('/news/'):
        add(p, 'kept', p + '/', src, 'News post, migrated with its slug')
    elif p in MOVED:
        add(p, '301', MOVED[p][0], src, MOVED[p][1])
    elif p in FILES:
        add(p, 'kept', p, 'file', FILES[p])
    elif p.startswith('/news?author='):
        add(p, '301', '/news/', 'crawl', 'News filtered by author (one page here)')
    else:
        print('UNMAPPED', p, r)
for p, (new, note) in MOVED.items():
    add(p, '301', new, 'crawl', note)

order = {'kept': 0, '301': 1}
rows.sort(key=lambda r: (order[r['status']], r['old_path']))
with open(ROOT / 'docs/url-map.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=['old_path', 'status', 'new_path', 'source', 'notes'])
    w.writeheader(); w.writerows(rows)
(ROOT / 'docs/old-urls.txt').write_text('\n'.join('https://www.safehouse-denver.org' + r['old_path'] for r in rows) + '\n')
print(len(rows), 'rows', sum(r['status'] == 'kept' for r in rows), 'kept', sum(r['status'] == '301' for r in rows), '301')
