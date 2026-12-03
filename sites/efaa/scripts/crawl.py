#!/usr/bin/env python3
"""Snapshot of https://www.efaa.org/ for the rebuild (run once, Dec 3, 2026).

Writes docs/crawl/:
  sitemaps.json        every <loc> in the six Yoast sitemaps, per sitemap
  posts.json, pages.json, media.json, categories.json, tags.json,
  announcement.json    the WordPress REST API collections (public, unauthenticated)
  html/<slug>.html     the rendered HTML of every page and post URL (for nav,
                       footer, embeds, forms and scripts the REST body leaves out)

robots.txt asks for Crawl-delay: 10. The REST collections are a handful of
requests; the HTML pass waits DELAY seconds between requests.

Run from sites/efaa/:  python3 scripts/crawl.py [--html]
"""
import json
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'crawl')
ORIGIN = 'https://www.efaa.org'
UA = 'Mozilla/5.0 (compatible; elf-day-crawl/1.0; one-time site inventory)'
DELAY = float(os.environ.get('DELAY', '3'))


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode('utf-8', 'replace'), dict(r.headers)


def dump(name, data):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)


def collection(kind, extra=''):
    items, page = [], 1
    while True:
        body, h = get(f'{ORIGIN}/wp-json/wp/v2/{kind}?per_page=100&page={page}{extra}')
        batch = json.loads(body)
        items += batch
        total = int({k.lower(): v for k, v in h.items()}.get('x-wp-totalpages') or 1)
        if page >= total:
            break
        page += 1
        time.sleep(1)
    return items


def main():
    os.makedirs(os.path.join(OUT, 'html'), exist_ok=True)
    smaps = {}
    idx, _ = get(f'{ORIGIN}/sitemap_index.xml')
    for sm in re.findall(r'<loc>([^<]+)</loc>', idx):
        body, _ = get(sm)
        smaps[sm] = re.findall(r'<loc>([^<]+)</loc>', body)
    dump('sitemaps.json', smaps)
    for kind in ['posts', 'pages', 'media', 'categories', 'tags', 'announcement']:
        dump(f'{kind}.json', collection(kind))
        print(kind, 'ok')
    if '--html' in sys.argv:
        urls = sorted({u for v in smaps.values() for u in v if not u.endswith('.xml')})
        for u in urls:
            slug = u.replace(ORIGIN, '').strip('/').replace('/', '__') or 'home'
            f = os.path.join(OUT, 'html', slug + '.html')
            if os.path.exists(f):
                continue
            try:
                body, _ = get(u)
                open(f, 'w', encoding='utf-8').write(body)
            except Exception as e:  # noqa: BLE001
                print('FAIL', u, e)
            time.sleep(DELAY)
        print('html', len(urls))


main()
