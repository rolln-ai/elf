#!/usr/bin/env python3
"""Builds docs/url-map.csv and docs/old-urls.txt from the crawl snapshot in docs/crawl/.

The snapshot was taken from https://www.westsidecares.org/ on Dec 2, 2026
(sitemaps, WordPress REST API, every page's HTML, and probes of WordPress's
archive, feed, attachment and query-string URLs). See docs/inventory.md.

Every old path gets exactly one row:
  kept  the same path serves the page on the rebuild
  301   one permanent redirect to the most relevant specific page
  410   gone, with the reason in notes

Run from sites/westsidecares/:  python3 scripts/build-url-map.py
Then run `pnpm redirects` to regenerate vercel.json, and commit all three.
"""
import csv
import json
import os
import re
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CRAWL = os.path.join(ROOT, 'docs', 'crawl')
ORIGIN = 'https://www.westsidecares.org'


def load(name):
    with open(os.path.join(CRAWL, name), encoding='utf-8') as f:
        return json.load(f)


def path_of(url):
    p = url.replace(ORIGIN, '').replace('https://westsidecares.org', '')
    return p or '/'


pages = load('pages.json')
posts = load('posts.json')
media = load('media.json')
cats = load('categories.json')
usage = load('upload-usage.json')
linked_pdfs = [l.strip() for l in open(os.path.join(CRAWL, 'linked-pdfs.txt')) if l.strip()]

rows = []  # (old_path, status, new_path, source, notes)
seen = set()


def add(old, status, new, source, notes=''):
    if old in seen:
        return
    seen.add(old)
    rows.append((old, status, new if status != '410' else '', source, notes))


# ---------------------------------------------------------------- pages
# Every WordPress page keeps its path on the rebuild.
page_path = {}
for p in pages:
    pp = path_of(p['link'])
    page_path[p['id']] = pp
    add(pp, 'kept', pp, 'sitemap', 'Page: ' + re.sub('&#0?38;', '&', p['title']))

# ---------------------------------------------------------------- posts
# Posts move to /news/<slug>/. Posts already under /news/ keep their path.
# Four "Home Page" widget posts were fragments of the old home page, not
# articles; they go to the page that now carries that information.
WIDGETS = {
    95: ('/about/service-area-hours/', 'Old home-page widget "Location" (the 2013 move to 2808 W. Colorado Ave.). The address and map are on Service Area and Hours.'),
    346: ('/about/service-area-hours/', 'Old home-page widget "Hours of Operation". Current hours are on Service Area and Hours.'),
    595: ('/about/news-videos/#videos', 'Old home-page widget with the 2014 "Who We Are" Vimeo video. The video is listed with the others on Newsletters & Videos.'),
    1195: ('/about/service-area-hours/#closures', 'Old home-page widget "2019 Scheduled Closures". Current closures are on Service Area and Hours.'),
}
post_path = {}
for p in posts:
    old = path_of(p['link'])
    if p['id'] in WIDGETS:
        new, note = WIDGETS[p['id']]
        post_path[p['id']] = new
        add(old, '301', new, 'sitemap', note)
        continue
    new = '/news/%s/' % p['slug']
    post_path[p['id']] = new
    if old == new:
        add(old, 'kept', new, 'sitemap', 'News post: ' + p['title'])
    else:
        add(old, '301', new, 'sitemap', 'Post moved under /news/: ' + p['title'])

# ---------------------------------------------------------------- categories
CAT_TARGET = {
    'news': ('/news/', 'News category archive. Every post is on the News page.'),
    'events': ('/about/events/', 'Events category archive (old event announcements). Current and past events are on the Events page; the old announcements are in News.'),
    'home-page': ('/news/', '"Home Page" category archive of posts once shown on the home page. Every post is on the News page.'),
    'uncategorized': ('/news/', 'Uncategorized post archive. Every post is on the News page.'),
}
for c in cats:
    new, note = CAT_TARGET[c['slug']]
    add('/category/%s/' % c['slug'], '301', new, 'sitemap', note)
    add('/category/%s/feed/' % c['slug'], '301', '/feed/', 'probe', 'Category RSS feed. The rebuild has one RSS feed for News.')
# category pagination found in the crawl
for old, new in [('/category/news/page/2/', '/news/'), ('/category/news/page/3/', '/news/'),
                 ('/category/events/page/2/', '/about/events/'),
                 ('/category/home-page/page/2/', '/news/'), ('/category/home-page/page/3/', '/news/'),
                 ('/category/uncategorized/page/2/', '/news/')]:
    add(old, '301', new, 'crawl', 'Paginated category archive.')
