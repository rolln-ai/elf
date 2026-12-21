// The crisis numbers, one field per role (security review S1). Every label,
// tel: and sms: link, and repeated sentence is built from these four fields:
// the dock, the header, the home page's first screen, the Get help band,
// /shelter/, Contact, the program pages, and the footer. 911 is fixed here,
// in code, and never a field.
//
// The Matthews House's sentences stay word for word. Where a sentence holds a
// number, the settings hold it as a template: {{shelterVoice}} writes the
// number as the field holds it (970-555-0100), and {{shelterVoice.dots}}
// writes it the way Contact does (970.555.0100). scripts/check-words.mjs and
// scripts/copy-check.mjs hold the finished sentences to the crawl, and
// scripts/check-guards.mjs proves that changing one field changes every
// sentence and link that carries it.
//
// The build stops when a role is missing or empty, when two roles hold the
// same number, or when the four emergency lines are not, in this order, the
// shelter voice line, youth programs, parents and caregivers, and 911.

export const ROLES = ['shelterVoice', 'shelterText', 'youthPrograms', 'parents'] as const;
export type Role = (typeof ROLES)[number];
/** The order of the old site's "It's An Emergency" list. */
export const EMERGENCY_ORDER = ['shelterVoice', 'youthPrograms', 'parents', '911'] as const;
export const NINE_ONE_ONE = '911';
const PHONE = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;

export interface Settings {
  crisis: Record<string, string>;
  office: { phone: string };
  shelter: { name: string; dockLabel: string; schedule: string };
  emergency: { heading: string; intro: string; lines: string[] };
  locations: { name: string; street: string; lines: string[]; photo?: string; photoAlt?: string }[];
}

/** tel:+19706993886 for a number in either form, and tel:911 for 911. */
export const tel = (number: string) => (number === NINE_ONE_ONE ? 'tel:911' : `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`);
export const sms = (number: string) => `sms:+1${number.replace(/\D/g, '').slice(0, 10)}`;
const dots = (n: string) => n.replace(/-/g, '.');

/** The four fields, checked: each present, each a number like 970-555-0100, no two alike. */
export function crisis(s: Settings, where = 'site.json'): Record<Role, string> {
  const c = s.crisis ?? {};
  const out = {} as Record<Role, string>;
  for (const r of ROLES) {
    const v = c[r];
    if (typeof v !== 'string' || !v.trim()) throw new Error(`${where}: crisis.${r} is missing. Each role needs its own number (security review S1).`);
    if (!PHONE.test(v)) throw new Error(`${where}: crisis.${r} must be written like 970-555-0100. It is ${JSON.stringify(v)}.`);
    out[r] = v;
  }
  for (const k of Object.keys(c)) if (!k.startsWith('_') && !(ROLES as readonly string[]).includes(k)) throw new Error(`${where}: crisis.${k} is not a role. The roles are ${ROLES.join(', ')}.`);
  const seen = new Map<string, Role>();
  for (const r of ROLES) {
    const d = out[r].replace(/\D/g, '');
    if (seen.has(d)) throw new Error(`${where}: crisis.${r} and crisis.${seen.get(d)} hold the same number, ${out[r]}. Each role has its own line.`);
    seen.set(d, r);
  }
  return out;
}

// Anything between double braces is a slot, so an unknown or mistyped one stops the build.
const SLOT = /\{\{\s*([^{}.]*?)(\.dots)?\s*\}\}/g;
/** A template with every {{role}} and {{role.dots}} filled in. {{officePhone}} is the office's number as written. */
export function fill(text: string, s: Settings, where = 'site.json'): string {
  const c = crisis(s, where);
  return text.replace(SLOT, (m, k: string, d?: string) => {
    if ((ROLES as readonly string[]).includes(k)) return d ? dots(c[k as Role]) : c[k as Role];
    if (k === 'officePhone' && !d) return s.office.phone;
    throw new Error(`${where}: ${m} is not a number this site knows. Use {{${ROLES.join('}}, {{')}}}, a ".dots" form of one, or {{officePhone}}.`);
  });
}
/** The roles a template names, in order. */
export const rolesIn = (text: string): string[] => [...text.matchAll(SLOT)].map((m) => m[1]).filter((k) => k !== 'officePhone');

