// Built the first content files (src/content/pages, and the pantry, staff,
// and newsletter lists in src/content/settings) from the crawl of La Puente's
// own site in docs/crawl, line by line, so every sentence on a page is one
// they wrote. It was run once. The content files are now the source: this
// script overwrites them, so it refuses to run without --force.
//   node scripts/import-crawl.mjs --force
//
// The only changes it makes to their words are listed in docs/copy-changes.md,
// which it writes: em dashes and spaced en dashes become commas, periods, or
// "to" (the house style has neither), and invisible characters are removed.
// Their typos stay as written; HANDOFF.md lists them under "Suggested edits".
import fs from 'node:fs';
if (!process.argv.includes('--force')) { console.error('import-crawl: this overwrites src/content/pages and three settings files. Run with --force if that is what you want.'); process.exit(1); }

const LGL = 'https://secure.lglforms.com/form_engine/s/';
const JOT = 'https://form.jotform.com/';
const OFFICIAL = 'https://www.lapuentehome.org';
const VOLFORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf0Sjlj5xg2UMUd6O7xcxuEagzi5x2_xPGO0XdZw_8FDMuiNg/viewform';
const INDEED = 'https://www.indeed.com/cmp/La-Puente-Inc./jobs';
const STATEMENT = 'https://drive.google.com/file/d/1Ah9fZa_7qfIDO8JpF5JV4zHnXRewveBI/view';

// --- reading their words -------------------------------------------------
const changes = [];
// Where a dash sits between two clauses, a comma would join two sentences, so these get their own fix.
const exact = [
  ['locally crafted goods—100% of net profits', 'locally crafted goods. 100% of net profits'],
  ['second-hand goods—100% of net profits', 'second-hand goods. 100% of net profits'],
  ['Sam S. Bloom Foundation — Motivated Families Initiative', 'Sam S. Bloom Foundation: Motivated Families Initiative'],
  ['dollar-for-dollar — it\'s like', 'dollar-for-dollar; it\'s like'],
  ['reach out—it’s always worth asking', 'reach out; it’s always worth asking'],
  ['10:00 a. m. – 2:00 p. m.', '10:00 a. m. a 2:00 p. m.'],
  ['10am – 3pm', '10am to 3pm'],
];
let where = '';
function clean(raw, at) {
  let s = raw.replace(/[​‌‍﻿]/g, '').replace(/ /g, ' ').replace(/ {2,}/g, ' ').trim();
  const before = s;
  for (const [a, b] of exact) s = s.split(a).join(b);
  s = s.replace(/ ?— ?/g, ', ').replace(/ – /g, ', ');
  if (s !== before) changes.push({ at, before, after: s });
  return s;
}
let cur = [];
const use = (name) => { cur = fs.readFileSync(`docs/crawl/${name}.md`, 'utf8').split('\n'); where = name; };
const has = (n) => cur[n - 1] !== undefined && clean(cur[n - 1], '').length > 0;
const t = (n) => { if (!has(n)) throw new Error(`${where}: line ${n} is empty`); return clean(cur[n - 1], `${where}, line ${n}`); };
const range = (a, b) => { const out = []; for (let n = a; n <= b; n++) if (has(n)) out.push(n); return out; };
const meta = (label) => clean((cur.find((l) => l.startsWith(`${label}: `)) ?? '').slice(label.length + 2), `${where}, ${label}`);

// --- blocks ---------------------------------------------------------------
const P = (text) => ({ type: 'p', text });
const p = (...ns) => ns.map((n) => P(t(n)));
const ps = (a, b) => p(...range(a, b));
const h3 = (n) => [{ type: 'h3', text: t(n) }];
const H3 = (text) => [{ type: 'h3', text }];
const h4 = (n) => [{ type: 'h4', text: t(n) }];
const ul = (a, b, cols = false) => [{ type: 'ul', items: range(a, b).map(t), ...(cols ? { cols: true } : {}) }];
const pairs = (...ab) => [{ type: 'pairs', items: ab.map(([a, b]) => ({ term: t(a), text: t(b) })) }];
const labeled = (a, b) => [{ type: 'pairs', items: range(a, b).map((n) => { const s = t(n); const i = s.indexOf(': '); return { term: s.slice(0, i), text: s.slice(i + 2) }; }) }];
const note = (n) => [{ type: 'note', text: t(n) }];
const q = (a, b, lang) => ({ type: 'quote', text: t(a).replace(/^["“]|["”]$/g, ''), by: t(b).replace(/^- /, ''), ...(lang ? { lang } : {}) });
const act = (...links) => [{ type: 'actions', links: links.map(([label, href, style = 'link']) => ({ label, href, style })) }];
const photo = (name, small = false) => [{ type: 'photo', name, ...(small ? { small } : {}) }];
/** Makes the first use of a phrase, in these blocks, a link. */
function link(blocks, phrase, href) {
  for (const b of blocks.flat()) {
    for (const key of ['text']) if (typeof b[key] === 'string' && b[key].includes(phrase) && !b[key].includes(`[${phrase}]`)) { b[key] = b[key].replace(phrase, `[${phrase}](${href})`); return blocks; }
    if (b.items) for (let i = 0; i < b.items.length; i++) if (typeof b.items[i] === 'string' && b.items[i].includes(phrase)) { b.items[i] = b.items[i].replace(phrase, `[${phrase}](${href})`); return blocks; }
  }
  throw new Error(`${where}: no block holds "${phrase}"`);
}
const S = (heading, blocks, more = {}) => ({ heading, ...more, blocks: blocks.flat() });
const quotes = (...qs) => ({ kind: 'quotes', blocks: qs });

