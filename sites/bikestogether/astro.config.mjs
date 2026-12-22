// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://www.bikestogether.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://bikestogether.elf.rolln.ai';

export default defineConfig({
  site,
  // Wix serves every Bikes Together page with no slash at the end (/about), so
  // every page here does too: each exact old path answers 200 with no redirect,
  // and the slashed form takes one hop to it.
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !/\/(admin|api|gone|404)(\/|\.html|$)/.test(page) })],
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 0 } },
});
