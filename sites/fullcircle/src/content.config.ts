import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const link = z.object({ label: z.string(), href: z.string(), style: z.enum(['help', 'mentor', 'give', 'plain']).default('plain') });
const card = z.object({ title: z.string(), text: z.string().optional(), href: z.string(), lang: z.enum(['en', 'es']).optional() });

// One Markdown file per page at its old Squarespace path: src/content/pages/<path>.md
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    description: z.string(),
    lang: z.enum(['en', 'es']).default('en'),
    crumb: z.object({ label: z.string(), href: z.string().optional() }).optional(),
    lede: z.string().optional(),
    ledeEs: z.string().optional(),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    photoFrame: z.enum(['wide', 'arch']).default('wide'),
    actions: z.array(link).default([]),
    aside: z.array(z.enum(['help', 'mentor', 'give', 'visit', 'refer-youth', 'partner', 'spanish'])).default([]),
    form: z.enum(['self-referral', 'partner-referral', 'mentor-application', 'newsletter', 'general-interest']).optional(),
    formTitle: z.string().optional(),
    formIntro: z.string().optional(),
    embed: z.enum(['calendar', 'board-form']).optional(),
    photos: z.array(z.string()).default([]),
    related: z.array(card).default([]),
    relatedTitle: z.string().optional(),
    alternate: z.string().optional(),
  }),
});

// Blog posts at /blog/<slug>. The newest "featured" post is the /blog page itself.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string().optional(),
    author: z.string().optional(),
    photo: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { pages, posts };
