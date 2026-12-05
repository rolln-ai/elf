#!/usr/bin/env python3
"""Turn the crawled Squarespace HTML into readable Markdown for content work.

  python3 -I scripts/extract.py   ->  docs/crawl/text/<page>.md
"""
import re, json
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / 'docs/crawl/raw'
OUT = ROOT / 'docs/crawl/text'
OUT.mkdir(exist_ok=True)

def md(el):
    out = []
    def walk(n, pre=''):
        if isinstance(n, NavigableString):
            t = re.sub(r'\s+', ' ', str(n))
            out.append(t)
            return
        name = n.name
        if name in ('script', 'style', 'noscript', 'svg', 'button', 'form'):
            if name == 'form':
                out.append('\n\n[FORM: ' + ' | '.join(i.get('name') or i.get('placeholder') or i.get('aria-label') or '' for i in n.find_all(['input', 'textarea', 'select'])) + ']\n\n')
            return
        if name == 'img':
            src = n.get('data-src') or n.get('src') or ''
            out.append(f"\n![{n.get('alt','')}]({src})\n")
            return
        if name in ('h1', 'h2', 'h3', 'h4'):
            out.append('\n\n' + '#' * int(name[1]) + ' ' + n.get_text(' ', strip=True) + '\n\n')
            return
        if name == 'a':
            t = n.get_text(' ', strip=True)
            out.append(f"[{t}]({n.get('href','')})")
            return
        if name == 'li':
            out.append('\n- ')
        if name in ('strong', 'b'):
            out.append('**')
        for c in n.children:
            walk(c)
        if name in ('strong', 'b'):
            out.append('**')
        if name in ('p', 'div', 'section', 'ul', 'ol', 'blockquote', 'br', 'figure'):
            out.append('\n\n' if name != 'br' else '\n')
        if name == 'iframe':
            out.append(f"\n[IFRAME {n.get('src')}]\n")
    walk(el)
    s = ''.join(out)
    s = re.sub(r'[ \t]+\n', '\n', s)
    s = re.sub(r'\n{3,}', '\n\n', s)
    return s.strip()

for f in sorted(RAW.glob('*.html')):
    soup = BeautifulSoup(f.read_text(errors='replace'), 'html.parser')
    title = soup.title.get_text(strip=True) if soup.title else ''
    desc = soup.find('meta', attrs={'name': 'description'})
    main = soup.find('main') or soup.find(id='page') or soup.body
    for vid in main.select('[data-block-json]'):
        try:
            j = json.loads(vid['data-block-json'])
            if j.get('url') or j.get('html'):
                vid.insert(0, NavigableString(f"\n[EMBED {j.get('url') or ''} {(j.get('html') or '')[:300]}]\n"))
        except Exception:
            pass
    body = md(main)
    (OUT / (f.stem + '.md')).write_text(f"# PAGE {f.stem}\nTitle: {title}\nDescription: {desc['content'] if desc else ''}\n\n{body}\n")
    print(f.stem, len(body))
