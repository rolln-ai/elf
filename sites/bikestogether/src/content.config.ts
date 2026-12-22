// The shape of every refurbished bike, dated row, person, and job. A mistake in an
// entry stops the build with a message that names the file and the field. The
// editor's fields (src/pages/admin/config.yml.ts) must match; scripts/check-cms.mjs
// checks that they do. The settings files (src/content/settings/*.json) are read
// by src/lib/site.ts, which checks them the same way.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
// A day that is on the calendar (no 2027-02-30) and a time that is on the clock.
const real = (s: string) => { const d = new Date(`${s.slice(0, 10)}T00:00:00Z`); return !isNaN(+d) && d.toISOString().slice(0, 10) === s.slice(0, 10) && +s.slice(11, 13) < 24 && +s.slice(14, 16) < 60; };
const stamp = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'a Denver date and time like 2027-01-20T23:59').refine(real, 'a day on the calendar and a time on the clock, like 2027-01-20T23:59');
const photo = (dir: string) => z.string().regex(new RegExp(`^/${dir}/[A-Za-z0-9._-]+$`), `a photo like /${dir}/name.webp`);

// "Available Refurb Bikes" on /shop. Inventory changes daily, so each has a
// "sold" switch that takes it off the page.
const bikes = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/bikes' }),
  schema: z.object({
    name: z.string().min(1),
    size: z.string().default(''),
    category: z.enum(['Hybrid + Commuter', 'Drop Bar Road Bikes', 'Flat Bar Road Bikes', 'Mountain Bikes']),
    price: z.string().regex(/^(\$\d[\d,]*)?$/, 'a price like $550, or nothing').default(''),
    note: z.string().default(''),
    photo: photo('bikes'),
    photoAlt: z.string().min(1),
    sold: z.boolean().default(false),
    order: z.number().int(),
  }).strict(),
});
// A dated row: a class start date, a GEM Night, a repair clinic, a Quick Repairs
// day, or a drop-off day while the shop is closed. Each leaves the page after its
// "until" time (Denver), in the build and in the browser, with no rebuild.
const dates = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/dates' }),
  schema: z.object({
    kind: z.enum(['class', 'gem', 'clinic', 'repair', 'dropoff']),
    label: z.string().min(1),
    until: stamp,
    order: z.number().int(),
  }).strict(),
});
// Staff + Board, as /staff-board gives them. Board members have no photo there.
const people = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/people' }),
  schema: z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    pronouns: z.string().regex(/^([a-z]+\/[a-z]+)?$/, 'pronouns like she/her').default(''),
    group: z.enum(['staff', 'board']),
    order: z.number().int(),
    email: z.string().regex(/^([a-z0-9._-]+@bikestogether\.org)?$/, 'an address at bikestogether.org').default(''),
    photo: photo('photos').optional(),
    photoAlt: z.string().optional(),
  }).strict().refine((p) => !p.photo || p.photoAlt, 'a photo needs a description'),
});
// Openings on /work-with-us.
const jobs = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/jobs' }),
  schema: z.object({
    title: z.string().min(1),
    hours: z.string().default(''),
    open: z.boolean().default(true),
    text: z.string().min(1),
    descriptionLabel: z.string().default('Job description'),
    description: z.string().default(''),
    order: z.number().int(),
  }).strict(),
});
export const collections = { bikes, dates, people, jobs };
