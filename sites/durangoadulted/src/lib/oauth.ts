// GitHub sign-in for Decap CMS, served by this site (no third-party auth service).
// Editors sign in with GitHub; GitHub decides who may write to the repo.
const env = (k: string) => (process.env[k] ?? (import.meta.env as Record<string, string | undefined> | undefined)?.[k] ?? '').trim();

export const STATE_COOKIE = '__Host-decap_oauth_state';
export const PKCE_COOKIE = '__Host-decap_oauth_pkce';

// How far a sign-in token may reach. Decap keeps the token in the browser's
// localStorage, so it must be worth as little as possible. Two settings only:
//
//   CMS_OAUTH_SCOPE unset or empty (the default, recommended): a GitHub App.
//     No scope is requested. GitHub limits the token to the repositories the
//     App is installed on, and callback.ts checks that this is the content
//     repository and nothing else before it hands the token to the editor.
//   CMS_OAUTH_SCOPE=public_repo: a classic OAuth app, for a public content
//     repository. This is the least a classic app can ask for and still let
//     Decap save, and it is wider than one repository: the token can write to
//     any public repository the editor can. Use a dedicated editor account
//     (HANDOFF.md, "Own the CMS and auth").
//
// The classic "repo" scope (every private repository the editor can reach) is
// never requested and never accepted. A private content repository needs the
// GitHub App.
export const SCOPES = ['', 'public_repo'] as const;
export type Scope = (typeof SCOPES)[number];

/** The configured scope, or null when the setting is not one this site allows. */
export function oauthScope(): Scope | null {
  const s = env('CMS_OAUTH_SCOPE');
  return (SCOPES as readonly string[]).includes(s) ? (s as Scope) : null;
}

/** True when GitHub granted exactly what was asked for, and no more.
 *  A GitHub App token reports no scopes at all. A classic token must report
 *  the one scope asked for, once: a missing or blank grant is refused, since
 *  then nobody can say what the token reaches. */
export function scopeAllowed(granted: string | undefined, asked: Scope): boolean {
  const got = (granted ?? '').split(/[\s,]+/).filter(Boolean);
  return asked === '' ? got.length === 0 : got.length === 1 && got[0] === asked;
}

/** The preview hosts. Sign-in is refused on them whatever the settings say. */
export const isDemoHost = (host: string): boolean => /(^|\.)elf\.rolln\.ai$|\.vercel\.app$/i.test(host.trim().replace(/:\d+$/, ''));

export function oauthConfig(host = '') {
  const clientId = env('GITHUB_CLIENT_ID');
  const clientSecret = env('GITHUB_CLIENT_SECRET');
  const scope = oauthScope();
  // Sign-in stays off until CMS_REPO names the center's own repository, so an
  // app can never be pointed at the placeholder repository by mistake.
  const repo = env('CMS_REPO');
  // More locks, so credentials alone can never switch sign-in on: CMS_SIGN_IN
  // must be set to 1, the scope setting must be one of the two above, and the
  // request must not be for a preview host.
  const on = env('CMS_SIGN_IN') === '1' && !isDemoHost(host) && scope !== null;
  return { clientId, clientSecret, scope: scope ?? '', repo, configured: Boolean(on && clientId && clientSecret && /^[\w.-]+\/[\w.-]+$/.test(repo)) };
}

const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
const base64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export function randomState(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return hex(bytes);
}

// PKCE (RFC 7636, S256). The verifier stays in a short-lived, HttpOnly cookie
// on the editor's browser. GitHub gets only its SHA-256 at the start and the
// verifier itself at the exchange, so a stolen code is no use without it.
export const VERIFIER = /^[A-Za-z0-9._~-]{43,128}$/;
export function pkceVerifier(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return base64url(bytes);
}
export async function pkceChallenge(verifier: string): Promise<string> {
  return base64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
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

/** Every repository a GitHub App sign-in token can reach, as owner/name in
 *  lower case. This is what the signed-in editor can reach through the App
 *  (GitHub's user access token endpoints), not the App's whole installation:
 *  an editor with access to this site alone passes even where the App is
 *  installed more widely, so an owner checks the installation itself. Throws when GitHub will not say (a classic OAuth token cannot
 *  ask), which callback.ts treats as a refusal. */
export async function tokenReach(token: string, fetcher: typeof fetch = fetch): Promise<string[]> {
  const get = async (path: string) => {
    const res = await fetcher(`https://api.github.com${path}`, {
      signal: AbortSignal.timeout(10_000),
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'durangoadulted-cms-sign-in' },
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${path.split('?')[0]}`);
    return res.json() as Promise<Record<string, unknown>>;
  };
  const installs = await get('/user/installations?per_page=100');
  const list = (installs.installations ?? []) as { id: number }[];
  if (Number(installs.total_count) > list.length) throw new Error('too many installations to check');
  const reach: string[] = [];
  for (const { id } of list) {
    const page = await get(`/user/installations/${id}/repositories?per_page=100`);
    const repos = (page.repositories ?? []) as { full_name: string }[];
    if (Number(page.total_count) > repos.length) throw new Error('too many repositories to check');
    for (const r of repos) reach.push(String(r.full_name).toLowerCase());
  }
  return reach;
}
/** True when the token reaches the content repository and nothing else. */
export const reachesOnly = (reach: string[], repo: string): boolean => reach.length === 1 && reach[0] === repo.toLowerCase();

export const noStore = {
  'Cache-Control': 'no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
};
/** A cookie only this host can read, sent over https, hidden from scripts. */
export const cookie = (name: string, value: string, maxAge: number) => `${name}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
