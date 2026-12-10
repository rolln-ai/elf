import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { rules, say } from './lib/links';

const text = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().optional());
// Every link an editor can set is parsed as a URL and held to a rule
// (src/lib/links.ts): a page on this site, an email to the organization, or an
// https address on an approved host. Anything else stops the build.
const link = (rule: keyof typeof rules) => z.string().refine(rules[rule], { message: `This link ${say[rule]}.` });
const opt = (rule: keyof typeof rules) => z.preprocess((v) => (v === '' || v === null ? undefined : v), link(rule).optional());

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
    rsvp: opt('rsvp'),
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
    map: opt('map'),
    summary: z.string(),
    description: z.string(),
    status: text,
    photo: text,
    photoPosition: text,
    color: z.enum(['pink', 'lime', 'butter', 'cream']).default('pink'),
    button: z.object({ label: z.string(), href: link('action') }).optional(),
    funder: text,
  }),
});

export const collections = { events, programs };
