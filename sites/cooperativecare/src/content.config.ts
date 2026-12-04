import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Stories: PCCC's news and program write-ups. The 2018 and 2019 entries were
// recovered from the old Joomla site (scripts/migrate/stories.py).
const stories = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // The old URL this story lived at, kept for the URL map.
      oldPath: z.string().optional(),
    }),
});

export const collections = { stories };
