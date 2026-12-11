import type { APIRoute } from 'astro';
import { oauthConfig, randomState, STATE_COOKIE, noStore } from '../../lib/oauth';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const { clientId, scope, configured } = oauthConfig(url.hostname);
  if (!configured) {
    return new Response('CMS sign-in is switched off on this deployment. See HANDOFF.md, “Own the CMS and auth”.', {
      status: 503,
      headers: { ...noStore, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  const state = randomState();
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', clientId);
  authorize.searchParams.set('redirect_uri', new URL('/api/callback/', url.origin).href);
  authorize.searchParams.set('scope', scope);
  authorize.searchParams.set('state', state);
  authorize.searchParams.set('allow_signup', 'false');
  return new Response(null, {
    status: 302,
    headers: {
      ...noStore,
      Location: authorize.href,
      'Set-Cookie': `${STATE_COOKIE}=${state}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
    },
  });
};
