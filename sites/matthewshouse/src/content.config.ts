// The shape of every page, post, event, and person. A mistake in an entry
// stops the build with a message that names the file and the field. The
// editor's fields (src/pages/admin/config.yml.ts) must match; scripts/check-cms.mjs
// checks that they do.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'a date and time like 2027-06-05T17:00');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'a date like 2026-11-09');
const photo = z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/, 'a photo like /photos/name.jpg');
const position = z.string().regex(/^\d{1,3}% \d{1,3}%$/, 'a position like 50% 30%');
const link = z.object({ label: z.string(), href: z.string() }).strict();

// A page of The Matthews House's words at its old address (/housing/). Each
// "## Section" of the body becomes a story row (with a photo) or plain prose.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    // The browser tab and search title.
    title: z.string(),
    // The page's own heading. Defaults to the title.
    heading: z.string().optional(),
    // The small heading above it, as the old site set it.
    kicker: z.string().default(''),
    lede: z.string().default(''),
    description: z.string().default(''),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
    position: position.optional(),
    // Links under the head; the first is the page's main action.
    actions: z.array(link).default([]),
    // A program page: its line, by role (the number itself is in Settings,
    // Contacts: src/lib/lines.ts), and whether it shows the referral link.
    line: z.enum(['', 'youthPrograms', 'parents']).default(''),
    referral: z.boolean().default(false),
    // The one section set on cream, by its heading's id (our-approach).
    band: z.string().regex(/^[a-z0-9-]*$/, 'a section id like our-approach').default(''),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
// A blog post. Its address is its file name, as on WordPress (/host-homes/).
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // The date the old blog index shows. Most posts never showed one, so it may be empty.
    date: date.optional(),
    description: z.string().default(''),
    cover: photo.optional(),
    coverAlt: z.string().optional(),
    coverPosition: position.optional(),
    // Kept whole: no cuts (From Day One and The Story Behind Our Logo).
    whole: z.boolean().default(false),
  }).strict().refine((p) => !p.cover || p.coverAlt, 'a cover photo needs a description'),
});
// A dated event. It leaves /events/ by itself when it ends, with no rebuild.
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: stamp,
    end: stamp,
    lang: z.enum(['en', 'es']).default('en'),
    place: z.string().default(''),
    address: z.string().default(''),
    summary: z.string().default(''),
    registration: link.optional(),
  }).strict().refine((e) => e.end >= e.start, 'the event ends before it starts'),
});
// One person on About Us: staff and the board. The bio is the body. No portraits
// of the board, who are not pictured on the old site's About Us.
const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(['administrative', 'development', 'programs', 'board']),
    order: z.number().int(),
    since: z.string().default(''),
    email: z.string().default(''),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
export const collections = { pages, posts, events, team };
