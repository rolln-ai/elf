import type { APIRoute } from 'astro';
import { oauthConfig, randomState, pkceVerifier, pkceChallenge, cookie, STATE_COOKIE, PKCE_COOKIE, noStore } from '../../lib/oauth';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const { clientId, scope, configured } = oauthConfig(url.hostname);
  if (!configured) {
    return new Response('CMS sign-in is switched off on this deployment. See HANDOFF.md, “Own the CMS and auth”.', {
      status: 503,
      headers: { ...noStore, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  const state = randomState();
  const verifier = pkceVerifier();
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', clientId);
  authorize.searchParams.set('redirect_uri', new URL('/api/callback/', url.origin).href);
  // A GitHub App takes its reach from where it is installed, so no scope is sent.
  if (scope) authorize.searchParams.set('scope', scope);
  authorize.searchParams.set('state', state);
  authorize.searchParams.set('code_challenge', await pkceChallenge(verifier));
  authorize.searchParams.set('code_challenge_method', 'S256');
  authorize.searchParams.set('allow_signup', 'false');
  const headers = new Headers({ ...noStore, Location: authorize.href });
  headers.append('Set-Cookie', cookie(STATE_COOKIE, state, 600));
  headers.append('Set-Cookie', cookie(PKCE_COOKIE, verifier, 600));
  return new Response(null, { status: 302, headers });
};
