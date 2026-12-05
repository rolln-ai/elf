// The target of the few retired WordPress URLs that cannot answer 410 in place
// ("/?sccss=1", a static file with a query, and "/_derived/nortbots.htm", a
// folder Astro skips): one 301 here, then 410 Gone. See docs/url-map.csv and scripts/redirects.mjs.
import type { APIRoute } from 'astro';
import { goneResponse } from '../../lib/gone';

export const prerender = false;
export const ALL: APIRoute = () => goneResponse(410);
