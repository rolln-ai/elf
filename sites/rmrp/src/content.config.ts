import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { rules, say, localPath } from './lib/links';

// What each kind of content holds. The editor (src/pages/admin/config.yml.ts)
// offers the same fields, and scripts/check-cms.mjs keeps the two in step.
const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const text = z.preprocess(blank, z.string().optional());
const photo = z.preprocess(blank, z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/, 'Choose a photo from the library').optional());
const path = z.string().refine((p) => localPath(p) && /^\/([a-z0-9_-]+\/)+$/.test(p), 'Use an address like /about/our-history/');
const stamp = z.preprocess((v) => (v instanceof Date ? v.toISOString().slice(0, 16) : v), z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'Use a date and time like 2027-03-13T17:00'));
const day = z.preprocess((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a date like 2026-12-20'));
const pageLink = z.string().refine(rules.page, { message: `This link ${say('page')}.` });
const button = z.string().refine(rules.action, { message: `This link ${say('action')}.` });
const list = <T extends z.ZodTypeAny>(of: T) => z.preprocess((v) => v ?? [], z.array(of));
const shot = z.object({ photo: z.preprocess(blank, z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/)), alt: z.string(), caption: text });
const md = (dir: string) => glob({ pattern: '*.md', base: `./src/content/${dir}` });

// One entry is on /events/ until it ends (Fort Collins time), in the browser, with no rebuild.
const events = defineCollection({
  loader: md('events'),
  schema: z.object({
    title: z.string(), start: stamp, end: stamp, where: text,
    // The listed ticket page for this very event (links.ts, ticketsFor).
    tickets: z.preprocess(blank, z.string().regex(/^tickets:[a-z0-9-]+$/, 'Use a ticket page’s name from src/lib/link-hosts.json, like tickets:gala').optional()), ticketsLabel: text,
    home: z.boolean().default(false), photo, photoAlt: text,
    more: z.preprocess(blank, pageLink.optional()), moreLabel: text,
  }).refine((e) => e.end > e.start, 'An event ends after it starts').refine((e) => !e.tickets || !!e.ticketsLabel, 'A ticket link needs its label'),
});

// Posts keep their old addresses: /news/name/, /blog/name/, or /uncategorized/name/.
const news = defineCollection({
  loader: md('news'),
  schema: z.object({ title: z.string(), date: day, section: z.enum(['news', 'blog', 'uncategorized']).default('news'), description: text }),
});

// Every other page, at its own address.
const pages = defineCollection({
  loader: md('pages'),
  schema: z.object({
    path, title: z.string(), description: z.string(),
    heading: text, lead: text,
    parent: z.preprocess(blank, path.optional()), label: text, order: z.number().default(50),
    layout: z.enum(['page', 'urgent', 'events', 'ambassadors', 'memorial', 'people', 'club', 'soar', 'wishlist', 'documents', 'news', 'index']).default('page'),
    photo, photoAlt: text, photoPos: text, photoNatural: z.boolean().default(false), caption: text,
    sideBySide: z.boolean().default(false),
    sponsors: list(z.object({ level: z.string(), logos: list(z.object({ photo: z.preprocess(blank, z.string().regex(/^\/photos\/[A-Za-z0-9._-]+$/)), alt: z.string(), href: z.preprocess(blank, pageLink.optional()) })) })),
    // The Donate button. Its address is pinned in site.json, so there is none to edit here.
    donate: z.boolean().default(false),
    actions: list(z.object({ label: z.string(), href: button, style: z.enum(['button', 'link']).default('link') })),
  }).refine((p) => !p.photo || !!p.photoAlt, 'A photo needs its description'),
});

const ambassadors = defineCollection({
  loader: md('ambassadors'),
  schema: z.object({
    name: z.string(), species: z.string(), latin: text, years: text,
    status: z.enum(['current', 'remembered']), path: z.preprocess(blank, path.optional()),
    order: z.number().default(50), description: text,
    portrait: photo, portraitAlt: text, portraitCredit: text,
    first: shot.optional(), adult: shot.optional(),
    photos: list(shot),
    sponsor: z.boolean().default(false),
  }),
});

const people = defineCollection({
  loader: md('people'),
  schema: z.object({
    name: z.string(), role: text, list: z.enum(['staff', 'board']), order: z.number().default(50),
    boardRole: text, boardOrder: z.number().optional(),
    path: z.preprocess(blank, path.optional()), photo, photoAlt: text, photoPos: text,
    email: z.preprocess(blank, z.string().regex(/^[A-Za-z0-9._%+-]+@rmrp\.org$/, 'Use an address at rmrp.org').optional()),
    description: text,
  }),
});

export const collections = { events, news, pages, ambassadors, people };
