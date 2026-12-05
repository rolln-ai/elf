# Security review

Independent security review of Elf Days Day 5 (Ensight Skills Center), branch `t3/day-05-ensightskills` at `6a47b7b`, and of the live demo at https://ensightskills.elf.rolln.ai/ on Dec 5, 2026. The reviewer did not build the site. This review covers security only, not design.

**Verdict: no critical or high findings. The demo is safe to keep live as it is.** Two medium findings matter for the production hand-off, not for the demo. Both concern the CMS once Ensight turns on sign-in: editor-written content can run same-origin script, and that origin is where Decap stores each editor's GitHub token. The rest are low or informational hardening items.

## How it was checked

- **Source:** `vercel.json` (headers and all 409 redirects), `astro.config.mjs`, `src/layouts/Base.astro`, `src/lib/oauth.ts`, `src/pages/api/*.ts`, `src/pages/admin/*`, every WordPress-leftover route and `src/lib/gone.ts`, `public/js/site.js`, the migration scripts, all migrated Markdown under `src/content/`, the vendored Decap bundle (SRI recomputed), `.gitignore`, and the branch's full git history for secrets.
- **Live host:** response headers on pages, 404s, 410s, `/admin/`, `/admin/config.yml`, and both `/api/` routes. Also WordPress paths, path traversal and malformed-encoding probes, open-redirect candidates, cookies, local storage, loaded origins on Home and Donate, and the YouTube iframe after pressing Play.
- **Tooling note:** the first burst of about 45 curl requests (pinned to Vercel's IP with `--resolve`, because this Mac's DNS cache still returns NXDOMAIN) tripped Vercel's automatic Security Checkpoint (`x-vercel-mitigated: challenge`) for the reviewer's IP. The remaining checks ran as same-origin `fetch()` calls from an incognito T3 preview tab that had passed the checkpoint. That is a platform defense working, not a site fault (see I-1).
- **Dependencies:** `pnpm audit` against the lockfile.

## Findings

### Critical

None.

### High

None.

### Medium

