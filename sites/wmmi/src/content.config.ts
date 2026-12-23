// The shape of every dated event, exhibit, person, and news link. A mistake in an
// entry stops the build with a message that names the file and the field. The
// editor's fields (src/pages/admin/config.yml.ts) are made from the same shapes;
// scripts/check-cms.mjs checks that they match. The settings files
// (src/content/settings/*.json) are read by src/lib/site.ts, which checks them.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import site from './content/settings/site.json' with { type: 'json' };
// A day that is on the calendar (no 2027-02-30).
const real = (s: string) => { const d = new Date(`${s}T00:00:00Z`); return !isNaN(+d) && d.toISOString().slice(0, 10) === s; };
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'a date like 2027-02-09').refine(real, 'a day on the calendar, like 2027-02-09');
const photo = z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/, 'a photo like /photos/name.webp');
const bookings = Object.keys(site.links) as [string, ...string[]];
// Each kind books through its own FareHarbor item only: no event can pick Museum
// Tickets, membership, the donation, or another kind's item (security review S2).
export const KIND_LINKS: Record<string, string[]> = { camp: ['steamCamp'], homeschool: ['homeschool'], lecture: ['lecture'], patch: ['pumpkinPatch'] };

// One dated row on the calendar, Plan your visit, or a program page. It leaves the
// page after its last day (Denver time), in the build and in the browser.
const events = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string().min(1),
    kind: z.enum(['holiday', 'closure', 'camp', 'homeschool', 'lecture', 'saturday', 'patch', 'special']),
    date: day,
    end: z.union([z.literal(''), day]).default(''),
    time: z.string().default(''),
    text: z.string().default(''),
    link: z.union([z.literal(''), z.enum(bookings)]).default(''),
  }).strict().refine((e) => !e.end || e.end >= e.date, 'the last day comes on or after the first')
    .refine((e) => !e.link || (KIND_LINKS[e.kind] ?? []).includes(e.link), 'a row books through its own kind\'s item only: a camp through steamCamp, a Homeschool Day through homeschool, a lecture through lecture, the pumpkin patch through pumpkinPatch, and nothing else through any'),
});
// The exhibits and campus machines on Exhibits and Historic Campus, one bay or row each.
const exhibits = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/exhibits' }),
  schema: z.object({
    name: z.string().min(1),
    place: z.enum(['indoor', 'outdoor']),
    text: z.string().default(''),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
    order: z.number().int(),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
// The Board of Trustees and the Team, as their pages list them.
const people = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/people' }),
  schema: z.object({
    name: z.string().min(1),
    role: z.string().default(''),
    group: z.enum(['board', 'team']),
    emails: z.array(z.string().regex(/^[A-Za-z0-9._-]+@wmmi\.org$/i, 'an address at wmmi.org')).default([]),
    photo: photo.optional(),
    bio: z.array(z.string()).default([]),
    funFact: z.string().default(''),
    order: z.number().int(),
  }).strict(),
});
// Articles and Links We'd Like to Share with You (Media and Press).
const news = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/news' }),
  schema: z.object({
    title: z.string().min(1),
    text: z.string().default(''),
    link: z.string().url().regex(/^https:\/\//, 'an https:// address'),
    date: z.union([z.literal(''), day]).default(''),
    order: z.number().int(),
  }).strict(),
});
export const collections = { events, exhibits, people, news };
