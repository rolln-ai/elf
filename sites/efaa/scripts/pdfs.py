#!/usr/bin/env python3
"""CUTOVER STEP. Until the domain moves, PDFs stay on www.efaa.org and the
URL map sends each old PDF path there (one 301). Before cutting over, run this
to copy them into public/wp-content/uploads/, then re-run
`python3 scripts/build-url-map.py && pnpm redirects` so they become "kept".

Copies every PDF that EFAA's pages and posts link to (docs/crawl/pdf-list.txt,
121 files, about 129 MB on Dec 3, 2026) into public/wp-content/uploads/ at the
same path, so old links keep working after the domain moves off WordPress.
Files that already 404 on www.efaa.org are listed and skipped (the URL map
redirects them). Run from sites/efaa/:  python3 scripts/pdfs.py
"""
import os
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = 'Mozilla/5.0 (compatible; elf-day-crawl/1.0; one-time site inventory)'
missing = []
for url in open(os.path.join(ROOT, 'docs/crawl/pdf-list.txt')).read().split():
    rel = url.split('www.efaa.org', 1)[1]
    dest = os.path.join(ROOT, os.environ.get('PDF_DIR', 'public'), rel.lstrip('/'))
    if os.path.exists(dest):
        continue
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=120) as r:
            open(dest, 'wb').write(r.read())
    except Exception as e:  # noqa: BLE001
        missing.append(f'{rel} {e}')
    time.sleep(1)
open(os.path.join(ROOT, 'docs/crawl/pdf-missing.txt'), 'w').write('\n'.join(missing) + '\n')
print('missing:', len(missing))
