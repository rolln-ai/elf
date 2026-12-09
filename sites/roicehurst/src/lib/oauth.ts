// GitHub OAuth for Decap CMS, served by this site (no third-party auth service).
// Editors sign in with GitHub; GitHub decides who may write to the repo.
const env = (k: string) => (process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k] ?? '').trim();

export const STATE_COOKIE = '__Host-decap_oauth_state';

export function oauthConfig() {
  const clientId = env('GITHUB_CLIENT_ID');
  const clientSecret = env('GITHUB_CLIENT_SECRET');
  // "public_repo" limits the editor's token to public repositories, which is all
  // a public content repo needs. Set GITHUB_OAUTH_SCOPE=repo only if the content
  // repository is private: that token can then reach every private repo the
  // editor can, and Decap keeps it in the browser's localStorage.
  const scope = env('GITHUB_OAUTH_SCOPE') || 'public_repo';
  // Sign-in stays off until CMS_REPO names Roice-Hurst's own repository, so an
  // OAuth app can never be pointed at the placeholder repository by mistake.
  const repo = env('CMS_REPO');
  return { clientId, clientSecret, scope, configured: Boolean(clientId && clientSecret && repo) };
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
