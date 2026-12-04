// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// SITE_URL is the public origin for canonical URLs, the sitemap and share images.
const site = process.env.SITE_URL || 'https://cooperativecare.elf.rolln.ai';

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  // Old cooperativecare.org URLs are mapped in docs/url-map.csv and written into
  // vercel.json by `pnpm redirects` (scripts/redirects.mjs).
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') && !page.includes('/api/') && !/\/hero-[abc]\/$/.test(page) })],
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
