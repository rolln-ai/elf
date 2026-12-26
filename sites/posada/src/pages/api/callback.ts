import type { APIRoute } from 'astro';
import { randomBytes, timingSafeEqual } from 'node:crypto';

export const prerender = false;

const REPO_RE = /^(?!\.{1,2}\/)[A-Za-z0-9_.-]+\/(?!\.{1,2}$)[A-Za-z0-9_.-]+$/;
const STATE_RE = /^[0-9a-f]{48}$/;
const CLEAR_COOKIE = 'posada_cms_state=; Path=/api/callback; HttpOnly; Secure; SameSite=Lax; Max-Age=0';

function isPreviewHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return h === 'elf.rolln.ai' || h.endsWith('.elf.rolln.ai') || h.endsWith('.vercel.app');
}

function getAuthConfig(reqUrl: URL) {
  const clientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GITHUB_CLIENT_SECRET || '').trim();
  const repo = (process.env.CMS_REPO || '').trim();
  const rawSiteUrl = (process.env.SITE_URL || '').trim();

  if (!clientId || !clientSecret || !repo || !rawSiteUrl) return null;
  if (!REPO_RE.test(repo) || repo.toLowerCase() === 'rolln-ai/elf') return null;

  let siteUrl: URL;
  try {
    siteUrl = new URL(rawSiteUrl);
  } catch {
    return null;
  }
  if (siteUrl.protocol !== 'https:' || isPreviewHost(siteUrl.hostname) || isPreviewHost(reqUrl.hostname)) {
    return null;
  }
  if (siteUrl.origin !== reqUrl.origin) return null;

  return { clientId, clientSecret, repo, origin: siteUrl.origin };
}

function readCookie(header: string | null, name: string): string {
  if (!header) return '';
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return rest.join('=');
  }
  return '';
}

function safeEqual(a: string, b: string): boolean {
  if (!STATE_RE.test(a) || !STATE_RE.test(b)) return false;
  const ba = Buffer.from(a, 'utf8');
  const bb = Buffer.from(b, 'utf8');
  if (ba.byteLength !== bb.byteLength) return false;
  return timingSafeEqual(ba, bb);
}

function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function errorResponse(body: string, status: number): Response {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      'Set-Cookie': CLEAR_COOKIE,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

export const GET: APIRoute = async ({ request, url }) => {
  const cfg = getAuthConfig(url);
  if (!cfg) {
    return new Response('CMS authentication is not configured on this host.', {
      status: 503,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'no-store',
      },
    });
  }

  const code = (url.searchParams.get('code') || '').trim();
  const state = (url.searchParams.get('state') || '').trim();
  const expected = readCookie(request.headers.get('cookie'), 'posada_cms_state');
  if (!code || !safeEqual(state, expected)) {
    return errorResponse('Invalid OAuth state or code.', 400);
  }

  let tokenRes: Response;
  let data: { access_token?: string; error?: string };
  try {
    tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    signal: AbortSignal.timeout(10000),
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      code,
      redirect_uri: `${cfg.origin}/api/callback`,
    }),
  });
    data = (await tokenRes.json()) as { access_token?: string; error?: string };
  } catch {
    return errorResponse('GitHub OAuth token exchange failed.', 502);
  }
  if (!tokenRes.ok || !data.access_token) {
    return errorResponse('GitHub OAuth token exchange failed.', 401);
  }

  // Verify the authenticated GitHub user has write access to the configured CMS_REPO before releasing the token.
  let repoRes: Response;
  let repoMeta: { permissions?: { push?: boolean } };
  try {
    repoRes = await fetch(`https://api.github.com/repos/${cfg.repo}`, {
    signal: AbortSignal.timeout(10000),
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${data.access_token}`,
      'User-Agent': 'posada-site-cms',
    },
  });
    if (!repoRes.ok) {
      return errorResponse('Authenticated GitHub account cannot access the configured CMS repository.', 403);
    }
    repoMeta = (await repoRes.json()) as { permissions?: { push?: boolean } };
  } catch {
    return errorResponse('Could not verify repository access with GitHub.', 502);
  }
  if (!repoMeta.permissions?.push) {
    return errorResponse('Authenticated GitHub account lacks write permission on the configured CMS repository.', 403);
  }

  const nonce = randomBytes(16).toString('base64');
  const payload = JSON.stringify({ token: data.access_token, provider: 'github' });
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"></head><body><script nonce="${nonce}">
    (function(){
      var origin = ${safeJson(cfg.origin)};
      var message = 'authorization:github:success:' + ${safeJson(payload)};
      if (!window.opener) return;
      function recv(e){
        if (e.source !== window.opener || e.origin !== origin || e.data !== 'authorizing:github') return;
        window.removeEventListener('message', recv, false);
        window.opener.postMessage(message, origin);
        window.close();
      }
      window.addEventListener('message', recv, false);
      window.opener.postMessage('authorizing:github', origin);
    })();
  </script></body></html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; frame-ancestors 'none'`,
      'Set-Cookie': CLEAR_COOKIE,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
