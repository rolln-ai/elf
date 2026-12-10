import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { safeHref } from './lib/inline';

const text = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().optional());
// Every link an editor can set must go somewhere safe: a web address, an email, a phone number, or a page on this site.
const href = z.string().refine(safeHref, { message: 'A link must start with https://, http://, mailto:, tel:, or /' });
const optHref = z.preprocess((v) => (v === '' || v === null ? undefined : v), href.optional());

// Events on /calendar. An event leaves the site once its day has passed.
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.string().regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/, 'Use 2026-12-13 or 2026-12-13T14:00'),
    end: z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/).optional()),
    where: z.string().default('Concrete Coyote'),
    program: text,
    tickets: z.boolean().default(false),
    summary: text,
    rsvp: optHref,
  }),
});

// Regular programs. Each has a page; its upcoming dates come from the events.
const programs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    path: z.string().regex(/^\/[a-z0-9/-]+$/),
    order: z.number().default(50),
    days: z.string(),
    time: text,
    where: z.string(),
    address: text,
    map: optHref,
    summary: z.string(),
    description: z.string(),
    status: text,
    photo: text,
    photoPosition: text,
    color: z.enum(['pink', 'lime', 'butter', 'cream']).default('pink'),
    button: z.object({ label: z.string(), href }).optional(),
    funder: text,
  }),
});

export const collections = { events, programs };