const pages = [];
const page = (file, data) => pages.push({ file, data });
const title = () => meta('Title').replace(/ \| La Puente$/, '');

// --- the nine programs ------------------------------------------------------
// Each program page keeps the order of La Puente's own page: what the program
// offers, "Learn More About our Services", three quotes, "What can I do to
// help?", and "Digging Deeper". The signboard shows the program's tagline;
// the phone, address, and hours come from src/content/programs.
const VOL = '/volunteer-careers/community-volunteers';
const FB_MILAGROS = 'https://www.facebook.com/Milagroscoffeehouse';
const FB_RAINBOW = 'https://www.facebook.com/RainbowsEndThriftSLV/';
const wl = (slug) => JSON.parse(fs.readFileSync(`src/content/programs/${slug}.json`, 'utf8')).wishlist;
const H = (n, id) => [{ type: 'h3', text: t(n), ...(id ? { id } : {}) }];
const volunteerLine = (...ns) => [...H3('Volunteer'), ...p(...ns), ...act(['Volunteer with La Puente', VOL])];
const wishLine = (n, slug) => link(p(n), 'Amazon Wish List', wl(slug));
const prog = (slug, heading, tagline, sections) => page(`programs/${slug}`, { path: `/programs/${slug}`, layout: 'program', title: title(), description: meta('Meta description'), heading, lede: tagline, sections });

use('programs__community-shelter');
prog('community-shelter', t(9), t(36), [
  S(t(34), [p(11, 13), pairs([38, 40], [42, 44], [46, 48], [50, 52])], { id: 'services' }),
  S(t(54), [
    H(55, 'guests'), h4(57), ul(59, 61), p(65, 67), ul(69, 76, true),
    H(77, 'cot-nights'), p(79, 83, 87, 91), note(95),
    H(98, 'day-services'), p(100), labeled(104, 128),
    H(130, 'hours'), p(132),
  ], { id: 'more' }),
  quotes(q(135, 137, 'es'), q(140, 142), q(145, 147)),
  S(t(149), [volunteerLine(152, 156), h3(159), p(161), ul(163, 178, true), p(180, 182), wishLine(184, 'community-shelter')], { id: 'help' }),
  { kind: 'give', heading: t(187), blocks: p(189) },
  S(t(202), [h3(207), p(209), h3(212), p(214, 218, 222)], { sub: t(204), id: 'background' }),
]);

use('programs__food-bank-network-of-the-slv');
prog('food-bank-network-of-the-slv', t(9), t(37), [
  { kind: 'pantries', heading: t(65), sub: t(62), id: 'pantries' },
  S(t(132), [p(133, 134), H(136, 'hours'), p(138)], { id: 'first-visit' }),
  S('Alamosa County Commodities', [
    [{ type: 'pairs', items: [{ term: t(142), text: `${t(143)}, ${t(144)}` }] }],
    p(146), h4(148), p(150),
    link(p(152), 'Check your eligibility for TEFAP here', 'https://cdhs.colorado.gov/TEFAP'), link(p(153), 'Check your eligibility for CSFP/Everyday Eats/Senior Commodities here', 'https://cdhs.colorado.gov/CSFP'), link(p(154), 'Read the Full Nondiscrimination Statement here', STATEMENT),
  ], { id: 'commodities' }),
  S('Programa de Suplementos Básicos de Alimentos en el Condado de Alamosa', [
    p(156), h4(158), [{ type: 'pairs', items: [{ term: t(160), text: `${t(161)}, ${t(162)}` }] }], p(164),
    link(p(166), 'Verifique su elegibilidad para TEFAP aqui', 'https://cdhs.colorado.gov/TEFAP'), link(p(167), 'Verifique su elegibilidad para CSFP/Everyday Eats/Senior Commodities aqui', 'https://cdhs.colorado.gov/CSFP'), link(p(169), 'Lee la declaración completa de no discriminación aqui', STATEMENT),
  ], { id: 'suplementos', lang: 'es' }),
  S(t(35), [p(11, 13), pairs([39, 41], [43, 45], [47, 49], [51, 53])], { id: 'services' }),
  quotes(q(171, 173), q(176, 178), q(181, 183)),
  S(t(185), [volunteerLine(188, 192), h3(195), p(197), ul(201, 205), link(p(206), 'Click here to see our FULL LIST!', 'https://drive.google.com/file/d/1CONBzrTyGTwwEoyYHErSEI61NBdw5UZn/view'), p(208), ul(210, 213), p(215, 217), wishLine(219, 'food-bank-network-of-the-slv')], { id: 'help' }),
  { kind: 'give', heading: t(222), blocks: p(224) },
  S(t(231), [h3(235), p(237), h3(239), p(241, 245, 249), p(251), link(p(255).map((b) => ({ ...b, text: b.text.replace(/ >$/, '') })), 'Read the Full Nondiscrimination Statement here', STATEMENT), h3(257), p(259)], { sub: t(233), id: 'background' }),
]);

use('programs__crisis-prevention');
prog('crisis-prevention', t(10), t(36), [
  S(t(57), [
    [P(t(59).replace('Reach out to us using the form below. ', ''))],
    act(['Submit a request on lapuentehome.org', `${OFFICIAL}/programs/crisis-prevention`, 'button']),
    [{ type: 'pairs', items: [{ term: t(19), text: t(21) }, { term: t(17), text: t(18) }] }],
  ], { id: 'request' }),
  S(t(15), [p(12), pairs([39, 42], [44, 47], [49, 51], [53, 55])], { id: 'services' }),
  S(t(65), [
    H(66, 'eligibility'), p(68), H(70, 'employment'), p(72, 76), H(79, 'homelessness-prevention'), p(81), H(83, 'veterans'), p(85),
    H(88, 'housing'), p(90), H(93, 'energy'), p(95), H(97, 'other'), p(99), H(102, 'hours'), p(104),
  ], { id: 'more' }),
  quotes(q(107, 109), q(112, 114), q(117, 119)),
  S(t(121), [volunteerLine(124, 128), h3(131), p(133), ul(137, 142, true), p(144, 146), wishLine(148, 'crisis-prevention')], { id: 'help' }),
  { kind: 'give', heading: t(151), blocks: p(153) },
  S(t(164), [h3(169), p(171), h3(174), p(176)], { sub: t(166), id: 'background' }),
]);

