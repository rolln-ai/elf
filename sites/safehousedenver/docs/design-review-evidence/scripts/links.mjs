import { chromium } from 'playwright';
import fs from 'fs';
const B = 'https://safehousedenver.elf.rolln.ai';
const b = await chromium.launch(); const pg = await b.newPage();
const all = {};
for (const p of ['/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/eoy-appeal/', '/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/resources/', '/es/', '/browse-safely/', '/contact-us/', '/about/','/services/']) {
  await pg.goto(B + p);
  const ls = await pg.evaluate(() => [...document.querySelectorAll('main a[href], .site-footer a[href]')].map((a) => ({ h: a.href, t: a.textContent.trim().slice(0, 50), rel: a.rel, target: a.target })));
  for (const l of ls) { (all[l.h] = all[l.h] || { t: l.t, rel: l.rel, target: l.target, on: [] }).on.push(p); }
}
await b.close();
const out = [];
await Promise.all(Object.entries(all).map(async ([h, v]) => {
  if (!h.startsWith('http')) { out.push({ h, s: 'n/a', ...v }); return; }
  try { const c = new AbortController(); const tm = setTimeout(() => c.abort(), 20000); const r = await fetch(h.split('#')[0], { redirect: 'follow', signal: c.signal, headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36' } }); clearTimeout(tm); out.push({ h, s: r.status, final: r.url !== h.split('#')[0] ? r.url : undefined, ...v }); } catch (e) { out.push({ h, s: 'ERR ' + String(e.cause?.code || e.name), ...v }); }
}));
fs.writeFileSync('out/links.json', JSON.stringify(out, null, 1));
for (const o of out.sort((a, b) => String(a.h).localeCompare(b.h))) if (!String(o.h).startsWith(B) || o.s !== 200) console.log(o.s, o.h.slice(0, 110), '|', o.t, '|', o.on.slice(0, 3).join(','), o.final ? '-> ' + o.final.slice(0, 80) : '');
console.log('internal ok:', out.filter((o) => o.h.startsWith(B) && o.s === 200).length);
