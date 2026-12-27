#!/usr/bin/env node
// One-time import from pwv.org (Dec 27, 2026): the lists of files, meetings, videos, topics, and events.
// Reads raw HTML saved outside the repo and writes src/content/{documents,videos,topics,events}.json.
// Usage: node scripts/import-lists.mjs <raw-html-dir> <board-meeting-html-dir> <tag-html-dir> <event-html-dir>
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const [RAW, BM, TAGS, EV] = process.argv.slice(2);
const clean = (s) => (s || '').replace(/&nbsp;|\u00a0/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&rsquo;/g, '’').replace(/\s+/g, ' ').trim();
const page = (dir, name) => parse(fs.readFileSync(path.join(dir, `${name}.html`), 'utf8'));
const body = (r) => r.querySelector('#sp-component') || r;
const file = (href) => {
  const u = new URL(href.replace(/&amp;/g, '&'), 'https://pwv.org/');
  return `https://pwv.org${encodeURI(decodeURI(u.pathname))}`;
};
const links = (r, re) => r.querySelectorAll('a').filter((a) => re.test(a.getAttribute('href') || '') && clean(a.text)).map((a) => ({ label: clean(a.text), href: a.getAttribute('href') }));
const uniq = (list) => [...new Map(list.map((x) => [x.href, x])).values()];