# WordPress also answered the category slugs without /category/ (the post
# permalink base). /news/ is the rebuild's News page.
add('/news/', 'kept', '/news/', 'probe', 'Was the News category archive (200 on the live site). Now the News page.')
add('/events/', '301', '/about/events/', 'probe', 'Category-base archive for Events (200 on the live site).')
add('/home-page/', '301', '/news/', 'probe', 'Category-base archive for "Home Page" posts (200 on the live site).')
add('/uncategorized/', '301', '/news/', 'probe', 'Category-base archive for Uncategorized posts (200 on the live site).')

# ---------------------------------------------------------------- date, author, paged archives
years = {}
for p in posts:
    d = datetime.fromisoformat(p['date'])
    years.setdefault(d.year, set()).add((d.month, d.day))
for y in sorted(years):
    add('/%d/' % y, '301', '/news/#y%d' % y, 'probe', 'Yearly post archive. News is grouped by year.')
    for (mo, da) in sorted(years[y]):
        add('/%d/%02d/' % (y, mo), '301', '/news/#y%d' % y, 'crawl', 'Monthly post archive (linked from the old sidebar).')
        add('/%d/%02d/%02d/' % (y, mo, da), '301', '/news/#y%d' % y, 'probe', 'Daily post archive.')
add('/2019/page/2/', '301', '/news/#y2019', 'probe', 'Paginated yearly archive.')
for a in ('kmilligan', 'dmitguard'):
    add('/author/%s/' % a, '301', '/about/membership-leadership/#staff', 'crawl', 'Author archive for a staff member. Staff are listed on Membership & Leadership.')
add('/author/kmilligan/page/2/', '301', '/about/membership-leadership/#staff', 'probe', 'Paginated author archive.')
add('/author/kmilligan/page/3/', '301', '/about/membership-leadership/#staff', 'probe', 'Paginated author archive.')
add('/page/2/', '301', '/news/', 'probe', 'Paginated post listing (200 on the live site).')
add('/page/3/', '301', '/news/', 'probe', 'Paginated post listing (200 on the live site).')

# ---------------------------------------------------------------- feeds
add('/feed/', 'kept', '/feed/', 'probe', 'RSS feed. The rebuild serves an RSS feed of News at the same path.')
add('/feed/atom/', '301', '/feed/', 'probe', 'Atom feed. The rebuild serves RSS only.')
add('/feed/rss/', '301', '/feed/', 'probe', 'Already a 301 to /feed/ on the live site.')
add('/comments/feed/', '410', '', 'probe', 'WordPress comments feed. The site had no comments (the REST API lists none) and the rebuild has none.')
for p in pages:
    pp = page_path[p['id']]
    if pp != '/':
        add(pp + 'feed/', '301', pp, 'probe', 'WordPress comments feed for this page (no comments existed).')
for p in posts:
    old = path_of(p['link'])
    add(old + 'feed/', '301', post_path[p['id']], 'probe', 'WordPress comments feed for this post (no comments existed).')

# ---------------------------------------------------------------- sitemaps
add('/sitemap.xml', '301', '/sitemap-index.xml', 'probe', 'Was a 301 to /wp-sitemap.xml.')
add('/wp-sitemap.xml', '301', '/sitemap-index.xml', 'robots', 'WordPress sitemap index.')
for s in ('wp-sitemap-posts-post-1.xml', 'wp-sitemap-posts-page-1.xml', 'wp-sitemap-taxonomies-category-1.xml'):
    add('/' + s, '301', '/sitemap-index.xml', 'sitemap', 'WordPress child sitemap.')

# ---------------------------------------------------------------- legacy redirects the live site already answers
for old, new, note in [
    ('/give-help-get-help/get-help/', '/get-help/', 'Legacy path, already a 301 on the live site. Still linked from the old footer ("Our Services") and home page.'),
    ('/give-help-get-help/give-help/', '/give-help/', 'Legacy path, already a 301 on the live site. Still linked from the old home page "Give Help" button.'),
    ('/give-help-get-help/volunteer/', '/volunteer/', 'Legacy path, already a 301 on the live site. Still linked from the old footer.'),
    ('/give-help-get-help/all-about-westside-cares/service-area/', '/about/service-area-hours/', 'Legacy path, already a 301 on the live site. Still linked from the old About page.'),
    ('/about/service-area/', '/about/service-area-hours/', 'Legacy path, already a 301 on the live site.'),
    ('/lojr', '/about/service-area-hours/', 'Short link (Pretty Links plugin), a 307 to /about/service-area/ on the live site. Linked from Rent & Utilities.'),
    ('/news/westside-cares-welcomes-new-ceo/', '/news/westside-cares-welcomes-new-ceo-kristy-milligan/', 'Old slug, already a 301 on the live site.'),
    ('/donate', '/donate/', 'The old header DONATE button links here without a trailing slash.'),
    ('/index.php', '/', 'Already a 301 to / on the live site.'),
    ('/home/', '/', 'Already a 301 to / on the live site.'),
]:
    add(old, '301', new, 'crawl', note)

