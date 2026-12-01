import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// https links only, so a CMS edit can't publish javascript: or http: links.
const optionalHttps = z.union([z.literal(''), z.string().url().refine((v) => v.startsWith('https://'), 'Links must start with https://')]).default('');

const distributions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/distributions' }),
  schema: z.object({
    title: z.string(),
    city: z.string(),
    venue: z.string(),
    address: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date(),
    reservationRequired: z.boolean().default(false),
    format: z.enum(['Drive-through', 'Walk-up', 'Walk-up and drive-through']).default('Walk-up'),
    foodPartner: z.string().optional().default(''),
    registrationUrl: optionalHttps,
    canceled: z.boolean().optional().default(false),
  }),
});

const partners = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/partners' }),
  schema: z.object({
    name: z.string(),
    types: z.array(z.enum(['baby-gear', 'diaper-bank'])).default([]),
    description: z.string().default(''),
    acceptingNewClients: z.boolean().nullable().default(null),
    website: optionalHttps,
    phone: z.string().default(''),
    counties: z.array(z.string()).default([]),
    sectors: z.array(z.string()).default([]),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    quote: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional().default(''),
    featured: z.boolean().default(false),
    order: z.number().default(10),
  }),
});

// WeeCycle's own events (fundraisers, community events). Hidden on the site
// once they end; past entries can stay in the CMS.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    location: z.string().default(''),
    address: z.string().default(''),
    summary: z.string().default(''),
    link: optionalHttps,
    linkLabel: z.string().default(''),
  }),
});

// News posts. The News pages exist only once there is at least one post.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().default(''),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
  }),
});

export const collections = { distributions, partners, stories, events, news };
