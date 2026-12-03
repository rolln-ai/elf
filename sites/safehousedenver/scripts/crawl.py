#!/usr/bin/env python3
"""Crawl www.safehouse-denver.org (Squarespace) for the URL inventory.

Fetches the sitemap, every page in it, every same-site link found in those
pages (one level deep), and a list of Squarespace extras (feeds, archives,
system pages). Records status and Location without following redirects, and
saves page HTML plus Squarespace's ?format=json view under docs/crawl/raw/.

  python3 -I scripts/crawl.py
"""
import json, re, sys, time, urllib.request, urllib.error, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / 'docs/crawl/raw'
RAW.mkdir(parents=True, exist_ok=True)
BASE = 'https://www.safehouse-denver.org'
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None
opener = urllib.request.build_opener(NoRedirect)

def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    try:
        with opener.open(req, timeout=30) as r:
            return r.status, r.headers.get('Location'), r.headers.get('Content-Type', ''), r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get('Location'), e.headers.get('Content-Type', ''), e.read()
    except Exception as e:
        return 0, None, '', str(e).encode()

def slugify(path):
    s = path.strip('/').replace('/', '__') or 'home-root'
    return re.sub(r'[^A-Za-z0-9_.-]', '_', s)[:150]

sitemap = (RAW / 'sitemap.xml').read_text()
pages = [urllib.parse.urlparse(u).path or '/' for u in re.findall(r'<loc>([^<]+)</loc>', sitemap)]
pages = ['/'] + [p for p in pages if p != '/']

EXTRAS = [
    '/home', '/test', '/contact-us-1', '/about-1', '/get-involved', '/prevention-education', '/services-folder',
    '/get-help', '/eoy-appeal', '/cart', '/search', '/news?format=rss', '/news?offset=0', '/blog', '/events',
    '/volunteer', '/privacy-policy', '/privacy', '/terms', '/sitemap.xml', '/robots.txt', '/donate-1', '/gala',
    '/hope-gala', '/sustainers-of-hope', '/shelter', '/counseling', '/espanol', '/es', '/spanish', '/staff',
    '/board', '/team', '/our-team', '/annual-report', '/volunteer-opportunities', '/legal-advocacy', '/contact',
    '/feed', '/rss', '/index', '/home-1', '/donate-2', '/news-1', '/about-us',
]

results = {}
links = {}

def record(path, save=True):
    if path in results:
        return results[path]
    status, loc, ctype, body = fetch(BASE + path)
    results[path] = {'status': status, 'location': loc, 'type': ctype.split(';')[0]}
    if save and status == 200 and 'html' in ctype:
        (RAW / (slugify(path) + '.html')).write_bytes(body)
        js_status, _, _, js = fetch(BASE + path + ('&' if '?' in path else '?') + 'format=json')
        if js_status == 200:
            (RAW / (slugify(path) + '.json')).write_bytes(js)
        found = set()
        for href in re.findall(rb'href="([^"#]*)(?:#[^"]*)?"', body):
            h = href.decode('utf8', 'replace')
            u = urllib.parse.urlparse(urllib.parse.urljoin(BASE + path, h))
            if u.netloc in ('www.safehouse-denver.org', 'safehouse-denver.org') and u.scheme.startswith('http'):
                p = u.path or '/'
                if u.query:
                    p += '?' + u.query
                found.add(p)
        links[path] = sorted(found)
    elif save and status == 200:
        (RAW / slugify(path)).write_bytes(body)
    time.sleep(0.15)
    return results[path]

for p in pages:
    record(p)
for p in EXTRAS:
    record(p)
# one level deep from every page's links
for src in list(links):
    for p in links[src]:
        if p.startswith('/universal/') or p.startswith('/static/') or p.startswith('/api/'):
            continue
        record(p)
# news pagination and taxonomy found in the news page
for src in list(links):
    for p in links[src]:
        if p.startswith('/news') and p not in results:
            record(p)

(ROOT / 'docs/crawl/results.json').write_text(json.dumps({'results': results, 'links': links}, indent=1, sort_keys=True))
for p, r in sorted(results.items()):
    print(r['status'], p, '->', r['location'] or '', r['type'])
