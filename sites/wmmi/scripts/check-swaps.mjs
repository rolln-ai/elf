// Proves the link pins on whole builds (security review S2 and S3): in a throwaway
// copy of the site, each case swaps one destination the way an editor could (a
// ticket button to the membership item, another item on the same host, another
// mailing list, a form to an unrelated form, a bare relative map link, a missing
// or malformed value, an event row booking through the ticket item) and the build
// must stop. Then the rendered pages: a clean build passes scripts/check-links.mjs,
// and each swap made in the finished HTML (the header's Museum Tickets to another
// item, an unclassified address, a form linked from the wrong page) must fail it,
// and so must every form and finding aid still on wmmi.org in a cutover (S7).
// The copy shares node_modules (and its image cache) and is deleted at the end.
// Not part of "pnpm build" (it builds the site a dozen times); run it after a
// change to src/lib/links.ts, src/lib/link-hosts.json, or the content schema.
//   node scripts/check-swaps.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const here = process.cwd();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wmmi-swaps-'));
const SKIP = new Set(['node_modules', '.vercel', 'dist', 'gallery', 'concepts', '.astro']);
for (const f of fs.readdirSync(here)) if (!SKIP.has(f)) fs.cpSync(path.join(here, f), path.join(tmp, f), { recursive: true });
fs.symlinkSync(path.join(here, 'node_modules'), path.join(tmp, 'node_modules'));

const run = (cmd, args, env = {}) => spawnSync(cmd, args, { cwd: tmp, encoding: 'utf8', env: { ...process.env, INDEXABLE: '', SITE_URL: '', ...env } });
const build = (env) => { const r = run(path.join(tmp, 'node_modules/.bin/astro'), ['build'], env); return r.status === 0 ? run('node', ['scripts/finalize-output.mjs'], env) : r; };
const edit = (file, fn) => { const p = path.join(tmp, file); const was = fs.readFileSync(p, 'utf8'); fs.writeFileSync(p, fn(was)); return () => fs.writeFileSync(p, was); };
const json = (file, fn) => edit(file, (t) => { const d = JSON.parse(t); fn(d); return JSON.stringify(d, null, 1); });
const why = (r) => (r.stderr + r.stdout).split('\n').find((l) => /not allowed|not its pinned|names no pinned|pinned|Booking link|is not|refused|missing|invalid/i.test(l))?.trim().slice(0, 160) ?? 'no message';

