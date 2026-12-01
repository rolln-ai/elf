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

/** Screenshot paths must stay inside this day's folder: "./<slug>/file.png". */
const shot = (image: any) =>
  z.object({
    src: image(),
    alt: plain().min(8),
    /** Where the screenshot came from and when, e.g. "weecycle.org, Nov 30 2026". */
    caption: plain().optional(),
  });

const usage = z.object({
  totalTokens: z.number().int().nonnegative(),
  input: z.number().int().nonnegative().default(0),
  output: z.number().int().nonnegative().default(0),
  cacheRead: z.number().int().nonnegative().default(0),
  cacheWrite: z.number().int().nonnegative().default(0),
  usdEquivalent: z.number().nonnegative(),
  models: z.array(plain()).default([]),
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
      before: shot(image).optional(),
      after: shot(image).optional(),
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
