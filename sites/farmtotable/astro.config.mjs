// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://www.coloradofarmtotable.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://farmtotable.elf.rolln.ai';

export default defineConfig({
  site,
  // Wix serves every CFTT page with no slash at the end, so every page here
  // does too, and each exact old path answers 200 with no redirect.
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !/\/(admin|api|gone|404)(\/|\.html|$)/.test(page) })],
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 0 } },
});
