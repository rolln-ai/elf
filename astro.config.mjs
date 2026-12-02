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
        // Umami Cloud pageview beacon. cloud.umami.is/script.js POSTs to
        // https://gateway.umami.is/api/send (its default host). Hub only; demos are not tracked.
        "connect-src 'self' https://gateway.umami.is",
        "base-uri 'self'",
        "form-action 'none'",
        "object-src 'none'",
      ],
      // Umami Cloud analytics script, loaded from the hub's Base layout.
      scriptDirective: {
        resources: ["'self'", 'https://cloud.umami.is'],
      },
    },
  },
  markdown: { syntaxHighlight: false },
  image: {
    responsiveStyles: false,
  },
});
