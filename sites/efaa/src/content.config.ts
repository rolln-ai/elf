import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

// Blackbaud form embeds (donation and event registration). EFAA's environment
// is p-7R8tdifWHkKpxDhmjSF0DA; each page names its own form id.
const form = z
  .object({
    kind: z.enum(['donor', 'registration']),
    env: z.string().regex(/^p-[A-Za-z0-9_-]+$/, 'Blackbaud environment ids look like p-xxxx'),
    id: z.string().uuid('Blackbaud form ids are UUIDs'),
    svc: z.enum(['tcs', 'renxt']).optional(),
  })
  .optional();

// Every WordPress page, at its own path (Spanish pages under /es/).
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    path: z.string().regex(/^\/.*\/$/),
    lang: z.enum(['en', 'es']).default('en'),
    section: z.enum(['help', 'give', 'volunteer', 'about']).default('about'),
    image: z.string().optional(),
    form,
    // Hide from the sitemap and search (test pages, old campaign pages)
    unlisted: z.boolean().optional(),
    wpId: z.number().optional(),
    wpModified: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    spanish: z.boolean().optional(),
    /** The lead image is a real photo of people (shown in blog rows). Off by default: flyers and graphics run as text rows. */
    photo: z.boolean().optional(),
    wpId: z.number().optional(),
  }),
});

const history = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/history' }),
  schema: z.object({ title: z.string(), year: z.number(), image: z.string().optional(), wpId: z.number().optional() }),
});

// Named people, in their own published words (docs/inventory.md, "Stories").
const stories = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/stories' }),
  schema: z.object({
    slug: z.string(),
    order: z.number(),
    name: z.string(),
    role: z.string(),
    roleEs: z.string().optional(),
    photo: z.string(),
    photoAlt: z.string(),
    quote: z.string(),
    quoteLines: z.array(z.string()).optional(),
    caption: z.string().optional(),
    captionEs: z.string().optional(),
    photoPosition: z.string().optional(),
    quoteBy: z.string().optional(),
    summary: z.string(),
    post: z.string().regex(/^\/(?!\/)\S*$/, 'Story links are site paths like /blog/…/'),
    published: z.string(),
    kind: z.enum(['participant', 'volunteer', 'donor', 'staff']),
  }),
});

const categories = defineCollection({
  loader: file('./src/content/taxonomy/categories.json'),
  schema: z.object({ id: z.string(), name: z.string(), description: z.string().optional() }),
});
const tags = defineCollection({
  loader: file('./src/content/taxonomy/tags.json'),
  schema: z.object({ id: z.string(), name: z.string() }),
});

export const collections = { pages, posts, history, stories, categories, tags };
