import { SERIAL_OK } from './serial-ok.mjs';
// House punctuation for Roice-Hurst's own words: no em dashes and no spaced en
// dashes (BUILD_STANDARD, "Writing rules"). Words are never changed, only the
// dash. HANDOFF.md lists this as a sitewide suggested edit.
const RANGE = /(\b(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|\b\d{1,2}(?::\d\d)?\s?(?:am|pm|a\.m\.|p\.m\.)?|\$\d[\d,]*|\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2})\s[–—-]\s(?=(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|\d|\$|(?:January|February|March|April|May|June|July|August|September|October|November|December) \d)/g;
export function fixDashes(s) {
  return s
    .replace(RANGE, '$1 to ')
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s+–\s+/g, ', ')
    .replace(/, ,/g, ',')
    .replace(/([!?.:;]), /g, '$1 ')
    .replace(/, ([.!?])/g, '$1');
}
// Adds the serial comma to an "A, B and C" list, but only to the lists in
// scripts/lib/serial-ok.mjs, each of which was checked by eye. A sentence like
// "At first, he was weak and tired" has the same shape and must stay as written.
const W = "[A-Za-z0-9$’'/()&+-]+";
const ITEM = `${W}(?: ${W}){0,3}`;
const SERIAL = new RegExp(`((?:^|[\\s(:;])${ITEM}, ${ITEM}(?:, ${ITEM})*) (and|or) (?=${W})`, 'g');
export function fixSerial(s, log, skipped) {
  return s.replace(SERIAL, (m, list, conj, off, str) => {
    const rest = str.slice(off + m.length, off + m.length + 60);
    // "A, B and C, and D": the inner "and" joins a compound item.
    if (/^[^.!?;:]*, (and|or) /.test(rest)) return m;
    // "City, ST and ..." style pairs and "Mr. X, of Y and Z" are not lists.
    if (/, (?:CO|Colo|Colorado|Inc|LLC|RVT|DVM|Jr|Sr)$/.test(list)) return m;
    if (!SERIAL_OK.has(m.trim())) { if (skipped) skipped.push(m.trim()); return m; }
    if (log) log.push(m.trim());
    return `${list}, ${conj} `;
  });
}
export const tidy = (s) => fixDashes(s).replace(/[ \t]+/g, ' ').trim();
