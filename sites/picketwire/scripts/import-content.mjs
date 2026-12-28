#!/usr/bin/env node
// Builds src/content/shows.json and src/content/news/*.md from the saved crawl of picketwireplayers.org (docs/crawl/).
// Every description is a word-for-word cut from Picketwire's own page: [file, first words, last words].
// Posts that read like a cast list are not republished (some cast members are minors). Their addresses go to the show's page.
import fs from 'node:fs';
import vm from 'node:vm';

const P = 'pages/', Q = 'posts/';
const spring = P + 'spring-production', summer = P + 'summer-production', fall = P + 'fall-production', winter = P + 'winter-production';
// id: { director, about: [[file, start, end], …], posts: /slug pattern/ }
const X = {
  'noises-off': { director: 'Cory Higgs', about: [[Q + 'may-22nd-23rd-24th-noises-off-directed-by-corey-higgs', 'Called the funniest farce', 'classically comic play.']], posts: /noises-off/ },
  'les-miserables': { director: 'Tracey Salzbrenner', about: [[Q + 'picketwire-players-produce-les-miserables', 'Based on Victor Hugo’s', 'and many more.']], posts: /les-mis|salo-and-hutch|do-you-hear|family-affair|all-about-the-music-for|music-is-soaring|center-needs-you|tom-jeffers|2014-summer/ },
  'coming-home': { about: [], posts: /coming-home/ },
  'murder-mystery-at-the-murder-mystery': { director: 'Elizabeth Randall', about: [[Q + 'murder-mystery-opens-this-week-at-picketwire', '“Murder Mystery at the Murder Mystery” is a classic', 'accents so bad?”.']], posts: /murder-mystery|fall-play-august|theatrically-inclined/ },
  'yes-virginia-there-is-a-santa-claus': { about: [[Q + 'yes-virginia-based-on-true-events', 'In 1897 Virginia', 'it’s so.”']], posts: /virginia|christmas-musical/ },
  'valentine-variety-show': { about: [], posts: /valentine/ },
  'steel-magnolias': { director: 'Brenda Erwin', about: [[Q + 'picketwire-presents-steel-magnolias-this-spring', 'STEEL MAGNOLIAS focuses', 'strong as steel.']], posts: /steel-magnolias/ },
  'into-the-woods': { director: 'Tracey Salzbrenner', about: [[Q + 'magic-comes-to-picketwire-this-summer', 'The story follows a baker', 'stories collide.']], posts: /in-the-woods-there|magic-comes/ },
  'on-golden-pond-2016': { director: 'Brenda Erwin', about: [[Q + 'on-golden-pond-april-21-22-23', 'Lovable curmudgeon', 'love, and family.']], posts: /golden-pond/ },
  'the-legend-of-sleepy-hollow': { director: 'Ashley Jo Owen-Kelley', about: [[Q + 'picktwire-players-perform-the-legend-of-sleepy-hollow', 'The story follows an itinerant', 'change his mind.']], posts: /sleepy-hollow/ },
  'make-me-an-instrument': { about: [[Q + 'make-me-an-instrument-december-1-2-3', 'This is an original Christmas musical', 'by Lindy Nelson.']], posts: /instrument/ },
  'the-great-gatsby': { about: [], posts: /gatsby/ },
  'bonnie-and-clyde': { director: 'Tracey Salzbrenner', about: [[Q + 'bonnie-and-clyde-auditions', 'America’s most notorious', 'rockabilly music.']], posts: /bonnie/ },
  'a-christmas-carol': { about: [], posts: /christmas-carol|december-is-here/ },
  'the-odd-couple-female-version': { director: 'Susie Sarlo', about: [[Q + 'picketwire-opens-50th-season-with-neil-simon-comedy', 'this version of Neil', 'their differences.']], posts: /odd-couple|neil-simon|season-starts$/ },
  '50-fabulous-years': { about: [], posts: /50th-anniversary|having-a-party|opening-weekend|calling-all-picketwire-players$/ },
  'my-fair-lady-2018': { director: 'Tracey Salzbrenner', about: [[Q + 'my-fair-lady-days-away', 'Originally produced on Broadway', 'musicals of all time.']], posts: /my-fair-lady|may-time/ },
  'dracula': { director: 'Ashley Jo Kelley', about: [[Q + 'prepare-for-dracula', 'Bram Stoker’s “Dracula” flies', 'Halloween season.']], posts: /dracula/ },
  'nuncrackers': { director: 'Desiree Goheen', about: [[Q + 'goheen-to-bring-new-twist-to-picketwire-classic', 'The show follows the nuns', 'hilarity ensues.']], posts: /nuncrackers|goheen|holiday-spectacular/ },
  'picketwires-got-talent': { director: 'Picketwire Board of Directors', about: [[spring, 'Hitting the stage this spring!', 'future Picketwire Players!']], posts: /got-talent|shows-talent|live-auditions|auditions-for-spring|tickets-now-on-sale$/ },
  'mamma-mia': { director: 'Tracey Salzbrenner', about: [[summer, 'ABBA’s hits tell', 'an unforgettable show.']], posts: /mamma-mia/ },
  'the-crucible': { director: 'Heather Pidcock-Reed', about: [[fall, 'The story focuses upon', 'host of others.']], posts: /crucible/ },
  'a-christmas-story': { director: 'Brenda Erwin', about: [[winter, 'Humorist Jean Shepherd’s', 'theatrical holiday perennial.']], posts: /a-christmas-story|major-award|triple-dog/ },
  'the-39-steps': { director: 'Heather Pidcock-Reed', about: [[spring, 'This hilarious Monty Python-esque', 'inanimate object.']], posts: /39-steps|audition-as$|^4624|july-1$|june-10/ },
  'nightfall-with-edgar-allan-poe': { director: 'Rebecca Ayala', about: [[fall, 'Edgar Allan Poe stands alone', 'at the door.']], posts: /nightfall|update-8-3/ },
  'drinking-habits': { director: 'Angelica Leija', about: [[spring, '“Drinking Habits” features', 'lost loves.']], posts: /drinking-habits/ },
  'picketwires-masked-singer': { director: 'Picketwire Board of Directors', about: [[summer, 'Adapted from the popular TV show', 'voting, and grub!']], posts: /masked-singer-coming|dinner-and-a-show/ },
  'all-together-now': { about: [[Q + 'all-together-now', 'All Together Now! features songs', 'and many more!']], posts: /all-together-now|group-song|auditions-coming-soon/ },
  'almost-maine': { director: 'Kelly Jo Smith', about: [[Q + 'coming-soon-to-picketwire', 'Almost, Maine is a quiet', 'aches of life.']], posts: /almost-maine|coming-soon-to-picketwire$/ },
  'matilda-the-musical': { director: 'Tracey Salzbrenner', about: [[summer, 'Matilda is a little girl', 'saving grace!']], posts: /matilda/ },
  'the-haunting-of-hill-house': { director: 'Heather Pidcock-Reed', about: [[fall, 'A chilling and mystifying', 'in the past.']], posts: /hill-house/ },
  'elf-the-musical': { director: 'Desiree Goheen', about: [[winter, 'This production will tell the story of Buddy', 'inner elf.']], posts: /elf-the-musical/ },
  'next-to-normal': { director: 'Tracey Salzbrenner', about: [[spring, 'Next to Normal explores', 'suburban life.']], posts: /next-to-normal/ },
  'the-play-that-goes-wrong': { director: 'Natalie Summers', about: [[summer, 'Welcome to opening night', 'aching with laughter!']], posts: /goes-wrong|july-comedy|audition-for$/ },
  'jekyll-hyde-the-musical': { director: 'Heather Pidcock-Reed', about: [[fall, 'The epic struggle', 'Mr. Hyde.']], posts: /jekyll/ },
  'peter-pan': { director: 'Rebecca Ayala', about: [[winter, 'Peter Pan captures', 'to their home.']], posts: /peter-pan/ },
  'the-underpants': { director: 'Ashley Kelley', about: [[spring, 'Legendary comedian', 'romantic fever.']], posts: /underpants/ },
  'oklahoma': { director: 'Tracey Salzbrenner', about: [[summer, 'Rodgers & Hammerstein’s first', 'a new land.']], posts: /oklahoma/ },
  'the-sneaky-citizens-of-saddlesore-city': { director: 'Natalie Summers', about: [[fall, 'It’s the year 1890', 'nose-in-the-air, fancy, rich lady from buying the place.']], posts: /sneaky/ },
  'picketwires-masked-singer-christmas-edition': { director: 'Picketwire Board of Directors', about: [[winter, 'Picketwire’s Masked Singer features local', 'audience anonymously.']], posts: /singer-ce|exciting-week/ },
  'the-wisdom-of-eve': { director: 'Susie Sarlo', about: [[spring, 'An engrossing and revealing', 'Broadway stardom.']], posts: /wisdom-of-eve|spring-production$|auditions-begin-tonight/ },
  'anastasia-the-musical': { director: 'Heather Pidcock-Reed', about: [[summer, 'From Tony winners', 'love and family.']], posts: /anastasia|hunt/ },
  'the-little-town-of-christmas': { director: 'Julie Meiklejohn', about: [[Q + 'opening-tonight-picketwires-winter-production', '“The Little Town of Christmas” is set', 'Christmas time.']], posts: /little-town|winter-production|dinner-package/, when: 'December 11 to 14, 2025' },
  'the-best-christmas-pageant-ever': { about: [[winter, 'In this hilarious Christmas classic', 'story of Christmas!']], posts: /^$/, when: 'December 11 to 14, 2025' },
  'come-from-away': { about: [[Q + 'come-from-away-opens-tonight', 'Come From Away is based', 'a global family.']], posts: /come-from-away|surprise-is-out|25th-anniversary/ },
  'footloose': { director: 'Tracey Salzbrenner', about: [[Q + 'footloose-opens-tonight', 'Based on the beloved 1984', 'cutting loose.']], posts: /footloose/ },
  'fahrenheit-451': { director: 'Ashley Jo Kelley', about: [[Q + 'picketwire-to-hold-auditions-for-fahrenheit-451', 'Fahrenheit 451 is the temperature', 'right to think.']], posts: /fahrenheit/ },
  'lost-in-the-bermuda-triangle': { about: [[Q + 'lost-in-the-bermuda-triangle-opens-tonight', 'The ship is ready', 'middle of the action.']], posts: /bermuda/ },
};
// Shows with their own cut-outs get their own wall color.
const CAST = {
  'footloose': { wall: '#a9dd63', cast: [['dancers', 981, 606, 'Three dancers in jeans lunge toward us']] },
  'a-christmas-story': { wall: '#7fd1a2', cast: [['lamp', 694, 1018, 'A kneeling man gazes up at a glowing lamp shaped like a leg']] },
  'les-miserables': { wall: '#ffa3bd', cast: [['coat', 336, 864, 'A man in a magenta coat'], ['gown', 848, 1200, 'A woman in a teal gown throws her arms wide']] },
  'the-wisdom-of-eve': { wall: '#ff8d6b', cast: [['book', 531, 1200, 'In black and white, a woman in a polka-dot dress holds a small book'], ['martini', 576, 1016, 'In black and white, a woman with curled blonde hair holds a martini glass']] },
  'lost-in-the-bermuda-triangle': { wall: '#7ccdf0', cast: [['pirates', 1689, 1200, 'Ten smiling people dressed as pirates, a ship’s captain, and tourists']] },
  'the-sneaky-citizens-of-saddlesore-city': { wall: '#ffb057', cast: [['sign', 1247, 1200, 'Two men in caps swing hammers over a painted show sign for The Sneaky Citizens of Saddlesore City']] },
};

