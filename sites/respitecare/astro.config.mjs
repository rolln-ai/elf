// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://respitecareinc.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://respitecare.elf.rolln.ai';

export default defineConfig({
  site,
  // respitecareinc.org writes its addresses with no trailing slash
  // (/activities, /f-a-q), so every page here does the same and each old
  // address answers 200 with no redirect.
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel(),
  // /boardofdirectors is for board members: out of the sitemap, and noindexed
  // on every host, after cutover too (its page and vercel.json).
  integrations: [sitemap({ filter: (page) => !/\/(admin|api|gone|boardofdirectors)(\/|$)/.test(page) })],
  build: { inlineStylesheets: 'always', format: 'file' },
  vite: { build: { assetsInlineLimit: 0 } },
});
