// The shape of every property, post, event, page, program, and volunteer role.
// A mistake in an entry stops the build with a message that names the file and
// the field. The editor's fields (src/pages/admin/config.yml.ts) must match;
// scripts/check-cms.mjs checks that they do.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'a date and time like 2027-02-06T09:00');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'a date like 2026-08-24');
const phone = z.string().regex(/^\d{3}-\d{3}-\d{4}$/, 'a phone number like 719-475-1422');
const email = z.string().regex(/^[A-Za-z0-9._%+-]+@greccio\.org$/i, 'an address at greccio.org');
const photo = z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/, 'a photo like /photos/name.webp');
const link = z.object({ label: z.string(), href: z.string(), note: z.string().optional() }).strict();

// One property. Its address on the site is its file name (/cedars).
const properties = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/properties' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    description: z.string().optional(),
    // false for a page that is not in the directory (Bentley Commons Leasing)
    directory: z.boolean().default(true),
    order: z.number().int(),
    group: z.enum(['springs', 'teller', 'seniors']),
    seniors: z.boolean().default(false),
    tagline: z.string().optional(),
    kind: z.string().default('Apartments'),
    town: z.string(),
    address: z.string(),
    banner: z.array(z.string()).default([]),
    opening: z.string().optional(),
    photo,
    photoAlt: z.string().min(8),
    // true when the picture is an architect's rendering, not a photo
    rendering: z.boolean().default(false),
    units: z.array(z.string()).default([]),
    incomesHeading: z.string().optional(),
    incomes: z.array(z.object({ heading: z.string(), note: z.string().default(''), rows: z.array(z.object({ household: z.string(), range: z.string() }).strict()) }).strict()).default([]),
    features: z.array(z.object({ heading: z.string(), items: z.array(z.string()) }).strict()).default([]),
    phone: phone.optional(),
    email: email.optional(),
    emailSubject: z.string().optional(),
    contactHeading: z.string().optional(),
    links: z.array(link).default([]),
    // the portable tenant screening notice, word for word (src/lib/legal.ts)
    screening: z.boolean().default(false),
  }).strict().refine((p) => !p.seniors || p.group === 'seniors', 'a seniors community belongs in the seniors group'),
});
// A post or newsletter. Its address is /post/ and its file name.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date,
    updated: date.optional(),
    category: z.enum(['resident-newsletter', 'greccio-resident-story', 'news']).default('news'),
    description: z.string().default(''),
    cover: photo.optional(),
    coverAlt: z.string().optional(),
    // The newsletter's pages, as images, in order. Each needs plain alt text.
    pages: z.array(z.object({ src: z.string().regex(/^\/newsletters\/[a-z0-9-]+\.webp$/), alt: z.string().min(4), width: z.number().int(), height: z.number().int() }).strict()).default([]),
    photos: z.array(z.object({ src: photo, alt: z.string().min(8) }).strict()).default([]),
    // A verbatim transcript of the newsletter's pages, in Markdown. Never a summary.
    transcript: z.string().default(''),
    // Where the transcript was checked against the images, twice.
    transcriptChecked: z.string().default(''),
    files: z.array(link).default([]),
  }).strict().refine((p) => !p.cover || p.coverAlt, 'a cover photo needs a description'),
});
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: stamp,
    end: stamp,
    place: z.string().default(''),
    address: z.string().default(''),
    summary: z.string().default(''),
    link: link.optional(),
  }).strict().refine((e) => e.end >= e.start, 'the event ends before it starts'),
});
// One Resident Resources program (What We Do).
const programs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programs' }),
  schema: z.object({
    name: z.string(),
    group: z.enum(['Stabilization Services', 'Enrichment Program & Services']),
    order: z.number().int(),
    link: link.optional(),
  }).strict(),
});
// One way to volunteer (Volunteer Opportunities).
const roles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/roles' }),
  schema: z.object({
    name: z.string(),
    order: z.number().int(),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
  }).strict().refine((r) => !r.photo || r.photoAlt, 'a photo needs a description'),
});
// A page of Greccio's words, set as directory rows: each "## Heading" in the
// body is one row. Its address is its file name (/about).
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    heading: z.string(),
    description: z.string(),
    lead: z.string().default(''),
    photo: photo.optional(),
    photoAlt: z.string().optional(),
    // The drawn neighborhood in the page head (Properties and What We Do only).
    art: z.boolean().default(false),
    // The heading of the one row set on the sky field, as the page head is (Our Story's mission).
    sky: z.string().optional(),
    actions: z.array(link).default([]),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
export const collections = { properties, posts, events, programs, roles, pages };
