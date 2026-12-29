"""Download the animal portraits and the largest scene photos into docs/photo-pool/ (gitignored), one at a time."""
import json,re,time,urllib.request,urllib.parse,pathlib
R=pathlib.Path(__file__).resolve().parents[1]/'docs';C=R/'crawl';P=R/'photo-pool'
(P/'animals').mkdir(parents=True,exist_ok=True);(P/'scenes').mkdir(exist_ok=True)
def get(u,d):
    if d.exists(): return
    time.sleep(.4)
    try:
        q=urllib.parse.quote(u,safe=':/%')
        d.write_bytes(urllib.request.urlopen(urllib.request.Request(q,headers={'User-Agent':'Mozilla/5.0 (compatible; site-review)'}),timeout=60).read())
    except Exception as e: print('FAIL',u,e)
an=re.findall(r'\]\((https://carouselofhappiness.org/wp-content/uploads/[^)]+)\)',(C/'pages--animals.md').read_text())
for u in an: get(u,P/'animals'/re.sub(r'[^\w.-]+','_',u.split('/')[-1]))
m=json.load(open(C/'_media.json'))
an=set(an);n=0
m=[x for x in m if x['mime'] in('image/jpeg','image/png','image/webp') and x['url'] not in an and (x['w'] or 0)>=1400 and (x['h'] or 0)>=900]
print(len(m))
for x in m:
    name=re.sub(r'[^\w.-]+','_',x['url'].split('/')[-1])
    get(x['url'],P/'scenes'/(str(x['id'])+'_'+name))