use('programs__adelante-family-resource-center');
prog('adelante-family-resource-center', t(9), t(33), [
  S(t(31), [p(11), pairs([35, 37], [39, 41], [43, 45])], { id: 'services' }),
  S(t(47), [H(48, 'supportive-housing'), p(50, 52), ul(54, 59, true), H(60, 'family-resource-center'), p(62), ul(64, 66), H(67, 'hours'), p(69)], { id: 'more' }),
  quotes(q(72, 74), q(77, 79), q(82, 84)),
  S(t(86), [volunteerLine(89, 93), h3(96), p(98), ul(102, 110, true), p(112, 114), wishLine(116, 'adelante-family-resource-center')], { id: 'help' }),
  { kind: 'give', heading: t(119), blocks: p(121) },
  S(t(131), [h3(136), p(138), h4(140), ul(141, 145)], { sub: t(133), id: 'background' }),
  S(t(147), [p(149), h3(153), p(155), h3(159), p(161, 163, 164, 165, 167)], { id: 'ruth-bloom-fund' }),
]);

use('programs__pals-childrens-program');
prog('pals-childrens-program', t(9), 'Fostering Social Emotional Growth Through Mentorship and Adventure', [
  S(t(16), [p(11, 13, 34), pairs([36, 38], [40, 42], [44, 46], [48, 50])], { id: 'services' }),
  S(t(52), [
    H(53, 'activities'), h4(55), link(ul(58, 67, true), 'Sources of Strength', 'https://sourcesofstrength.org/'),
    H(68, 'referral'), p(70, 74),
    H(77, 'staff'), link(link(p(79), 'Trust Based Relational Intervention', 'https://child.tcu.edu/about-us/tbri/'), 'Sources of Strength', 'https://sourcesofstrength.org/'), p(83),
    H(86, 'pals-2'), p(88, 92), H(94, 'hours'), p(96),
  ], { id: 'more' }),
  quotes(q(99, 101), q(104, 106), q(109, 111)),
  S(t(113), [volunteerLine(116, 120, 124), h3(127), p(129, 133), ul(135, 140), p(142, 144), wishLine(146, 'pals-childrens-program')], { id: 'help' }),
  { kind: 'give', heading: t(149), blocks: p(151) },
  S(t(162), [h3(167), p(169), h3(172), p(174, 178, 182, 186)], { sub: t(164), id: 'background' }),
]);

use('programs__street-outreach');
prog('street-outreach', t(9), t(33), [
  S(t(14), [p(11), pairs([35, 37], [39, 41], [43, 45], [47, 49])], { id: 'services' }),
  S(t(51), [
    H(52, 'truck'), p(54), ul(56, 57),
    H(58, 'office'), p(59, 60, 61),
    H(63, 'supplies'), h4(65), ul(67, 69), h4(71), ul(73, 79), note(82), photo('street-outreach-camp', true),
    H(85, 'case-management'), ul(86, 93, true), H(95, 'hours'), p(97),
  ], { id: 'more' }),
  quotes(q(99, 101), q(104, 106), q(109, 111)),
  S(t(113), [volunteerLine(116, 120), h3(123), p(125, 129), ul(131, 139, true), p(141, 143), wishLine(145, 'street-outreach')], { id: 'help' }),
  { kind: 'give', heading: t(148), blocks: p(150) },
  S(t(161), [h3(166), p(168), h3(171), p(173, 177, 181, 185), ul(187, 193)], { sub: t(163), id: 'background' }),
]);

use('programs__vegi');
prog('vegi', t(9), t(36), [
  S(t(34), [p(11, 13), pairs([38, 40], [42, 44], [46, 48], [50, 53])], { id: 'services' }),
  S(t(55), [H(56, 'partnerships'), p(58, 62), H(64, 'garden-nights'), p(66), H(68, 'hours'), p(70)], { id: 'more' }),
  quotes(q(73, 75), q(78, 80), q(83, 85)),
  S(t(87), [volunteerLine(90, 94), h3(97), p(99), ul(103, 107), p(109, 111), wishLine(113, 'vegi')], { id: 'help' }),
  { kind: 'give', heading: t(116), blocks: p(118) },
  S(t(125), [h3(130), p(132), h3(135), p(137), h3(140), p(142)], { sub: t(127), id: 'background' }),
]);

use('programs__rethreads');
prog('rethreads', t(9), t(35), [
  S(t(33), [p(11), [P(t(13).replace(' Click "Need services" to see a list of items we often have in our inventory.', ''))], ul(37, 40, true)], { id: 'services' }),
  S(t(41), [
    H(42, 'inventory'), p(44), ul(46, 51), p(53),
    H(55, 'eligible'), p(57),
    H(60, 'shopping'), p(62, 66),
    H(69, 'open'), p(71),
  ], { id: 'more' }),
  quotes(q(74, 76), q(79, 81), q(84, 86)),
  S(t(88), [volunteerLine(91, 95), h3(98), p(100, 104, 108, 112), act(['Needs list', '/support-us/in-kind-donations#re-threads'], ['Amazon Wish List', wl('rethreads')]), h3(116), p(118, 122), act(['Donate', '/donate', 'donate'])], { id: 'help' }),
  S(t(125), [h3(130), p(132), h3(134), p(136, 140), h3(143), p(145, 149)], { sub: t(127), id: 'background' }),
]);

