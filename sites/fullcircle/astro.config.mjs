// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://www.fullcircleleadville.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://fullcircle.elf.rolln.ai';
// Live Salesforce forms send people back to ${site}/thankyoupage, so they must
// never be switched on while the site still thinks it lives on the demo host.
if (process.env.FORMS_LIVE === '1' && (!process.env.SITE_URL || /elf\.rolln\.ai|vercel\.app/.test(site))) {
  throw new Error('FORMS_LIVE=1 needs SITE_URL set to Full Circle\'s own domain (see HANDOFF.md, Cutover).');
}

export default defineConfig({
  site,
  // Squarespace URLs have no trailing slash, so the old paths keep working as they are.
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !/\/(admin|api|thankyoupage|forms)(\/|$)/.test(page) })],
  build: { inlineStylesheets: 'always', format: 'file' },
  vite: { build: { assetsInlineLimit: 0 } },
});
