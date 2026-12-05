// Retired WordPress path (docs/url-map.csv): 410 Gone.
import type { APIRoute } from 'astro';
import { goneResponse } from '../lib/gone';

export const prerender = false;
export const ALL: APIRoute = () => goneResponse(410);
