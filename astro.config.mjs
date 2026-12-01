// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The canonical home of the hub. Preview deployments still point canonical
// URLs here, and vercel.json keeps *.vercel.app hosts out of search.
const SITE = 'https://elf.rolln.ai';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/og/') && !page.endsWith('/404/'),
    }),
  ],
  security: {
    // Emits a <meta http-equiv="Content-Security-Policy"> with hashes for
    // every inline script and style Astro renders. vercel.json adds the
    // header-only directives (frame-ancestors etc.).
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'none'",
        "object-src 'none'",
      ],
    },
  },
  markdown: { syntaxHighlight: false },
  image: {
    responsiveStyles: false,
  },
});