use('programs__social-enterprises');
prog('social-enterprises', t(9), 'Embodying La Puente’s Values & Generating Funds to Support Our Community', [
  S(t(33), [p(11, 13, 35), [{ type: 'pairs', items: [[37, 38, 39, 40], [41, 42, 43], [44, 45, 46], [47, 48, 49]].map(([a, ...rest]) => ({ term: t(a), text: rest.map(t).join('. ') })) }]], { id: 'locations' }),
  S(t(50), [H(51, 'milagros'), p(53, 57, 61, 65), photo('milagros-barista-sandwich'), H(69, 'rainbows-end'), p(71, 75), photo('rainbows-end-thrift'), H(78, 'why'), p(80)], { id: 'more' }),
  quotes(q(82, 84), q(87, 89), q(92, 94)),
  S(t(96), [h3(97), p(99, 103, 107), act(['Milagros’ Facebook page', FB_MILAGROS], ['Rainbow’s End Facebook page', FB_RAINBOW]),
    h3(111), p(113), ul(117, 126, true), [{ type: 'h4', text: `${t(128)} ${t(130)}` }],
    [{ type: 'ul', items: [`${t(134).replace(/ \|$/, '')}, ${t(136)}`, `${t(140).replace(/ \|$/, '')}, ${t(142)}`, `${t(146).replace(/ \|$/, '')}, ${t(148)}`] }], p(152),
    h3(155), p(157, 161, 165)], { id: 'help' }),
]);

// --- hubs ---------------------------------------------------------------------
const hub = (items) => ({ kind: 'hub', items });
const item = (titleLine, textLine, href, label) => ({ title: typeof titleLine === 'number' ? t(titleLine) : titleLine, text: typeof textLine === 'number' ? t(textLine) : textLine, href, ...(label ? { label } : {}) });

use('programs');
page('programs', {
  path: '/programs', layout: 'programs', title: 'Programs', description: 'La Puente’s nine programs: Community Shelter, Food Bank Network of the SLV, Adelante, Crisis Prevention, PALS, Street Outreach, VEGI, ReThreads, and Social Enterprises.',
  heading: t(9), lede: t(11), photos: ['pals-bus-mountains', 'food-bank-storefront'],
  sections: [
    S(t(58), [h3(59), p(61), act(['Milagros Coffee House', '/programs/social-enterprises#milagros'], ['Milagros Facebook Page', FB_MILAGROS]), h3(64), p(66), act(['Rainbow’s End Thrift Stores', '/programs/social-enterprises#rainbows-end'], ['Rainbow’s End Facebook Page', FB_RAINBOW])], { id: 'shop' }),
  ],
});

use('about-us');
page('about-us', {
  path: '/about-us', title: title(), description: meta('Meta description'), heading: t(9), lede: t(11), photos: ['big-group-under-cottonwoods'],
  sections: [hub([
    item(13, 15, '/about-us/who-we-are'), item(`${t(18)} ${t(19)}`, 21, '/about-us/voice-of-la-puente'), item(24, 26, '/about-us/events'),
    item(29, 31, '/about-us/book-a-tour'), item(34, 36, '/about-us/presentations'), item(39, 41, '/contact-us#leadership'),
  ])],
});

use('about-us__who-we-are');
const mission = S(`${t(16)} ${t(17)}`, [p(19, 21, 23), act(['Our Programs', '/programs'], ['Donate', '/donate'], ['Volunteer', VOL])], { sub: t(15), id: 'mission' });
const meet = S(t(44), [p(46), act(['La Puente Leadership', '/contact-us#leadership'], ['Volunteer', VOL])], { id: 'people' });
const head = { title: title(), description: meta('Meta description'), heading: t(9), lede: t(11) };
use('about-us__who-we-are__timeline');
const italic = (a, b, c) => P(`${t(a)} ${t(b)} ${t(c)}`);
page('about-us/who-we-are', {
  path: '/about-us/who-we-are', layout: 'story', ...head, photos: ['shelter-building'],
  sections: [
    mission,
    { kind: 'timeline', heading: 'Our Story', id: 'story', decades: [
      { decade: t(5), title: t(7), blocks: [...p(9, 11, 13, 15), ...photo('history-sister-lobato', true)] },
      { decade: t(17), title: t(19), blocks: [...p(21, 23), P(`${t(25)}${t(27)}`), ...p(29, 31)] },
      { decade: t(33), title: t(35), blocks: p(37, 39, 41, 43) },
      { decade: t(45), title: t(47), blocks: p(49, 51, 53, 55) },
      { decade: t(57), title: t(59), blocks: [...p(61), italic(63, 65, 67), ...p(69)] },
      { decade: t(71), title: t(73), blocks: p(75, 77, 79, 81) },
    ] },
    meet,
  ],
});

use('about-us__events');
page('about-us/events', {
  path: '/about-us/events', layout: 'events', title: title(), description: 'You’re invited! La Puente regularly hosts community events: HOPE Vigil, Community Christmas Party, Food Bank Network fundraiser, PALS Art Show, and more!',
  heading: 'Events', lede: t(11), photos: ['christmas-santa-group', 'thanksgiving-meal-dining-room'], sections: [],
});

