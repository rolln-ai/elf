#!/usr/bin/env python3
"""One-time link clean-up of the migrated content (security review, findings
5, 6 and 9; Dec 3, 2026). Kept as the record of every change; the result is
listed in docs/link-fixes.md. Run from sites/efaa/.

  - Mail-security wrappers (Proofpoint URL Defense, Outlook Safe Links) are
    unwrapped to the page they point at.
  - URL shorteners (bit.ly, goo.gl) are expanded to their final target.
  - A staff member's OneDrive path becomes the public site it named.
  - SharePoint sharing links that answer 403 to the public are removed (the
    link text stays) and listed for EFAA.
  - Ended Funraise campaigns (efaacares.funraise.org) point at /donate/.
  - http:// links become https:// when the same URL answers over https.
"""
import os
import re
import subprocess
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CONTENT = os.path.join(ROOT, 'src', 'content')
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
LINK = re.compile(r'\]\((https?://[^)\s]+)\)')

FIXED = {
    'https://efaa1575-my.sharepoint.com/personal/ana_efaa_org/Documents/Microsoft%20Teams%20Chat%20Files/GetAheadColorado.org': 'https://www.getaheadcolorado.org/',
    'https://goo.gl/maps/sZ6aF5vHq79JqSt38': 'https://www.google.com/maps/search/?api=1&query=1001+Arapahoe+Ave,+Boulder,+CO+80302',
    'https://efaacares.funraise.org/': '/donate/',
}
log = []


def curl(args):
    return subprocess.run(['curl', '-s', '-A', UA, '--max-time', '20'] + args, capture_output=True, text=True).stdout.strip()


def unwrap(u):
    if u in FIXED:
        return FIXED[u]
    if 'efaacares.funraise.org' in u or 'efaafundraiser.funraise.org' in u:
        return '/donate/'
    if 'safelinks.protection.outlook.com' in u:
        return urllib.parse.parse_qs(urllib.parse.urlsplit(u).query)['url'][0]
    if 'urldefense.proofpoint.com/v2/url' in u:
        enc = urllib.parse.parse_qs(urllib.parse.urlsplit(u).query)['u'][0]
        return urllib.parse.unquote(enc.replace('-', '%').replace('_', '/'))
    if re.match(r'https?://(bit\.ly|goo\.gl|tinyurl\.com|ow\.ly)/', u):
        loc = curl(['-o', '/dev/null', '-w', '%{redirect_url}', u])
        return loc or None
    if re.search(r'sharepoint\.com/:[a-z]:/', u):
        return None  # 403 to the public: drop the link, keep the text
    return u


https_cache = {}


def upgrade(u):
    if not u.startswith('http://'):
        return u
    s = 'https://' + u[len('http://'):]
    if s not in https_cache:
        code = curl(['-o', '/dev/null', '-L', '-w', '%{http_code}', s])
        https_cache[s] = code.startswith('2') or code.startswith('3')
    return s if https_cache[s] else u


for d, _, files in os.walk(CONTENT):
    for f in files:
        if not f.endswith('.md'):
            continue
        p = os.path.join(d, f)
        text = open(p, encoding='utf-8').read()

        def fix(m):
            old = m.group(1)
            new = unwrap(old)
            if new is not None and new.startswith('http'):
                new = upgrade(new)
            if new != old:
                log.append((os.path.relpath(p, ROOT), old, new or '(link removed, text kept)'))
            return '](' + new + ')' if new else ')__DROP__'

        out = LINK.sub(fix, text)
        # "[text])__DROP__" -> "text"
        out = re.sub(r'\[([^\]]*)\]\)__DROP__', r'\1', out)
        if out != text:
            open(p, 'w', encoding='utf-8').write(out)

with open(os.path.join(ROOT, 'docs', 'link-fixes.md'), 'w', encoding='utf-8') as fh:
    fh.write('# Link fixes in the migrated content (Dec 3, 2026)\n\nMade by `scripts/migrate/fix-links.py` for the security review (findings 5, 6 and 9). '
             'http links that still answer only over http were left as they are.\n\n| File | Old link | New link |\n| --- | --- | --- |\n')
    for fpath, old, new in log:
        fh.write(f'| `{fpath}` | {old[:120]}{"…" if len(old) > 120 else ""} | {new} |\n')
print(len(log), 'links changed')
