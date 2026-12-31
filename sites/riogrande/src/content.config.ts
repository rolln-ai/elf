// Every page except the home page is one YAML file in src/content/pages/. The file name is the address:
// phase-5.yaml is /phase-5/. The schema below checks each file when the site builds, so a typo stops the build
// instead of breaking a page. HANDOFF.md explains each field with an example.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const link = z.object({ text: z.string(), href: z.string() });
const photo = z.object({
  key: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  stamp: z.string().optional(),
  /** CSS object-position, such as "50% 30%", to keep faces in a crop. */
  pos: z.string().regex(/^\d+% \d+%$/).optional(),
  wide: z.boolean().optional(),
});
const value = z.union([z.string(), z.array(z.string())]);
// "lines" is for an address: one line each, no bullets. A list "value" is items, with bullets.
const row = z.object({ label: z.string(), fact: z.string().optional(), value: value.optional(), lines: z.array(z.string()).optional(), link: link.optional(), links: z.array(link).optional() });
// Any block can carry "until: 2027-03-01": it stops showing on builds after that day, so old dates hide themselves.
// "lang: es" marks a block written in Spanish, so screen readers read it in Spanish.
const dated = { until: z.coerce.date().optional(), lang: z.literal('es').optional() };
const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), id: z.string().optional(), heading: z.string().optional(), body: z.array(z.string()), link: link.optional(), ...dated }),
  z.object({ type: z.literal('rows'), id: z.string().optional(), heading: z.string().optional(), lead: z.string().optional(), rows: z.array(row), ...dated }),
  z.object({ type: z.literal('list'), id: z.string().optional(), heading: z.string().optional(), lead: z.string().optional(), items: z.array(z.string()), ...dated }),
  z.object({
    type: z.literal('entries'), id: z.string().optional(), heading: z.string().optional(), lead: z.string().optional(), ...dated,
    entries: z.array(z.object({ name: z.string(), id: z.string().optional(), tag: z.string().optional(), photo: photo.optional(), body: z.array(z.string()).optional(), rows: z.array(row).optional(), link: link.optional() })),
  }),
  z.object({ type: z.literal('photo'), ...photo.shape, ...dated }),
  z.object({ type: z.literal('photos'), photos: z.array(photo), ...dated }),
  z.object({ type: z.literal('links'), id: z.string().optional(), heading: z.string().optional(), lead: z.string().optional(), links: z.array(link.extend({ note: z.string().optional() })), ...dated }),
  z.object({ type: z.literal('warn'), id: z.string().optional(), title: z.string(), body: z.array(z.string()), link: link.optional(), ...dated }),
  /** The project list: every page whose "project" field matches, as record entries. */
  z.object({ type: z.literal('projects'), id: z.string().optional(), heading: z.string().optional(), status: z.enum(['current', 'past']), ...dated }),
]);

const pages = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    /** The words under the title. The organization's own. */
    lead: z.array(z.string()).optional(),
    /** For search results and share cards. */
    description: z.string(),
    /** Which header link is lit on this page. */
    section: z.enum(['projects', 'programs', 'planning', 'landowners', 'volunteer', 'safety', 'about', 'give']),
    photo: photo.optional(),
    /** Project pages: listed on Current or Past Projects, with one line and a place. */
    project: z.object({ status: z.enum(["current", "past"]), order: z.number(), line: z.string(), tag: z.string().optional() }).optional(),
    /** Who to ask about this page, shown in the side slip. Defaults to the office. */
    contact: z.object({ name: z.string(), role: z.string(), phone: z.string().optional(), email: z.string().optional() }).optional(),
    blocks: z.array(block),
  }),
});

export const collections = { pages };