const MORE = {
  'les-miserables': [['stage-innkeepers-lamplight', 'A woman in a kerchief, an innkeeper in an apron, and a man in rags talk in warm light.'], ['stage-tricorn-top-hat-trio', 'A man in a top hat, a woman crouched on the floor, a figure in a cape, and a soldier in a tricorn hat.'], ['stage-young-man-red-flag', 'A young man with a rosette on his collar sings beside a red flag.'], ['stage-woman-in-cap', 'A woman in a cap and white shawl sings, close up.']],
  'the-sneaky-citizens-of-saddlesore-city': [['putting-up-the-sign-tall', 'Two men on ladders hammer a painted show sign into place beside the road.']],
};
const read = (f) => fs.readFileSync(`docs/crawl/${f}.md`, 'utf8').replace(/\s+/g, ' ');
const cut = ([f, a, b]) => {
  const t = read(f), i = t.indexOf(a), j = t.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error(`No match in ${f}: "${a}" … "${b}"`);
  const s = t.slice(i, j + b.length).trim();
  return s[0].toUpperCase() + s.slice(1);
};
const box = { window: {} };
vm.runInNewContext(fs.readFileSync('concepts/opus-2/data.js', 'utf8'), box);
const all = JSON.parse(JSON.stringify(box.window.SHOWS));
const yearOf = (s) => Number((s.when.match(/\d{4}/) || [])[0]) || null;