# Mixed-case section URLs (WordPress slugs were case-insensitive; the live
# site answered /GET-HELP/ with 200). Vercel matches paths case-sensitively.
for sec in ('get-help', 'give-help', 'donate', 'volunteer', 'about'):
    for v in (sec.upper(), sec.title()):
        if v != sec:
            add('/%s/' % v, '301', '/%s/' % sec, 'case', 'Mixed-case variant the live site answered with 200.')

# ---------------------------------------------------------------- query-string URLs
for p in pages:
    pp = page_path[p['id']]
    if pp == '/':
        # Vercel passes the query string through to redirect targets, so a
        # rule here would loop (/?p=2375 -> /?p=2375). "/" with any query
        # already serves the home page.
        add('/?page_id=%d' % p['id'], 'kept', '/', 'shortlink', 'WordPress page ID URL of the home page. No rule: "/" with this query serves the home page.')
        add('/?p=%d' % p['id'], 'kept', '/', 'shortlink', 'WordPress shortlink of the home page. No rule: "/" with this query serves the home page.')
        continue
    add('/?page_id=%d' % p['id'], '301', pp, 'shortlink', 'WordPress page ID URL.')
    add('/?p=%d' % p['id'], '301', pp, 'shortlink', 'WordPress shortlink (rel=shortlink on the page).')
for p in posts:
    add('/?p=%d' % p['id'], '301', post_path[p['id']], 'shortlink', 'WordPress shortlink (rel=shortlink on the post).')
for c in cats:
    add('/?cat=%d' % c['id'], '301', CAT_TARGET[c['slug']][0], 'probe', 'WordPress category ID URL.')

# ---------------------------------------------------------------- PDFs and other files
live_pdf = set(linked_pdfs) - set(load('broken-links.json')['pdfs'])
for p in sorted(live_pdf):
    add(p, 'kept', p, 'pdf', 'Linked from a page. Re-hosted at the same path.')


def doc_target(name, parent_path=None):
    n = name.lower()
    rules = [
        (r'newsletter', '/about/news-videos/#newsletters'),
        (r'annualreport|annual-report|990|pic-copy|-pic\.|pdc|tax-return|financial|westside21', '/about/annual-reports-990s/'),
        (r'fosa|arnold|eventlogos', '/about/events/saint-arnold/'),
        (r'helping-hands|resource-guide|dhcosflyer|tanf', '/get-help/referrals/'),
        (r'rackcard', '/get-help/'),
        (r'car-donation|ira-can-help|vehicle', '/donate/financial/'),
        (r'closings|closures', '/about/service-area-hours/#closures'),
        (r'membership-report', '/about/membership-leadership/'),
        (r'red-hand|volunteer', '/volunteer/'),
        (r'backpackchallenge', '/news/westside-cares-and-partners-to-launch-cosbackpack-challenge/'),
        (r'cc-sponsorship|cleanup|clean-up', '/about/events/'),
        (r'auricgallery|neighbors-', '/about/events/'),
        (r'ppb-nov', '/news/westside-cares-highlighted-in-the-pikes-peak-bulletin/'),
        (r'faithcommunities', '/about/membership-leadership/'),
        (r'wsc13|betti|smelker|stokes|pikes-peak-gives', '/about/news-videos/#videos'),
    ]
    for rx, t in rules:
        if re.search(rx, n):
            return t
    return parent_path


# Media-library PDFs, videos and audio that no page links to any more: one
# 301 each to the page that now holds that kind of document.
for m in media:
    src = path_of(m['source_url'])
    if m['mime_type'] == 'application/pdf' and src in live_pdf:
        continue
    if m['mime_type'].startswith(('application/', 'video/', 'audio/')):
        t = doc_target(os.path.basename(src))
        if t:
            add(src, '301', t, 'media', 'File in the media library that no page links to. Not re-hosted; redirects to the page for this kind of document.')
        else:
            add(src, '410', '', 'media', 'Orphaned file in the media library, not linked from any page.')

# ---------------------------------------------------------------- attachment pages
# WordPress published a page for every media item (343, all 200 on the live
# site). Each goes to the page where the file is used, else the re-hosted
# PDF, else the page for that kind of document; image pages for images no
# page uses are 410.
def crawl_to_path(name):
    if name == '_home':
        return '/'
    return '/' + name.replace('__', '/') + '/'


