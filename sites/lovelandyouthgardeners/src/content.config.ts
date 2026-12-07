import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// LYG's migrated pages (scripts/migrate/pages.mjs, then hand edits). One file per old URL.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    oldPath: z.string(),
    video: z.string().optional(),
  }),
});

export const collections = { pages };