**M-1. Editor-controlled content can run same-origin script, which can read other editors' GitHub tokens (production only).**
*Where:* `src/content/**/*.md` rendered with Astro's default Markdown (raw HTML passes through), `public/media/uploads/` (Decap's `media_folder`), and the CSP's `script-src 'self'`.
*Why it matters:* Decap keeps each editor's GitHub OAuth token in `localStorage` on the site's own origin, and `/admin/` shares that origin with every public page. The site CSP blocks inline script (only one hash is allowed), but it allows any script file served from `'self'`. An editor can upload a `.js`, `.svg`, or `.html` file through the media library. That file is then served from the same origin. Two other vectors exist: a raw `<script src="/media/uploads/…">` in a post body, or an SVG upload opened directly that references it. Either one runs script that can read another editor's token when that editor next views the page. With the default `public_repo` scope, that token can write to every public repository the victim can write to, not just the Ensight content repo.
*Exploitability:* not on the demo. Sign-in answers 503, so there are no editors and no tokens. In production it needs a malicious or compromised editor account, but the payoff (other editors' broader GitHub write access) is more than that account already has.
*Fix (builder):* any one of these closes most of it. Two together is better:
1. Send `Content-Security-Policy: default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox` and `X-Content-Type-Options: nosniff` on `/media/uploads/(.*)` and `/wp-content/uploads/(.*)` in `vercel.json`, so nothing served from the upload folders can run script as the site.
2. Add a build check (beside `scripts/copy-check.mjs`) that fails when `src/content/` contains `<script`, `<iframe`, `on…=` attributes, or `javascript:` URLs, and when `public/media/uploads/` contains anything other than images and PDFs. The migrated content passes this today. The reviewer found none of these in the 134 figures, 6 YouTube links, and 550 Markdown links.

**M-2. JSON-LD is written with `set:html` and `JSON.stringify`, which does not escape `</script>` (production only, same trust boundary as M-1).**
*Where:* `src/layouts/Base.astro:66`. The graph includes post titles (`headline`) and settings values that editors change in the CMS.
*Why it matters:* a title containing `</script><script src="/media/uploads/x.js"></script>` closes the JSON-LD block and injects a same-origin script tag, which the CSP allows (see M-1). Today's content is safe.
*Fix (builder):* escape before output, for example `JSON.stringify(graph).replace(/</g, '\\u003c')`. The OAuth callback (`src/pages/api/callback.ts:16-17`) uses the same pattern. Its values are a GitHub token, fixed strings, and the request origin, so it is not exploitable, but the same one-line escape there would make it robust.

### Low

**L-1. Function responses override the `vercel.json` headers they also set, so 410 and 404 pages carry `X-Robots-Tag: noindex` (not `noindex, nofollow`), and `/api/*` pages carry no CSP.**
*Where:* `src/lib/gone.ts:20` sets `X-Robots-Tag: noindex`. Verified live: `/wp-login.php`, `/xmlrpc.php`, `/wp-admin/`, `/wp-json/`, and `/wp-content/uploads/2099/01/nope.jpg` answer `X-Robots-Tag: noindex`. The `vercel.json` CSP rule excludes `api/`, so `/api/gone/` (410) and the static 404 under `/api/foo/` have no CSP.
*Impact:* small. These pages are static, echo nothing back, and link only to the site's own pages. It is still a gap in the "noindex, nofollow everywhere on the demo" rule.
*Fix (builder):* send `noindex, nofollow` from `gone.ts`. Give `/api/gone/` the site CSP, either by narrowing the exclusion to `api/(auth|callback)/` or by setting it in `goneResponse()`.

**L-2. The OAuth scope `public_repo` reaches every public repository an editor can write to (production only).**
*Where:* `src/lib/oauth.ts:14`. This is documented in the code comment and `HANDOFF.md`.
*Impact:* it raises the stakes of M-1 and of any lost laptop or browser profile. Decap's GitHub backend has no narrower OAuth scope.
*Fix (hand-off note, not code):* recommend that Ensight's editors use GitHub accounts that write only to the content repository, or switch to Decap's Git Gateway or a GitHub App flow later. Add one line to the HANDOFF "Own the CMS and auth" section.

**L-3. HSTS `includeSubDomains` with a two-year max-age will apply to the whole `ensightskills.org` domain at launch (production only).**
*Where:* `vercel.json`, all-routes header block.
*Impact:* on the demo it covers only `*.ensightskills.elf.rolln.ai`, so it is harmless there. On the production apex it forces HTTPS on every Ensight subdomain for two years, including any HTTP-only mail, intranet, or vendor host. That is an availability risk, not an attack.
*Fix (hand-off):* before the domain moves, confirm that every `*.ensightskills.org` host serves HTTPS, or launch with `max-age=300` and raise it after a week.

**L-4. The OAuth popup round trip is untested.**
*Where:* `/api/auth/` and `/api/callback/`. Keys are unset, so the success path cannot run on the demo.
*Impact:* this is a gap in coverage, not a known bug. The code is the same as Days 3 and 4. One thing to check: every page sends `Cross-Origin-Opener-Policy: same-origin-allow-popups`, and the popup passes through github.com. If the popup loses `window.opener`, sign-in fails closed (no token leaks), but editors cannot sign in.
*Fix (hand-off):* after Ensight sets its keys, do one real sign-in and record it in HANDOFF.

### Informational

**I-1. Vercel's platform protections are active.** A burst of scanner-like requests triggered the automatic Security Checkpoint, and a deny rule returns `403 Forbidden` (`x-vercel-mitigated: deny`) for `/wp-content/`, `/wp-content/uploads/`, `/wp-content/uploads/x.php`, `/wp-includes/`, `/wp-config.php`, and `..%2f` traversal, before the site's own routes see them. That is good. This project has no firewall bypass for the dev IP (the global notes list other projects only), so future automated checks from this Mac should pace their requests. The builder's 1,827-request redirect check ran without being challenged.

**I-2. Malformed percent-encoding would throw in `goneOrMissing()`.** `src/lib/gone.ts:24` calls `decodeURIComponent` without a `try`. Vercel's edge currently rejects such URLs before the function runs (`/wp-content/uploads/%E0%A4%A.jpg` gets an HTTP/2 stream reset from both curl and the browser), so it cannot be reached today. Wrapping it to fall back to a 404 is cheap hardening.

**I-3. `Access-Control-Allow-Origin: *` on static responses**, including `/admin/` and `/admin/config.yml`. This is Vercel's default for static files. Everything served is public, and `config.yml` holds no secrets (placeholder repo, `main` branch, demo origin). No action needed.

**I-4. `interest-cohort` in Permissions-Policy is obsolete.** Browsers ignore it, and some log a console warning. Replace it with `browsing-topics=()` or drop it.

**I-5. Dependency audit: 20 advisories, all in `tar`** (19 high, 1 moderate), all through `@astrojs/vercel > @vercel/nft > @mapbox/node-pre-gyp > tar`. That path runs only at build time, to trace files, and never extracts untrusted archives. Nothing reaches the deployed functions. Pick up the fix when the Vercel adapter updates. It is not a blocker.

**I-6. Office files keep their author metadata.** `public/wp-content/uploads/` holds three Office files (one `.pptx` and two `.docx`) whose document properties name staff members as authors. They have no embedded comments. They were already public on ensightskills.org, so this is no new exposure. Mention it to Ensight if it wants to clean up metadata on future uploads.

**I-7. 147 outbound content links use `http://`.** These are migrated links to other sites, used for navigation only. No HTTP subresources load (the CSP allows only `'self'`, `data:`, and the two frame origins, and adds `upgrade-insecure-requests`). This is not a security issue on this site.

## Verified solid

- **Headers on every page** (checked live on `/`, `/donate/`, 404s, and 410s): `Strict-Transport-Security: max-age=63072000; includeSubDomains`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin`, a Permissions-Policy (camera, microphone, geolocation, and usb off), and `Cross-Origin-Opener-Policy: same-origin-allow-popups`. Page responses carry `X-Robots-Tag: noindex, nofollow` (but see L-1 for function responses). HTTP answers 308 to HTTPS.
- **Site CSP:** `default-src 'self'`, `script-src 'self'` plus one hash, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, and `frame-src` limited to youtube-nocookie and PayPal. The hash `sha256-Du+OJKJSbdUgz5nrHeWWINvez6XKDDU/tyj/5c2uvwo=` was recomputed from the live inline script and matches. The JSON-LD block is data, not script, so it needs no hash.
- **Third parties:** Home loads only its own origin until Play is pressed. Play then adds a `https://www.youtube-nocookie.com/embed/…` iframe with `strict-origin-when-cross-origin`. The video ID goes through `encodeURIComponent`. Donate adds only `https://www.paypal.com/giving/campaigns?campaign_id=…`, and no other page uses `paypalEmbedUrl`. There are no analytics, no tag manager, no `/_vercel/insights` script (404), no external fonts, and no CDNs.
- **Cookies and storage:** the site sets no cookies (`document.cookie` was empty on Home and Donate, and no response sets one). Local storage is empty. The only cookie the code can set is the OAuth `state` cookie, and only when sign-in is configured.
- **Forms:** Home and Donate have no `<form>` elements, and the migration drops forms. The newsletter is an outbound Constant Contact link, and giving finishes on PayPal. Old `/?s=` search URLs 301 to the static `/blog/`, which reflects nothing.
- **CMS on the demo:** `/admin/` serves the vendored Decap 3.18.0. The SRI `sha384-Vu0vdYOB…/WMM` was recomputed from `public/admin/decap/decap-cms.js` and matches. The page has its own CSP (`script-src 'self'`) and `Cache-Control: no-store`. The live `config.yml` points at the placeholder `YOUR-GITHUB-ORG/ensightskills-site`, has no `local_backend`, and uses `editorial_workflow`. `/api/auth/` and `/api/callback/` both answer **503** with `no-store`, so nobody can sign in or reach the Elf Days repository through the demo.
- **OAuth code** (`src/lib/oauth.ts`, `src/pages/api/auth.ts`, `src/pages/api/callback.ts`):
  - `state` is 32 random bytes from `crypto.getRandomValues`. It is stored in a `__Host-` prefixed cookie (`HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, 10 minutes), compared in constant time, and cleared on every callback response.
  - `redirect_uri` is built from the request origin, has no user-supplied redirect parameter, and GitHub checks it against the OAuth app's registered callback, so there is no open redirect. A probe with `?redirect=https://evil.example.com` was ignored.
  - The client secret is read from the environment and sent only server to server to GitHub, never to the browser.
  - The token reaches the opener only by `postMessage` with an explicit target origin, after the popup receives a message from that same origin.
  - The callback page has a strict nonce CSP (`default-src 'none'`), `no-store`, and `Referrer-Policy: no-referrer`.
  - `allow_signup=false`.
- **WordPress leftovers:** `/wp-login.php` (including `?action=register`), `/wp-admin/`, `/wp-admin/admin-ajax.php`, `/xmlrpc.php`, `/wp-json/`, and `/wp-json/wp/v2/users/` all answer **410** with a static page and no login, form, or API. `/index.php` takes one 301 to `/` (its `wpsc_` query forms answer 410). Platform deny rules cover the rest (I-1).
- **Redirects:** all 409 `vercel.json` redirects have relative, fixed destinations, with no parameters or wildcards and none to admin, api, or preview internals (except the two documented hops to `/api/gone/`). Live checks of `/index.php?x=//evil.example.com`, `/%2F%2Fevil.example.com/`, `/%5Cevil.example.com/`, `/index.php/%2F%2Fevil.example.com`, and `/2010/12/?next=https://evil.example.com` all stayed on the site. Query strings carry over to static pages, which reflect nothing.
- **File exposure:** `/.env`, `/.env.local`, `/.git/config/`, `/.vercel/project.json`, `/vercel.json`, `/package.json`, `/docs/url-map.csv`, `/HANDOFF.md`, `/media/uploads/`, and encoded `..` traversal under `/wp-content/uploads/` all answer 404 or 403. Directory listing is off. `/admin/decap/README.md` is public but holds only version and upgrade notes.
- **Secrets:** the branch's tracked files and full history under `sites/ensightskills/` contain no tokens, keys, private keys, OIDC tokens, or `.env` or `.vercel` files. The only `client_secret` match is the environment-variable reference in `callback.ts`. `.env*`, `.vercel`, and `dist/` are gitignored, and the builder's worktree `.env.local` is ignored (verified with `git check-ignore`; the reviewer did not open it).
- **Migrated content:** 0 `<script>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, or `<style>` tags, 0 `on…=` attributes, and 0 `javascript:` links in `src/content/`. The only raw HTML is `<figure>`, `<img>`, `<figcaption>`, the `yt` placeholders, and their links. `scripts/migrate/wp-to-md.mjs` strips scripts, styles, forms, and noscript blocks, and turns YouTube iframes into click-to-load links.
- **Client script:** `public/js/site.js` builds the player iframe with DOM APIs and `textContent`, with no `innerHTML`, `eval`, or URL-derived input.

## Builder's first-pass notes

These were the builder's notes, kept here for the record. The reviewer checked each one. All are accurate, with two qualifications: the "All responses" headers do not all hold for function responses (L-1), and "no forms" and "no third parties" are confirmed live.

- **Headers:** the site CSP, `/admin/` CSP with `no-store`, HSTS, XFO, nosniff, Referrer-Policy, Permissions-Policy, COOP, and `X-Robots-Tag` on demo hosts. Confirmed, see L-1 for function responses.
- **Secrets:** none in the repo, `.env.local` gitignored, OAuth keys unset (503), and `CMS_REPO` set to a placeholder. Confirmed.
- **OAuth flow:** random `state` in an HttpOnly, Secure, SameSite=Lax cookie, checked on callback, and token posted only to the same origin. Confirmed.
- **Forms and spam:** no forms, Constant Contact link, and PayPal. Confirmed.
- **Third parties:** youtube-nocookie after Play, PayPal on Donate only, and nothing else. Confirmed live.
- **Server code:** the 410 routes read only the path and query keys and echo nothing. Confirmed, see I-2 for malformed encoding.
- **To check:** CSP hash matches (yes), Decap SRI matches the vendored bundle (yes), and no `/.well-known` or debug routes (`/.well-known/security.txt` is 404).

## For the builder

Fix before the production hand-off: M-1 (upload headers, a content build check, or both) and M-2 (escape `<` in the JSON-LD). Cheap now: L-1 and I-2. Add to HANDOFF: L-2, L-3, and L-4. Record each fix's commit under its finding.

## Builder fixes

Applied in commit `5974a04`, deployed as `dpl_HN2V3TMNDbb7WoBNjotfDiQ5ghEx`, and checked live with paced requests on Dec 5.

- **M-1, fixed (both parts).**
  - `vercel.json` sends `Content-Security-Policy: default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox` on `/media/uploads/*` and `/wp-content/uploads/*`. The site CSP no longer applies there. PDFs are left out, because a sandbox CSP can stop a browser's built-in PDF viewer from opening the file. A PDF cannot run script as the site, and PDFs keep `nosniff`. Live: an uploaded JPEG answers with the sandbox CSP, and a PDF with none.
  - `scripts/content-check.mjs` runs first in `pnpm build`. It fails on `<script>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<style>`, `<base>`, `<meta>`, and `<link>` tags, `on…=` attributes, `javascript:` URLs, and `data:text/html` in `src/content/`. It also fails on anything in `public/media/uploads/` that is not a JPEG, PNG, GIF, WebP, AVIF, or PDF with a matching file signature, and on HTML, SVG, XML, or script files in `public/wp-content/`. It passes on today's content, and a planted test file failed it as expected.
- **M-2, fixed.** `Base.astro` writes the JSON-LD as `JSON.stringify(…).replace(/</g, '\\u003c')`. The OAuth callback's two inline values get the same escape.
- **L-1, fixed.** `goneResponse()` sends `X-Robots-Tag: noindex, nofollow`, a matching robots meta, and its own CSP (`default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`). The site CSP now skips only `/api/auth/` and `/api/callback/`, so other `/api/` responses get it. Live: `/wp-login.php`, `/xmlrpc.php`, `/wp-admin/`, and `/api/gone/` answer 410 with `noindex, nofollow` and that CSP.
- **L-2, L-3, and L-4:** added to HANDOFF ("Own the CMS and auth" and the cutover steps). HSTS on the demo is unchanged.
- **I-2, fixed.** `goneOrMissing()` catches a malformed percent-encoding and answers 404.
- **I-4, fixed.** `browsing-topics=()` replaces `interest-cohort=()` in the Permissions-Policy.
- **I-1, I-3, I-5, I-6, and I-7:** no change (the platform defense, Vercel's default CORS on static files, a build-time-only `tar` advisory, Office metadata Ensight already published, and outbound `http://` links).
