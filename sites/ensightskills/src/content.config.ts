import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts migrated from WordPress. Each keeps its old URL (/<slug>/).
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default(''),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    description: z.string().default(''),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    oldPath: z.string(),
    draft: z.boolean().default(false),
  }),
});

// Ensight's own pages migrated from WordPress, rendered at their old path.
// Pages that have a designed template in src/pages/ set `designed: true`
// in src/lib/site.ts (designedPaths) and are not rendered from here.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    path: z.string(),
    description: z.string().default(''),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { posts, pages };