def new_path_for_crawled(name):
    p = crawl_to_path(name)
    for row in rows:
        if row[0] == p:
            return row[2] if row[1] in ('kept', '301') else None
    return None


IMAGE_HINTS = [
    (r'^(?:nurses-wsc|fountainvalley|generic$)', '/get-help/health/'),
    (r'website-header-food|sacredheart$|stand?rews|westsidecommunitycenter|benefits-in-action|foodtrucks', '/get-help/food/'),
    (r'^nurse$', '/get-help/health/'),
    (r'gethelp-food|wcc-pantry', '/get-help/food/'),
    (r'cogives|give-logo|emptystocking|esf20|indygives|bonfire', '/donate/financial/'),
    (r'^wsc-(?:icon|logo)', '/about/'),
    (r'bethany-baptist', '/about/history/'),
    (r'wsc-front-team|wsc-teampic', '/about/membership-leadership/#staff'),
    (r'wsc-frontbldg|wsc-logo|wsc-icon|cropped-wsc', '/about/'),
    (r'shopwscgear|colorado-gives-day', '/donate/financial/'),
    (r'esf-ppa', '/donate/financial/'),
    (r'wsc-footprint', '/about/service-area-hours/'),
    (r'lisa-and-robert', '/news/we-say-goodbye-we-say-hello/'),
]
for m in media:
    old = path_of(m['link'])
    src = path_of(m['source_url'])
    if '?attachment_id=' in old:
        continue
    stem = re.sub(r'^/wp-content/uploads/', '', re.sub(r'(-\d+x\d+)?(\.\w+)$', '', src))
    target, why = None, ''
    if m['mime_type'] == 'application/pdf' and src in live_pdf:
        target, why = src, 'the re-hosted PDF'
    if not target:
        used = usage.get(stem) or usage.get(re.sub(r'-scaled$', '', stem))
        # Header and footer images appear on every page; they belong to no
        # one page, so the filename hints below decide. Images shown only on
        # the home page can't redirect there (the home page is never a
        # redirect target), so they fall through too.
        if used and (len(used) >= 20 or used == ['_home']):
            used = None
        if used:
            # prefer a real page over posts/archives
            cand = sorted(used, key=lambda n: (n.startswith(('category', 'news', 'uncategorized', 'events', 'home-page')), n))
            for c in cand:
                t = new_path_for_crawled(c)
                if t:
                    target, why = t, 'the page that shows this file'
                    break
    if not target and m['post']:
        par = page_path.get(m['post']) or post_path.get(m['post'])
        if par and par != '/':
            target, why = par, 'the page this file was attached to'
    if not target and m['mime_type'].startswith('image/'):
        base = os.path.basename(stem).lower()
        for rx, t in IMAGE_HINTS:
            if re.search(rx, base):
                target, why = t, 'the page that uses this kind of image'
                break
    if not target:
        t = doc_target(os.path.basename(src))
        if t:
            target, why = t, 'the page for this kind of document'
    if target:
        add(old, '301', target, 'attachment', 'Media attachment page (%s). Redirects to %s.' % (m['mime_type'], why))
    elif re.match(r'^\d+[a-c]?$', os.path.basename(stem).lower()):
        add(old, '410', '', 'attachment', 'Media attachment page for one of the October 2026 neighbor portraits (%s). The portraits now appear on the home page, which is never a redirect target.' % os.path.basename(src))
    else:
        add(old, '410', '', 'attachment', 'Media attachment page for an image no page uses (%s).' % os.path.basename(src))
    if target:
        add('/?attachment_id=%d' % m['id'], '301', target, 'shortlink', 'WordPress attachment ID URL.')
    else:
        # No redirect rule: "/" with an unknown query string serves the home page.
        add('/?attachment_id=%d' % m['id'], 'kept', '/', 'shortlink', 'WordPress attachment ID URL for an image with no page of its own (its attachment page is 410). With no rule it serves the home page, where the portraits appear.')

# ---------------------------------------------------------------- write
rows.sort(key=lambda r: (r[0].startswith('/?'), r[0]))
with open(os.path.join(ROOT, 'docs', 'url-map.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow(['old_path', 'status', 'new_path', 'source', 'notes'])
    w.writerows(rows)
with open(os.path.join(ROOT, 'docs', 'old-urls.txt'), 'w', encoding='utf-8') as f:
    f.write('# Every public path found on https://www.westsidecares.org/ (crawl of Dec 2, 2026).\n')
    f.write('# One per line. Status and target for each are in docs/url-map.csv.\n')
    for r in rows:
        f.write(r[0] + '\n')
from collections import Counter
c = Counter(r[1] for r in rows)
print('%d paths: %s' % (len(rows), dict(c)))
