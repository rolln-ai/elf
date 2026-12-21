import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('sites/matthewshouse/concepts/muse');
const types = { '.html':'text/html', '.webp':'image/webp', '.png':'image/png', '.css':'text/css', '.js':'text/javascript' };
const server = http.createServer((req,res)=>{
  const p = path.join(root, req.url==='/'?'index.html':decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p,(e,d)=>{ if(e){res.writeHead(404);res.end()} else {res.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});res.end(d)} });
});
await new Promise(r=>server.listen(0,r));
const port = server.address().port;
const browser = await chromium.launch();
async function shoot(name, opts, full){
  const ctx = await browser.newContext({ ...opts, reducedMotion: full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil:'networkidle' });
  const sw = await page.evaluate(()=>({sw:document.documentElement.scrollWidth, iw:innerWidth}));
  console.log(name, sw);
  if(full){
    await page.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=600){ scrollTo(0,y); await new Promise(r=>setTimeout(r,120)); } scrollTo(0,0); });
    await page.waitForTimeout(600);
  }
  await page.screenshot({ path:`sites/matthewshouse/concepts/muse/screens/${name}.png`, fullPage:full });
  await ctx.close();
}
await shoot('desktop-first', { viewport:{width:1440,height:900} }, false);
await shoot('desktop-full', { viewport:{width:1440,height:900} }, true);
await shoot('mobile-first', { viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true }, false);
await shoot('mobile-full', { viewport:{width:390,height:844}, deviceScaleFactor:1, isMobile:true, hasTouch:true }, true);
await browser.close();
server.close();
console.log('done');
