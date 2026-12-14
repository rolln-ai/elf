import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { rules, say } from './lib/links';

const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const text = z.preprocess(blank, z.string().optional());
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/, 'Use a date like 2027-01-29, or a date and time like 2027-01-29T18:00');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a date like 2027-01-29');
// Every link an editor can set is parsed as a URL and held to a rule
// (src/lib/links.ts). Anything else stops the build.
const link = (rule: keyof typeof rules) => z.string().refine(rules[rule], { message: `This link ${say(rule)}.` });

// Events and Community Education classes. An entry leaves the page once it
// has ended (Denver time), in the browser, with no rebuild.
const events = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['event', 'class']).default('event'),
    start: stamp,
    end: z.preprocess(blank, stamp.optional()),
    where: text,
    summary: text,
    early: text,
    earlyUntil: z.preprocess(blank, date.optional()),
    cost: text,
    link: z.preprocess(blank, link('register').optional()),
    linkLabel: text,
  }).refine((e) => !e.early || e.earlyUntil, { message: 'An early price needs the last day it applies, so it can come off the page by itself.' })
    .refine((e) => !e.link || e.linkLabel, { message: 'A link needs the words to show for it.' }),
});

// Stories (the blog). The address is the file name: free-tutoring.md is /free-tutoring/.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date,
    subtitle: text,
    description: text,
    // Optional: one of the center's own photos (docs/photos), shown beside the story.
    photo: z.preprocess(blank, z.string().optional()),
  }),
});

const staff = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/staff' }),
  schema: z.object({ name: z.string(), role: z.string(), order: z.number().default(500) }),
});

export const collections = { events, posts, staff };
