import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  news: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/news' }), schema: z.object({ title: z.string(), date: z.coerce.date(), photo: z.string(), alt: z.string() }) }),
};