use('about-us__book-a-tour');
page('about-us/book-a-tour', {
  path: '/about-us/book-a-tour', title: title(), description: meta('Meta description'), heading: t(10), lede: t(12), crumb: { label: 'About Us', href: '/about-us' }, photos: ['shelter-tour'],
  side: { actions: [{ label: 'Book a tour', href: `${JOT}261594719116059`, style: 'gold' }] },
  sections: [S(t(14), [p(16), act(['Volunteer', VOL], ['Work Groups', '/volunteer-careers/work-groups'])], { id: 'volunteer' })],
});

use('about-us__presentations');
page('about-us/presentations', {
  path: '/about-us/presentations', title: title(), description: meta('Meta description'), heading: t(10), lede: t(12), crumb: { label: 'About Us', href: '/about-us' }, photos: ['two-young-staff-street'],
  side: { actions: [{ label: 'Request a presentation', href: `${JOT}261594475695171`, style: 'gold' }] },
  sections: [
    S(t(15), [p(17, 19), h4(21), ul(23, 26), link(p(27), 'Fill out the form', `${JOT}261594475695171`), p(29)], { id: 'request' }),
    S(t(31), [p(33), act(['Donate', '/donate', 'donate'], ['Volunteer', VOL])], { id: 'support' }),
  ],
});

use('about-us__voice-of-la-puente');
const issues = JSON.parse(fs.readFileSync('docs/crawl/_links.json', 'utf8'))['about-us__voice-of-la-puente'].filter((l) => l.inMain && /digital version/.test(l.text));
const labels = range(33, 131).filter((n) => !/digital version/.test(cur[n - 1])).map(t);
if (issues.length !== labels.length) throw new Error(`voice: ${issues.length} links for ${labels.length} issues`);
const driveView = (href) => { const id = href.match(/\/d\/([\w-]+)/)?.[1] ?? href.match(/[?&]id=([\w-]+)/)?.[1]; if (!id) throw new Error(`voice: no file id in ${href}`); return `https://drive.google.com/file/d/${id}/view`; };
page('about-us/voice-of-la-puente', {
  path: '/about-us/voice-of-la-puente', layout: 'voice', title: title(), description: meta('Meta description'), heading: 'The Voice of La Puente', lede: t(9), crumb: { label: 'About Us', href: '/about-us' },
  side: { actions: [{ label: t(14), href: driveView(issues[0].href), style: 'gold' }, { label: 'Join our mailing list', href: `${JOT}261594381210150`, style: 'link' }] },
  sections: [
    S(t(16), [[P(t(11).replace(' Click on the cover image to view a digital copy. Or sign up below to join our mailing list to receive a physical copy in your mailbox!', ''))], act(['Join our mailing list to receive a physical copy', `${JOT}261594381210150`, 'button'])], { id: 'about' }),
    { kind: 'newsletters', heading: t(17), id: 'all-issues' },
  ],
});
fs.writeFileSync('src/content/settings/newsletters.json', JSON.stringify({ issues: labels.map((label, i) => ({ label, href: driveView(issues[i].href) })) }, null, 2) + '\n');

use('americorps');
const RAD = 'LxSZelucXqY';
page('americorps', {
  path: '/americorps', title: title(), description: meta('Meta description'), heading: t(9), lede: t(11), photos: ['americorps-group', 'americorps-two-members'],
  side: { title: t(25), actions: [{ label: 'Apply', href: '/americorps/americorps-application', style: 'gold' }, { label: 'Contact us', href: '#contact', style: 'link' }] },
  sections: [
    S(t(15), [p(17, 19), [{ type: 'video', id: RAD, title: 'Rural Alliance for Dignity (RAD)' }]], { sub: t(14), id: 'rad' }),
    S(t(28), [ul(30, 36, true), act(['Apply', '/americorps/americorps-application', 'button'])], { sub: t(26), id: 'programs' }),
    S(t(40), [ul(42, 46), act(['Apply to another host site', '/americorps/apply-to-another-host-site', 'button'])], { sub: t(38), id: 'host-sites' }),
    S(t(48), [p(50), [{ type: 'pairs', items: [{ term: t(52), text: t(53) }, { term: t(58), text: t(59) }, { term: t(54), text: t(56) }, { term: t(60), text: `${t(62)} ${t(63)}` }] }]], { id: 'contact' }),
    { kind: 'quotes', heading: t(65), sub: t(67), blocks: [q(69, 69), q(71, 71), q(73, 73)].map((b) => ({ type: 'quote', text: b.text })) },
    S(t(75), [h3(76), link(p(78), 'AmeriCorps', 'https://www.americorps.gov/'), p(80), h3(83), p(85), ul(87, 90, true), p(92), h3(95), p(97, 99), h3(102), p(104), link(p(106), 'apply here', '/americorps/americorps-application'), [P(t(108).replace('at719', 'at 719'))], p(111)], { id: 'faq' }),
  ],
});

use('americorps__americorps-application');
page('americorps/americorps-application', {
  path: '/americorps/americorps-application', title: title(), description: 'Apply to serve with AmeriCorps at La Puente. We review applications on a rolling basis until all positions have been filled.',
  heading: t(11), lede: t(12), crumb: { label: 'AmeriCorps', href: '/americorps' },
  side: { actions: [{ label: 'Open the application', href: `${JOT}261586875315064`, style: 'gold' }] },
  sections: [],
});
use('americorps');
pages.at(-1).data.sections = [S(t(102), [p(104), [P(t(106).replace('please apply here! ', 'please apply! '))], act(['Open the AmeriCorps application', `${JOT}261586875315064`, 'button']), [P(t(108).replace('at719', 'at 719'))], p(111)], { id: 'apply' })];

