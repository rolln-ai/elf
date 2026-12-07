import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Links must be https (or a path on this site, or tel:/mailto:), so a CMS
// edit can't publish javascript: links.
const link = z.object({
  label: z.string().min(1),
  url: z.string().refine((v) => /^(https:\/\/|\/(?!\/)|tel:|mailto:)/.test(v), 'Links must start with https://, /, tel: or mailto:'),
});

// News posts: the 11 posts migrated from safehouse-denver.org/news, and new ones.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      author: z.string().default(''),
      summary: z.string().default(''),
      image: image().optional(),
      imageAlt: z.string().default(''),
      // false hides the cover on the post page (used for stock photographs of people)
      showCover: z.boolean().default(true),
      legacyUrl: z.string().default(''),
    }),
});

// Community events. Listed until they end; past ones drop off by themselves.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    when: z.string().default(''),
    location: z.string().default(''),
    summary: z.string().default(''),
    links: z.array(link).default([]),
  }),
});

export const collections = { news, events };
