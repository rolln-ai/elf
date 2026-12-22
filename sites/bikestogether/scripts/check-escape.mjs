// Security review S1 and S6, end to end. Builds a copy of the site, in a
// temporary folder, whose settings and dated rows hold hostile words: literal
// markup and entities in a date row, the campaign's lines, the New Hub Club
// notice, the volunteer notice, and the class and GEM notices. The reopening
// date is moved too (move.reopens = 2027-02-03). Then it reads the built pages:
//   - every hostile string shows as text, escaped, and nothing in it renders as
//     an element: the only tags inside those lines are the template's own
//     (a number span, or the shop's tel: link);
//   - the moved date reaches every place that writes it: the move line on
//     every page, its expiry (data-until), /move's description and logistics,
//     and the reopening line in the footer, on /contact, and on /services.
// With --browser it also serves the copy on an unused port and runs
// scripts/check-dates.mjs against it, which advances the clock past the moved
// date on every page. The real site's files and its .vercel/output are never
// touched, and the copy is removed at the end.
//   node scripts/check-escape.mjs [--browser] [--port 47393]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

const here = process.cwd();
const args = process.argv.slice(2);
const browser = args.includes('--browser');
const port = Number(args[args.indexOf('--port') + 1]) || 47393;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bt-escape-'));
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (ok) console.log('ok   ' + what); else { bad++; console.log('FAIL ' + what); } };
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const write = (f, v) => fs.writeFileSync(path.join(dir, f), JSON.stringify(v, null, 2) + '\n');

// Each marker is unique, so a line can be found in the output by it.
const H = {
  date: 'XD1 <img src=x onerror="window.pwned=1"> &amp; &lt;b&gt; Feb 1',
  match: 'XC1 <script>window.pwned=2</script> &copy; for every dollar',
  clubHead: 'XC2 <em id="xc2">Join the New Hub Club</em>',
  clubLine: 'XC3 <a href="https://evil.example/">join</a> by donating $1,000+',
  volunteer: 'XV1 <iframe src="https://evil.example/"></iframe> &nbsp; closed',
  classes: 'XP1 <svg onload="window.pwned=3"></svg> wrapped up',
  classesAfter: 'XP2 &lt;/strong&gt;<strong>bold</strong> soon',
  gem: 'XP3 <style>body{display:none}</style> &#60;i&#62; Stay tuned',
};
const ESCAPED = {
  date: '&lt;img src=x onerror=&quot;window.pwned=1&quot;&gt; &amp;amp; &amp;lt;b&amp;gt;',
  match: '&lt;script&gt;window.pwned=2&lt;/script&gt; &amp;copy;',
  clubHead: '&lt;em id=&quot;xc2&quot;&gt;Join the New Hub Club&lt;/em&gt;',
  clubLine: '&lt;a href=&quot;https://evil.example/&quot;&gt;join&lt;/a&gt;',
  volunteer: '&lt;iframe src=&quot;https://evil.example/&quot;&gt;&lt;/iframe&gt; &amp;nbsp;',
  classes: '&lt;svg onload=&quot;window.pwned=3&quot;&gt;&lt;/svg&gt;',
  classesAfter: '&amp;lt;/strong&amp;gt;&lt;strong&gt;bold&lt;/strong&gt;',
  gem: '&lt;style&gt;body{display:none}&lt;/style&gt; &amp;#60;i&amp;#62;',
};
const PAGES = {
  date: ['/mechanics-classes'], match: ['/', '/donate', '/move'], clubHead: ['/donate', '/move'], clubLine: ['/donate', '/move'],
  volunteer: ['/engage-with-us'], classes: ['/mechanics-classes'], classesAfter: ['/mechanics-classes'], gem: ['/community-events'],
};