use('americorps__apply-to-another-host-site');
const radMission = meta('Meta description');
page('americorps/apply-to-another-host-site', {
  path: '/americorps/apply-to-another-host-site', title: title(), description: 'Apply to be a Host Site Member with the Rural Alliance for Dignity (RAD), which places AmeriCorps members at organizations across rural Colorado.',
  heading: t(10), lede: t(11), crumb: { label: 'AmeriCorps', href: '/americorps' },
  side: { actions: [{ label: 'Open the host site application', href: `${JOT}261594474605161`, style: 'gold' }] },
  sections: [],
});
use('americorps');
pages.at(-1).data.sections = [S(t(15), [[P(radMission.replace(/^Apply to be a Host Site Member\. /, ''))], h4(40), ul(42, 46), act(['Open the host site application', `${JOT}261594474605161`, 'button'])], { id: 'rad' })];

use('contact-us');
const people = [];
for (let n = 30; n <= 121; n += 5) people.push({ name: t(n), role: t(n + 1), email: t(n + 3) });
fs.writeFileSync('src/content/settings/staff.json', JSON.stringify({ people }, null, 2) + '\n');
page('contact-us', {
  path: '/contact-us', layout: 'contact', title: title(), description: meta('Meta description'), heading: t(9), lede: t(11), photos: ['la-puente-sign-mountains'],
  sections: [
    S(t(13), [[P(`${t(15)}, ${t(16)}, ${t(17)}`)], p(19), act(['Write to us on lapuentehome.org', `${OFFICIAL}/contact-us`])], { id: 'write' }),
    S(t(20), [p(22, 24)], { id: 'phone' }),
    S(t(25), [p(27)], { id: 'visit' }),
    { kind: 'people', heading: t(29), id: 'leadership' },
    S(t(125), [p(127), act(['Careers', '/volunteer-careers/la-puente-careers'], ['Serve with AmeriCorps', '/americorps'])], { id: 'join' }),
  ],
});

use('donate');
page('donate', {
  path: '/donate', layout: 'donate', title: title(), description: meta('Meta description'), heading: 'Donate', lede: t(12), photos: ['food-bank-woman-potatoes-box', 'thanksgiving-two-friends'],
  sections: [
    S(t(14), [p(20), act(['Tax Credits', '/support-us/tax-credits'], ['Legacy Fund', '/support-us/legacy-fund'], ['Colorado Gives', 'https://www.coloradogives.org/organization/Lapuente'], ['City Market Community Rewards', 'https://www.citymarket.com/account/communityrewards'])], { id: 'further' }),
    S(t(24), [p(26), h3(29), p(31), h3(33), p(35), h3(37), p(39), h3(41), p(43), h3(45), p(47)], { id: 'faq' }),
  ],
});

use('support-us');
page('support-us', {
  path: '/support-us', title: title(), description: meta('Meta description'), heading: t(9), lede: t(11), photos: ['food-bank-volunteers-packing'],
  sections: [hub([item(13, 15, '/donate'), item(18, 20, '/support-us/in-kind-donations'), item(23, 25, '/support-us/tax-credits'), item(28, 30, '/support-us/legacy-fund')])],
});

use('support-us__in-kind-donations');
const wish = (id) => `https://www.amazon.com/registries/gl/guest-view/${id}`;
const needs = (h, contact, address, a, b, id, extra = []) => S(t(h), [p(...contact), ...(address.length ? [[P(address.map(t).join('. '))]] : []), ...extra, ul(a, b, true), ...(id ? [link(p(b + 2), 'Amazon Wish List', wish(id))] : [])], { id: t(h).toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '') });
page('support-us/in-kind-donations', {
  path: '/support-us/in-kind-donations', title: title(), description: meta('Meta description').replace(/​/g, ''), heading: t(9), lede: t(11), crumb: { label: 'Support Us', href: '/support-us' }, photos: ['shelter-supply-room'],
  sections: [
    S(t(13), [[{ type: 'ol', items: [t(15).replace(/^1\. /, ''), t(17).replace(/^2\. /, '')] }], p(19)], { id: 'how' }),
    needs(21, [22], [23], 24, 32, '38LJS1JVVKXS5'),
    needs(37, [38], [39], 40, 45, 'VB0Y6NTYQYV8'),
    needs(50, [51], [52, 53, 54], 56, 64, null, [p(55)]),
    needs(65, [66], [67], 68, 76, '2A7OS0HIY6B54'),
    needs(81, [82], [83], 84, 95, 'GQTUTDL8MSFF'),
    needs(100, [101], [102], 103, 110, 'VB0Y6NTYQYV8'),
    needs(115, [116], [117], 118, 126, 'VB0Y6NTYQYV8'),
    needs(131, [132], [133], 134, 137, '2A7OS0HIY6B54'),
    needs(142, [143], [145], 146, 158, '26AQ3A97ULR4R'),
    needs(163, [164], [165], 167, 180, '3HS66OJBU8KBC', [p(166)]),
    S(t(185), [p(187), h3(189), p(191), h3(193), p(195), h3(197), p(199)], { id: 'additional' }),
  ],
});

use('support-us__legacy-fund');
page('support-us/legacy-fund', {
  path: '/support-us/legacy-fund', title: title(), description: 'La Puente’s Legacy Fund is a permanent, separate, actively managed investment account. Gifts stay in the account forever, and the income supports all of La Puente’s services.',
  heading: t(9), lede: t(11), crumb: { label: 'Support Us', href: '/support-us' }, photos: ['valley-aerial'],
  sections: [
    S(t(16), [p(13, 18)], { id: 'fund' }),
    S(t(21), [p(23), h3(25), p(27), h3(29), p(31), h3(33), p(35), h3(37), p(39)], { id: 'gifts' }),
    S(t(42), [p(44)], { id: 'why' }),
    S(t(46), [p(48), ul(50, 53), p(57)], { id: 'used' }),
    S(t(59), [p(61, 65, 69)], { id: 'contribute' }),
    S(t(71), [p(73)], { id: 'building' }),
  ],
});

