// WordPress admin and API paths: this site is not WordPress, so they are gone.
import type { APIRoute } from 'astro';
import { goneResponse } from '../../lib/gone';

export const prerender = false;
export const ALL: APIRoute = () => goneResponse(410);