const index = JSON.parse(fs.readFileSync('docs/crawl/_index.json', 'utf8')).filter((p) => p.kind === 'posts' && p.slug !== '101-in-the-shade');
const showFor = (slug) => Object.keys(X).find((id) => X[id].posts.test(slug));

/* ---------- News ---------- */
// Board members and directors speak for Picketwire; anyone else named four times over is probably a cast.
const STAFF = /Salzbrenner|Goheen|Pidcock|Zamora|Erwin|Sarlo|Summers|Meiklejohn|Kelley|Ayala|Leija|Dean Rees|Jeff Jackson|Miller|Tanya|San Juan|La Junta|Arkansas Valley|Picketwire|Performing|Visual Arts|Box Office|Patron|Colorado|Santa Claus|Broadway/;
const NOT_NAMES = /^(The|A|An|In|On|At|Of|And|For|To|With|By|Join|Buy|Get|Board|Annual|Mickie|Masked|Les|Drinking|Edgar|Allan|Into|Bonnie|My|Peter|Next|Little|Best|Hill|Musical|Theatre|Community|Stage|Costume|Set|Lighting|House|Orchestra|Christmas|Gift|Otero|New|Dear|Letter|Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|January|February|March|April|May|June|July|August|September|October|November|December)$/;
fs.rmSync('src/content/news', { recursive: true, force: true });
fs.mkdirSync('src/content/news', { recursive: true });
// The crawl cut very long file names short.
const files = fs.readdirSync('docs/crawl/posts');
const fileOf = (slug) => files.find((f) => f === `${slug}.md`) || files.find((f) => slug.startsWith(f.slice(0, -3)) && f.length > 70);
// Read by hand on December 28, 2026.
const FINE = new Set(['picketwire-board-nominations-2027-2029-submit-your-letter-of-intent', 'picketwire-gets-a-facelift', 'a-walk-in-the-woods-cancelled', 'tickets-now-on-sale-for-winter-production', 'auditions-on-the-way-for-picketwires-winter-production', 'the-music-of-the-night', 'annual-meeting-and-mickie-awards-feb-26', 'picketwires-having-a-party', 'opening-weekend', 'tickets-now-on-sale-for-oklahoma']);
const HOLD = new Set(['picketwire-shows-talent', 'picketwire-presents-steel-magnolias-this-spring', 'meet-the-talented-cast-of-next-to-normal']);
const held = {}, kept = [];
for (const p of index) {
  const show = showFor(p.slug);
  const where = show ? `/shows/${show}/` : /mickie|award/.test(p.slug) ? '/awards/' : /season|clue|directors/.test(p.slug) ? '/shows/' : '/news/';
  let body = fs.readFileSync(`docs/crawl/posts/${fileOf(p.slug)}`, 'utf8').split('\n').slice(4).join('\n');
  if (HOLD.has(p.slug) || p.omitted || /Text not copied/.test(body)) { held[p.slug] = where; continue; }
  body = body.split('\n').map((l) => l.replace(/\s+$/, '').replace(/^ (?=\S)/, ''))
    .filter((l) => !/^\s*(Contact Us|Facebook|Donate|Buy Now|Buy Tickets|PURCHASE NOW|Purchase Now|Tickets|Click Here!?|Grab your tickets!|Get Tickets|♬.*|Modified:.*|Published:.*)\s*$/i.test(l) && !/^\s*https?:\/\/\S+\.(png|jpe?g|gif)\s*$/i.test(l) && !/^@picketwire_players/.test(l))
    .join('\n').replace(/\n{3,}/g, '\n\n').replace(/^#{1,2} /gm, '### ').trim();
  const names = new Set([...body.matchAll(/\b([A-Z][a-z’'é]+(?: Jo)?) (?:[A-Z]\. )?([A-Z][a-z’'é]+(?:-[A-Z][a-z]+)?)\b/g)].filter((m) => !NOT_NAMES.test(m[1]) && !NOT_NAMES.test(m[2]) && !STAFF.test(m[0])).map((m) => m[0]));
  if (!FINE.has(p.slug) && (/\b[A-Z][a-z]+ [A-Z][a-z’]+ ?(?:\((?!Dr|a |the )[A-Z][^)]{2,40}\)|as [A-Z])/.test(body) || names.size > 7 || body.replace(/\W/g, '').length < 60)) { held[p.slug] = where; continue; }
  kept.push(p.slug);
  const title = p.title.replace(/&amp;/g, '&').replace(/&#8217;/g, '’').trim() || (p.slug === '4624-2' ? 'July 20, 2020' : p.slug);
  fs.writeFileSync(`src/content/news/${p.slug}.md`, `---\ntitle: ${JSON.stringify(title)}\ndate: "${p.date}"\n${show ? `show: ${show}\n` : ''}---\n\n${body}\n`);
}
fs.writeFileSync('src/content/held-posts.json', JSON.stringify(held, null, 1) + '\n');

/* ---------- Shows ---------- */
fs.mkdirSync('public/photos', { recursive: true });
const sizes = JSON.parse(fs.readFileSync('src/content/photo-sizes.json', 'utf8').replace(/^$/, '{}'));
const out = all.filter((s) => yearOf(s) || s.when !== 'Year not given').map((s) => {
  const x = X[s.id];
  const base = { id: s.id, title: s.title, when: x?.when ?? s.when, year: yearOf({ when: x?.when ?? s.when }), fact: s.fact };
  if (!x) return base;
  return { ...base, page: true, director: x.director, about: x.about.map(cut), source: s.url, photos: [...(s.photos || []).map((p) => ({ name: p.src.split('/').pop(), alt: p.alt })), ...(MORE[s.id] || []).map(([name, alt]) => ({ name, alt }))].map((p) => ({ ...p, ...sizes[p.name] })), ...CAST[s.id] };
}).filter((s) => !/^Before/.test(s.when) || s.id);
fs.writeFileSync('src/content/shows.json', JSON.stringify(out, null, 1) + '\n');
console.log(`${out.length} shows (${out.filter((s) => s.page).length} with pages), ${kept.length} posts kept, ${Object.keys(held).length} held`);

/* ---------- Pages kept whole ---------- */
fs.mkdirSync('src/content/pages', { recursive: true });
for (const f of ['founder-mickie-miller-knight', 'the-past-year', 'powering-picketwire']) {
  const t = fs.readFileSync(`docs/crawl/pages/${f}.md`, 'utf8').split('\n').slice(4).filter((l) => !/^\s*(300|1000|Zach|https?:\/\/\S+\.(png|jpe?g|gif))\s*$/i.test(l)).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  fs.writeFileSync(`src/content/pages/${f}.md`, `---\ntitle: ${JSON.stringify({ 'founder-mickie-miller-knight': 'Founder Mickie Miller-Knight', 'the-past-year': 'The Past Year', 'powering-picketwire': 'Powering Picketwire' }[f])}\n---\n\n${t}\n`);
}
