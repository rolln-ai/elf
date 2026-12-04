// Records what cooperativecare.org answers today for every old path
// (docs/old-urls.txt), paced at ~1 request a second to stay under the
// SiteGround bot challenge. Writes docs/live-status.csv. Run: node scripts/probe-live.mjs
import fs from 'node:fs';
const paths = fs.readFileSync('docs/old-urls.txt', 'utf8').split('\n').filter(Boolean);
const out = ['path,status,location'];
for (const p of paths) {
  let status = 0, loc = '';
  try {
    const r = await fetch('https://cooperativecare.org' + p, { redirect: 'manual' });
    status = r.status; loc = r.headers.get('location') || '';
    await r.arrayBuffer().catch(() => {});
  } catch (e) { status = 'ERR'; }
  out.push(`${JSON.stringify(p)},${status},${JSON.stringify(loc)}`);
  await new Promise((r) => setTimeout(r, 1100));
}
fs.writeFileSync('docs/live-status.csv', out.join('\n') + '\n');
console.log('done', out.length - 1);
