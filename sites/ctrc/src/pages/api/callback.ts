import type { APIRoute } from 'astro';
import { timingSafeEqual } from 'node:crypto';

export const prerender = false;

function readCookie(header: string | null, name: string): string {
  if (!header) return '';
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return rest.join('=');
  }
  return '';
}

function safeEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  return timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

export const GET: APIRoute = async ({ request, url }) => {
  const clientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GITHUB_CLIENT_SECRET || '').trim();
  const repo = (process.env.CMS_REPO || '').trim();

  if (!clientId || !clientSecret || !repo) {
    return new Response('CMS authentication is not configured on this preview host.', {
      status: 503,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'no-store',
      },
    });
  }

  const code = url.searchParams.get('code') || '';
  const state = url.searchParams.get('state') || '';
  const expected = readCookie(request.headers.get('cookie'), 'ctrc_cms_state');
  if (!code || !safeEqual(state, expected)) {
    return new Response('Invalid OAuth state or code.', {
      status: 400,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
  });
  const data = (await tokenRes.json()) as { access_token?: string; error?: string };
  if (!data.access_token) {
    return new Response('GitHub OAuth token exchange failed.', {
      status: 401,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  const origin = (process.env.SITE_URL || url.origin).replace(/\/$/, '');
  const payload = JSON.stringify({ token: data.access_token, provider: 'github' });
  const html = `<!doctype html><html><body><script>
    (function(){
      var origin = ${JSON.stringify(origin)};
      function recv(e){
        if (e.origin !== origin) return;
        window.opener.postMessage('authorization:github:success:' + ${JSON.stringify(payload)}, origin);
      }
      window.addEventListener('message', recv, false);
      window.opener.postMessage('authorizing:github', origin);
    })();
  </script></body></html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Set-Cookie': 'ctrc_cms_state=; Path=/api/callback; HttpOnly; Secure; SameSite=Lax; Max-Age=0',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
