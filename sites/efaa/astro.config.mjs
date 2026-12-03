// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import outboundRel from './scripts/outbound-rel.mjs';

// SITE_URL is the public origin used for canonical URLs, the sitemap and share
// images. Set it in Vercel (or .env) to the domain the site is served from.
const site = process.env.SITE_URL || 'https://efaa.elf.rolln.ai';

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  // Old www.efaa.org URLs are mapped in docs/url-map.csv and turned into
  // vercel.json redirects by `pnpm redirects` (scripts/redirects.mjs).
  adapter: vercel(),
  integrations: [outboundRel(), sitemap({ filter: (page) => !page.includes('/admin') && !page.includes('/api/') })],
  image: { responsiveStyles: true },
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  // Keep scripts as external files so the Content-Security-Policy in vercel.json
  // can stay strict (only the one-line "js" class snippet is inline and hashed).
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
