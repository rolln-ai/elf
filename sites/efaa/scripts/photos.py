#!/usr/bin/env python3
"""Downloads EFAA's own people photos at their largest published size.

For each candidate in docs/crawl/media.json it tries the original upload
(WordPress keeps it beside the "-scaled" copy), then the -scaled file. Stock
photos (iStock, Getty, Pexels and other stock names) are never downloaded.

Writes docs/crawl/photos/<id>-<name> (not committed: see .gitignore) and
docs/crawl/photos.json with the source URL and the page that used each one.
The images the site actually uses are copied into src/assets/photos/ by hand
and listed in docs/inventory.md, "Photos".
"""
import json
import os
import re
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CRAWL = os.path.join(ROOT, 'docs', 'crawl')
OUT = os.path.join(CRAWL, 'photos')
UA = 'Mozilla/5.0 (compatible; elf-day-crawl/1.0; one-time site inventory)'
STOCK = re.compile(r'istock|getty|pexels|shutterstock|adobestock|unsplash|affection-children-dad|close-up-photo-of-baby|appetizer-bowl', re.I)
PEOPLE = re.compile(
    r'onek|ACP_EFAA|Coulter|nichols|16005|FHC-Spring|monthly-giving-family|staff-photo|Staff-Retreat-Group|Johanna|Ana-[12]|Ryan-1|Walter|Patty|Robert-cover|Telma|Beth\.jpg|Alma|Kristi-scaled|Deb-photo|Noni|Greta|Maxx|Christina|SCOTT|lizzie|kammi|Rory-Matt|Satya|Mai-and-Evan|Angie|father-and-daughter|Lily-photo|IMG_3356|20230608_173844|PAC-Photo|jules|ryder|Literacy-Program|TerryBenjamin|Cole-photo|ambrosia-cropped|GTC-[126]|IMG_2221|P1044540|Sue_AboutUs|EFAA_2013|fullsizeoutput|colo-recovery|2025-12-13|Micron-check-1|20190710|IMG_3171|computer-class-photo',
    re.I,
)


def fetch(url, dest):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            if r.status != 200 or not r.headers.get('Content-Type', '').startswith('image/'):
                return False
            open(dest, 'wb').write(r.read())
            return True
    except Exception:  # noqa: BLE001
        return False


def main():
    os.makedirs(OUT, exist_ok=True)
    media = json.load(open(os.path.join(CRAWL, 'media.json')))
    pages = {p['id']: p['link'] for k in ('pages', 'posts') for p in json.load(open(os.path.join(CRAWL, f'{k}.json')))}
    out = []
    for m in media:
        u = m['source_url']
        if m.get('media_type') != 'image' or STOCK.search(u) or not PEOPLE.search(u):
            continue
        orig = m.get('media_details', {}).get('original_image')
        tries = ([u.rsplit('/', 1)[0] + '/' + orig] if orig else []) + [u]
        name = f"{m['id']}-{u.rsplit('/', 1)[1]}"
        dest = os.path.join(OUT, name)
        got = next((t for t in tries if os.path.exists(dest) or fetch(t, dest)), None)
        if got:
            out.append({'id': m['id'], 'file': name, 'source': got, 'usedOn': pages.get(m.get('post')), 'alt': m.get('alt_text', ''), 'date': m['date'][:10]})
    json.dump(out, open(os.path.join(CRAWL, 'photos.json'), 'w'), indent=1)
    print(len(out), 'photos')


main()
