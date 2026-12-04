#!/usr/bin/env python3
"""Collects every old www.efaa.org path and records what it answers today.

Sources (docs/crawl/, Dec 3, 2026): the six Yoast sitemaps and the index,
the WordPress REST links (pages, posts, history, categories, tags), every
internal link in the crawled HTML of every page (header, footer, mobile
nav, body), the PDFs linked from content, and WordPress extras (feeds,
/blog/page/N/, /?s=, /?p=ID, /?page_id=ID).

Each path is requested once on www.efaa.org without following redirects.
Writes docs/old-urls.txt and docs/crawl/live-status.json. Run from sites/efaa/.
"""
import json
import os
import re
import threading
import time
import urllib.error
import urllib.request
from urllib.parse import urlsplit, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CRAWL = os.path.join(ROOT, 'docs', 'crawl')
ORIGIN = 'https://www.efaa.org'
UA = 'Mozilla/5.0 (compatible; elf-day-crawl/1.0; one-time site inventory)'


def load(n):
    return json.load(open(os.path.join(CRAWL, n)))


def norm(u):
    s = urlsplit(u.replace('&#038;', '&').replace('&amp;', '&'))
    if s.netloc and s.netloc.lower() not in ('www.efaa.org', 'efaa.org'):
        return None
    p = s.path or '/'
    if not p.startswith('/'):
        return None
    if re.search(r'\.(jpe?g|png|gif|webp|svg|css|js|ico|woff2?|ttf|mp4|zip)$', p, re.I):
        return None
    if re.match(r'^/(wp-admin|wp-json|wp-includes|wp-login|xmlrpc|cdn-cgi)', p):
        return None
    if '/wp-content/' in p and not p.lower().endswith('.pdf'):
        return None
    q = s.query
    if q and not re.match(r'^(p|page_id|s)=', q):
        q = ''
    return p + ('?' + q if q else '')


paths = {}  # path -> set(sources)


def add(p, src):
    if p:
        paths.setdefault(p, set()).add(src)


smaps = load('sitemaps.json')
for sm, urls in smaps.items():
    add(norm(sm), 'sitemap')
    for u in urls:
        add(norm(u), 'sitemap')
add('/sitemap_index.xml', 'sitemap')
for kind in ('pages', 'posts', 'announcement'):
    for p in load(f'{kind}.json'):
        add(norm(p['link']), 'rest')
        add(f"/?{'page_id' if kind == 'pages' else 'p'}={p['id']}", 'shortlink')
for kind in ('categories', 'tags'):
    for c in load(f'{kind}.json'):
        add(norm(c['link']), 'rest')
for f in os.listdir(os.path.join(CRAWL, 'html')):
    html = open(os.path.join(CRAWL, 'html', f), encoding='utf-8', errors='replace').read()
    # /wishlist/ and /fundraise/ redirect off-site (Amazon, Funraise); their links are not EFAA's
    if 'www.efaa.org' not in html[:20000]:
        continue
    for h in re.findall(r'href=["\']([^"\'#]+)', html):
        if h.startswith(('mailto:', 'tel:', 'sms:', 'javascript:')):
            continue
        add(norm(h if '//' in h else ORIGIN + h if h.startswith('/') else ''), 'crawl')
for u in open(os.path.join(CRAWL, 'pdf-list.txt')).read().split():
    add(norm(u), 'pdf')
for x in ['/feed/', '/blog/feed/', '/comments/feed/', '/?s=', '/announcement/', '/blog/language/espanol/', '/donate/qr/']:
    add(x, 'probe')
for n in range(2, 12):
    add(f'/blog/page/{n}/', 'probe')
# Internal links inside the migrated content that point at old paths
for d, _, files in os.walk(os.path.join(ROOT, 'src/content')):
    for f in files:
        if f.endswith('.md'):
            for h in re.findall(r'\]\((/[^)\s#]*)', open(os.path.join(d, f)).read()):
                if not h.startswith(('/media/', '/es/')):
                    add(norm(ORIGIN + h), 'content-link')

cache_file = os.path.join(CRAWL, 'live-status.json')
cache = json.load(open(cache_file)) if os.path.exists(cache_file) else {}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


opener = urllib.request.build_opener(NoRedirect)
lock = threading.Lock()
todo = [p for p in sorted(paths) if p not in cache]


def worker():
    while True:
        with lock:
            if not todo:
                return
            p = todo.pop()
        method = 'HEAD' if p.lower().endswith('.pdf') else 'GET'
        req = urllib.request.Request(ORIGIN + p, headers={'User-Agent': UA}, method=method)
        try:
            with opener.open(req, timeout=60) as r:
                res = {'status': r.status, 'location': None}
        except urllib.error.HTTPError as e:
            res = {'status': e.code, 'location': e.headers.get('Location')}
        except Exception as e:  # noqa: BLE001
            res = {'status': 0, 'location': None, 'error': str(e)}
        with lock:
            cache[p] = res
        time.sleep(0.7)


threads = [threading.Thread(target=worker) for _ in range(2)]
[t.start() for t in threads]
[t.join() for t in threads]
json.dump({p: {**cache[p], 'sources': sorted(paths[p])} for p in sorted(paths) if p in cache}, open(cache_file, 'w'), indent=1)
open(os.path.join(ROOT, 'docs/old-urls.txt'), 'w').write('\n'.join(sorted(paths)) + '\n')
from collections import Counter
print(len(paths), 'paths', Counter(v['status'] for v in cache.values()))
