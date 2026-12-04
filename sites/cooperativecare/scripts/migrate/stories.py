"""One-off migration: turn the legacy Joomla news and program pages (recovered
from the Wayback Machine, Dec 4 2026) into src/content/stories/*.md.
Text is PCCC's own, unedited except for whitespace and dropped link-only lines.
Usage: python3 -I scripts/migrate/stories.py <pages.json> <img-dir>"""
import json, re, sys, os, urllib.request, time
pages = {o['file']: o for o in json.load(open(sys.argv[1]))}
imgdir = sys.argv[2]
SRC = {
 'about-us__225-madison-s-mission.html': ('madisons-mission', '/about-us/225-madison-s-mission', '2019-08-19'),
 '258-guardian-angel-rescue-mission.html': ('guardian-angel-rescue-mission', '/258-guardian-angel-rescue-mission', '2019-07-20'),
 'about-us__power-up-kidz-sacks.html': ('power-up-kidz-sacks', '/about-us/power-up-kidz-sacks', '2019-08-19'),
 'about-us__tp-challenge.html': ('toilet-paper-challenge', '/about-us/tp-challenge', '2019-07-20'),
 '286-blueprint-to-end-hunger.html': ('blueprint-to-end-hunger', '/286-blueprint-to-end-hunger', '2019-08-19'),
}
for f in pages:
    m = re.match(r'about-us__news-events__(\d+)-(.+)\.html$', f)
    if m: SRC[f] = (m.group(2).replace('-s-', 's-').strip('-'), f"/about-us/news-events/{m.group(1)}-{m.group(2)}", None)
TITLES = {'power-up-kidz-sacks': 'Power-Up Kidz Sacks', 'toilet-paper-challenge': 'The Toilet Paper Challenge', 'madisons-mission': 'Madison’s Mission'}
IMG_OVERRIDE = {'madisons-mission': '/images/about/madisons-mission/Madison-Collecting-Shoes.jpg',
  'power-up-kidz-sacks': '/images/Power-Up-Kids-Sacks/Kids-receiving-power-up-snacks.jpg',
  'guardian-angel-rescue-mission': '/images/Guardian-Angel/Guardian-Angel.jpg',
  'toilet-paper-challenge': '/images/Volunteers/Toilet-Paper-Drive-2.jpg'}
def fetch(path, out):
    if os.path.exists(out): return True
    for a in range(3):
        try:
            r = urllib.request.urlopen(urllib.request.Request(f'https://web.archive.org/web/2020id_/https://www.cooperativecare.org{path}', headers={'User-Agent': 'Mozilla/5.0 (archival research)'}), timeout=60)
            data = r.read()
            if len(data) > 3000 and data[:2] in (b'\xff\xd8', b'\x89P'):
                open(out, 'wb').write(data); return True
            return False
        except Exception:
            time.sleep(2 * (a + 1))
    return False
os.makedirs('src/content/stories', exist_ok=True); os.makedirs(imgdir, exist_ok=True)
index = []
for f, (slug, old, date) in sorted(SRC.items()):
    o = pages.get(f)
    if not o: continue
    paras = [p for p in o['paras'] if not re.match(r'^(Additional information|More news|For more information on|Read More|Click here)', p, re.I) and len(p) > 25]
    paras = [re.sub(r'\s*Read More\s*$', '', p) for p in paras]
    title = TITLES.get(slug) or o['title'] or slug
    img = IMG_OVERRIDE.get(slug) or next((i for i in o['imgs'] if not re.search(r'logo|header|button|OpenThe', i, re.I)), None)
    imgfile = None
    if img:
        ext = '.png' if img.lower().endswith('.png') else '.jpg'
        if fetch(img, os.path.join(imgdir, slug + ext)): imgfile = slug + ext
    date = (o['date'] or date or '2019-01-01')[:10]
    summary = (paras[0] if paras else title)
    summary = re.split(r'(?<=[.!?])\s', summary)[0][:220]
    fm = ['---', f'title: {json.dumps(title, ensure_ascii=False)}', f'date: {date}', f'summary: {json.dumps(summary, ensure_ascii=False)}']
    if imgfile: fm.append(f'image: ../../assets/photos/stories/{imgfile}')
    fm += [f'oldPath: {old}', '---', '']
    open(f'src/content/stories/{slug}.md', 'w').write('\n'.join(fm) + '\n\n'.join(paras) + '\n')
    index.append((old, slug, bool(imgfile), len(paras)))
for r in index: print(*r)
