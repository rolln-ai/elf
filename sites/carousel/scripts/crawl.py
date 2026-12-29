"""Crawl public carouselofhappiness.org text via its REST API and sitemap, one request at a time.
Output goes to docs/crawl/ (gitignored: it can name children and private people)."""
import json,re,html,time,urllib.request,pathlib,sys,csv
R=pathlib.Path(__file__).resolve().parents[1]/'docs'; C=R/'crawl'; C.mkdir(exist_ok=True)
B='https://carouselofhappiness.org'
SKIP=re.compile(r'/(board/private|staff-calendar|volunteer/volunteer-schedule|operator-resources|front-admin|donor-dashboard.*|login|account|donation-history|auction-payments|payments)/')
UA={'User-Agent':'Mozilla/5.0 (compatible; site-review)'}
def get(u):
    time.sleep(.6)
    with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60) as r: return r.read().decode('utf8','replace'),r.geturl(),r.status,dict(r.headers)
def text(h):
    h=re.sub(r'(?s)<(script|style)[^>]*>.*?</\1>','',h)
    h=re.sub(r'<h([1-6])[^>]*>',lambda m:'\n'+'#'*int(m[1])+' ',h)
    h=re.sub(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>',r'[\2](\1)',h,flags=re.S)
    h=re.sub(r'<img [^>]*?src="([^"]+)"[^>]*>',r'\n![](\1)\n',h)
    h=re.sub(r'<(br|p|div|li|tr|h\d|/h\d)[^>]*>','\n',h)
    return re.sub(r'\n\s*\n+','\n\n',html.unescape(re.sub(r'<[^>]+>','',h))).strip()
sm={}
for s in ['posts-post','posts-page','posts-memberpressgroup','posts-memberpressproduct','posts-product','posts-pp_video_block','posts-tribe_events','taxonomies-category','taxonomies-product_cat','taxonomies-tribe_events_cat','users']:
    t,*_=get(f'{B}/wp-sitemap-{s}-1.xml')
    for u in re.findall('<loc>([^<]+)',t): sm.setdefault(html.unescape(u),s)
json.dump(sm,open(C/'_sitemap.json','w'),indent=1)
for kind in ['pages','posts','product','media']:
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
        path=x['link'].replace(B,'')
        if SKIP.search(path) or (x.get('content') or {}).get('protected'): continue
        (C/f"{kind}--{x['slug'][:80]}.md").write_text(f"# {html.unescape(x['title']['rendered'])}\nURL: {x['link']}\nDate: {x['date']}  Modified: {x['modified']}\n\n"+text((x.get('content') or {}).get('rendered',''))); n+=1
    print(kind,n)
