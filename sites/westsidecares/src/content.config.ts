import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Links must be https (or a path on this site, or tel:/mailto:), so a CMS
// edit can't publish javascript: links.
const link = z.object({
  label: z.string().min(1),
  url: z.string().refine((v) => /^(https:\/\/|\/(?!\/)|tel:|mailto:)/.test(v), 'Links must start with https://, /, tel: or mailto:'),
});
const optionalHttps = z.union([z.literal(''), z.string().url().refine((v) => v.startsWith('https://'), 'Links must start with https://')]).default('');

// Westside CARES's events (Feast of Saint Arnold, creek clean-ups, open
// houses). Upcoming events are listed until they end; past ones move to the
// "Past events" list on /about/events/ by themselves.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    /** Older entries only knew the year (and season); show the year alone. */
    approximateDate: z.boolean().default(false),
    location: z.string().default(''),
    summary: z.string().default(''),
    image: z.string().default(''),
    imageAlt: z.string().default(''),
    links: z.array(link).default([]),
    recap: z.string().default(''),
    photos: optionalHttps,
  }),
});

// News posts (the 29 WordPress posts from 2013–2021, and anything new).
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string().default(''),
      image: image().optional(),
      imageAlt: z.string().default(''),
      categories: z.array(z.string()).default([]),
      /** The post's address on the old WordPress site, for the record. */
      oldPath: z.string().default(''),
    }),
});

export const collections = { events, news };
