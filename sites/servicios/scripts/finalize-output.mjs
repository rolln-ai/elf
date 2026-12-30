#!/usr/bin/env node
// Finalize .vercel/output/config.json so:
// 1. All security + noindex headers run FIRST on every route (including 301s and 410s).
// 2. All single-hop 301 redirects run BEFORE trailing-slash normalization.
// 3. All 410 Gone paths return HTTP 410 with the built /gone/index.html page.
import fs from 'node:fs';
import { getTransformedRoutes } from '@vercel/routing-utils';

const cfgPath = '.vercel/output/config.json';
if (!fs.existsSync(cfgPath)) {
  console.error('finalize-output: missing .vercel/output/config.json. Run astro build first.');
  process.exit(1);
}
if (!fs.existsSync('.vercel/output/static/gone/index.html')) {
  console.error('finalize-output: missing .vercel/output/static/gone/index.html.');
  process.exit(1);
}

const routing = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const { routes: transformed, error } = getTransformedRoutes({
  headers: routing.headers,
  redirects: routing.redirects,
});
if (error) {
  console.error('finalize-output:', error.message);
  process.exit(1);
}

const headRoutes = transformed.filter((r) => r.continue && r.headers && !r.status);
const redirectRoutes = transformed.filter((r) => r.status === 301);

const escRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const goneRoutes = routing.gone.map((p) => ({
  src: `^${escRegex(p)}/?$`,
  dest: '/gone/index.html',
  status: 410,
}));

const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const oursSet = new Set([...headRoutes, ...redirectRoutes, ...goneRoutes].map((r) => JSON.stringify(r)));
// Drop Astro's unused on-demand image and server-island endpoints (security review S6); the site serves only prebuilt files.
const unused = (r) => typeof r.src === 'string' && /_image|_server-islands/.test(r.src);
const rest = (cfg.routes || []).filter((r) => !oursSet.has(JSON.stringify(r)) && !unused(r));
cfg.routes = [...headRoutes, ...redirectRoutes, ...goneRoutes, ...rest];

fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, '\t'));
console.log(
  `finalize-output: ${headRoutes.length} header rule(s), ${redirectRoutes.length} 301 redirect(s), ${goneRoutes.length} 410 route(s), ${rest.length} Astro route(s).`
);
