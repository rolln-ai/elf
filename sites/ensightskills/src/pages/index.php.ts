// /index.php: the old WordPress store plugin's script and stylesheet URLs
// (?wpsc_user_dynamic_js=, ?wpsc_user_dynamic_css=) are gone (410). Anything
// else was the WordPress front page, so it takes one 301 to the home page.
import type { APIRoute } from 'astro';
import { goneResponse } from '../lib/gone';

export const prerender = false;
export const ALL: APIRoute = ({ url }) =>
  [...url.searchParams.keys()].some((k) => k.startsWith('wpsc_'))
    ? goneResponse(410)
    : new Response(null, { status: 301, headers: { Location: '/' } });
