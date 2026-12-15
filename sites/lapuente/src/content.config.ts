import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { rules, say, videoId, localPath } from './lib/links';

const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const text = z.preprocess(blank, z.string().optional());
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/, 'Use a date like 2026-12-19, or a date and time like 2026-12-19T12:00');
const phone = z.string().regex(/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/, 'Use a phone number like 719-589-5909');
const ourMail = z.string().regex(/^[A-Za-z0-9._%+-]+@lapuente\.net$/, 'Use an address at lapuente.net');
// Every link an editor can set is parsed as a URL and held to a rule
// (src/lib/links.ts). Anything else stops the build.
const link = (rule: keyof typeof rules) => z.string().refine(rules[rule], { message: `This link ${say(rule)}.` });

// The pieces a page's text is made of. The words inside are checked again
// when they are drawn (src/lib/text.ts): a link in them must pass the page rule.
const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('p'), text: z.string() }),
  z.object({ type: z.literal('h3'), text: z.string(), id: text }),
  z.object({ type: z.literal('h4'), text: z.string() }),
  z.object({ type: z.literal('ul'), items: z.array(z.string()), cols: z.boolean().optional() }),
  z.object({ type: z.literal('ol'), items: z.array(z.string()) }),
  z.object({ type: z.literal('pairs'), items: z.array(z.object({ term: z.string(), text: z.string() })) }),
  z.object({ type: z.literal('quote'), text: z.string(), by: text, lang: text }),
  z.object({ type: z.literal('note'), text: z.string() }),
  z.object({ type: z.literal('actions'), links: z.array(z.object({ label: z.string(), href: link('page'), style: z.enum(['donate', 'button', 'link']).default('link') })) }),
  z.object({ type: z.literal('photo'), name: z.string(), small: z.boolean().optional() }),
  z.object({ type: z.literal('photos'), names: z.array(z.string()) }),
  z.object({ type: z.literal('video'), id: z.string().refine(videoId, 'Use the 11-character YouTube video id'), title: z.string() }),
]);
export type Block = z.infer<typeof block>;

// The nine programs: the facts shown in each program's signboard and on Get help.
const programs = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/programs' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    short: z.string(),
    seal: text,
    tagline: z.string(),
    email: z.preprocess(blank, ourMail.optional()),
    phones: z.array(z.object({ label: z.string(), number: phone, note: text })).default([]),
    street: text,
    city: text,
    hoursLabel: text,
    hours: z.array(z.string()).default([]),
    gifts: z.array(z.object({ amount: z.string(), text: z.string(), featured: z.boolean().default(false) })).default([]),
    taxNote: text,
    wishlist: z.preprocess(blank, link('wishlist').optional()),
    photos: z.array(z.string()).default([]),
  }),
});

// Events. One is "upcoming" until it ends (Denver time) and "past" afterward,
// in the browser, with no rebuild. The address is the file name: bbq.json is /event/bbq.
const events = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    start: stamp,
    end: z.preprocess(blank, stamp.optional()),
    /** The time as La Puente writes it, when it is not a plain start and end ("Ongoing: Oct 1-Nov 21"). */
    timeText: text,
    where: text,
    summary: z.string(),
    questions: text,
    photo: text,
    body: z.array(block).default([]),
    // The editor saves an untouched gift fund as an empty object: that means none.
    giftFund: z.preprocess((v) => (v && typeof v === 'object' && !(v as { href?: string }).href ? undefined : blank(v)), z.object({ label: z.string(), href: link('giftFund') }).optional()),
  }),
});

// The text of the other pages, in sections.
const anchor = (h: unknown) => typeof h === 'string' && /^#[a-z0-9-]+$/.test(h);
const sideAction = z.object({
  label: z.string(),
  href: z.string().refine((h) => anchor(h) || rules.page(h), { message: `This link ${say('page')}, or a #section on the same page.` }),
  style: z.enum(['gold', 'link']).default('link'),
});
// A section is a heading beside its text ("split") unless it says otherwise:
// quotes that stand alone, the gift band, a list of pages ("hub"), the pantry
// list, the leadership directory, the timeline, or the newsletter list.
const section = z.object({
  kind: z.enum(['split', 'quotes', 'give', 'hub', 'pantries', 'people', 'timeline', 'newsletters']).default('split'),
  heading: text,
  sub: text,
  id: text,
  lang: text,
  blocks: z.array(block).default([]),
  items: z.array(z.object({ title: z.string(), text: z.string(), href: link('page'), label: text })).default([]),
  decades: z.array(z.object({ decade: z.string(), title: z.string(), blocks: z.array(block) })).default([]),
});
export type Section = z.infer<typeof section>;
const pages = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pages' }),
  schema: z.object({
    path: z.string().regex(/^\/[a-z0-9/-]*$/),
    layout: z.enum(['page', 'program', 'programs', 'story', 'events', 'voice', 'contact', 'donate']).default('page'),
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    lede: text,
    crumb: z.preprocess(blank, z.object({ label: z.string(), href: z.string().refine(localPath) }).optional()),
    photos: z.array(z.string()).default([]),
    side: z.preprocess(blank, z.object({ title: text, actions: z.array(sideAction).default([]) }).optional()),
    sections: z.array(section).default([]),
  }),
});

export const collections = { programs, events, pages };
