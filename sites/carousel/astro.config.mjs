// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://carouselofhappiness.org and INDEXABLE=1 (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://carousel.elf.rolln.ai';

export default defineConfig({
  site,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  adapter: vercel(),
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(gone|404)(\/|$)/.test(page),
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit: 0,
      // The minifier folds parts of the masked-headline and scroll rules that browsers then reject.
      cssMinify: false,
    },
  },
});
