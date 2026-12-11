import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { rules, say } from './lib/links';

const text = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().optional());
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'Use a date and time like 2027-01-01T09:00');
// Every link an editor can set is parsed as a URL and held to a rule
// (src/lib/links.ts). Anything else stops the build.
const link = (rule: keyof typeof rules) => z.string().refine(rules[rule], { message: `This link ${say(rule)}.` });

// Tours and events. An entry leaves the site once it has ended (Denver time).
const events = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['tour', 'event']).default('event'),
    start: stamp,
    end: z.preprocess((v) => (v === '' || v === null ? undefined : v), stamp.optional()),
    where: z.string().default('St. Francis Center Day Center'),
    address: text,
    summary: text,
    register: z.preprocess((v) => (v === '' || v === null ? undefined : v), link('register').optional()),
    registerLabel: z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().default('Register')),
  }),
});

// Job openings. Each links to its posting.
const jobs = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/jobs' }),
  schema: z.object({
    title: z.string(),
    location: z.string().default('Denver, CO'),
    href: link('job'),
    order: z.number().default(50),
  }),
});

export const collections = { events, jobs };
