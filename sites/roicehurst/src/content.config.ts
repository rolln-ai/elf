import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const link = z.object({ label: z.string(), href: z.string(), style: z.enum(['solid', 'link']).default('link') });
const row = z.object({ title: z.string(), text: z.string().optional(), href: z.string(), tag: z.string().optional() });
// One side of a "this & that" block: two related things facing each other across the center line.
const side = z.object({
  title: z.string(),
  text: z.array(z.string()).default([]),
  rows: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  note: z.string().optional(),
  link: z.object({ label: z.string(), href: z.string() }).optional(),
});

// One Markdown file per page at its old path: src/content/pages/<path>.md
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    description: z.string(),
    lang: z.enum(['en', 'es']).default('en'),
    crumb: z.object({ label: z.string(), href: z.string().optional() }).optional(),
    status: z.string().optional(),
    lede: z.string().optional(),
    pair: z.object({ name: z.string(), a: z.string().optional(), b: z.string().optional(), role: z.string().optional() }).optional(),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    photoPosition: z.string().optional(),
    actions: z.array(link).default([]),
    pets: z.boolean().default(false),
    donateForm: z.boolean().default(false),
    meet: z.object({ place: z.enum(['before', 'after']).default('after'), a: side, b: side }).optional(),
    form: z.object({ title: z.string(), text: z.string().optional(), label: z.string(), href: z.string() }).optional(),
    videos: z.array(z.object({ id: z.string(), title: z.string() })).default([]),
    related: z.array(row).default([]),
    relatedTitle: z.string().optional(),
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
    author: z.string().optional(),
    category: z.string().default('Blog'),
  }),
});

// Events on /calendar/. An event leaves the page once its end (or start) has passed.
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.string(),
    end: z.string().optional(),
    when: z.string().optional(),
    where: z.string().optional(),
    summary: z.string().optional(),
    lang: z.enum(['en', 'es']).default('en'),
    link: z.object({ label: z.string(), href: z.string() }).optional(),
  }),
});

export const collections = { pages, posts, events };
