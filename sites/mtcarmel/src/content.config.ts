// The shape of every event, program, and person. A mistake in an entry stops
// the build with a message that names the file and the field. Each page's own
// words are in src/content/pages/*.json, and the facts on every page in
// src/content/settings/. The editor's fields (src/pages/admin/config.yml.ts)
// must match; scripts/check-cms.mjs checks that they do.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'a date and time like 2027-02-06T09:00');
const day = z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/, 'a date like 2027-01-04, or nothing');
const phone = z.string().regex(/^\d{3}-\d{3}-\d{4}$/, 'a phone number like 719-845-4838');
const photo = z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/, 'a photo like /photos/name.webp');

// One date of a class or event. Its address is /event-calendar/ and its file name.
// program groups the dates of one class; it need not have an entry on Wellness Programs.
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    program: z.string().regex(/^[a-z0-9-]+$/),
    start: stamp,
    end: stamp,
    room: z.string().default(''),
    instructor: z.string().default(''),
    cost: z.string().default(''),
    // The editor leaves an empty phone as "": the main line stands in.
    phone: z.union([phone, z.literal('').transform(() => '719-845-4838')]).default('719-845-4838'),
    // false for a date with nothing to register for (Happy Holidays!, a free movie)
    call: z.boolean().default(true),
    // When it is full, Mt. Carmel's own words for it ("Class is full!"), and the
    // line to call instead of registering ("Contact Sam McDonald ... to be added to the waiting list.").
    full: z.string().default(''),
    waitlist: z.string().default(''),
  }).strict().refine((e) => e.end >= e.start, 'the event ends before it starts'),
});
// What the dates of one class or event share: its entry on Wellness Programs.
const programs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programs' }),
  schema: z.object({
    name: z.string(),
    short: z.string().default(''),
    order: z.number().int(),
    weekly: z.boolean().default(false),
    summary: z.string().default(''),
    schedule: z.string().default(''),
    room: z.string().default(''),
    instructor: z.string().default(''),
    cost: z.string().default(''),
    phone: phone.default('719-845-4838'),
    note: z.string().default(''),
    noteUntil: day.default(''),
  }).strict().refine((p) => !p.weekly || p.short, 'a weekly class needs a short name for the home page'),
});
const people = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    role: z.string().default(''),
    list: z.enum(['staff', 'managers', 'trustees', 'founder']),
    order: z.number().int(),
    phone: phone.optional(),
    email: z.string().regex(/^[A-Za-z0-9._%+-]+@mc-wcc\.org$/, 'an address at mc-wcc.org').optional(),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
export const collections = { events, programs, people };
