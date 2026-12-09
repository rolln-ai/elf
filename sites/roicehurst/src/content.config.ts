import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { safeHref } from './lib/inline';

// The CMS saves an optional group that was left empty as an object of blanks.
// Treat those as "not set" so a half-filled form cannot break the build.
const blank = (v: unknown): boolean => v == null || v === '' || (Array.isArray(v) ? v.length === 0 : typeof v === 'object' && Object.values(v as object).every(blank));
const opt = <T extends z.ZodTypeAny>(s: T) => z.preprocess((v) => (blank(v) ? undefined : v), s.optional());
const text = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().optional());

// Every link an editor can set must go somewhere safe: a web address, an email, a phone number, or a page on this site.
const href = z.string().refine(safeHref, { message: 'A link must start with https://, http://, mailto:, tel:, or /' });
const link = z.object({ label: z.string(), href, style: z.enum(['solid', 'link']).default('link') });
const row = z.object({ title: z.string(), text: text, href, tag: text });
// One side of a "this & that" block: two related things facing each other across the center line.
const side = z.object({
  title: z.string(),
  photo: text,
  text: z.array(z.string()).default([]),
  textLang: text,
  list: z.array(z.string()).default([]),
  rows: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  note: text,
  link: opt(z.object({ label: z.string(), href })),
});

// One Markdown file per page at its old path: src/content/pages/<path>.md
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    metaTitle: text,
    description: z.string(),
    lang: z.enum(['en', 'es']).default('en'),
    crumb: opt(z.object({ label: z.string(), href: text })),
    status: text,
    lede: text,
    pair: opt(z.object({ name: z.string(), a: text, b: text, role: text })),
    photo: text,
    photoAlt: text,
    photoPosition: text,
    sidePhoto: text,
    actions: z.array(link).default([]),
    pets: z.boolean().default(false),
    donateForm: z.boolean().default(false),
    meet: z.preprocess((v: any) => (v?.a?.title && v?.b?.title ? v : undefined), z.object({ place: z.enum(['before', 'after']).default('after'), a: side, b: side }).optional()),
    form: opt(z.object({ title: z.string(), text: text, label: z.string(), href })),
    videos: z.array(z.object({ id: z.string(), title: z.string() })).default([]),
    related: z.array(row).default([]),
    relatedTitle: text,
    events: opt(z.object({ title: z.string(), match: text })),
    newsletter: z.boolean().default(false),
    noindex: z.boolean().default(false),
  }),
});

// Blog posts, each at its old address (/<slug>/). Listed at /resources/blog/.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    author: text,
    category: z.string().default('Blog'),
    videos: z.array(z.object({ id: z.string(), title: z.string() })).default([]),
  }),
});

// Events on /calendar/. An event leaves the page once its end (or start) has passed.
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.string(),
    end: text,
    when: text,
    where: text,
    summary: text,
    lang: z.enum(['en', 'es']).default('en'),
    link: opt(z.object({ label: z.string(), href })),
  }),
});

export const collections = { pages, posts, events };
