// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://mowboulder.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://mowboulder.elf.rolln.ai';

export default defineConfig({
  site,
  // WordPress addresses end in a slash, so every page here does too and the
  // old paths answer 200 with no redirect.
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !/\/(admin|api|gone)(\/|$)/.test(page) })],
  build: { inlineStylesheets: 'always', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
});
