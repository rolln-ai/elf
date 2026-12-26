// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://www.posadapueblo.org and INDEXABLE=1 (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://posada.elf.rolln.ai';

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
      filter: (page) => !/\/(admin|api|gone|404|message-sent|message-not-sent)(\/|$)/.test(page),
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit: 0,
      // The minifier folds animation-timeline into the animation shorthand, which browsers reject. That stops every drawing.
      cssMinify: false,
    },
  },
});
