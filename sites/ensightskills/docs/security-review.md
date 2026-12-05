# Security review

Reserved for the security-review thread. These are the builder's notes, for that review to verify.

## Headers (vercel.json)

- **Site pages:** the Content-Security-Policy is `default-src 'self'; script-src 'self' 'sha256-…'` (one hash, for the inline `classList.add('js')`), `style-src 'self' 'unsafe-inline'` (Astro inlines its CSS), `img-src 'self' data:`, `frame-src https://www.youtube-nocookie.com https://www.paypal.com`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, and `upgrade-insecure-requests`.
- **`/admin/`:** its own CSP for Decap (GitHub API and avatars), plus `Cache-Control: no-store`.
- **All responses:**
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: same-origin`
  - a Permissions-Policy (camera, microphone, geolocation, usb, and interest-cohort off)
  - `Cross-Origin-Opener-Policy: same-origin-allow-popups`
- **Demo hosts** (`*.vercel.app` and `ensightskills.elf.rolln.ai`): `X-Robots-Tag: noindex, nofollow`.

## Secrets

- No secrets in the repo. `.env.local` (Vercel's OIDC token, written by `vercel link`) is gitignored.
- The CMS OAuth (`GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`) is unset on the demo, so `/api/auth/` answers 503. `CMS_REPO` defaults to a placeholder, so the demo can never write to the Elf Days repo.
- The OAuth flow (`src/lib/oauth.ts`) uses a random `state` in an HttpOnly, Secure, SameSite=Lax cookie, checks it on callback, and posts the token only to the same origin. This is the same code as Days 3 and 4.

## Forms and spam

- The site has no forms. Newsletter sign-up links to Ensight's Constant Contact page, and giving finishes on PayPal. Old WordPress search and comments are not rebuilt.

## Third parties

- **YouTube:** youtube-nocookie.com, only after a visitor presses Play.
- **PayPal:** the giving campaign frame on `/donate/` only (the same frame as the live site).
- No analytics, tag managers, fonts, or CDNs. All fonts and scripts are self-hosted.

## Server code

- **`/api/auth/` and `/api/callback/`:** the CMS sign-in, as above.
- **The 410 routes:** `/api/gone/`, `/wpa-stats-type/*`, `/wp-content/**/*.{jpg,jpeg,png,pdf}` (only when no file exists), `/wp-admin/*`, `/wp-json/*`, `/wp-login.php`, `/xmlrpc.php`, `/index.php`, `/ads.txt`, and two stray ids. Each returns a static 410 page (or a 404, or `/index.php`'s 301 to `/`). They read only the path and query keys, matched against a fixed list, and echo nothing back.

## To check

- The CSP hash still matches after any change to `src/layouts/Base.astro`'s inline script (the CSP will block it if not).
- Decap's vendored bundle and its SRI hash (`src/pages/admin/index.astro`) are updated together.
- Hidden files: `vercel.json` has no `/.well-known` or debug routes.

## Security-review thread

Pending. The separate review thread records its findings here; the builder applies the fixes and notes each one's commit.
