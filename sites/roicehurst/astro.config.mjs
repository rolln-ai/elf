// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://rhhumanesociety.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://roicehurst.elf.rolln.ai';

export default defineConfig({
  site,
  // WordPress URLs end in a slash, so the old paths keep working as they are.
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !/\/(admin|api|gone|tablet|give|survey|arcsurvey|letusknow|third-party-event-application)(\/|$)/.test(page) })],
  build: { inlineStylesheets: 'always', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
});
