// Uses each page the way a visitor would: real clicks and taps on visible things, keyboard, and Back.
import {createRequire} from 'module';import {pathToFileURL} from 'url';const R=createRequire(process.cwd()+'/package.json');const pw=R('playwright');
const [k,eng,base]=process.argv.slice(2);const U=base?`${base}/concepts/${k}/`:pathToFileURL(`sites/picketwire/concepts/${k}/index.html`).href;
const A=k=='astra-2';const b=await pw[eng].launch();let bad=0;const ok=(w,n,c,x='')=>{if(!c){bad++;console.log('FAIL',eng,k,w,n,x)}};
await Promise.all([[1440,900,0],[1280,720,0],[1024,768,1],[750,900,0],[390,844,1],[320,640,1]].map(async([w,h,t])=>{
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:!!t});const g=await c.newPage();g.setDefaultTimeout(5000);const er=[];g.on('pageerror',e=>er.push(e.message));g.on('console',m=>m.type()=='error'&&er.push(m.text()));
 const hit=async l=>{t?await l.tap():await l.click();await g.waitForTimeout(350)};
 const nav=n=>hit(g.locator('.bar a',{hasText:n}));const vis=async s=>g.locator(s).first().isVisible();
 const inView=async l=>{const r=await l.boundingBox();return r&&r.y>=-1&&r.y+Math.min(r.height,40)<=h};
 try{
 await g.goto(U);await g.waitForTimeout(700);
 ok(w,'says what it is on first screen',await inView(g.locator('h1:visible').first()));
 for(const n of A?['See a show','Act or help backstage','Become a Patron','Visit']:['Tickets','Get involved','Become a Patron','Visit'])ok(w,'menu item on screen '+n,await inView(g.locator('.bar a',{hasText:n})));
 // 1 tickets
 await nav(A?'See a show':'Tickets');ok(w,'ticket news visible',await inView(g.getByText('The 2027 season is still to be announced').first()));ok(w,'ticket link',(await g.getByRole('link',{name:'Check for tickets'}).getAttribute('href')).endsWith('/tickets/'));ok(w,'menu marks place',await g.locator('.bar a[aria-current]').innerText()==(A?'See a show':'Tickets'),await g.locator('.bar a[aria-current]').innerText());
 // 2 jobs to email
 await nav(A?'Act or help':'Get involved');for(const j of ['carpenters','painters','dancers'])await hit(g.getByRole('button',{name:j,exact:true}));
 const m=decodeURIComponent(await g.locator('#mail').getAttribute('href'));ok(w,'email names jobs',m.includes('join the dancers, carpenters, and painters.'),m);await hit(g.getByRole('button',{name:'dancers',exact:true}));ok(w,'unpick',(await g.locator('#picked').innerText()).includes('carpenters and painters'));
 // 3 patron
 await nav('Become a Patron');await hit(g.locator('#levels button',{hasText:'Gold'}));ok(w,'level shown',(await g.locator('#amount').innerText()).includes('$100 to $249'));ok(w,'donate link',(await g.getByRole('link',{name:'Give online'}).getAttribute('href')).endsWith('/donate/'));
 // 4 visit
 await nav('Visit');await hit(g.getByText('Is it accessible?'));ok(w,'answer opens',await g.getByText('four wheelchair seats').isVisible());
 // 5 search, open, back
 await nav(A?'See a show':'Past shows');await g.locator('#q').fill('oklahoma');await g.waitForTimeout(150);await hit(A?g.locator('#list button').first():g.locator('.t').first());
 ok(w,'show opens',await g.locator('#s-title').innerText()=='Oklahoma!'&&(await g.locator('#s-when').innerText()).includes('2024'));for(const x of ['#s-close','#s-next'])ok(w,'on screen '+x,(await g.locator(x).isDisabled())||await inView(g.locator(x)));
 await g.goBack();await g.waitForTimeout(350);ok(w,'Back closes show',!await vis('dialog[open]'));ok(w,'search kept',await g.locator('#q').inputValue()=='oklahoma');
 await g.locator('#q').fill('zzz');await g.waitForTimeout(100);ok(w,'empty search explains',await g.getByText('Try another word').isVisible());await g.locator('#q').fill('');
 // 6 photos
 if(A)await hit(g.locator('#stills button',{hasText:'Les Mis'}));else{await hit(g.getByRole('button',{name:'With photos',exact:true}));ok(w,'filter gives 6',await g.locator('.t').count()==6);await hit(g.locator('.t',{hasText:'Les Mis'}))}
 await g.waitForTimeout(300);ok(w,'photo loads',await g.evaluate(()=>document.querySelector('#s-img').naturalWidth>900));const s1=await g.locator('#s-img').getAttribute('src');await hit(A?g.locator('#s-next'):g.locator('#s-thumbs button').nth(1));ok(w,'next photo',s1!=await g.locator('#s-img').getAttribute('src'));
 await hit(g.locator('#s-close'));ok(w,'Close closes',!await vis('dialog[open]'));
 // 7 keyboard only
 await g.keyboard.press('Escape');if(eng!='webkit'){await g.goto(U);await g.waitForTimeout(500);let found=false;for(let i=0;i<14&&!found;i++){await g.keyboard.press('Tab');found=await g.evaluate(()=>/Become a Patron/.test(document.activeElement.textContent)&&document.activeElement.tagName=='A')}ok(w,'keyboard reaches menu',found);if(found){await g.keyboard.press('Enter');await g.waitForTimeout(700);ok(w,'keyboard opens section',await inView(g.locator('h1:visible,h2:visible').filter({hasText:'Become a Patron'})))}}
 // 8 people
 if(A){await g.goto(U);await g.waitForTimeout(500);const q=()=>g.locator('.chair img').first().getAttribute('src');const p=await q();await hit(g.locator('.chair').first());ok(w,'person changes',p!=await q());const seen=new Set();for(let i=0;i<20;i++){await hit(g.locator('#swap'));for(const e of await g.locator('.chair:visible img').all())seen.add(await e.getAttribute('src'))}ok(w,'everyone gets a turn',seen.size==9,seen.size);const two=await g.evaluate(()=>[...document.querySelectorAll('.chair img')].map(i=>i.getAttribute('src')));ok(w,'never the same person twice',two[0]!=two[1])}
 // 9 sizes and overflow, every view
 for(const x of A?['home','shows','join','give','visit']:['shows']){await g.goto(U+'#'+x);await g.waitForTimeout(250);ok(w,'no sideways scroll '+x,await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(A)ok(w,'starts at top '+x,await g.evaluate(()=>scrollY==0),await g.evaluate(()=>scrollY));const sm=await g.evaluate(()=>[...document.querySelectorAll('button,.bar a,.go,.alt,summary,input')].filter(e=>e.checkVisibility()&&(e.getBoundingClientRect().height<43.5||e.getBoundingClientRect().width<40)).map(e=>e.textContent.slice(0,20)+Math.round(e.getBoundingClientRect().height)));ok(w,'targets 44px '+x,!sm.length,sm.slice(0,4).join());const cl=await g.evaluate(()=>[...document.querySelectorAll('button,.bar a,h1,h2,.go,.alt')].filter(e=>e.checkVisibility()&&!e.closest('.people')&&!e.closest('.find')&&(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!='inline'||e.getBoundingClientRect().right>innerWidth+1)).map(e=>e.textContent.slice(0,24)));ok(w,'nothing cut off '+x,!cl.length,cl.join())}
 }catch(e){bad++;console.log('STOPPED',eng,k,w,e.message.split('\n').slice(0,4).join(' '))}
 ok(w,'no errors',!er.length,er.join('|').slice(0,300));await c.close()}));
// every show opens by its own address with the right words
const g=await(await b.newContext({viewport:{width:1280,height:800}})).newPage();await g.goto(U);await g.waitForTimeout(500);const all=await g.evaluate(async()=>{const r=[];for(const s of SHOWS){location.hash='show/'+s.id;await new Promise(f=>setTimeout(f,25));r.push(document.querySelector('#s-title').textContent===s.title&&document.querySelector('#s-when').textContent.startsWith(s.when))}return r});ok('-','all 80 shows open',all.length==80&&all.every(Boolean),all.filter(x=>!x).length);
console.log(eng,k,bad?bad+' problems':'all passed');await b.close()
