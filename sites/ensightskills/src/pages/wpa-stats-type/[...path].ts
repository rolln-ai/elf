// Old WordPress analytics-plugin pages: 410 Gone for the paths listed
// in docs/url-map.csv, 404 for anything else. Existing files are served first.
import type { APIRoute } from 'astro';
import { goneOrMissing } from '../../lib/gone';

export const prerender = false;
export const ALL: APIRoute = ({ url }) => goneOrMissing(url.pathname);
