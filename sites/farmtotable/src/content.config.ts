// The shape of every post, newsletter article, event, and team member. A
// mistake in an entry stops the build with a message that names the file and
// the field. The editor's fields (src/pages/admin/config.yml.ts) must match;
// scripts/check-cms.mjs checks that they do.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'a date and time like 2027-06-05T17:00');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'a date like 2026-11-09');
const photo = z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/, 'a photo like /photos/name.webp');
// A link's words and address, and their language when it is not the page's (the Spanish page's links to English pages).
const link = z.object({ label: z.string(), href: z.string(), lang: z.enum(['en', 'es']).optional() }).strict();

// A page of CFTT's words at its old address (/about). The head is an Anton
// title on one of four grounds, with one wide photo from CFTT's archive; each
// "## Section" of the body becomes a story row (with a photo) or plain prose.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    // The browser tab and search title.
    title: z.string(),
    // The page's own heading, set in Anton. Defaults to the title.
    heading: z.string().optional(),
    // The head's ground: corn (poster stock), paper, dirt (Red Dirt), or ink.
    ground: z.enum(['corn', 'paper', 'dirt', 'ink']).default('corn'),
    // The head's split headline: the first line above the photo, the last below.
    // Only Volunteer and the tractor campaign may use it (scripts/check-motion.mjs).
    split: z.object({ first: z.string(), last: z.string() }).strict().optional(),
    lede: z.string().default(''),
    description: z.string().default(''),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
    // Where the crop keeps its subject, like "50% 30%".
    position: z.string().regex(/^\d{1,3}% \d{1,3}%$/, 'a position like 50% 30%').optional(),
    actions: z.array(link).default([]),
    // The link to CFTT's live page with the form this preview does not copy
    // (src/lib/link-hosts.json, "fixed"): its name and words.
    fixed: z.object({ name: z.enum(['newsletter', 'contact', 'board']), label: z.string() }).strict().optional(),
    // The language of the page's words (the head and footer stay English).
    lang: z.enum(['en', 'es']).default('en'),
    // The language of the photo descriptions, when it is not the page's: on the
    // Spanish page they are English, since CFTT's Spanish page has none of its own.
    altLang: z.enum(['en', 'es']).optional(),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
// A blog post. Its address is /post/ and its file name.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date,
    updated: date.optional(),
    author: z.string().default('Colorado Farm to Table'),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    description: z.string().default(''),
    cover: photo.optional(),
    coverAlt: z.string().optional(),
    coverPosition: z.string().regex(/^\d{1,3}% \d{1,3}%$/, 'a position like 50% 30%').optional(),
    // Show the tractor campaign's Donate Now block after the text.
    campaign: z.boolean().default(false),
  }).strict().refine((p) => !p.cover || p.coverAlt, 'a cover photo needs a description'),
});
// A newsletter article, an issue's contents page, or a committee page: the
// one-off Wix pages, each kept at its own address (/august-19-2023).
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    // The page's heading, where CFTT's differs from its title.
    heading: z.string().optional(),
    kind: z.enum(['article', 'issue', 'committee']).default('article'),
    // The issue's date, as the archive lists it (Newsletter Articles).
    date: date.optional(),
    // The issue that carried this article, by its address (/march-18-2024).
    issue: z.string().optional(),
    description: z.string().default(''),
    // A plain line at the top for a page that is out of date.
    note: z.string().default(''),
    // Where to go instead, linked under the note (a page's own heading as the words).
    noteLink: link.optional(),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
    // An issue's contents, in its order, as CFTT's buttons named them.
    contents: z.array(link).default([]),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
// A dated event. It leaves /events by itself when it ends, with no rebuild.
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: stamp,
    end: stamp,
    // true when the day is set but the hours are not
    allDay: z.boolean().default(false),
    place: z.string().default(''),
    summary: z.string().default(''),
    link: link.optional(),
  }).strict().refine((e) => e.end >= e.start, 'the event ends before it starts'),
});
// One person on Our Team: staff or the board. The bio is the body.
const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    // The heading as CFTT writes it ("Allison Groom Board President").
    heading: z.string(),
    role: z.string(),
    group: z.enum(['staff', 'board']),
    order: z.number().int(),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
export const collections = { pages, posts, articles, events, team };
