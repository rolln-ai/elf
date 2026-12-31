// Run from the repo root: timeout 120 node sites/riogrande/concepts/opus/screens/shoot.mjs [extra]
import http from 'node:http';import {readFile} from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import {chromium} from 'playwright';
const out=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(out);
const types={'.html':'text/html','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2'};
const srv=http.createServer(async(q,r)=>{try{const p=path.join(root,q.url.split(/[?#]/)[0].replace(/\/$/,'/index.html'));r.writeHead(200,{'content-type':types[path.extname(p)]||'text/plain'});r.end(await readFile(p));}catch{r.writeHead(404);r.end();}});
await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/`;
const b=await chromium.launch({channel:'chrome'});
async function shot(name,w,h,{full=false,dpr=1,at=null,dir=out}={}){
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr,reducedMotion:full?'reduce':'no-preference'});
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  if(full){await p.evaluate(async()=>{for(const i of document.images){i.loading='eager';}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});}
  if(at){await p.evaluate(([s,f])=>{const e=document.querySelector(s);window.scrollTo(0,e.getBoundingClientRect().top+scrollY-innerHeight*f);},at);await p.waitForLoadState('networkidle');await p.waitForTimeout(400);}
  await p.waitForTimeout(150);await p.screenshot({path:path.join(dir,name+'.png'),fullPage:full});await p.close();
}
await shot('desktop-first',1440,900);await shot('desktop-full',1440,900,{full:true});
await shot('mobile-first',390,844,{dpr:2});await shot('mobile-full',390,844,{full:true});await shot('tablet-first',750,900);
await shot('motion-1',1440,900,{at:['.s-field .land',.6]});await shot('motion-2',1440,900,{at:['.s-field .land',.38]});await shot('motion-3',1440,900,{at:['.s-field .land',.14]});
if(process.argv[2]){const d={dir:process.argv[2]};for(const [w,h] of [[1280,720],[1024,768],[768,1024],[320,700]])await shot('x-'+w,w,h,d);await shot('x-750-full',750,900,{full:true,...d});await shot('x-1024-full',1024,768,{full:true,...d});}
await b.close();srv.close();
