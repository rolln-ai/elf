"""Crawl public serviciosdelaraza.org text via its sitemap and REST API, one request at a time.
Output goes to docs/crawl/ (gitignored: it can name clients and private people)."""
import json,re,html,time,urllib.request,pathlib
R=pathlib.Path(__file__).resolve().parents[1]/'docs'; C=R/'crawl'; C.mkdir(exist_ok=True); (C/'html').mkdir(exist_ok=True)
B='https://serviciosdelaraza.org'
SKIP=re.compile(r'/(wp-admin|wp-login|login|account|my-account|author)/')
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36'}
def get(u):
    time.sleep(.8)
    with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60) as r: return r.read().decode('utf8','replace'),r.geturl(),r.status,dict(r.headers)
def text(h):
    h=re.sub(r'(?s)<(script|style|noscript|svg)[^>]*>.*?</\1>','',h)
    h=re.sub(r'<h([1-6])[^>]*>',lambda m:'\n'+'#'*int(m[1])+' ',h)
    h=re.sub(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>',r'[\2](\1)',h,flags=re.S)
    h=re.sub(r'<img [^>]*?src="([^"]+)"[^>]*?(?:alt="([^"]*)")?[^>]*>',r'\n![\2](\1)\n',h)
    h=re.sub(r'<(br|p|div|li|tr|h\d|/h\d)[^>]*>','\n',h)
    return re.sub(r'\n\s*\n+','\n\n',html.unescape(re.sub(r'<[^>]+>','',h))).strip()
sm={}
for s in ['posts-post','posts-page','posts-aiovg_videos','posts-team','posts-our_partners','posts-tribe_events','taxonomies-category','taxonomies-team_category','taxonomies-tribe_events_cat']:
    try: t,*_=get(f'{B}/wp-sitemap-{s}-1.xml')
    except Exception as e: print(s,e); continue
    for u in re.findall('<loc>([^<]+)',t): sm.setdefault(html.unescape(u),s)
json.dump(sm,open(C/'_sitemap.json','w'),indent=1); print('sitemap',len(sm))
# Pages: fetch rendered HTML (Beaver Builder content is not in the REST body)
status={}
for u,kind in sm.items():
    if kind!='posts-page' or SKIP.search(u): continue
    try: h,fu,st,_=get(u)
    except Exception as e: status[u]=str(e); print('ERR',u,e); continue
    status[u]={'final':fu,'status':st}
    slug=(u.replace(B,'').strip('/') or 'home').replace('/','__')
    (C/'html'/f'{slug}.html').write_text(h)
    m=re.search(r'(?s)<main[^>]*>(.*)</main>',h) or re.search(r'(?s)<body[^>]*>(.*)</body>',h)
    t=re.search(r'<title>(.*?)</title>',h)
    (C/f'page--{slug}.md').write_text(f"# {html.unescape(t[1]) if t else slug}\nURL: {u}\nFinal: {fu}\n\n"+text(m[1] if m else h))
json.dump(status,open(C/'_status.json','w'),indent=1)
for kind in ['posts','team','tribe_events','our_partners','media']:
    out=[];p=1
    while True:
        try: t,_,_,h=get(f'{B}/wp-json/wp/v2/{kind}?per_page=50&page={p}')
        except Exception as e: print(kind,p,e); break
        d=json.loads(t); out+=d
        if p>=int(h.get('X-WP-TotalPages') or h.get('x-wp-totalpages') or 1): break
        p+=1
    if kind=='media':
        rows=[{'id':m['id'],'url':m['source_url'],'alt':m.get('alt_text'),'title':m['title']['rendered'],'mime':m['mime_type'],'w':(m.get('media_details') or {}).get('width'),'h':(m.get('media_details') or {}).get('height'),'post':m.get('post'),'date':m['date']} for m in out if 'source_url' in m]
        json.dump(rows,open(C/'_media.json','w'),indent=1); print('media',len(rows)); continue
    n=0
    for x in out:
        if (x.get('content') or {}).get('protected'): continue
        (C/f"{kind}--{x['slug'][:80]}.md").write_text(f"# {html.unescape(x['title']['rendered'])}\nURL: {x['link']}\nDate: {x['date']}  Modified: {x['modified']}\n\n"+text((x.get('content') or {}).get('rendered',''))); n+=1
    print(kind,n)
