// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://www.mannasoupkitchen.org and INDEXABLE=1 (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://manna.elf.rolln.ai';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  adapter: vercel(),
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(admin|api|gone|404|thank-you)(\/|$)/.test(page),
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
