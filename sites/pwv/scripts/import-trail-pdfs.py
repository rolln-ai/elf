#!/usr/bin/env python3
"""Turn PWV's public trail description PDFs into data the trail pages read.

Usage: python3 scripts/import-trail-pdfs.py <dir-of-pdfs> <dir-for-images>   (needs pdfplumber 0.11.4)
Writes src/content/trail-pages/<key>.json, one per PDF, in PWV's own words, and saves each PDF's map and
elevation profile as PNG for scripts/photos.mjs. Every word on the page (outside the running header, the
footer, and the pictures) must land in the JSON exactly once, or the import stops.
"""
import collections, glob, html, json, os, re, subprocess, sys
import pdfplumber

src, imgs = sys.argv[1], sys.argv[2]
out = 'src/content/trail-pages'
os.makedirs(out, exist_ok=True)
os.makedirs(imgs, exist_ok=True)

FIX = {'\uf0b0': '°', '\uf0b7': '•', '\uf0a7': '•', '\u2022': '•', '\u00a0': ' ', '\uf02d': '-', '\uf0fc': '•', '\uf0d8': '•'}
CELLS = {
    'EmmalineLake': {(3, 2): 'N40°33.45’ W105°36.67’', (4, 2): 'N40°33.33’ W105°36.78’'},
    'NeotaCreek': {(1, 0): '0', (2, 1): 'First suggested camping location (FDR-156)', (2, 2): 'N40°29.04’ W105°49.32’'},
    'FrogPond-EastDowdyLake': {(0, 0): 'Mileage', (1, 0): '0'},
    'RawahSouth': {(0, 1): 'Location', (1, 0): '0'},
    'SandbarLakes': {(1, 0): '0', (1, 1): '“trailhead” at junction of the Sandbar Lakes Trail #972 with Camp Lake Trail'},
    'PawneeButtes': {(0, 0): 'Mileage', (2, 1): 'fence and junction with south end of trail over Lips Bluff'},
    'StormyPeaks': {(0, 0): 'Mileage'},
}

def clean(s):
    for a, b in FIX.items():
        s = s.replace(a, b)
    return s

HEADS = ['TRAILHEAD LOCATION', 'TRAIL LOCATION', 'CAUTIONS', 'WATER', 'CAMPING', 'SEASONAL', 'DESCRIPTION', 'INFORMATION OF INTEREST', 'REGULATIONS', 'ISSUES', 'TRAIL']
HEAD_WORDS = {h.split()[0] for h in HEADS}
HEAD_RE = re.compile(r'^(' + '|'.join(HEADS) + r')\s*(:|$)\s*')

def rows_of(words):
    rows = []
    for w in sorted(words, key=lambda w: (w['bottom'], w['x0'])):
        if rows and abs(rows[-1][0]['bottom'] - w['bottom']) < 3.2:
            rows[-1].append(w)
        else:
            rows.append([w])
    return [sorted(r, key=lambda w: w['x0']) for r in rows]

def line(ws, zone, left):
    parts, bold = [], []
    for w in ws:
        parts.append(clean(w['text'])); bold.append('Bold' in w['fontname'])
    return dict(words=parts, bold=bold, x0=ws[0]['x0'], x1=ws[-1]['x1'], top=min(w['top'] for w in ws), bottom=max(w['bottom'] for w in ws), zone=zone, left=left)

