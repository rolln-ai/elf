// Photo descriptions say what a photo shows: the action and the scene, never a
// person's gender, age, or program, which a photo can't tell. Staff portraits
// on /who-we-are/team.html are the exception: each names its person as the staff page
// does. This reads every built page's img alt, and its share card's
// og:image:alt and twitter:image:alt, and stops the build on a gendered or
// age word anywhere else. Part of `pnpm build`.
//   node scripts/check-alt.mjs [--self-test]
import fs from 'node:fs';
import path from 'node:path';
const WORDS = /\b(wom[ae]n|m[ae]n|girls?|boys?|lad(?:y|ies)|guys?|gals?|females?|males?|gentlem[ae]n|mothers?|fathers?|moms?|dads?|sisters?|brothers?|daughters?|sons?|wives|wife|husbands?|grandm\w*|grandf\w*|kids?|child(?:ren)?|toddlers?|bab(?:y|ies)|teens?|teenagers?|young|elderly|youth|seniors?|she|her|hers|he|him|his)\b/i;
const OUT = '.vercel/output/static';
const EXEMPT = new Set(['/who-we-are/team']);
const ALT = /<img\b[^>]*?\salt="([^"]*)"/g;
const META = /<meta\s+(?:property|name)="(?:og|twitter):image:alt"\s+content="([^"]*)"/g;
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

export function findings(html, page) {
  if (EXEMPT.has(page)) return [];
  const out = [];
  for (const re of [ALT, META]) for (const m of html.matchAll(re)) {
    const alt = unesc(m[1]);
    const hit = alt.match(WORDS);
    if (hit) out.push(`${page}: "${alt}" says "${hit[0]}"`);
  }
  return out;
}

if (process.argv.includes('--self-test')) {
  const bad = findings('<img alt="A woman fixes a bike"><meta property="og:image:alt" content="Kids cheer">', '/x');
  const ok = findings('<img alt="A person in a red beanie fixes a hub, seen through the spokes"><meta property="og:image:alt" content="A mechanics class in the shop">', '/x');
  const staff = findings('<img alt="Colin Alber, a man with a beard">', '/staff-board');
  if (bad.length !== 2 || ok.length || staff.length) { console.error('check-alt: self-test failed', { bad, ok, staff }); process.exit(1); }
  console.log('check-alt: self-test passes');
  process.exit(0);
}

if (!fs.existsSync(OUT)) { console.error(`check-alt: ${OUT} is not there. Run "pnpm build".`); process.exit(1); }
const pages = fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html') && !/^admin\b/.test(f));
const bad = [];
for (const f of pages) {
  const page = '/' + f.replace(/\/?index\.html$/, '').replace(/\.html$/, '');
  bad.push(...findings(fs.readFileSync(path.join(OUT, f), 'utf8'), page === '/' ? '/' : page.replace(/\/$/, '')));
}
for (const b of bad) console.error(`check-alt: ${b}`);
console.log(bad.length ? `check-alt: ${bad.length} photo description(s) name a gender or an age. Describe the action and the scene instead (docs/photos.md).` : `check-alt: ${pages.length} pages, every photo description outside the Team page names no gender and no age.`);
process.exit(bad.length ? 1 : 0);
