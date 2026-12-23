// Escaping, end to end. Builds a copy of the site, in a temporary folder, whose
// CMS entries hold hostile words: literal markup and entities in an event's
// title, time, and text, an exhibit's name and text, a team member's name, bio,
// and fun fact, and a news link's title and text. Then it reads the built pages:
//   - every hostile string shows as text, escaped, and nothing in it renders as
//     an element: the only tags inside those lines are the template's own;
//   - the hostile event's last day reaches its row's expiry (data-until), so it
//     leaves the page on time;
//   - a news link that is not on an approved host stops the build.
// With --browser it also serves the copy on an unused port and runs
// scripts/check-dates.mjs against it. The real site's files and its
// .vercel/output are never touched, and the copy is removed at the end.
//   node scripts/check-escape.mjs [--browser] [--port 47393]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

const here = process.cwd();
const args = process.argv.slice(2);
const browser = args.includes('--browser');
const port = Number(args[args.indexOf('--port') + 1]) || 47393;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wmmi-escape-'));
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (ok) console.log('ok   ' + what); else { bad++; console.log('FAIL ' + what); } };
const write = (f, v) => fs.writeFileSync(path.join(dir, f), JSON.stringify(v, null, 2) + '\n');

// Each marker is unique, so a line can be found in the output by it.
const H = {
  title: 'XE1 <img src=x onerror="window.pwned=1"> &amp; &lt;b&gt;',
  time: 'XE2 <b id="xe2">10am</b>',
  text: 'XE3 <script>window.pwned=2</script> &copy; Gold Panning',
  exName: 'XX1 <em id="xx1">Stamp Mill</em>',
  exText: 'XX2 <a href="https://evil.example/">see</a> the mill',
  person: 'XP1 <svg onload="window.pwned=3"></svg> Name',
  bio: 'XP2 <iframe src="https://evil.example/"></iframe> &nbsp; bio',
  fun: 'XP3 <style>body{display:none}</style> &#60;i&#62; fact',
  news: 'XN1 &lt;/a&gt;<strong>bold</strong> news',
  newsText: 'XN2 <a href="javascript:alert(1)">watch</a> now',
};
const ESCAPED = {
  title: '&lt;img src=x onerror=&quot;window.pwned=1&quot;&gt; &amp;amp; &amp;lt;b&amp;gt;',
  time: '&lt;b id=&quot;xe2&quot;&gt;10am&lt;/b&gt;',
  text: '&lt;script&gt;window.pwned=2&lt;/script&gt; &amp;copy;',
  exName: '&lt;em id=&quot;xx1&quot;&gt;Stamp Mill&lt;/em&gt;',
  exText: '&lt;a href=&quot;https://evil.example/&quot;&gt;see&lt;/a&gt;',
  person: '&lt;svg onload=&quot;window.pwned=3&quot;&gt;&lt;/svg&gt;',
  bio: '&lt;iframe src=&quot;https://evil.example/&quot;&gt;&lt;/iframe&gt; &amp;nbsp;',
  fun: '&lt;style&gt;body{display:none}&lt;/style&gt; &amp;#60;i&amp;#62;',
  news: '&amp;lt;/a&amp;gt;&lt;strong&gt;bold&lt;/strong&gt;',
  newsText: '&lt;a href=&quot;javascript:alert(1)&quot;&gt;watch&lt;/a&gt;',
};
const PAGES = {
  title: ['/plan-your-visit/calendar-of-events.html'], time: ['/plan-your-visit/calendar-of-events.html'], text: ['/plan-your-visit/calendar-of-events.html'],
  exName: ['/plan-your-visit/outdoor-exhibits-and-historic-campus.html'], exText: ['/plan-your-visit/outdoor-exhibits-and-historic-campus.html'],
  person: ['/who-we-are/team.html'], bio: ['/who-we-are/team.html'], fun: ['/who-we-are/team.html'],
  news: ['/who-we-are/wmmi-news-and-notes.html'], newsText: ['/who-we-are/wmmi-news-and-notes.html'],
};
const UNTIL = '2027-11-30';
const build = () => spawnSync('npx', ['astro', 'build', '--silent'], { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });

try {
  for (const f of ['astro.config.mjs', 'package.json', 'tsconfig.json', 'routing.json']) if (fs.existsSync(f)) fs.copyFileSync(f, path.join(dir, f));
  for (const d of ['src', 'public', 'scripts', 'docs']) fs.cpSync(d, path.join(dir, d), { recursive: true, filter: (s) => !s.includes(`${path.sep}crawl${path.sep}`) && !s.includes(`${path.sep}concepts${path.sep}`) });
  fs.symlinkSync(path.join(here, 'node_modules'), path.join(dir, 'node_modules'), 'dir');
  // The browser checks load Playwright from the repository root, which the copy is not under.
  const lib = path.join(dir, 'scripts/lib/browser.mjs');
  fs.writeFileSync(lib, fs.readFileSync(lib, 'utf8').replace("resolve(import.meta.dirname, '../../../../package.json')", JSON.stringify(path.resolve(here, '../../package.json'))));

  write(`src/content/events/${UNTIL}-zz-escape.json`, { title: H.title, kind: 'special', date: UNTIL, end: '', time: H.time, text: H.text, link: '' });
  write('src/content/exhibits/zz-escape.json', { name: H.exName, place: 'indoor', text: H.exText, order: 999 });
  write('src/content/people/zz-escape.json', { name: H.person, role: '', group: 'team', emails: [], bio: [H.bio], funFact: H.fun, order: 999 });
  const someNews = JSON.parse(fs.readFileSync('src/content/news/museum-live-the-gold-rush.json', 'utf8'));
  write('src/content/news/zz-escape.json', { title: H.news, text: H.newsText, link: someNews.link, date: '', order: 999 });

  const built = build();
  check(built.status === 0, `the copy with hostile entries builds${built.status ? `:\n${(built.stderr || built.stdout).slice(-2000)}` : ''}`);
  if (built.status !== 0) throw new Error('build failed');
  spawnSync(process.execPath, ['scripts/finalize-output.mjs'], { cwd: dir, encoding: 'utf8' });
  const out = path.join(dir, '.vercel/output/static');
  const page = (p) => fs.readFileSync(path.join(out, p.endsWith('/') ? `${p}index.html` : p.endsWith('.html') ? p : `${p}/index.html`), 'utf8');

  for (const [key, pages] of Object.entries(PAGES)) for (const p of pages) {
    const html = page(p);
    const mark = H[key].slice(0, 3);
    // Everything the hostile words became: from the marker to the end of the
    // line's own element. The only tags allowed in it are the template's.
    const at = html.indexOf(mark);
    const ends = ['</p>', '</li>', '</h2>', '</h3>', '</h4>', '</span>', '</a>'].map((c) => html.indexOf(c, at)).filter((i) => i > 0);
    const inner = at > 0 ? html.slice(at, Math.min(...ends)) : '';
    const tags = inner.match(/<[^>]+>/g) ?? [];
    check(at > 0 && html.includes(ESCAPED[key]) && !tags.length, `${p}: the ${key} line shows its markup and entities as text${tags.length ? ` (rendered: ${tags.join(' ')})` : ''}${html.includes(ESCAPED[key]) ? '' : ` (expected ${ESCAPED[key]})`}`);
  }
  const all = fs.readdirSync(out, { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => fs.readFileSync(path.join(out, f), 'utf8')).join('\n');
  const leaks = all.match(/<img src=x|<script>window|<iframe|<em id="xx1"|<b id="xe2"|<a href="https:\/\/evil\.example|<a href="javascript:|<svg onload|<style>body\{display:none|<strong>bold/g) ?? [];
  check(!leaks.length, `no hostile element is in any built page${leaks.length ? ` (found: ${[...new Set(leaks)].join(' ')})` : ''}`);
  // The hostile event's last day reaches its expiry.
  const cal = page('/plan-your-visit/calendar-of-events.html');
  const row = new RegExp(`<li data-until="([^"]+)"[^>]*>(?:(?!</li>).)*XE1`, 's').exec(cal);
  check(row && row[1] === `${UNTIL}T23:59`, `the hostile event leaves after ${UNTIL}T23:59 (${row ? row[1] : 'no row'})`);

  if (browser) {
    const server = spawn(process.execPath, ['scripts/serve.mjs', String(port)], { cwd: dir, stdio: 'ignore' });
    try {
      await new Promise((r) => setTimeout(r, 800));
      const dates = spawnSync(process.execPath, ['scripts/check-dates.mjs', `http://localhost:${port}`], { cwd: dir, encoding: 'utf8', timeout: 600000 });
      const tail = ((dates.stdout || '') + (dates.status ? dates.stderr || '' : '')).trim().split('\n');
      for (const l of tail.filter((l) => l.startsWith('FAIL'))) console.log('  ' + l);
      check(dates.status === 0, `check-dates on the copy, with the hostile event on ${UNTIL}: ${tail.at(-1)}`);
    } finally { server.kill(); }
  }

  // A news link off the approved hosts stops the build, with a message that names the file.
  write('src/content/news/zz-escape.json', { title: 'XN3', text: '', link: 'https://evil.example/', date: '', order: 999 });
  const refused = build();
  const said = (refused.stderr || '') + (refused.stdout || '');
  check(refused.status !== 0 && /news\/zz-escape/.test(said) && /not allowed/.test(said), 'a news link to https://evil.example/ stops the build and names news/zz-escape');
} catch (e) {
  if (e.message !== 'build failed') { bad++; console.log('FAIL ' + e.message); }
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log(bad ? `check-escape: ${bad} problem(s) in ${n} checks` : `check-escape: ${n} checks pass. Markup and entities an editor writes in events, exhibits, people, and news show as text, a hostile event still leaves on its last day, and a news link off the approved hosts stops the build.`);
process.exit(bad ? 1 : 0);