use('support-us__tax-credits');
const HCTC = 'https://doh.colorado.gov/hctc';
const CCTC = 'https://tax.colorado.gov/income-tax-topics-child-care-contribution-credit';
page('support-us/tax-credits', {
  path: '/support-us/tax-credits', title: 'Colorado Tax Credits', description: 'Colorado taxpayers save more with two state tax credits: a 30% Homeless Contribution Tax Credit for eligible La Puente programs, and a 50% Child Care Contribution Credit for PALS.',
  heading: t(9), lede: t(11), crumb: { label: 'Support Us', href: '/support-us' },
  side: { actions: [{ label: 'Donate', href: '/donate', style: 'gold' }, { label: 'Contact us', href: '#contact', style: 'link' }] },
  sections: [
    S(t(16), [link(p(13), 'Homeless Charitable Tax Credit (HCTC)', HCTC), link(p(18), 'Child Care Contribution Credit (CCTC)', CCTC), p(20)], { id: 'credits' }),
    S(t(25), [
      [{ type: 'pairs', items: [{ term: t(30), text: t(31) }, { term: `${t(35)} + ${t(38)}`, text: t(40) }, { term: t(43), text: t(44) }, { term: t(45), text: t(46) }, { term: t(47), text: t(48) }] }],
      [{ type: 'note', text: t(27).replace(/^\*/, '') }],
    ], { id: 'example' }),
    S(t(54), [p(51, 57), ul(59, 63), p(65), h3(69), ul(70, 72), h3(73), h4(75), ul(77, 78),
      link([P(`${t(79)} ${t(81)}`)], 'this link', 'https://www.irs.gov/pub/irs-pdf/p590b.pdf'),
      h4(85), p(87), link(p(89), 'this link', 'https://www.irs.gov/forms-pubs/about-publication-561'), h4(93), p(95),
      h3(97), p(99), [{ type: 'ul', items: [103, 105, 107, 109].map((n) => t(n).replace(/^● /, '')) }],
      h3(112), h4(114), ul(116, 118), p(120, 124, 128)], { sub: t(49), id: 'hctc' }),
    S(t(138), [p(135, 141, 145), ul(147, 147), h3(148), ul(149, 151), h3(152), p(154), ul(156, 162), h3(164), link(p(166), 'IRS Publication 590-B', 'https://www.irs.gov/forms-pubs/about-publication-590-b'), p(170),
      h3(173), h4(175), ul(177, 179), p(181, 185, 189)], { sub: t(133), id: 'cctc' }),
    S(t(191), [p(193, 195, 196)], { id: 'contact' }),
  ],
});

use('volunteer-and-careers');
page('volunteer-and-careers', {
  path: '/volunteer-and-careers', title: title(), description: 'Find your place in service to the San Luis Valley: community volunteers, work groups, AmeriCorps, full-time volunteers, and careers at La Puente.',
  heading: t(9), lede: t(11), photos: ['volunteers-shelter-sign', 'work-group-painting-fence'],
  sections: [hub([
    item(18, 20, VOL), item(23, 25, '/volunteer-careers/work-groups'), item(28, 30, '/americorps', 'Learn More & Apply'),
    item(33, 35, '/volunteer-careers/full-time-volunteers'), item(13, 15, '/volunteer-careers/la-puente-careers', 'Job Openings'),
  ])],
});

use('volunteer-careers__community-volunteers');
const VC = { label: 'Volunteer & Careers', href: '/volunteer-and-careers' };
page('volunteer-careers/community-volunteers', {
  path: '/volunteer-careers/community-volunteers', title: title(), description: meta('Meta description'), heading: t(9), lede: t(11), crumb: VC, photos: ['volunteers-veggie-costumes-jump', 'food-bank-volunteer-potatoes'],
  side: { actions: [{ label: 'Apply to Volunteer', href: VOLFORM, style: 'gold' }, { label: 'Contact Volunteer Coordinator', href: '#contact', style: 'link' }] },
  sections: [
    S(t(15), [p(17, 19), [{ type: 'note', text: `${t(23)} ${t(24)}` }]], { id: 'serve' }),
    S(`${t(26)} ${t(27)}`, [[{ type: 'pairs', items: [{ term: t(28), text: t(29) }, { term: t(38), text: t(39) }, { term: t(30), text: t(32) }, { term: t(34), text: t(36) }] }], act(['Apply to Volunteer', VOLFORM, 'button'])], { sub: t(25), id: 'contact' }),
    S(t(40), [p(42), ul(44, 47)], { id: 'tasks' }),
    { kind: 'quotes', heading: t(49), blocks: [{ ...q(51, 53), by: `${t(53)}, ${t(54)}` }, { ...q(56, 58), by: `${t(58)}, ${t(59)}` }] },
    S(t(60), [h3(61), p(63), h3(65), p(67), h3(69), link(p(71), 'volunteer application form', VOLFORM), h3(73), link(p(75), 'volunteer application form', VOLFORM), h3(77), p(79), ul(81, 82), p(84)], { id: 'faq' }),
    S(t(86), [p(88), act(['Learn More', '/americorps'], ['Apply', '/americorps/americorps-application'])], { id: 'americorps' }),
  ],
});

