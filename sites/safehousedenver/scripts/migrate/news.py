#!/usr/bin/env python3
"""Migrate the 11 Squarespace news posts into src/content/news/*.md.

Reads docs/crawl/raw/news__*.json (Squarespace ?format=json), keeps each
post's own words, date, author and slug (so /news/<slug> keeps working), and
downloads its images into src/assets/news/. Run once; edit posts in the CMS
after that.

  python3 scripts/migrate/news.py
"""
import json, re, html, urllib.request, datetime
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / 'docs/crawl/raw'
OUT = ROOT / 'src/content/news'
IMG = ROOT / 'src/assets/news'
OUT.mkdir(parents=True, exist_ok=True)
IMG.mkdir(parents=True, exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'

def get(url, dest):
    if dest.exists():
        return
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    dest.write_bytes(urllib.request.urlopen(req, timeout=60).read())

def inline(n):
    out = []
    for c in n.children:
        if isinstance(c, NavigableString):
            out.append(re.sub(r'\s+', ' ', str(c)))
        elif c.name in ('strong', 'b'):
            t = inline(c).strip()
            out.append(f'**{t}** ' if t else '')
        elif c.name in ('em', 'i'):
            t = inline(c).strip()
            out.append(f'*{t}* ' if t else '')
        elif c.name == 'a':
            href = c.get('href', '')
            if href.startswith('https://safehouse-denver.org') or href.startswith('https://www.safehouse-denver.org'):
                href = re.sub(r'^https://(www\.)?safehouse-denver\.org', '', href) or '/'
            out.append(f'[{inline(c).strip()}]({href})')
        elif c.name == 'br':
            out.append('  \n')
        else:
            out.append(inline(c))
    s = ''.join(out)
    s = re.sub(r'\*\* ([,.;:!?)])', r'**\1', s)
    return s

def body_md(body_html, slug):
    soup = BeautifulSoup(body_html, 'html.parser')
    blocks, images, n = [], [], 0
    for el in soup.find_all(['p', 'h1', 'h2', 'h3', 'h4', 'ul', 'ol', 'blockquote', 'img']):
        if el.find_parent(['ul', 'ol', 'blockquote']) and el.name not in ('ul', 'ol'):
            continue
        if el.name in ('ul', 'ol') and el.find_parent(['ul', 'ol']):
            continue
        if el.name == 'img':
            src = el.get('data-src') or el.get('src')
            if not src or src in [i[0] for i in images]:
                continue
            n += 1
            ext = Path(src.split('?')[0]).suffix.lower() or '.jpg'
            name = f'{slug}-{n}{ext}'
            get(src + '?format=1500w', IMG / name)
            images.append((src, name))
            cap = el.find_parent('figure')
            cap = cap.find('figcaption') if cap else None
            alt = el.get('alt') or ''
            blocks.append(f'![{alt}](../../assets/news/{name})' + (f'\n\n*{cap.get_text(" ", strip=True)}*' if cap and cap.get_text(strip=True) else ''))
            continue
        if el.name in ('h1', 'h2', 'h3', 'h4'):
            lvl = {'h1': 2, 'h2': 2, 'h3': 3, 'h4': 4}[el.name]
            t = inline(el).strip()
            if t:
                blocks.append('#' * lvl + ' ' + t)
        elif el.name in ('ul', 'ol'):
            items = []
            for i, li in enumerate(el.find_all('li', recursive=False)):
                mark = '-' if el.name == 'ul' else f'{i + 1}.'
                items.append(f'{mark} ' + inline(li).strip())
            blocks.append('\n'.join(items))
        elif el.name == 'blockquote':
            blocks.append('> ' + inline(el).strip())
        else:
            t = inline(el).strip()
            if t:
                blocks.append(t)
    md = '\n\n'.join(blocks)
    md = md.replace('‍', '').replace('\xa0', ' ')
    return re.sub(r'\n{3,}', '\n\n', md).strip() + '\n'

def y(s):
    return json.dumps(s, ensure_ascii=False)

for f in sorted(RAW.glob('news__*.json')):
    it = json.load(open(f))['item']
    slug = it['urlId'].split('/')[-1]
    date = datetime.datetime.fromtimestamp(it['publishOn'] / 1000, datetime.timezone(datetime.timedelta(hours=-7))).date().isoformat()
    excerpt = BeautifulSoup(it.get('excerpt') or '', 'html.parser').get_text(' ', strip=True)
    cover = None
    if it.get('assetUrl'):
        ext = Path(it['assetUrl'].split('?')[0]).suffix.lower() or '.jpg'
        cover = f'{slug}-cover{ext}'
        get(it['assetUrl'] + '?format=1500w', IMG / cover)
    author = (it.get('author') or {}).get('displayName', '')
    fm = ['---', f'title: {y(html.unescape(it["title"]))}', f'date: {date}', f'author: {y(author)}', f'summary: {y(excerpt)}']
    if cover:
        fm += [f'image: ../../assets/news/{cover}', 'imageAlt: ""']
    fm += [f'legacyUrl: {y("https://www.safehouse-denver.org" + it["fullUrl"])}', '---', '']
    (OUT / f'{slug}.md').write_text('\n'.join(fm) + '\n' + body_md(it['body'], slug))
    print(date, slug)
