// Facts kept once and written into the words where they appear (security review
// S4 and S6). An editor writes {phone} for the shop's phone number, and
// {reopens} or {reopensShort} for the reopening date, so each lives in one
// setting:
//   {phone}         (720) 403-8757, the validated setting (src/lib/legal.ts)
//   {reopens}       January 20, 2027, from site.json move.reopens
//   {reopensShort}  Jan 20, 2027, the same date as /move writes it
// The reopening date is one Denver calendar date. The move line, the reopening
// line in the footer and on Contact and Services, and /move's closure details
// all show it and all leave the page at 11:59 pm that day (moveUntil). An
// impossible date (2027-02-30) or a date in any other form stops the build.
import site from '../content/settings/site.json' with { type: 'json' };
import { PHONE } from './legal.ts';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

/** A calendar date like 2027-01-20, checked: the build stops on anything else, or on a day that does not exist. */
export function calendarDate(s: unknown, where: string): { y: number; m: number; d: number } {
  const m = typeof s === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(s) : null;
  if (!m) throw new Error(`${where} must be a date like 2027-01-20. It is ${JSON.stringify(s)}.`);
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  const t = new Date(Date.UTC(y, mo - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) throw new Error(`${where}: ${s} is not a day on the calendar.`);
  if (y < 2026 || y > 2100) throw new Error(`${where}: ${s} is out of range.`);
  return { y, m: mo, d };
}
/** The words for one date: January 20, 2027 and Jan 20, 2027. */
export const spell = (s: string, where: string) => {
  const { y, m, d } = calendarDate(s, where);
  return { long: `${MONTHS[m - 1]} ${d}, ${y}`, short: `${SHORT[m - 1]} ${d}, ${y}` };
};

export const REOPENS = site.move.reopens;
const words = spell(REOPENS, 'site.json: move.reopens');
export const reopensLong = words.long;
export const reopensShort = words.short;
/** The last minute of the reopening day, Denver time: the move line and the closure details hide after it. */
export const moveUntil = `${REOPENS}T23:59`;

const TOKENS: Record<string, string> = { phone: PHONE, reopens: reopensLong, reopensShort };
/** Writes each {fact} into a line of words. An unknown {name} stops the build. */
export function fill(text: string, where = 'content'): string {
  if (typeof text !== 'string') throw new Error(`${where}: expected words, got ${JSON.stringify(text)}`);
  return text.replace(/\{(\w*)\}/g, (all, name: string) => {
    if (!Object.hasOwn(TOKENS, name)) throw new Error(`${where}: {${name}} is not a fact this site knows. Write {phone}, {reopens}, or {reopensShort}.`);
    return TOKENS[name];
  });
}
/** The settings' move line, with its date written in. */
export const moveLine = fill(site.move.line, 'site.json: move.line');
