"""Download candidate photos (originals) one at a time into docs/photo-pool/ (gitignored)."""
import json,re,time,urllib.request,pathlib
R=pathlib.Path(__file__).resolve().parents[1]/'docs'; P=R/'photo-pool'; P.mkdir(exist_ok=True)
m=json.load(open(R/'crawl'/'_media.json'))
keep=re.compile(r'/(681A\d|DSC|2024_Dia-de-los-muertos|112624-Holidays|March-1972|Kids\.jpg|Pueblo_BannerPhotos|Pueblo-from-Above|2024_Gala_All-Staff|CORKY-LIBRARY|IMG_\d|48A\d|CLS\d|Photos\.00|Holidaysencomunidad|SDLR-Gala-2025_(4|15|21|29|43|48)\.|Copy-of-DSC|\d{6,}_\d+_\d+_[no]\.jpg|HELP-Vaccine|Michael-Sawaya)',re.I)
skip=re.compile(r'Headshot|headshots|HS_|logo|banner|Adobe|qtq80|Screenshot|-e17\d{8}',re.I)
UA={'User-Agent':'Mozilla/5.0 (Macintosh) site-review'}
sel=[x for x in m if x['mime']=='image/jpeg' and keep.search(x['url']) and not skip.search(x['url'])]
print(len(sel))
idx=[]
for x in sel:
    fn=f"{x['id']}-"+x['url'].rsplit('/',1)[1].replace(' ','_')
    f=P/fn
    if not f.exists():
        time.sleep(.5)
        try:
            with urllib.request.urlopen(urllib.request.Request(x['url'].replace(' ','%20'),headers=UA),timeout=60) as r: f.write_bytes(r.read())
        except Exception as e: print('ERR',x['url'],e); continue
    idx.append({'file':fn,**x})
json.dump(idx,open(P/'_index.json','w'),indent=1); print('done',len(idx))