// Governing documents and board meetings
const doc = body(page(RAW, 'about-us__documents-minutes'));
const governing = links(doc, /governing-docs\/|organization\/f7c05a70/).map((l) => ({ label: l.label, href: file(l.href) }));
const annual = links(doc, /annual-meeting-minutes|bod-minutes/i).filter((l) => /^\d{4}$/.test(l.label)).map((l) => ({ label: l.label, href: file(l.href) }));
const months = 'January February March April May June July August September October November December'.split(' ');
const meetings = new Map();
const skipped = [];
for (const l of links(doc, /bod-minutes|component\/content\/article\/\d+-(board|exec)/i)) {
  const m = l.label.match(/^([A-Z][a-z]+) (\d{4})/);
  if (/^\d{4}$/.test(l.label)) continue; // annual meetings, listed above
  if (!m || !months.includes(m[1])) { skipped.push(l.label); continue; }
  const art = l.href.match(/article\/(\d+-[^?]+)/)?.[1];
  let docs = [];
  let note = '';
  if (art) {
    const b = page(BM, art).querySelector('.com-content-article__body');
    if (!b) { skipped.push(`${l.label} (${art}: not public)`); continue; }
    docs = uniq(links(b, /\/images\//)).map((d) => ({ label: d.label, href: file(d.href) }));
    if (!docs.length) note = clean(b.text);
  } else docs = [{ label: 'Minutes', href: file(l.href) }];
  // The page links "January 2023" to December 2022's documents. Keep each article under its own month only.
  const own = art && !/^551|^525|^647/.test(art) ? art.match(/meeting-([a-z]+)-(\d{4})/) : null;
  if (own && `${own[1]} ${own[2]}` !== `${m[1].toLowerCase()} ${m[2]}`) { skipped.push(`${l.label} -> ${art}`); continue; }
  const key = `${m[2]}-${String(months.indexOf(m[1]) + 1).padStart(2, '0')}`;
  const cur = meetings.get(key);
  if (cur) { for (const d of docs) if (!cur.docs.some((x) => x.href === d.href)) cur.docs.push({ ...d, label: l.label.replace(m[0], '').trim() || d.label }); } else meetings.set(key, { month: `${m[1]} ${m[2]}`, docs, note });
}
const board = [...meetings].sort((a, b) => b[0].localeCompare(a[0])).map(([key, v]) => ({ key, ...v }));

// Newsletters. Six older issues all link to the March 2019 file on pwv.org, so each file is listed once, by its own name.
const nl = links(body(page(RAW, 'newsletters')), /newsletters\/.+\.pdf/i);
const newsletters = [];
const wrong = [];
for (const l of nl) {
  if (/March-2019\.pdf/.test(l.href) && l.label !== 'March 2019') { wrong.push(l.label); if (l.label !== 'November 2020') continue; l.href = '/images/news-info/newsletters/PoudreTrails-November-2020.pdf'; }
  newsletters.push({ label: l.label, href: file(l.href) });
}
const clrd = uniq(links(page(BM, '550-canyon-lakes-ranger-district-volunteer-newsletters-2').querySelector('.com-content-article__body'), /\.pdf/i)).map((l) => ({ label: l.label, href: file(l.href) }));
const factSheets = uniq(links(body(page(RAW, 'news-and-information__news__527-pwv-fact-sheets')), /fact.?sheet.*\.pdf/i)).map((l) => ({ label: l.label, href: file(l.href) }));
fs.writeFileSync('src/content/documents.json', JSON.stringify({ governing, board, annual, newsletters, clrd, factSheets }, null, 1) + '\n');

// Topics: which posts carry each topic
const topicPages = [['Videos & Slide Shows', TAGS, 'videos-slide-shows'], ['Newsletters', RAW, 'news-and-information__newsletters'], ['Wildfires & Restoration', TAGS, 'wildfires-restoration'], ['Wildlife', TAGS, 'wildlife'], ['Fact Sheets', RAW, 'news-and-information__fact-sheets'], ['Winter Hiking', TAGS, 'winter-hiking'], ['Trails & Trail Maps', TAGS, 'trail-maps'], ['Backpacking', TAGS, 'backpacking'], ['Gear', TAGS, 'gear'], ['First Aid', TAGS, 'first-aid']];
const ids = fs.readdirSync('src/content/news').map((f) => f.replace(/\.md$/, ''));
const topics = topicPages.map(([name, dir, f]) => {
  const slugs = new Set();
  for (const a of body(page(dir, f)).querySelectorAll('a')) {
    const id = (a.getAttribute('href') || '').match(/\/(\d+)-[^/?]+(\?|$)/)?.[1];
    const s = ids.find((x) => x.startsWith(`${id}-`));
    if (s) slugs.add(s);
  }
  return { name, posts: [...slugs] };
});
const resources = [...new Set(body(page(RAW, 'news-and-information__resources')).querySelectorAll('a').map((a) => (a.getAttribute('href') || '').match(/\/(\d+)-[^/?]+(\?|$)/)?.[1]).map((id) => ids.find((x) => x.startsWith(`${id}-`))).filter(Boolean))];
fs.writeFileSync('src/content/topics.json', JSON.stringify({ resources, topics }, null, 1) + '\n');

// Events: dates, times, and places from each event's own page
const events = [];
for (const f of fs.readdirSync(EV).filter((f) => f.startsWith('e-'))) {
  const r = parse(fs.readFileSync(path.join(EV, f), 'utf8'));
  r.querySelectorAll('script,style,header,footer').forEach((x) => x.remove());
  const t = clean(r.structuredText.replace(/\n/g, ' '));
  const m = t.match(/Start Date and Time (\d\d)-(\d\d)-(\d{4}) (\d+):(\d\d) (am|pm) - (\d+):(\d\d) (am|pm)/);
  const at = (h, mm, ap) => `${String((+h % 12) + (ap === 'pm' ? 12 : 0)).padStart(2, '0')}:${mm}`;
  const slug = f.replace(/^e-|\.html$/g, '');
  const cat = t.match(/Event Categories (Meeting|Social Gathering|Supplemental Training)/)?.[1];
  if (slug.startsWith('1371-')) continue; // May 20, 2027: PWV's own page says there is no meeting in May (docs/suggested-edits.md)
  events.push({ slug, title: slug.includes('board-meeting') ? 'PWV Board Meeting' : slug.includes('hanging') ? 'The Ecology of Hanging Lake' : 'Winter Social', category: cat, date: `${m[3]}-${m[1]}-${m[2]}`, start: at(m[4], m[5], m[6]), end: at(m[7], m[8], m[9]), place: t.match(/Location (.+?) Event Categories/)?.[1] });
}
events.sort((a, b) => a.date.localeCompare(b.date));
fs.writeFileSync('src/content/events.json', JSON.stringify({ events }, null, 1) + '\n');

console.log(`governing ${governing.length}, board ${board.length}, annual ${annual.length}, newsletters ${newsletters.length}, clrd ${clrd.length}, fact sheets ${factSheets.length}, events ${events.length}`);
console.log('skipped:', skipped.join(' | '), '\nwrong newsletter links on pwv.org:', wrong.join(', '));
console.log(topics.map((t) => `${t.name} ${t.posts.length}`).join(', '), 'resources', resources.length);
