// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://www.lapuentehome.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://lapuente.elf.rolln.ai';

export default defineConfig({
  site,
  // La Puente's Webflow site serves every page with no trailing slash, so
  // every page here does too, and each old path answers 200 with no redirect.
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !/\/(admin|api)(\/|$)/.test(page) })],
  build: { inlineStylesheets: 'always', format: 'file' },
  vite: { build: { assetsInlineLimit: 0 } },
});
