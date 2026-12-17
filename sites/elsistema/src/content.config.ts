// The shape of every event and person. A mistake in an entry stops the build
// with a message that names the file and the field. Each page's own words are
// in src/content/pages/*.json, and the facts on every page in
// src/content/settings/. The editor's fields (src/pages/admin/config.yml.ts)
// must match; scripts/check-cms.mjs checks that they do.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'a date and time like 2027-02-06T09:00');
const photo = z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/, 'a photo like /photos/name.webp');

const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: stamp,
    end: stamp,
    place: z.string().optional(),
    address: z.string().optional(),
    home: z.boolean().default(false),
    /** A page with more about it. An event with none gets a page of its own. */
    more: z.string().regex(/^\/[a-z0-9-]+(#[a-z0-9-]+)?$/).optional(),
    description: z.string().optional(),
    photos: z.array(z.object({ photo, alt: z.string().min(1) })).default([]),
  }).strict().refine((e) => e.end >= e.start, 'the event ends before it starts'),
});
const people = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    list: z.enum(['staff', 'board', 'faculty']),
    order: z.number().int(),
    work: z.array(z.string()).default([]),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
    photoPos: z.string().optional(),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
export const collections = { events, people };