export interface Part { before: string; number: string; href: string; after: string }
const NUMBER = /\d{3}[.-]\d{3}[.-]\d{4}|\b911\b/;
/** A finished line split around its one number, with that number's link: sms: when Contact writes "(text)" after it. */
export function split(line: string): Part {
  const m = NUMBER.exec(line);
  if (!m) return { before: line, number: '', href: '', after: '' };
  const after = line.slice(m.index + m[0].length);
  return { before: line.slice(0, m.index), number: m[0], after, href: /^\s*\(text\)/.test(after) ? sms(m[0]) : tel(m[0]) };
}

/** The four emergency lines, filled in and checked for their roles and their order. */
export function emergency(s: Settings, where = 'site.json'): Part[] {
  const lines = s.emergency?.lines ?? [];
  const found = lines.map((l) => {
    const roles = rolesIn(l);
    if (roles.length > 1) throw new Error(`${where}: an emergency line names more than one number: ${JSON.stringify(l)}.`);
    if (roles.length === 1) return roles[0];
    return new RegExp(`\\b${NINE_ONE_ONE}\\b`).test(l) ? NINE_ONE_ONE : '';
  });
  const want = EMERGENCY_ORDER.join(', ');
  if (found.length !== EMERGENCY_ORDER.length || found.some((r, i) => r !== EMERGENCY_ORDER[i])) {
    const missing = EMERGENCY_ORDER.filter((r) => !found.includes(r));
    const twice = found.filter((r, i) => r && found.indexOf(r) !== i);
    const why = missing.length ? `${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} missing` : twice.length ? `${[...new Set(twice)].join(' and ')} ${twice.length > 1 ? 'are' : 'is'} there twice` : `the order is ${found.map((r) => r || '(no number)').join(', ')}`;
    throw new Error(`${where}: emergency.lines must be the four lines in the live site's order, ${want}: ${why}. Write a number as {{shelterVoice}}, {{youthPrograms}}, or {{parents}}; 911 is written as 911.`);
  }
  return lines.map((l) => split(fill(l, s, where)));
}

/** Contact's places, each line filled in and split around its number. */
/** A street address on Google Maps, as /shelter/ links The Landing's (design review D19). */
export const mapOf = (street: string) => `https://www.google.com/maps/place/${street.trim().split(/\s+/).map((w) => encodeURIComponent(w).replace(/%2C/g, ',')).join('+')}/`;
export const locations = (s: Settings, where = 'site.json') => s.locations.map((l) => ({ ...l, map: mapOf(l.street), parts: l.lines.map((x) => split(fill(x, s, where))) }));

/** The shelter's voice line, its text line, and the dock and header label. */
export function shelterLine(s: Settings, where = 'site.json') {
  const c = crisis(s, where);
  return {
    name: s.shelter.name,
    label: s.shelter.dockLabel,
    voice: c.shelterVoice, voiceHref: tel(c.shelterVoice),
    // The text line as Contact writes it: "970.555.0101 (text)".
    text: dots(c.shelterText), textHref: sms(c.shelterText), textNote: '(text)',
  };
}

/** A program's line by its role, for the program pages and the home directory. */
export function programLine(role: string, s: Settings, where: string): { number: string; href: string } | null {
  if (!role) return null;
  if (role !== 'youthPrograms' && role !== 'parents') throw new Error(`${where}: a program's line is youthPrograms or parents, or empty. It is ${JSON.stringify(role)}.`);
  const n = crisis(s, where)[role];
  return { number: n, href: tel(n) };
}
