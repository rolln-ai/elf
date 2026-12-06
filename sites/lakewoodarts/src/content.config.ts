import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date(),
    place: z.string().optional(),
    address: z.string().optional(),
    image: z.string().optional(),
    imageW: z.number().optional(),
    imageH: z.number().optional(),
    oldPath: z.string().optional(),
  }),
});

const shop = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/shop' }),
  schema: z.object({
    title: z.string(),
    price: z.number(),
    sku: z.string().optional(),
    available: z.boolean().default(true),
    images: z.array(z.string()).default([]),
    imageW: z.number().optional(),
    imageH: z.number().optional(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(0),
    oldPath: z.string().optional(),
  }),
});

const work = z.object({ src: z.string(), thumb: z.string(), w: z.number(), h: z.number(), caption: z.string().optional() });
const artists = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/artists' }),
  schema: z.object({
    name: z.string(),
    portrait: z.string().optional(),
    portraitW: z.number().optional(),
    portraitH: z.number().optional(),
    // grid tile for an artist with no portrait: one of their own works
    cover: z.string().optional(),
    order: z.number().default(0),
    works: z.array(work).default([]),
  }),
});

export const collections = { events, shop, artists };