try {
  for (const f of ['astro.config.mjs', 'package.json', 'tsconfig.json', 'routing.json']) if (fs.existsSync(f)) fs.copyFileSync(f, path.join(dir, f));
  for (const d of ['src', 'public', 'scripts', 'docs']) fs.cpSync(d, path.join(dir, d), { recursive: true, filter: (s) => !s.includes(`${path.sep}crawl${path.sep}`) && !s.includes('design-review-evidence') });
  fs.symlinkSync(path.join(here, 'node_modules'), path.join(dir, 'node_modules'), 'dir');
  // The browser checks load Playwright from the repository root, which the copy is not under.
  const lib = path.join(dir, 'scripts/lib/browser.mjs');
  fs.writeFileSync(lib, fs.readFileSync(lib, 'utf8').replace("resolve(import.meta.dirname, '../../../../package.json')", JSON.stringify(path.resolve(here, '../../package.json'))));

  const site = read('src/content/settings/site.json');
  site.move.reopens = '2027-02-03';
  write('src/content/settings/site.json', site);
  const campaign = read('src/content/settings/campaign.json');
  Object.assign(campaign, { match: H.match });
  Object.assign(campaign.club, { heading: H.clubHead, line: H.clubLine });
  write('src/content/settings/campaign.json', campaign);
  const volunteer = read('src/content/settings/volunteer.json');
  volunteer.notice.show = true; volunteer.notice.text = [H.volunteer];
  write('src/content/settings/volunteer.json', volunteer);
  const programs = read('src/content/settings/programs.json');
  Object.assign(programs.classesNotice, { show: true, text: H.classes, after: H.classesAfter });
  Object.assign(programs.gemNotice, { show: true, text: H.gem });
  write('src/content/settings/programs.json', programs);
  // A class date (scripts/check-dates.mjs counts the drop-off and repair rows, so this stays out of them).
  write('src/content/dates/zz-escape-test.json', { kind: 'class', label: H.date, until: '2027-03-01T16:00', order: 999 });

  const built = spawnSync('npx', ['astro', 'build', '--silent'], { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
  check(built.status === 0, `the copy with hostile settings builds${built.status ? `:\n${(built.stderr || built.stdout).slice(-2000)}` : ''}`);
  if (built.status !== 0) throw new Error('build failed');
  const out = path.join(dir, '.vercel/output/static');
  const page = (p) => fs.readFileSync(path.join(out, p === '/' ? 'index.html' : `${p.slice(1)}/index.html`), 'utf8');

  for (const [key, pages] of Object.entries(PAGES)) for (const p of pages) {
    const html = page(p);
    const mark = H[key].slice(0, 3);
    // Everything the hostile words became: from the marker to the end of the
    // line's own element. The only tags allowed in it are the template's.
    const at = html.indexOf(mark);
    const ends = ['</p>', '</li>', '</h3>', '</h4>'].map((c) => html.indexOf(c, at)).filter((i) => i > 0);
    const inner = at > 0 ? html.slice(at, Math.min(...ends)) : '';
    const tags = (inner.match(/<[^>]+>/g) ?? []).filter((t) => !/^<span class="nb">$|^<\/span>$|^<a class="tel" href="tel:\+17204038757">$|^<\/a>$|^<\/strong>$|^<wbr>$/.test(t));
    check(at > 0 && html.includes(ESCAPED[key]) && !tags.length, `${p}: the ${key} line shows its markup and entities as text${tags.length ? ` (rendered: ${tags.join(' ')})` : ''}${html.includes(ESCAPED[key]) ? '' : ` (expected ${ESCAPED[key]})`}`);
  }
  const all = fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => fs.readFileSync(path.join(out, f), 'utf8')).join('\n');
  const leaks = all.match(/<img src=x|<script>window|<iframe|<em id="xc2"|<a href="https:\/\/evil\.example|<svg onload|<style>body\{display:none|<strong>bold/g) ?? [];
  check(!leaks.length, `no hostile element is in any built page${leaks.length ? ` (found: ${[...new Set(leaks)].join(' ')})` : ''}`);

  // S6: the moved date reaches everything that writes it.
  for (const p of ['/', '/about', '/services', '/contact', '/move', '/donate-a-bike', '/shop']) {
    const html = page(p);
    const line = /<p class="move-line[^"]*" data-until="([^"]+)">([^<]*)/.exec(html);
    check(line && line[1] === '2027-02-03T23:59' && /February 3, 2027/.test(line[2]) && !/January 20/.test(line[2]), `${p}: the move line says February 3, 2027 and leaves after 2027-02-03T23:59 (${line ? line[1] : 'no move line'})`);
    if (p !== '/') check(/class="reopen[^"]*" data-until="2027-02-03T23:59"/.test(html), `${p}: the reopening line leaves after the moved date`);
  }
  const move = page('/move');
  check(/<meta name="description" content="[^"]*February 3, 2027/.test(move) && /Feb 3, 2027/.test(move) && !/Jan 20, 2027|January 20, 2027/.test(move), '/move: its description and logistics write the moved date, and the old one is nowhere');
  check(!/January 20, 2027|Jan 20, 2027|2027-01-20/.test(all), 'no page writes the old reopening date');

  if (browser) {
    const server = spawn(process.execPath, ['scripts/serve.mjs', String(port)], { cwd: dir, stdio: 'ignore' });
    try {
      await new Promise((r) => setTimeout(r, 800));
      const dates = spawnSync(process.execPath, ['scripts/check-dates.mjs', `http://localhost:${port}`], { cwd: dir, encoding: 'utf8', timeout: 600000 });
      const tail = ((dates.stdout || '') + (dates.status ? dates.stderr || '' : '')).trim().split('\n');
      for (const l of tail.filter((l) => l.startsWith('FAIL'))) console.log('  ' + l);
      check(dates.status === 0, `check-dates on the copy, with the date moved to February 3, 2027: ${tail.at(-1)}`);
    } finally { server.kill(); }
  }
} catch (e) {
  if (e.message !== 'build failed') { bad++; console.log('FAIL ' + e.message); }
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log(bad ? `check-escape: ${bad} problem(s) in ${n} checks` : `check-escape: ${n} checks pass. Markup and entities an editor writes in dated rows, the campaign, and the notices show as text, and a moved reopening date reaches every line that writes it.`);
process.exit(bad ? 1 : 0);
