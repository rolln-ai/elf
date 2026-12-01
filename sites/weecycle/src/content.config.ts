import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
    registrationUrl: z.string().optional().default(''),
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
    website: z.string().default(''),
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

export const collections = { distributions, partners, stories };
