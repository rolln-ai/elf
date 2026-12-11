// GitHub OAuth for Decap CMS, served by this site (no third-party auth service).
// Editors sign in with GitHub; GitHub decides who may write to the repo.
const env = (k: string) => (process.env[k] ?? (import.meta.env as Record<string, string | undefined> | undefined)?.[k] ?? '').trim();

export const STATE_COOKIE = '__Host-decap_oauth_state';
export const OAUTH_SCOPE = 'public_repo';

/** True when the scopes GitHub granted stay inside what this site asks for.
 *  A GitHub App token reports no scopes at all, which is the narrowest case. */
export function scopeAllowed(granted: string | undefined): boolean {
  return (granted ?? '').split(/[\s,]+/).filter(Boolean).every((s) => s === OAUTH_SCOPE);
}

/** The preview hosts. Sign-in is refused on them whatever the settings say. */
export const isDemoHost = (host: string): boolean => /(^|\.)elf\.rolln\.ai$|\.vercel\.app$/i.test(host.trim().replace(/:\d+$/, ''));

export function oauthConfig(host = '') {
  const clientId = env('GITHUB_CLIENT_ID');
  const clientSecret = env('GITHUB_CLIENT_SECRET');
  // The scope is fixed, not a setting. "public_repo" is the least an OAuth app
  // can ask for and still let Decap save to a public content repository. The
  // wider "repo" scope (every private repository the editor can reach) is never
  // requested, and callback.ts refuses a token that carries it. Decap keeps the
  // token in the browser's localStorage, so it must be worth as little as possible.
  // To hold the token to this one repository, sign in through a GitHub App
  // installed on that repository alone (HANDOFF.md, "Own the CMS and auth"):
  // GitHub ignores the scope for an App and limits the token to the install.
  const scope = OAUTH_SCOPE;
  // Sign-in stays off until CMS_REPO names St. Francis Center's own repository, so an
  // OAuth app can never be pointed at the placeholder repository by mistake.
  const repo = env('CMS_REPO');
  // Two more locks, so credentials alone can never switch sign-in on:
  // CMS_SIGN_IN must be set to 1, and the request must not be for a preview host.
  const on = env('CMS_SIGN_IN') === '1' && !isDemoHost(host);
  return { clientId, clientSecret, scope, configured: Boolean(on && clientId && clientSecret && repo) };
}

export function randomState(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function safeEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function readCookie(header: string | null, name: string): string {
  if (!header) return '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) {
      try {
        return decodeURIComponent(v.join('='));
      } catch {
        return '';
      }
    }
  }
  return '';
}

export const noStore = {
  'Cache-Control': 'no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
};
