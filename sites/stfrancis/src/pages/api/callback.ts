import type { APIRoute } from 'astro';
import { oauthConfig, readCookie, safeEqual, scopeAllowed, STATE_COOKIE, noStore } from '../../lib/oauth';

export const prerender = false;

const clearCookie = `${STATE_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

// Decap's popup handshake: tell the opener we are ready, then post the result
// only to this site's own origin.
function page(status: 'success' | 'error', payload: Record<string, string>, origin: string, nonce: string) {
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Signing in…</title></head><body>
<p>${status === 'success' ? 'Signed in. You can close this window.' : 'Sign-in failed. Close this window and try again.'}</p>
<script nonce="${nonce}">
(function () {
  var origin = ${JSON.stringify(origin).replace(/</g, '\\u003c')};
  var message = ${JSON.stringify(message).replace(/</g, '\\u003c')};
  function receive(e) {
    if (e.origin !== origin) return;
    window.removeEventListener('message', receive, false);
    window.opener && window.opener.postMessage(message, origin);
  }
  window.addEventListener('message', receive, false);
  window.opener && window.opener.postMessage('authorizing:github', origin);
})();
</script></body></html>`;
}

function respond(status: 'success' | 'error', payload: Record<string, string>, origin: string, httpStatus = 200) {
  const nonce = crypto.randomUUID().replace(/-/g, '');
  return new Response(page(status, payload, origin, nonce), {
    status: httpStatus,
    headers: {
      ...noStore,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      'Set-Cookie': clearCookie,
    },
  });
}

export const GET: APIRoute = async ({ url, request }) => {
  const origin = url.origin;
  const { clientId, clientSecret, configured } = oauthConfig(url.hostname);
  if (!configured) return respond('error', { message: 'CMS sign-in is switched off on this deployment.' }, origin, 503);

  const code = url.searchParams.get('code') || '';
  const state = url.searchParams.get('state') || '';
  const expected = readCookie(request.headers.get('cookie'), STATE_COOKIE);
  if (!code || !safeEqual(state, expected)) {
    return respond('error', { message: 'Sign-in expired or was not started here. Please try again.' }, origin, 400);
  }

  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: new URL('/api/callback/', origin).href,
      }),
    });
    const data = (await res.json()) as { access_token?: string; scope?: string; error?: string };
    if (!res.ok || !data.access_token) {
      return respond('error', { message: 'GitHub did not approve the sign-in.' }, origin, 401);
    }
    // Never hand the browser a token that reaches further than this site asked for.
    if (!scopeAllowed(data.scope)) {
      return respond('error', { message: 'GitHub granted wider access than this site allows. Sign-in was stopped.' }, origin, 403);
    }
    return respond('success', { token: data.access_token, provider: 'github' }, origin);
  } catch {
    return respond('error', { message: 'Could not reach GitHub. Please try again.' }, origin, 502);
  }
};