use('volunteer-careers__full-time-volunteers');
page('volunteer-careers/full-time-volunteers', {
  path: '/volunteer-careers/full-time-volunteers', title: title(), description: meta('Meta description'), heading: t(9), lede: t(11), crumb: VC, photos: ['americorps-welcome-sign', 'americorps-kale-smiles'],
  sections: [
    S(t(13), [p(17, 21, 25, 29)], { id: 'about' }),
    S(t(31), [p(33, 35, 37), [{ type: 'pairs', items: [{ term: t(40), text: t(41) }, { term: t(46), text: t(47) }, { term: t(42), text: t(44) }, { term: t(48), text: `${t(50)} ${t(51)}` }] }]], { id: 'contact' }),
  ],
});

use('volunteer-careers__la-puente-careers');
const staffQuote = (a, n) => ({ ...q(a, n), by: `${t(n)}, ${t(n + 1)}` });
page('volunteer-careers/la-puente-careers', {
  path: '/volunteer-careers/la-puente-careers', title: title(), description: meta('Meta description'), heading: t(9), lede: `${t(11)} ${t(12)}`, crumb: VC, photos: ['staff-three-women-smiling', 'handshake-welcome'],
  side: { actions: [{ label: 'Job Openings', href: INDEED, style: 'gold' }] },
  sections: [
    S(`${t(16)} ${t(17)}`, [p(19, 21), act(['Job Openings on Indeed', INDEED, 'button'])], { sub: t(15), id: 'working' }),
    { kind: 'quotes', blocks: [staffQuote(25, 28), staffQuote(32, 34), staffQuote(38, 40), staffQuote(44, 46), staffQuote(50, 52)] },
    S(`${t(55)} ${t(56)}`, [pairs([57, 59], [61, 63], [65, 67], [69, 71], [73, 75], [77, 79], [81, 83], [85, 87])], { id: 'benefits' }),
    S(t(91), [p(93), act(['Learn more about the San Luis Valley', 'https://www.colorado.com/region/mystic-san-luis-valley']), p(97)], { sub: t(90), id: 'valley' }),
  ],
});

use('volunteer-careers__work-groups');
page('volunteer-careers/work-groups', {
  path: '/volunteer-careers/work-groups', title: title(), description: meta('Meta description'), heading: t(9), lede: t(11), crumb: VC, photos: ['work-group-painting-fence', 'potato-gleaning-field'],
  side: { actions: [{ label: 'Contact Us to Inquire', href: '#contact', style: 'gold' }] },
  sections: [
    S(t(14), [p(16, 18, 20)], { id: 'impact' }),
    S(t(25), [p(27), [{ type: 'pairs', items: [{ term: t(29), text: t(30) }, { term: t(39), text: t(40) }, { term: t(31), text: t(33) }, { term: t(35), text: t(37) }] }]], { sub: t(24), id: 'contact' }),
    S(t(45), [p(47), ul(49, 52)], { id: 'projects' }),
    { kind: 'quotes', heading: t(54), blocks: [{ ...q(56, 58), by: `${t(58)}, ${t(59)}` }, { ...q(61, 63), by: `${t(63)}, ${t(64)}` }] },
    S(t(65), [h3(66), p(68), h3(70), p(72), h3(74), p(76, 78, 80)], { id: 'faq' }),
    S(t(82), [p(84), act(['Donate', '/donate', 'donate'], ['Volunteer', VOL])], { id: 'support' }),
  ],
});

// --- the pantry list -----------------------------------------------------------
use('programs__food-bank-network-of-the-slv');
const pantries = [];
let at = null;
for (const n of range(66, 131)) {
  const s = t(n);
  const m = s.match(/^(Address|Hours|Phone|Note) ?: (.*)$/);
  if (!m) { at = { town: s, address: '', hours: '', note: '', phones: [] }; pantries.push(at); continue; }
  if (m[1] === 'Phone') at.phones = m[2].split(' / '); else at[m[1].toLowerCase()] = m[2];
}
if (pantries.length !== 14) throw new Error(`pantries: found ${pantries.length}, expected 14`);
fs.writeFileSync('src/content/settings/pantries.json', JSON.stringify({ pantries }, null, 2) + '\n');

// --- write ------------------------------------------------------------------------
fs.rmSync('src/content/pages', { recursive: true, force: true });
for (const { file, data } of pages) {
  fs.mkdirSync(`src/content/pages/${file}`.replace(/\/[^/]+$/, ''), { recursive: true });
  fs.writeFileSync(`src/content/pages/${file}.json`, JSON.stringify(data, null, 2) + '\n');
}
const seen = new Set();
const rows = changes.filter((c) => c.at && !seen.has(c.before) && seen.add(c.before));
fs.writeFileSync('docs/copy-changes.md', `# Punctuation changed from La Puente's own text

The house style has no em dashes and no spaced en dashes. These are the ${rows.length} lines where one was replaced. Nothing else in a line changed. (Written by \`scripts/import-crawl.mjs\`.)

| Where (docs/crawl) | As La Puente wrote it | On this site |
| --- | --- | --- |
${rows.map((c) => { const i = [...c.before].findIndex((ch, k) => ch !== c.after[k]); const cut = (s) => (s.length > 150 ? `${i > 60 ? '…' : ''}${s.slice(Math.max(0, i - 60), i + 80)}${s.length > i + 80 ? '…' : ''}` : s); return `| ${c.at} | ${cut(c.before).replace(/\|/g, '\\|')} | ${cut(c.after).replace(/\|/g, '\\|')} |`; }).join('\n')}
`);
console.log(`import-crawl: ${pages.length} pages, ${pantries.length} pantries, ${people.length} people, ${labels.length} newsletter issues, ${rows.length} punctuation changes`);
