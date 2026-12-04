import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One JSON file per day in src/content/days/, named NN-slug.json.
 * See docs/adding-a-day.md. Every fact in here must come from the
 * nonprofit's own site, the rebuild's repo, or its usage.json.
 */
/** Every link in a day file becomes an href, so only https URLs are allowed (security review S4). */
const httpsUrl = () => z.url({ protocol: /^https$/, hostname: z.regexes.domain });

/** Display text from a day file: no angle brackets, so nothing can look like markup. */
const plain = () => z.string().trim().min(1).regex(/^[^<>]*$/, 'must not contain < or >');

/** Alt text: one description, or one per capture device. */
const altText = () => z.union([plain().min(8), z.object({ desktop: plain().min(8).optional(), mobile: plain().min(8).optional() })]);

/**
 * One ledger row per (thread role, model), from elf-usage.py via pnpm days:sync.
 * modelName comes from session metadata through elf-usage.py's explicit name
 * table; an id it does not know stays raw, and a missing one is "unknown".
 */
const ledgerRow = z.object({
  role: z.enum(['art-direction', 'builder', 'design-review', 'security-review', 'hub', 'unassigned']),
  roleLabel: plain(),
  model: plain(),
  modelName: plain(),
  harness: plain(),
  input: z.number().int().nonnegative(),
  output: z.number().int().nonnegative(),
  cacheRead: z.number().int().nonnegative(),
  cacheWrite: z.number().int().nonnegative(),
  usdEquivalent: z.number().nonnegative(),
  /** False when the model has no public list rate; its dollars are then left out. */
  priced: z.boolean().default(true),
});

const usage = z.object({
  totalTokens: z.number().int().nonnegative(),
  input: z.number().int().nonnegative().default(0),
  output: z.number().int().nonnegative().default(0),
  cacheRead: z.number().int().nonnegative().default(0),
  cacheWrite: z.number().int().nonnegative().default(0),
  usdEquivalent: z.number().nonnegative(),
  models: z.array(plain()).default([]),
  ledger: z.array(ledgerRow).default([]),
  threadCount: z.number().int().nonnegative().default(0),
  sessionCount: z.number().int().nonnegative().default(0),
  pricingAsOf: z.string().optional(),
  pricingSources: z.array(httpsUrl()).default([]),
  generatedAt: z.string().optional(),
});

const days = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/days' }),
  schema: ({ image }) =>
    z.object({
      day: z.number().int().min(1).max(31),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      /**
       * upcoming  – door stays wrapped, no page
       * building  – door opens to a "still in the workshop" page
       * published – full unwrap: demo, repo, before/after, tokens
       */
      status: z.enum(['upcoming', 'building', 'published']),
      org: z.object({
        name: plain(),
        /**
         * Short display name for the wall's shelf label, which is one column
         * wide. Only for names that do not fit there in two lines; the full
         * name stays in the label's title and the link's accessible name.
         */
        shortName: plain().max(18).optional(),
        url: httpsUrl(),
        /** Neighborhood or city, only if the org states it. */
        place: plain().optional(),
      }),
      /** A sentence or two quoted or closely taken from the org's own site. */
      about: plain().optional(),
      aboutSource: httpsUrl().optional(),
      demoUrl: httpsUrl().optional(),
      repoUrl: httpsUrl().optional(),
      stack: z.array(plain()).default([]),
      /** What the rebuild fixed, from the rebuild's README or HANDOFF. */
      changes: z.array(plain()).default([]),
      /**
       * Screenshots come from scripts/capture.mjs (src/content/days/<slug>/captures/).
       * These optional lines describe each phase's first screen for alt text;
       * without them the hub writes a plain description from the capture data.
       */
      /**
       * Optional alt text for the captures. Each field is either one string
       * or { desktop, mobile } when the two layouts differ. before/after
       * describe the first screens; beforeFull/afterFull the whole page.
       */
      alts: z
        .object({
          before: altText().optional(),
          after: altText().optional(),
          beforeFull: altText().optional(),
          afterFull: altText().optional(),
        })
        .default({}),
      /**
       * The people the organization serves or the people who serve them, from
       * the organization's own photos (docs/science-led-design.md, rule 1).
       * Shown on the hub's day tag and day page. Path: "./<slug>/people/<file>".
       */
      people: z
        .object({
          src: image(),
          alt: plain().min(8),
          /** Who is in the photo, as the org published it. Falls back to the org's name. */
          caption: plain().optional(),
          /** Whose photo it is, e.g. "Photo: WeeCycle". */
          credit: plain().optional(),
        })
        .optional(),
      /** Path (repo-relative) or https URL of the build's usage.json. */
      usageSource: z
        .string()
        .regex(/^(sites\/[a-z0-9-]+\/usage\.json|https:\/\/raw\.githubusercontent\.com\/rolln-ai\/.+\/usage\.json)$/)
        .optional(),
      usage: usage.optional(),
      publishedAt: z.string().optional(),
    }),
});

export const collections = { days };