let bad = 0, n = 0;
const fails = (name, undo, env) => {
  n++;
  const r = build(env);
  undo();
  if (r.status === 0) { bad++; console.log(`FAIL ${name}: the build went through`); } else console.log(`ok   ${name}: stopped (${why(r)})`);
};
const SITE = 'src/content/settings/site.json', PAGES = 'src/content/settings/pages.json';
try {
  fails('Museum Tickets swapped to the membership item', json(SITE, (d) => { d.links.tickets = 'https://fareharbor.com/embeds/book/wmmi/items/77488/?full-items=yes&flow=41147'; }));
  fails('Museum Tickets swapped to another item on the same host', json(SITE, (d) => { d.links.tickets = 'https://fareharbor.com/wmmi/items/999999/'; }));
  fails('the donation swapped to the ticket item', json(SITE, (d) => { d.links.donateOnline = 'https://fareharbor.com/wmmi/items/77485/'; }));
  fails('the newsletter swapped to another Emma list', json(SITE, (d) => { d.links.newsletter = 'https://signup.e2ma.net/signup/1986604/9999999'; }));
  fails('a malformed ticket link (an extra query option)', json(SITE, (d) => { d.links.tickets = 'https://fareharbor.com/wmmi/items/77485/?ref=elsewhere'; }));
  fails('a missing ticket link', json(SITE, (d) => { d.links.tickets = ''; }));
  fails('a bare relative map link', json(SITE, (d) => { d.address.map = 'map'; }));
  fails('the contact form swapped to an unrelated form', json(PAGES, (d) => { d.contact.buttons[0].href = 'https://wmmi.org/education/outreach.html'; }));
  fails('a button with no address', json(PAGES, (d) => { d.research.buttons[0].href = ''; }));
  fails('page words linking FareHarbor by address', json(PAGES, (d) => { d.research.buttons[0].href = 'https://fareharbor.com/wmmi/items/77485/'; }));
  fails('a button naming a setting that is not pinned', json(PAGES, (d) => { d.research.buttons[0].href = 'site:nosuch'; }));
  const ev = fs.readdirSync(path.join(tmp, 'src/content/events')).find((f) => /lecture/.test(f));
  fails('an event row booking through the ticket item', json(`src/content/events/${ev}`, (d) => { d.link = 'tickets'; }));
  fails('an event row booking through another kind\'s item', json(`src/content/events/${ev}`, (d) => { d.link = 'homeschool'; }));

  // A cutover build (the museum's origin, indexing on) while a form still links its
  // own page or a finding aid sits on the departing host (security review S7).
  fails('a cutover build with the forms still on wmmi.org', () => {}, { SITE_URL: 'https://wmmi.org', INDEXABLE: '1' });

  // The rendered pages.
  const clean = build();
  n++;
  if (clean.status !== 0) { bad++; console.log(`FAIL the clean copy does not build: ${why(clean)}`); }
  else {
    const links = () => run('node', ['scripts/check-links.mjs']);
    const first = links();
    if (first.status !== 0) { bad++; console.log(`FAIL check-links does not pass the clean build:\n${first.stdout.slice(0, 600)}`); }
    else console.log('ok   the clean build passes check-links');
    const OUT = '.vercel/output/static';
    const page = (p, fn, name) => {
      n++;
      const undo = edit(path.join(OUT, p), fn);
      const r = links();
      undo();
      if (r.status === 0) { bad++; console.log(`FAIL ${name}: check-links passed it`); } else console.log(`ok   ${name}: check-links caught it (${(r.stdout.split('\n').find((l) => l.startsWith('FAIL')) ?? '').slice(5, 150)})`);
    };
    page('index.html', (t) => t.replace('href="https://fareharbor.com/wmmi/items/77485/">Museum Tickets', 'href="https://fareharbor.com/wmmi/items/77488/">Museum Tickets'), "the header's Museum Tickets on another item");
    page('plan-your-visit/tickets.html', (t) => t.replace(/href="https:\/\/fareharbor\.com\/wmmi\/items\/77485\/">Purchase Tickets/, 'href="https://fareharbor.com/wmmi/items/169719/">Purchase Tickets'), 'Purchase Tickets on the donation item');
    page('get-involved/membership.html', (t) => t.replace('77488/?full-items=yes&amp;flow=41147', '77485/'), 'Become a Member on the ticket item');
    page('index.html', (t) => t.replace('</main>', '<a href="https://fareharbor.com/wmmi/items/77485/">Gift Shop</a></main>'), 'a FareHarbor link under a label that is no action');
    page('index.html', (t) => t.replace('</main>', '<a href="map">Map</a></main>'), 'an unclassified relative address');
    page('index.html', (t) => t.replace('</main>', '<a href="javascript:void(0)">Map</a></main>'), 'a javascript: address');
    page('index.html', (t) => t.replace('</main>', '<a href="https://wmmi.org/contact.html">Contact</a></main>'), 'a wmmi.org form linked from the wrong page');
    page('index.html', (t) => t.replace('</main>', '<a href="https://signup.e2ma.net/signup/1986604/9999999">Join Our Mailing List</a></main>'), 'Join Our Mailing List on another list');
    n++;
    const cut = run('node', ['scripts/check-links.mjs'], { INDEXABLE: '1' });
    const caught = (cut.stdout.match(/cutover build links/g) ?? []).length;
    if (cut.status === 0) { bad++; console.log('FAIL check-links in cutover mode passed the forms and finding aids on wmmi.org'); } else console.log(`ok   check-links in cutover mode caught ${caught} links to the departing host`);
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(bad ? `check-swaps: ${bad} of ${n} swaps went through` : `check-swaps: all ${n} cases behave: every swapped, missing, or malformed destination stops the build or fails check-links, and the clean copy passes`);
process.exit(bad ? 1 : 0);
