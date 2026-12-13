import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { rules, say } from './lib/links';

const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const text = z.preprocess(blank, z.string().optional());
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/, 'Use a date like 2027-01-01, or a date and time like 2027-01-01T09:00');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a date like 2027-01-04');
// Every link an editor can set is parsed as a URL and held to a rule
// (src/lib/links.ts). Anything else stops the build.
const link = (rule: keyof typeof rules) => z.string().refine(rules[rule], { message: `This link ${say(rule)}.` });
const doc = z.preprocess(blank, link('site').optional());

// Events. An entry moves from Coming up to Past once it has ended (Denver
// time), in the browser, with no rebuild.
const events = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.preprocess(blank, stamp.optional()),
    end: z.preprocess(blank, stamp.optional()),
    where: text,
    summary: text,
    donate: z.boolean().default(false),
    link: z.preprocess(blank, link('register').optional()),
    linkLabel: text,
    post: z.preprocess(blank, z.string().regex(/^\/\d{4}\/\d{2}\/[a-z0-9-]+\/$/, 'Use a blog post address like /2026/11/subaru-share-the-love-event/').optional()),
  }).refine((e) => e.start || e.end, { message: 'An event needs a start date, an end date, or both.' })
    .refine((e) => !(e.donate && e.link), { message: 'An event with the Donate button switched on goes to the Donate form. Leave its link empty.' }),
});

// The home-delivered menu, one file per month. Home shows this week's
// entrées from it, and Menus shows the whole month.
const menus = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/menus' }),
  schema: z.object({
    month: z.string().regex(/^\d{4}-\d{2}$/, 'Use a month like 2027-01'),
    title: z.string(),
    pdfEn: doc, pdfEs: doc, tidbitsEn: doc, tidbitsEs: doc,
    questions: text,
    days: z.array(z.object({
      date,
      dish: z.string(),
      dishEs: text,
      note: text,
      delivery: z.boolean().default(true),
    })).default([]),
  }).superRefine((m, ctx) => {
    const seen = new Set<string>();
    for (const [i, d] of m.days.entries()) {
      if (!d.date.startsWith(m.month)) ctx.addIssue({ code: 'custom', path: ['days', i, 'date'], message: `${d.date} is not in ${m.month}.` });
      if (seen.has(d.date)) ctx.addIssue({ code: 'custom', path: ['days', i, 'date'], message: `${d.date} appears twice.` });
      seen.add(d.date);
    }
  }),
});

// Blog posts. The address is /YYYY/MM/slug/, from the month and file name.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    month: z.string().regex(/^\d{4}-\d{2}$/, 'Use a month like 2026-12'),
    description: text,
    // Optional: one of the organization's photos (docs/photos), shown above the title.
    photo: z.string().optional(),
  }),
});

export const collections = { events, menus, posts };
