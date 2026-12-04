#!/usr/bin/env python3
"""Builds docs/url-map.csv from the live probe (docs/crawl/live-status.json,
scripts/probe-live.py, Dec 3, 2026) and the built site (.vercel/output/static).

Every old path gets exactly one row:
  kept  the new site serves the same path (200)
  301   one permanent redirect to a specific page (or, where www.efaa.org
        already sent it off-site, to that same external target)

Rules, in order:
  1. The new site serves the path            -> kept
  2. An explicit row in OVERRIDES            -> 301 there
  3. Old Spanish pages                       -> 301 to /es/...
  4. Live answered 301                       -> 301 to the live target's new path
  5. /?p=ID, /?page_id=ID shortlinks         -> 301 to that post or page
Paths that were already 404 or 403 on www.efaa.org are listed in
docs/inventory.md ("Already broken") and not mapped, except the ones in
OVERRIDES that have an obvious home.

Run from sites/efaa/ after `pnpm build`:  python3 scripts/build-url-map.py
Then `pnpm redirects` writes vercel.json. Commit all three.
"""
import csv
import json
import os
import re
import sys
from urllib.parse import urlsplit

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CRAWL = os.path.join(ROOT, 'docs', 'crawl')
STATIC = os.path.join(ROOT, '.vercel', 'output', 'static')
sys.path.insert(0, ROOT)

SPANISH = {
    '/inicio/': '/es/',
    '/recibir-ayuda/': '/es/recibir-ayuda/',
    '/recibir-ayuda/asistencia-financiera/': '/es/recibir-ayuda/asistencia-financiera/',
    '/recibir-ayuda/banco-de-comida/': '/es/recibir-ayuda/banco-de-comida/',
    '/recibir-ayuda/citas-horario-de-atencion/': '/es/recibir-ayuda/citas-horario-de-atencion/',
    '/recibir-ayuda/programa-de-ninos/': '/es/recibir-ayuda/programa-de-ninos/',
    '/recibir-ayuda/recursos/': '/es/recibir-ayuda/recursos/',
    '/recibir-ayuda/regalos-y-comida/': '/es/recibir-ayuda/regalos-y-comida/',
    '/recibir-ayuda/vivienda-para-familias/': '/es/recibir-ayuda/vivienda-para-familias/',
    '/donar/': '/es/donar/',
    '/ser-voluntario/': '/es/ser-voluntario/',
    '/horario-y-ubicacion/': '/es/horario-y-ubicacion/',
    '/acerca-de-efaa/': '/es/acerca-de-efaa/',
    '/declaraciones-politicas-de-privacidad/': '/es/declaraciones-politicas-de-privacidad/',
}
# Paths where the live answer is not a good target, or that need a home.
OVERRIDES = {
    # Yoast sitemaps -> the new sitemap index
    '/sitemap_index.xml': ('/sitemap-index.xml', 'Yoast sitemap index'),
    '/post-sitemap.xml': ('/sitemap-index.xml', 'Yoast sitemap'),
    '/page-sitemap.xml': ('/sitemap-index.xml', 'Yoast sitemap'),
    '/te_announcements-sitemap.xml': ('/sitemap-index.xml', 'Yoast sitemap'),
    '/category-sitemap.xml': ('/sitemap-index.xml', 'Yoast sitemap'),
    '/post_tag-sitemap.xml': ('/sitemap-index.xml', 'Yoast sitemap'),
    '/language-sitemap.xml': ('/sitemap-index.xml', 'Yoast sitemap'),
    # live sends these to the home page; the rebuild never redirects to "/" except home aliases
    '/coronavirus/': ('/blog/coronavirus-response/', 'Live 301 to /; the COVID-19 response post is the specific page'),
    # a test page for the Funraise plugin (one shortcode, no copy)
    '/beth-test-funraise-plugin-page/': ('/donate/', 'Funraise plugin test page with no content'),
    # already 404 on www.efaa.org, but linked from EFAA's own pages
    '/wp-content/uploads/2022/01/2022-Saturday-Food-Bank-Flyer-English-Spanish-3.pdf': ('/get-help/food-bank/', 'Already 404 on www.efaa.org; linked from a post about the food bank'),
    # WordPress pages that only ever redirected off-site (Amazon wish list, Funraise peer fundraising)
    '/wishlist/': ('https://www.amazon.com/hz/wishlist/ls/3KFTLE1LP8I41/ref=hz_ls_biz_ex', 'Live 301 off-site (Amazon wish list); kept as the same one-hop redirect'),
    '/fundraise/': ('/donate/', 'Live 301 to efaafundraiser.funraise.org, which now shows Funraise "Campaign ended" (security review, finding 9)'),
    # Adopt a Shelf was a WordPress-only Gravity Form (live 301 to /adopt-shelf/, which 404s)
    '/adopt-shelf-form/': ('/donate/food-goods/', 'Adopt a Shelf (Gravity Forms) has no page on the rebuild; Food & Goods is where EFAA lists food donations (design review 10)'),
    '/get-help/family-housing-2/': ('/get-help/family-housing/', 'Empty duplicate page on WordPress (no content)'),
    '/volunteer/volunteer-opportunities/': ('/volunteer/opportunities/', 'Empty old page on WordPress (no content)'),
    '/recibir-ayuda/programa-de-regalos/': ('/es/recibir-ayuda/regalos-y-comida/', 'Already 404 on www.efaa.org; linked from the Spanish menu; the holiday gifts page is the match'),
}
HOME_ALIASES = {'/', '/inicio/', '/?s='}


