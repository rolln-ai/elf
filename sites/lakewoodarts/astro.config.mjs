// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
const site = process.env.SITE_URL || 'https://lakewoodarts.elf.rolln.ai';

export default defineConfig({
  site,
  // Squarespace URLs have no trailing slash, so the old paths keep working as they are.
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') && !page.includes('/api/') })],
  build: { inlineStylesheets: 'always', format: 'file' },
  vite: { build: { assetsInlineLimit: 0 } },
});
