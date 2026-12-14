import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { rules, say } from './lib/links';

const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const text = z.preprocess(blank, z.string().optional());
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/, 'Use a date like 2027-01-01, or a date and time like 2027-01-01T09:00');
// Every link an editor can set is parsed as a URL and held to a rule
// (src/lib/links.ts). Anything else stops the build.
const link = (rule: keyof typeof rules) => z.string().refine(rules[rule], { message: `This link ${say(rule)}.` });

// Events. An entry moves from Coming up to Past once it has ended (Denver
// time), in the browser, with no rebuild.
const events = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: stamp,
    end: z.preprocess(blank, stamp.optional()),
    where: text,
    summary: text,
    link: z.preprocess(blank, link('register').optional()),
    linkLabel: text,
  }),
});

// Announcements. The home page shows the newest one that is showing: after
// its start (if it has one) and before its end (if it has one).
const notices = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/notices' }),
  schema: z.object({
    label: z.string().max(40, 'Keep the label short, like 2026 or Closed Monday'),
    text: z.string(),
    link: z.preprocess(blank, link('register').optional()),
    linkLabel: text,
    start: z.preprocess(blank, stamp.optional()),
    end: z.preprocess(blank, stamp.optional()),
  }).refine((n) => !(n.link && !n.linkLabel), { message: 'A notice with a link needs words for the link.' }),
});

export const collections = { events, notices };