def served(p):
    """Does the built site answer 200 at this path?"""
    path = urlsplit(p).path
    if p.startswith('/?') or path == '/':
        return True
    if path in ('/feed/',):
        return True
    f = os.path.join(STATIC, path.lstrip('/'))
    if path.endswith('/'):
        return os.path.exists(os.path.join(f, 'index.html'))
    return os.path.isfile(f)


live = json.load(open(os.path.join(CRAWL, 'live-status.json')))
pages = {p['id']: urlsplit(p['link']).path for p in json.load(open(os.path.join(CRAWL, 'pages.json')))}
posts = {p['id']: urlsplit(p['link']).path for k in ('posts', 'announcement') for p in json.load(open(os.path.join(CRAWL, f'{k}.json')))}


def new_path(p):
    """Where an old path's content lives now (following our own rules once)."""
    if p in OVERRIDES:
        return OVERRIDES[p][0]
    if p in SPANISH:
        return SPANISH[p]
    return p


rows, unresolved, broken = [], [], []
for p, v in sorted(live.items()):
    src = '+'.join(v.get('sources', []))
    st = v['status']
    if p in OVERRIDES:
        rows.append((p, '301', OVERRIDES[p][0], src, OVERRIDES[p][1]))
        continue
    if p in SPANISH:
        rows.append((p, '301', SPANISH[p], src, 'Spanish page, now under /es/'))
        continue
    if st in (403, 404, 0):
        broken.append((p, st, src))
        continue
    if p.startswith('/?'):
        m = re.match(r'^/\?(p|page_id)=(\d+)$', p)
        if m:
            target = (pages if m.group(1) == 'page_id' else posts).get(int(m.group(2)))
            if target in ('/', None):
                rows.append((p, 'kept', '', src, 'Home page shortlink' if target == '/' else 'Query string on the home page'))
            else:
                t = new_path(target)
                rows.append((p, '301', t, src, 'WordPress shortlink'))
        else:
            rows.append((p, 'kept', '', src, 'Search query on the home page (WordPress ?s=); the home page answers 200'))
        continue
    if p.lower().endswith('.pdf') and st == 200 and not served(p):
        rows.append((p, '301', 'https://www.efaa.org' + p, src, 'PDF stays on www.efaa.org until cutover (HANDOFF.md: copy PDFs in with scripts/pdfs.py first)'))
        continue
    if served(p):
        rows.append((p, 'kept', '', src, ''))
        continue
    if st in (301, 302, 307, 308) and v.get('location'):
        loc = v['location']
        u = urlsplit(loc)
        if u.netloc in ('', 'www.efaa.org', 'efaa.org'):
            t = new_path(u.path or '/')
            if t.lower().endswith('.pdf') and not served(t):
                rows.append((p, '301', 'https://www.efaa.org' + t, src, f'Live 301 to {loc}; the PDF stays on www.efaa.org until cutover'))
                continue
            # follow one more live hop if the target itself moved (e.g. /adopt-shelf-form/ -> /adopt-shelf/)
            if not served(t) and t in live and live[t]['status'] in (301, 302) and live[t].get('location'):
                t = new_path(urlsplit(live[t]['location']).path)
            if t == '/' and p not in HOME_ALIASES:
                unresolved.append((p, st, loc))
                continue
            rows.append((p, '301', t, src, f'Live 301 to {loc}'))
        else:
            rows.append((p, '301', loc, src, 'Live 301 off-site; kept as the same one-hop redirect'))
        continue
    # slash-less form of a page we serve
    if not p.endswith('/') and served(p + '/'):
        rows.append((p, '301', p + '/', src, 'Trailing slash'))
        continue
    if p.endswith('/feed/'):
        rows.append((p, '301', '/feed/', src, 'WordPress archive feed; the rebuild has one blog feed'))
        continue
    m = re.match(r'^(/announcement|/blog/language/espanol|/blog/category/[^/]+|/blog/tag/[^/]+)/page/\d+/$', p)
    if m:
        rows.append((p, '301', m.group(1) + '/', src, 'Archive page 2+; the rebuild lists every entry on one page'))
        continue
    unresolved.append((p, st, v.get('location')))

with open(os.path.join(ROOT, 'docs/url-map.csv'), 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['old_path', 'status', 'new_path', 'source', 'notes'])
    w.writerows(rows)
json.dump({'unresolved': unresolved, 'alreadyBroken': broken}, open(os.path.join(CRAWL, 'url-map-leftovers.json'), 'w'), indent=1)
from collections import Counter
print(len(rows), 'rows', Counter(r[1] for r in rows), '| unresolved', len(unresolved), '| already broken', len(broken))
for u in unresolved:
    print('  UNRESOLVED', u)
