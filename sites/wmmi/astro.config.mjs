// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import routes from './src/lib/folders.json' with { type: 'json' };
// SITE_URL is the public origin for canonical URLs, the sitemap, and share images.
// At cutover, set SITE_URL=https://wmmi.org (see HANDOFF.md).
const site = process.env.SITE_URL || 'https://wmmi.elf.rolln.ai';
const folders = new Set(routes.folders);
// Firespring serves WMMI's pages by their file names (/plan-your-visit/exhibits.html)
// and its folders with a slash at the end (/plan-your-visit/). The Vercel adapter
// writes every page as a folder, so scripts/finalize-output.mjs moves each page
// that is not a folder to name.html, and the sitemap names it the same way.
const address = (url) => {
  const u = new URL(url);
  const path = u.pathname.replace(/^\/|\/$/g, '');
  if (!folders.has(path)) u.pathname = `/${path}.html`;
  return u.href;
};

export default defineConfig({
  site,
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'ignore',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({
    filter: (page) => !/\/(admin|api|gone|404|welcome)(\/|\.html|$)/.test(page),
    serialize: (item) => ({ ...item, url: address(item.url) }),
  })],
  vite: { build: { assetsInlineLimit: 0 } },
});
