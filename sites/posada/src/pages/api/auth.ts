import type { APIRoute } from 'astro';
import { randomBytes } from 'node:crypto';

export const prerender = false;

const REPO_RE = /^(?!\.{1,2}\/)[A-Za-z0-9_.-]+\/(?!\.{1,2}$)[A-Za-z0-9_.-]+$/;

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

  const scope = (process.env.CMS_OAUTH_SCOPE || '').trim() === 'repo' ? 'repo' : 'public_repo';
  return { clientId, repo, origin: siteUrl.origin, scope };
}

export const GET: APIRoute = ({ url }) => {
  const cfg = getAuthConfig(url);
  if (!cfg) {
    return new Response('CMS authentication is not configured on this host.', {
      status: 503,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'no-store',
      },
    });
  }

  const state = randomBytes(24).toString('hex');
  const redirectUri = `${cfg.origin}/api/callback`;
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', cfg.clientId);
  authorize.searchParams.set('redirect_uri', redirectUri);
  authorize.searchParams.set('scope', cfg.scope);
  authorize.searchParams.set('state', state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorize.toString(),
      'Set-Cookie': `posada_cms_state=${state}; Path=/api/callback; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