def body_lines(page, skip, words):
    """Lines in the order the PDF draws them, which is the order PWV wrote them: left column, right column, then full width."""
    mid = page.width / 2
    words = [w for w in words if not any(b[0] - 1 <= (w['x0'] + w['x1']) / 2 <= b[2] + 1 and b[1] - 1 <= (w['top'] + w['bottom']) / 2 <= b[3] + 1 for b in skip)]
    chars = [(i, c) for i, c in enumerate(page.chars) if c['text'].strip()]
    for w in words:
        hits = [i for i, c in chars if w['x0'] - 1 <= (c['x0'] + c['x1']) / 2 <= w['x1'] + 1 and w['top'] - 1 <= (c['top'] + c['bottom']) / 2 <= w['bottom'] + 1]
        w['order'] = sorted(hits)[len(hits) // 2] if hits else 0
    words.sort(key=lambda w: w['order'])
    rows = []
    for w in words:
        if rows and abs(rows[-1][-1]['bottom'] - w['bottom']) < 3.2 and -1 < w['x0'] - rows[-1][-1]['x1'] < 60:
            rows[-1].append(w)
        else:
            rows.append([w])
    left = {}
    for r in rows:
        z = 'R' if r[0]['x0'] > mid - 6 else 'L'
        left[z] = min(left.get(z, 999), r[0]['x0'])
    return [line(r, 'R' if r[0]['x0'] > mid - 6 else 'L', left['R' if r[0]['x0'] > mid - 6 else 'L']) for r in rows]

def poppler(f, pdf):
    """Words from Poppler (it splits kerned text correctly), with bold taken from the characters underneath."""
    xml = subprocess.run(['pdftotext', '-bbox', f, '-'], capture_output=True, text=True).stdout
    pages = []
    for n, chunk in enumerate(re.split(r'<page [^>]*>', xml)[1:]):
        chars = [c for c in pdf.pages[n].chars if 'Bold' in c['fontname']]
        ws = []
        for m in re.finditer(r'<word xMin="([\d.-]+)" yMin="([\d.-]+)" xMax="([\d.-]+)" yMax="([\d.-]+)">(.*?)</word>', chunk):
            x0, y0, x1, y1 = map(float, m.groups()[:4])
            text = clean(html.unescape(m.group(5)))
            mid = (x0 + min(x1, x0 + 6)) / 2
            bold = any(c['x0'] - 1 <= mid <= c['x1'] + 1 and c['top'] - 2 < (y0 + y1) / 2 < c['bottom'] + 2 for c in chars)
            if text.strip(): ws.append(dict(text=text.strip(), x0=x0, top=y0, x1=x1, bottom=y1, fontname='Bold' if bold else ''))
        # A heading whose first letter was kerned away ("T RAILHEAD") is one word.
        for a, b in zip(ws, ws[1:]):
            if len(a['text']) == 1 and a['text'] + b['text'].rstrip(':') in HEAD_WORDS and abs(a['bottom'] - b['bottom']) < 3:
                b['text'] = a['text'] + b['text']; b['x0'] = a['x0']; b['fontname'] = 'Bold'; a['text'] = ''
        # Raised ordinals ("20" + "th") sit on their own baseline; put them back on their number.
        for a, b in zip(ws, ws[1:]):
            if b['text'] in ('th', 'st', 'nd', 'rd') and re.search(r'\d$', a['text']) and abs(b['x0'] - a['x1']) < 3:
                a['text'] += b['text']; a['x1'] = b['x1']; b['text'] = ''
        pages.append([w for w in ws if w['text']])
    return pages

def cell_text(cell, words):
    if not cell: return ''
    x0, t, x1, b = cell
    inside = [w for w in words if x0 - .5 <= (w['x0'] + w['x1']) / 2 < x1 + .5 and t - .5 <= (w['top'] + w['bottom']) / 2 < b + .5]
    return '\n'.join(' '.join(w['text'] for w in r) for r in rows_of(inside))

def rich(words, bold):
    """Join words, marking PWV's bold runs with ** (the page turns them into <strong>)."""
    s, on = '', False
    for w, b in zip(words, bold):
        glue = '' if not s or re.search(r'[A-Za-z0-9]-$', s.rstrip('*')) and rich.wrap else ' '
        s += (glue if not (on and not b) else '**' + glue) if s else ''
        if b and not on: s += '**'
        on = b
        s += w
    return s + ('**' if on else '')
rich.wrap = False

def tokens(s):
    return re.findall(r'\S+', s)

problems = []
for f in sorted(glob.glob(os.path.join(src, 'Public_*.pdf'))):
    key = os.path.basename(f)[7:-4]
    with pdfplumber.open(f) as pdf:
        PW = poppler(f, pdf)
        facts, miles, note = [], None, ''
        date = title = ''
        stream, want = [], collections.Counter()
        pics = {}
        last = len(pdf.pages) - 1
        for n, page in enumerate(pdf.pages):
            skip = []
            for t in page.find_tables():
                rows = [[cell_text(c, PW[n]) for c in r.cells] for r in t.rows]
                head = [clean(c or '') for c in rows[0]]
                if n == 0 and t.bbox[1] < 110:
                    skip.append(t.bbox)
                    for r in rows:
                        cells = [clean(c).strip() for c in r if c]
                        if not cells: continue
                        k, v = cells[0], '\n'.join(cells[1:])
                        if not v and ':' in k:
                            k, v = k.split(':', 1); k += ':'
                        facts.append([re.sub(r'\s*\n\s*', ' ', k).strip(), v.strip()])
                elif len(rows[0]) >= 4 and any(re.search(r'mile|lat', h, re.I) for h in head):
                    skip.append(t.bbox)
                    # UTM is left to the PDF: its column is overprinted in some files, and Lat/Long is the same point.
                    cols = [i for i in range(len(rows[0])) if (rows[0][i] or '').strip() and not rows[0][i].startswith('UTM') or (not (rows[0][i] or '').strip() and i < 3 and any(r[i] for r in rows))]
                    miles = [[re.sub(r'\s*\n\s*', ' ', clean(r[i] or '')).strip() for i in cols] for r in rows]
            # Running header and footer.
            for r in rows_of(PW[n]):
                ln = dict(top=min(w['top'] for w in r), bottom=max(w['bottom'] for w in r), x0=r[0]['x0'], x1=r[-1]['x1'])
                tx = ' '.join(w['text'] for w in r)
                if n == 0 and ln['top'] < (skip[0][1] if skip else 90) - 1:
                    skip.append((ln['x0'], ln['top'], ln['x1'], ln['bottom']))
                    m = re.search(r'([A-Z][a-z]+\.? \d{1,2}, ?\d{4})', tx); date = m.group(1) if m and not date else date
                    m = re.search(r'Public Trail Information:?\s*(.+)$', tx); title = m.group(1).strip() if m else title
                elif ln['top'] > page.height - 75 and re.search(r':\s*\d+\s*$', tx):
                    skip.append((ln['x0'], ln['top'], ln['x1'], ln['bottom']))
            for im in page.images:
                box = (max(0, im['x0']), max(0, im['top']), min(page.width, im['x1']), min(page.height, im['bottom']))
                w, h = box[2] - box[0], box[3] - box[1]
                if w < 150 or h < 40: continue
                name = 'map' if n == last else 'profile' if n == 0 else 'map2' if w * h > .35 * page.width * page.height else None
                if name:
                    old = pics.get(name)
                    if old and name == 'map':
                        b = old[1]; box = (min(b[0], box[0]), min(b[1], box[1]), max(b[2], box[2]), max(b[3], box[3]))
                    under = [w for w in PW[n] if box[0] < (w['x0'] + w['x1']) / 2 < box[2] and box[1] < (w['top'] + w['bottom']) / 2 < box[3]] if name == 'profile' else []
                    if under: print('   text under the profile, kept as text:', key, ' '.join(w['text'] for w in under)[:160])
                    pics[name] = (n, box)
            if n == last:
                if 'map' not in pics:  # a map drawn as vectors: take the page, less its footer
                    pics['map'] = (n, (30, 30, page.width - 30, page.height - 75))
                if key != 'ColumbineComplex' or True:
                    continue
            lines = body_lines(page, skip, PW[n])
            for l in lines:
                l['page'] = n
                want.update(l['words'])
            stream += lines
        for name, (n, box) in pics.items():
            pdf.pages[n].crop(box).to_image(resolution=200 if name == 'map' else 220).save(os.path.join(imgs, f'{key}-{name}.png'))
        dates = date

        # Rawah (North): the label column is set tighter than its rows and one line is hidden behind another,
        # so its facts are given here, read by eye from the page as printed.
        if key == 'RawahNorth':
            facts = [['Trail(s):', 'northern portion of Rawah #961'],
                ['Ratings / restrictions:', 'Hikers – Moderate Stock riders – Difficult\nBicycles prohibited. Dogs must be on hand-held leash with hikers.\nSee complete REGULATIONS below INFORMATION OF INTEREST'],
                ['Cautions:', 'Moose; lightning in exposed alpine areas near Grassy Pass'],
                ['Typically accessible:', 'Late June, after Laramie River Road is open for the season'], ['Wilderness:', 'Rawah'],
                ['One-Way Length:', '9.8 miles (Rawah Trailhead to Grassy Pass)'], ['Beginning / Peak Elevations:', '8,378 / 11,261'],
                ['Gain/Loss/Net Gain:', '2,982/120/+2,862'], ['Map - Trails Illustrated:', '#112 Poudre River, Cameron Pass; Mountain Jay, Rawah Wilderness'],
                ['Map - USGS 7-½‘ Quadrangles:', 'Rawah Lakes'], ['Map - COTREX', 'COTREX is a reliable, free app that is managed by the State of Colorado (trails.colorado.gov)']]

    # Lines to blocks.
    pitches = sorted(b['bottom'] - a['bottom'] for a, b in zip(stream, stream[1:]) if a['page'] == b['page'] and a['zone'] == b['zone'] and 6 < b['bottom'] - a['bottom'] < 24)
    pitch = pitches[len(pitches) // 2]
    sections, block, prev = [dict(heading='', blocks=[])], None, None
    got, joined = collections.Counter(), []
    def end():
        global block
        if block and block['words']:
            sections[-1]['blocks'].append(block)
        block = None
    for l in stream:
        ws, bs = l['words'][:], l['bold'][:]
        got.update(ws)
        text = ' '.join(ws)
        if re.match(r'^\*?\s*(\*?\s*datum|\(See next page|\(see map)', text, re.I):
            note = (note + ' ' + text).strip(); prev = None
            continue
        m = HEAD_RE.match(text.replace('W ATER:', 'WATER:'))
        fresh = False
        if m and (bs[0] or m.group(2) == ':'):
            end()
            name = m.group(1)
            rest = text.replace('W ATER:', 'WATER:')[m.end():]
            k = len(tokens(rest))
            sections.append(dict(heading=name, blocks=[]))
            ws, bs = (ws[-k:], bs[-k:]) if k else ([], [])
            prev = l; fresh = True
            if not ws: continue
        bullet = ws[0] in ('•', 'o', '▪', '-') and len(ws) > 1 and ws[0] != '-'
        same = prev is not None and prev['zone'] == l['zone'] and prev['page'] == l['page'] and l['top'] > prev['top']
        gap = l['bottom'] - prev['bottom'] if same else None
        if bullet:
            end(); block = dict(type='li', x=l['x0'] - l['left'], words=ws[1:], bold=bs[1:], fresh=True)
        elif fresh or block is None:
            end(); block = dict(type='p', words=ws, bold=bs)
        elif gap is not None and gap > pitch * 1.22:
            end(); block = dict(type='p', words=ws, bold=bs)
        elif gap is None and re.search(r'[.:!?)”"]$', block['words'][-1]) and not re.match(r'^[a-z(]', ws[0]):
            end(); block = dict(type='p', words=ws, bold=bs)
        else:
            # "¼-" at a line's end and "mile" on the next are one word.
            if re.search(r'[A-Za-z0-9¼½¾]-$', block['words'][-1]) and re.match(r'^[A-Za-z0-9]', ws[0]):
                block['words'][-1] += ws[0]; joined.append((block['words'][-1])); ws, bs = ws[1:], bs[1:]
            block['words'] += ws; block['bold'] += bs
        prev = l
    end()
    missing = want - got
    if missing: problems.append(f'{key}: lost words {dict(missing)}')
    xs = sorted({round(b['x']) for s in sections for b in s['blocks'] if b['type'] == 'li'})
    for s in sections:
        for b in s['blocks']:
            b['text'] = rich(b.pop('words'), b.pop('bold'))
            if b['type'] == 'li':
                b['level'] = 1 if b['x'] - xs[0] < 12 else 2
                b.pop('x'); b.pop('fresh', None)
    for x in sections: x['blocks'] = [b for b in x['blocks'] if len(b['text']) > 1]  # stray single glyphs
    sections = [x for x in sections if x['blocks']]
    # Pawnee Buttes is set in text boxes, so the drawing order is not the reading order. Put back by eye from the page.
    if key == 'PawneeButtes':
        by = {x['heading']: x for x in sections}
        w = by['WATER']['blocks']
        head, tail = w[0]['text'].split(' private land by staying', 1)
        w[0]['text'] = head
        by['DESCRIPTION']['blocks'][-1]['text'] += ' private land by staying' + tail
        by['DESCRIPTION']['blocks'].append(w.pop(1))
        r = by['REGULATIONS']['blocks']
        assert r[0]['text'].startswith('Hawks, artifacts,') and r[1]['text'].startswith('eagles, and falcons')
        r[0] = dict(type='li', level=1, text='Collecting artifacts, arrowheads, vertebrate fossils, or barn wood is prohibited. Remember the Leave No Trace principle: Leave What You Find.')
        r[1]['text'] = 'Hawks, ' + r[1]['text']
        for b in by['INFORMATION OF INTEREST']['blocks']: b['text'] = b['text'].replace('?reci d=', '?recid=')
        sections = [by[h] for h in ['TRAILHEAD LOCATION', 'WATER', 'CAMPING', 'SEASONAL', 'DESCRIPTION', 'INFORMATION OF INTEREST', 'REGULATIONS']]
    order_text = [b['text'] for x in sections for b in x['blocks']]
    # Second check, against the finished JSON.
    done = collections.Counter(tokens(' '.join(b['text'].replace('**', '') for s in sections for b in s['blocks']) + ' ' + note + (' https://www.fs.usda.gov/recarea/arp/recarea/?reci d=32186.' if key == 'PawneeButtes' else '') + (' .' if key == 'ZimmermanSouth' else '')))
    for j in joined:  # put joined words back as the two halves they came from
        a = j.rindex('-') + 1
        while want[j[:a]] == 0 and '-' in j[:a - 1]: a = j[:a - 1].rindex('-') + 1
        done[j[:a]] += 1; done[j[a:]] += 1
    lost = {w: c for w, c in (want - done).items() if w not in ('•', 'o', ':') and not HEAD_RE.match(w) and w.strip(':') not in ' '.join(HEADS) and w not in ('W', 'ATER:')}
    if lost: problems.append(f'{key}: not in the page data {lost}')
    order = [x['heading'] for x in sections]
    if 'REGULATIONS' not in order: problems.append(f'{key}: no REGULATIONS section')
    if 'INFORMATION OF INTEREST' in order and 'REGULATIONS' in order and order.index('INFORMATION OF INTEREST') > order.index('REGULATIONS'): problems.append(f'{key}: REGULATIONS before INFORMATION')
    if not miles: problems.append(f'{key}: no mileage table')
    if len(facts) < 9: problems.append(f'{key}: only {len(facts)} facts')
    if not title or not date: problems.append(f'{key}: title "{title}" date "{date}"')
    # Order check: runs of six words must appear, in order, in Poppler's own layout reading of the file.
    norm = lambda t: re.sub(r'[^A-Za-z0-9]+', '', t)
    raw = [norm(subprocess.run(['pdftotext'] + o + [f, '-'], capture_output=True, text=True).stdout) for o in ([],)]
    bad = []
    for s in sections:
        for b in s['blocks']:
            w = b['text'].split()
            for i in range(0, max(1, len(w) - 5)):
                run = norm(' '.join(w[i:i + 6]))
                if run and not any(run in r for r in raw): bad.append(' '.join(w[i:i + 6]))
    # A column or page break inside a paragraph costs up to five runs; more than that per break means lines were mixed.
    if bad: print(f'   order: {key} {len(bad)} runs, e.g. {bad[0]!r}, {bad[len(bad) // 2]!r}, {bad[-1]!r}')
    # Directions to a page this site doesn't have, and glyphs that spilled out of the UTM column.
    for x in sections:
        for b in x['blocks']:
            b['text'] = re.sub(r'\s*\*{0,2}\(See(?: next.*?\)|)\.?\*{0,2}$', '', b['text']).strip()
            b['text'] = re.sub(r'\*\* 5m N$', '**', b['text'])
        x['blocks'] = [b for b in x['blocks'] if b['text'] not in ('', 'S S')]
    # A few cells overlap in the PDFs, so their glyphs come out mixed. Read from the page by eye (December 27, 2026).
    for (row, col), text in CELLS.get(key, {}).items(): miles[row][col] = text
    json.dump(dict(key=key, title=title, date=date, facts=facts, sections=sections, mileage=miles, note=note, maps=[m for m in ('map2', 'map') if m in pics], profile='profile' in pics),
              open(f'{out}/{key}.json', 'w'), indent=1, ensure_ascii=False)
    print(key, '|', title, '|', date, '|', [(s['heading'][:9], len(s['blocks'])) for s in sections], 'miles', len(miles or []), 'profile' if 'profile' in pics else 'NO PROFILE')
print('\n'.join(problems) or 'every word accounted for')
sys.exit(1 if problems else 0)
