// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// SITE_URL is the public origin used for canonical URLs, the sitemap and share
// images. Set it in Vercel (or .env) to the domain the site is served from.
const site = process.env.SITE_URL || 'https://safehousedenver.elf.rolln.ai';

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  // Old safehouse-denver.org URLs are mapped in docs/url-map.csv and turned
  // into vercel.json redirects by `pnpm redirects` (scripts/redirects.mjs).
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') && !page.includes('/forms/') && !page.includes('/api/') })],
  image: { responsiveStyles: true },
  build: { inlineStylesheets: 'always' },
  // No prefetching: a survivor's device should only load the pages they open.
  prefetch: false,
  // Keep scripts as external files so the Content-Security-Policy in
  // vercel.json stays `script-src 'self'` (only the one-line "js" class
  // snippet is inline, and it is hashed).
  vite: {
    build: { assetsInlineLimit: 0, cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] },
  },
});
