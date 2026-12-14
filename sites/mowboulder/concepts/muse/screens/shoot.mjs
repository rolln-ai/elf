import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('sites/mowboulder/concepts/muse');
const types = { '.html':'text/html', '.css':'text/css', '.webp':'image/webp', '.jpg':'image/jpeg', '.png':'image/png' };
const server = http.createServer((req,res)=>{
  let p = decodeURIComponent(req.url.split('?')[0]);
  if(p==='/') p='/index.html';
  const file = path.join(root,p);
  if(!file.startsWith(root)||!fs.existsSync(file)){res.writeHead(404);res.end('nf');return;}
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
});
await new Promise(r=>server.listen(4179,r));
const browser = await chromium.launch();
async function fullScroll(page){ await page.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,80));} window.scrollTo(0,0);}); await page.waitForTimeout(600);}
async function shoot(name, vp, full, dsf=1){
  const ctx = await browser.newContext({ viewport:vp, deviceScaleFactor:dsf, reducedMotion: full?'reduce':'no-preference' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:4179/',{waitUntil:'networkidle'});
  await page.waitForTimeout(500);
  const overflow = await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth);
  console.log(name,'no-h-overflow:',overflow, await page.evaluate(()=>document.documentElement.scrollWidth+'/'+window.innerWidth));
  if(full) await fullScroll(page);
  await page.screenshot({path:`sites/mowboulder/concepts/muse/screens/${name}.png`, fullPage:full});
  await ctx.close();
}
await shoot('desktop-first',{width:1440,height:900},false);
await shoot('desktop-full',{width:1440,height:900},true);
await shoot('mobile-first',{width:390,height:844},false,2);
await shoot('mobile-full',{width:390,height:844},true,1);
await browser.close(); server.close();
console.log('done');
