import type { APIRoute } from 'astro';
import { oauthConfig, readCookie, safeEqual, scopeAllowed, tokenReach, reachesOnly, cookie, VERIFIER, STATE_COOKIE, PKCE_COOKIE, noStore } from '../../lib/oauth';

export const prerender = false;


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
  const headers = new Headers({
    ...noStore,
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
  });
  // one sign-in, one use: the state and the PKCE verifier both go
  headers.append('Set-Cookie', cookie(STATE_COOKIE, '', 0));
  headers.append('Set-Cookie', cookie(PKCE_COOKIE, '', 0));
  return new Response(page(status, payload, origin, nonce), { status: httpStatus, headers });
}

export const GET: APIRoute = async ({ url, request }) => {
  const origin = url.origin;
  const { clientId, clientSecret, scope, repo, configured } = oauthConfig(url.hostname);
  if (!configured) return respond('error', { message: 'CMS sign-in is switched off on this deployment.' }, origin, 503);

  const code = url.searchParams.get('code') || '';
  const state = url.searchParams.get('state') || '';
  const expected = readCookie(request.headers.get('cookie'), STATE_COOKIE);
  const verifier = readCookie(request.headers.get('cookie'), PKCE_COOKIE);
  if (!code || !safeEqual(state, expected) || !VERIFIER.test(verifier)) {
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
        code_verifier: verifier,
        redirect_uri: new URL('/api/callback/', origin).href,
      }),
    });
    const data = (await res.json()) as { access_token?: string; scope?: string; error?: string };
    if (!res.ok || !data.access_token) {
      return respond('error', { message: 'GitHub did not approve the sign-in.' }, origin, 401);
    }
    // Never hand the browser a token that reaches further than this site asked for.
    if (!scopeAllowed(data.scope, scope as '' | 'public_repo')) {
      return respond('error', { message: 'GitHub granted wider access than this site allows. Sign-in was stopped.' }, origin, 403);
    }
    // A GitHub App token: it must reach this site's repository and no other.
    // GitHub answers with what this editor's token can reach through the App,
    // not with every repository the App is installed on. An organization owner
    // checks the App's full installation separately (HANDOFF.md, step 3).
    if (scope === '') {
      let reach: string[] = [];
      try { reach = await tokenReach(data.access_token); } catch { reach = []; }
      if (!reachesOnly(reach, repo)) {
        return respond('error', { message: 'Sign-in was stopped. Through the GitHub App, your account must reach this site’s repository and no other. Ask an organization owner to check which repositories the App is installed on.' }, origin, 403);
      }
    }
    return respond('success', { token: data.access_token, provider: 'github' }, origin);
  } catch {
    return respond('error', { message: 'Could not reach GitHub. Please try again.' }, origin, 502);
  }
};
