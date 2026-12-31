// Run from the repo root: timeout 60 node sites/riogrande/concepts/opus/screens/use.mjs chrome (or webkit; no argument runs both)
import http from 'node:http';import {readFile} from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import {chromium,webkit} from 'playwright';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const types={'.html':'text/html','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2'};
const srv=http.createServer(async(q,r)=>{try{const p=path.join(root,q.url.split(/[?#]/)[0].replace(/\/$/,'/index.html'));r.writeHead(200,{'content-type':types[path.extname(p)]||'text/plain'});r.end(await readFile(p));}catch{r.writeHead(404);r.end();}});
await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/`;
let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m);}};
const G='https://www.coloradogives.org/organization/ColoradoRioGrandeRestorationFoundation';
for(const [name,type,opt] of [['chrome',chromium,{channel:'chrome'}],['webkit',webkit,{}]].filter(e=>!process.argv[2]||e[0]===process.argv[2])){
 const b=await type.launch(opt);
 for(const [w,h] of [[1440,900],[1280,720],[1024,768],[768,1024],[750,900],[390,844],[320,700]]){
  const t=`${name} ${w}`,p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('console',m=>m.type()==='error'&&errs.push(m.text()));p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push(r.url()));p.on('response',r=>r.status()>399&&errs.push(r.status()+r.url()));
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  const over=()=>p.evaluate(()=>{const W=innerWidth;scrollTo(500,scrollY);const x=scrollX;scrollTo(0,scrollY);return {x,dw:document.documentElement.scrollWidth-W,out:[...document.querySelectorAll('a,h1,h2,h3,p,dt,dd,figcaption,.m')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&!e.matches('.skip')&&((()=>{const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();return q.right>W+1||q.left<-1||q.right>r.right+2&&getComputedStyle(e).display!=='inline'})())}).map(e=>e.className+e.textContent.slice(0,25))};});
  let o=await over();ok(!o.x&&o.dw<=0&&!o.out.length,`${t} overflow ${JSON.stringify(o)}`);
  // The first screen holds the headline, the plain line, and all three actions
  if(w!==320&&!(w===1024)){const low=await p.evaluate(()=>[...document.querySelectorAll('h1,.plain,.acts li a,.acts li p')].filter(e=>e.getBoundingClientRect().bottom>innerHeight).map(e=>e.textContent));ok(!low.length,`${t} below the fold: ${low}`);}
  // Header edges sit on the same lines as the grid
  const edge=await p.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect();return [r('.bar .btn').right-r('.dec').right,r('.brand').left-r('h1').left];});ok(edge.every(e=>Math.abs(e)<1.5),`${t} header edge ${edge}`);
  // Targets: 44 px, except links inside a sentence
  const small=await p.evaluate(()=>[...document.querySelectorAll('a:not(.skip)')].filter(a=>getComputedStyle(a).display!=='inline'&&a.getBoundingClientRect().height<43.5).map(a=>a.textContent));ok(!small.length,`${t} small ${small}`);
  // Each header link lands on its section, clear of the header, and Back returns
  for(const id of ['work','landowners','volunteer']){
   await p.click(`nav a[href="#${id}"]`);await p.waitForTimeout(120);
   const r=await p.evaluate(i=>({y:document.getElementById(i).getBoundingClientRect().top,hb:document.querySelector('.top').getBoundingClientRect().bottom,H:innerHeight}),id);
   ok(p.url().endsWith('#'+id)&&r.y>=r.hb-2&&r.y<r.H*.6,`${t} #${id} ${JSON.stringify(r)}`);
   await p.goBack();await p.waitForTimeout(120);ok(!p.url().includes('#')&&await p.evaluate(()=>scrollY)<5,`${t} back from ${id}`);
  }
  for(const id of ['donate','contact','river-safety','march','beavers','wildfire','diversions','riverfront'])ok(await p.locator('#'+id).count()===1,`${t} missing #${id}`);
  // Every action opens the right place and is not covered
  for(const [sel,what] of [[`.acts a[href="${G}"]`,'donate'],['.acts a[href="tel:7195892230"]','phone'],['.acts a[href^="mailto:Info@RioGrandeHeadwaters.org?"]','volunteer'],['.call a','landowner phone'],['#river-safety a','river safety'],['.reach a[href*="maps.google"]','address'],['.reach a[href^="mailto:"]','email'],['.bar .btn','header donate']]){
   const l=p.locator(sel).first();await l.evaluate(e=>e.scrollIntoView({block:'center'}));await p.waitForTimeout(40);ok(await l.evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));}),`${t} covered ${what}`);
  }
  // No layout shift through a full scroll
  const H0=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<H0;y+=h*.6)await p.evaluate(v=>scrollTo(0,v),y);await p.waitForTimeout(150);
  ok(H0===await p.evaluate(()=>document.documentElement.scrollHeight),`${t} height changed`);o=await over();ok(!o.x&&!o.out.length,`${t} overflow at end`);
  const sc=await p.evaluate(()=>CSS.supports('animation-timeline:view()')&&CSS.supports('timeline-scope:--a'));
  if(sc){const s=await p.evaluate(()=>{const S=(e,q)=>getComputedStyle(e,q),land=document.querySelector('.s-field .thaw');const at=f=>{scrollTo(0,land.getBoundingClientRect().top+scrollY-innerHeight*f);};return new Promise(async R=>{const f=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));at(.95);await f();const a=+S(land).opacity;at(.2);await f();const b=+S(land).opacity;scrollTo(0,document.documentElement.scrollHeight);await f();const m=[...document.querySelectorAll('.m')].map(e=>S(e,'::after').transform);R({a,b,m,all:[...document.querySelectorAll('.thaw')].every(e=>!e.getClientRects().length||+S(e).opacity>.98)});});});
   ok(s.all,`${t} a photo is still frosted at the end`);ok(s.a<.6&&s.b>.97,`${t} thaw ${s.a} ${s.b}`);ok(s.m.every(x=>/matrix\(1,/.test(x)||x==='none'),`${t} months at end ${s.m}`);}
  else console.log(t,'has no scroll timelines, shows the finished state');
  ok(!errs.length,`${t} errors ${errs}`);await p.close();
 }
 // Reduced motion: everything finished from the start
 const r=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});await r.goto(url);
 ok(await r.evaluate(()=>[...document.querySelectorAll('.thaw')].every(e=>getComputedStyle(e).filter==='none'&&getComputedStyle(e).opacity==='1')&&[...document.querySelectorAll('.m')].every(e=>getComputedStyle(e,'::after').transform==='none')),`${name} reduced motion`);await r.close();
 // Keyboard path: skip link, header, first actions, each with a visible focus ring
 if(name==='chrome'){const k=await b.newPage({viewport:{width:1440,height:900}});await k.goto(url);const seen=[];for(let i=0;i<11;i++){await k.keyboard.press('Tab');seen.push(await k.evaluate(()=>{const e=document.activeElement;return [e.textContent.trim().replace(/\s+/g,' '),getComputedStyle(e).outlineStyle!=='none'];}));}
  ok(seen.every(s=>s[1]),'focus rings');console.log('tab order:',seen.map(s=>s[0]).join(' > '));
  await k.goto(url);for(let i=0;i<3;i++)await k.keyboard.press('Tab');await k.keyboard.press('Enter');await k.waitForTimeout(150);ok(k.url().endsWith('#work'),'keyboard to work');await k.keyboard.press('Tab');ok(await k.evaluate(()=>!!document.activeElement.closest('#work')),'focus moves into work');await k.goBack();await k.close();
  const c=await b.newPage();await c.goto(url);const wc=await c.evaluate(()=>{const d=document.querySelector('main').cloneNode(true);d.querySelectorAll('.reach').forEach(e=>e.remove());const t=x=>x.textContent.trim().split(/\s+/).length;return {main:t(d),prose:[...d.querySelectorAll('h1,p:not(:has(>a:only-child))')].filter(p=>!p.matches('.call')).reduce((a,p)=>a+t(p),0),h1:document.querySelectorAll('h1').length,sizes:[...new Set([...document.querySelectorAll('body *')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())).map(e=>getComputedStyle(e).fontSize))],alt:[...document.images].every(i=>i.hasAttribute('alt'))};});console.log(JSON.stringify(wc));ok(wc.h1===1&&wc.alt&&wc.sizes.length<=5,'structure');await c.close();}
 await b.close();
}
srv.close();console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
