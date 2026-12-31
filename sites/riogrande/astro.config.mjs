// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Settings come from the shell, then .env. A value set in the shell wins.
if (fs.existsSync('.env')) process.loadEnvFile('.env');

// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://riograndeheadwaters.org and INDEXABLE=1 (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://riogrande.elf.rolln.ai';

export default defineConfig({
  site,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  adapter: vercel(),
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !/\/(gone|404)(\/|$)/.test(page) })],
  vite: {
    build: {
      assetsInlineLimit: 0,
      // The minifier folds animation-timeline into the animation shorthand, which browsers reject (Day 26).
      cssMinify: false,
    },
  },
});
