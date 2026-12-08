# Security review: Full Circle of Lake County

- Reviewer thread: `Elf Day: fullcircle security review` (Claude Opus 5.5, review sub-agent; read-only on site code)
- Code: `sites/fullcircle/` on `t3/day-08-fullcircle`, reviewed at `47beed4` plus the builder's uncommitted working tree at review time (`src/pages/robots.txt.ts` replacing `public/robots.txt`, a one-line `forms.ts` page fix, untracked `.gitignore`, `HANDOFF.md`, `README.md`).
- Preview: https://elf-fullcircle-site.vercel.app/ (Vercel project `elf-fullcircle-site`, `prj_D0VH1Cnxc67guU14inNgalZpjI1u`, team `rolln`). `fullcircle.elf.rolln.ai` did not resolve at review time (`dig` returned nothing), so live checks ran on the `*.vercel.app` host only.
- Reviewed: Tuesday, December 8, 2026, about 11:00–11:20 MST (America/Denver)
- Bar: BUILD_STANDARD "Red-team passes > 2. Security review" and the template in `templates/docs/security-review.md`, compared against the Westside CARES review on `origin/main`.
- **Status: no high findings; all fixed or accepted.** The medium finding (F1, form rate limit) is closed with a Firewall rule. F7 is accepted, F9 waits on DNS.

## Scope

Auth, CMS, headers and CSP, dependencies, secrets, forms and spam, and admin exposure. Live probes were kept light: about 40 requests, no real email sent (no provider key is configured, so every valid post ended at `/forms/<id>/unavailable`), and nothing posted to Salesforce.

## Findings

| ID | Severity | Area | Finding and evidence | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| F1 | **medium** (gate) | Forms / abuse | `POST /api/forms/newsletter` and `/api/forms/general-interest` have no rate limit and no challenge. The only spam control is the `website` honeypot, which a targeted script skips. The project has no firewall config (`vercel api /v1/security/firewall/config/active?projectId=prj_D0VH…` → 404 "Config not found"). No provider key is set (`vercel env ls` → none), so nothing is sent today. Once `RESEND_API_KEY` or `SENDGRID_API_KEY` is set, a bot could flood `frc@fullcircleleadville.org` through Full Circle's verified sending domain, hurt that domain's sender reputation, and run up function invocations. The newsletter form also lets anyone sign up any address. It only emails staff, never the address itself, so it is not a relay. But staff could add people who never asked. | Before setting any provider key, add a Vercel Firewall rule on the production project: path starts with `/api/forms/`, method `POST`, rate limit about 5 requests per 10 minutes per IP, action deny (429). In HANDOFF "Forms", say: "do not set the key until this rule exists". Also tell staff to confirm newsletter sign-ups (or use the list tool's double opt-in) before adding anyone. If spam still gets through, add a same-origin challenge (WeeCycle F9). | Fixed: Firewall rule `rule_rate_limit_form_posts_Vn4Uxm` (5 POSTs / 10 min / IP, deny) on `elf-fullcircle-site`; HANDOFF gates email keys on it and covers newsletter consent |
| F2 | low | Forms / injection | The email check `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` accepts `a,b@c.co` and `<x>a@b.co`. Tested live: both passed validation and reached `unavailable`. The value becomes the Resend `reply_to` / SendGrid `reply_to.email`. Both APIs take JSON and the subject is fixed (`Website: <form title>`), so classic header injection isn't possible. The visitor's address is never a recipient, so this is not an open relay. A malformed Reply-To can still make a staff reply go somewhere odd, or make the provider reject the send so the entry is lost (the visitor sees "unavailable"). `oneLine` strips only `\r\n`. Other control characters pass into the email body. U+2028 was correctly rejected as an email, because `\s` matches it. | Use a strict single-address pattern, e.g. `/^[A-Za-z0-9.!#$%&'*+\/=?^_\`{\|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/`, with a 254-character cap. Make `oneLine` strip `[\u0000-\u001f\u007f  ]`. Take `replyTo` from the validated, length-limited field value rather than re-reading `data.get('email')`. | Fixed: strict single-address pattern, 254 cap, all control characters and U+2028/2029 stripped, Reply-To from the validated field. Live: both test values now land on `invalid` |
| F3 | low | CMS / stored script | CMS text reaches the page as raw HTML in three places: `lede` and `ledeEs` (`PageHero.astro`, `set:html`), `formIntro` (`Form.astro`, `set:html`), and the Markdown bodies (Astro renders raw HTML in Markdown). The CSP blocks inline script and `javascript:` URLs (no `'unsafe-inline'` in `script-src`), but `script-src 'self'` trusts every same-origin path. That includes `/media/uploads/`, where Decap lets an editor upload any file type. An editor could upload `x.js` and add `<script src="/media/uploads/x.js">` to a lede. The `sandbox` CSP on `/media/uploads/(.*)` covers only documents opened there, not files loaded as scripts. Impact is limited: anyone who can publish through Decap already has write access to the repo and could edit `public/js/site.js` directly. The gap matters if Full Circle later gives editing to people it doesn't trust with code. | Let the build refuse anything in `public/media/uploads/` except `jpg`, `jpeg`, `png`, `webp`, `avif`, `gif` and `pdf`. A few lines in `scripts/copy-check.mjs` will do it. Render `lede`, `ledeEs` and `formIntro` as text, or allow only `<a>`, `<em>`, `<strong>` and `<br>`. | Fixed: `lede`, `ledeEs` and `formIntro` render as text; `scripts/check-uploads.mjs` fails the build on anything but images and PDFs in `public/media/uploads/` |
| F4 | low | CMS / repo target | When `CMS_REPO` is unset, the CMS falls back to `YOUR-GITHUB-ORG/fullcircle-site` (live `/admin/config.yml`). `your-github-org` is a **real GitHub organization owned by a stranger** (`gh api users/YOUR-GITHUB-ORG` → `Organization`, created 2021-03-24). It has no `fullcircle-site` repo today (404), but it could create one. If OAuth keys were ever set on a deployment without `CMS_REPO`, Full Circle's editors would sign in and read and write content in a stranger's repository. Unpublished drafts would leak, and editors would see whatever that repo holds. The site itself would be unaffected, since it doesn't build from that repo. Today sign-in is off (`/api/auth` and `/api/callback` → 503, no env vars set). | Don't let sign-in start without a real repo target. In `src/pages/api/auth.ts`, return the same 503 unless `CMS_REPO` is set. Change the fallback to a name GitHub can't resolve, e.g. `set-CMS_REPO-in-vercel/fullcircle-site` (underscores aren't valid in GitHub owner names). | Fixed: sign-in stays off (503) unless `CMS_REPO` is set; fallback is now `CMS_REPO_NOT_SET/fullcircle-site` |
| F5 | low | Secrets hygiene | Nothing secret is committed. But `sites/fullcircle/.gitignore` (`.vercel`, `.env*`) is untracked, and only the root `.gitignore` protects the folder today. HANDOFF tells Full Circle to "copy this folder into" its own repository. Without a committed site-level ignore file, `.vercel/` and `.env.local` would go with it. `.env.local` exists locally (it holds only the Vercel CLI's short-lived OIDC token; the value was not read into this review). There is no `.env.example`, which BUILD_STANDARD asks for ("env examples only"). As written, `.env*` would also ignore an `.env.example`. | Commit `sites/fullcircle/.gitignore` with `.vercel/`, `.env*`, `!.env.example`, `.astro/`, `dist/` and `node_modules/`. Add `.env.example` with names and comments only: `SITE_URL`, `INDEXABLE`, `FORMS_LIVE`, `RESEND_API_KEY`, `SENDGRID_API_KEY`, `FORMS_FROM`, `FORMS_TO`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_OAUTH_SCOPE`, `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX`. | Fixed: `.gitignore` committed with `!.env.example`, `.astro/`, `dist/`, `node_modules/`; `.env.example` lists names only |
| F6 | low | Forms / Salesforce | The three Salesforce forms are switched off only by `<fieldset disabled>` in the browser. Their `action` is still `https://webto.salesforce.com/…` with Full Circle's real org id `00D3i000000EuAV` (seen live on `/family-resource-center`). Anyone who removes `disabled` in devtools can create a real lead in Full Circle's Salesforce from the demo. Salesforce then returns them to `retURL=https://fullcircle.elf.rolln.ai/thankyoupage`, which does not resolve yet. This adds no new exposure: the same org id and form are public on fullcircleleadville.org, Web-to-Lead accepts posts from anywhere, and the original forms had no captcha either (the only reCAPTCHA on that page is Squarespace's platform key). Two cutover risks remain. `retURL` comes from `SITE_URL` at build time, so `FORMS_LIVE=1` without `SITE_URL` would send real applicants to the demo host. And these forms carry sensitive answers (immigration, substance use, mental health, criminal convictions); they go straight to Salesforce over HTTPS and never pass through this site. | When off, render the form without an `action` (or with `action=""`) and drop the `oid` hidden field, so a re-enabled form can't post to Salesforce. Fail the build when `FORMS_LIVE=1` and `SITE_URL` is unset or contains `elf.rolln.ai`. At cutover, suggest that Full Circle turn on Salesforce's Web-to-Lead spam filtering or reCAPTCHA. | Fixed: when off, the form has no action, no method, and no hidden fields (no org id anywhere on the preview); the build throws when `FORMS_LIVE=1` without a non-demo `SITE_URL`; HANDOFF suggests Salesforce spam filtering |
| F7 | low | Dependencies | `pnpm audit` (all and `--prod` give the same result): 22 advisories (21 high, 1 moderate), all in **tar 7.5.24**, patched in ≥ 8.0.0 or 8.0.2. It comes in via `@astrojs/vercel` → `@vercel/nft` → `@mapbox/node-pre-gyp`. nft only traces files at build time, and this build extracts no archives. The deployed function bundle (`.vercel/output/functions/_render.func/node_modules`) contains only `sharp`. Direct dependencies are pinned exactly (`astro` 7.4.13, `@astrojs/vercel` 11.0.22, `@astrojs/sitemap` 3.7.6, plus dev `sharp`, `linkedom` and `turndown`). `pnpm-lock.yaml` is committed, `installCommand` is `pnpm install --frozen-lockfile`, and `path-to-regexp@6` is overridden to 6.3.0. Decap 3.18.0 is vendored, not installed. | Accept for the demo. Re-run `pnpm audit` before handoff. When `@vercel/nft` moves to tar 8, upgrade. Or try a `tar@7: 8.0.2` override and keep it only if `pnpm build` passes. Full Circle's repo should turn on Dependabot or Renovate. | Accepted: the patch is a tar major (8.x) under the build-time file tracer; the deployed function ships only `sharp` |
| F8 | low | OAuth robustness | `readCookie` in `src/lib/oauth.ts` calls `decodeURIComponent` without a try/catch. Once OAuth is configured, a malformed `__Host-decap_oauth_state` cookie (e.g. `%E0`) throws, and `/api/callback` returns an unhandled 500. The GitHub token exchange `fetch` in `callback.ts` has no timeout (the form endpoint uses 10 s). Neither leaks data. Otherwise the OAuth code holds up: 256-bit state in a `__Host-` `HttpOnly; Secure; SameSite=Lax` cookie, constant-time compare, cookie cleared on every callback, fixed `redirect_uri`, `public_repo` default scope, `allow_signup=false`, a nonce CSP on the callback page, and `postMessage` only to the site's own origin, after a same-origin handshake. | Wrap the decode in try/catch and return `''`. Add `signal: AbortSignal.timeout(10_000)` to the token exchange. | Fixed: decode wrapped in try/catch; 10 s timeout on the token exchange |
| F9 | info | Hosts / noindex | `fullcircle.elf.rolln.ai` didn't resolve at review time, so `X-Robots-Tag` couldn't be checked there. The `vercel.json` rule `^fullcircle\.elf\.rolln\.ai$` covers it. `elf-fullcircle-site.vercel.app` is public and sends `X-Robots-Tag: noindex, nofollow` on every path tested, including 301, 308, 404, 405, 410 and 503 responses. `elf-fullcircle-site-rolln.vercel.app` is behind Vercel Authentication (302 to login; it sends `x-robots-tag: noindex`). | Once DNS is in, run `curl -sI https://fullcircle.elf.rolln.ai/ \| grep -i x-robots-tag`. | Open until DNS: re-check after the CNAME is added |
| F10 | info | Headers / cutover | HSTS is `max-age=63072000; includeSubDomains`. If the site later answers on `fullcircleleadville.org` itself (not only `www`), any HTTP-only subdomain there would break for returning visitors. | Add a cutover bullet to HANDOFF: before pointing the apex here, list Full Circle's subdomains and confirm each serves HTTPS. | Fixed (docs): HANDOFF cutover step 1 says to check every subdomain serves HTTPS first |
| F11 | info | CMS / admin | The main Decap bundle is SRI-pinned. The live hash matches `DECAP_SRI` (`sha384-Vu0vdYOB…WMM`). The ~90 numbered chunks and 2 `.wasm` files it loads on demand are same-origin but not individually pinned. That is normal for Decap and covered by `script-src 'self'` on `/admin`. `/admin/decap/README.md` is public (harmless). The admin CSP has no `'wasm-unsafe-eval'`, so any Decap feature that needs WebAssembly may fail under the CSP. That is a functional issue, not a security one. | No change needed. When Decap is upgraded, replace the chunks with the main file, as the vendored README says. | No change |

## Checklist

- [x] **Auth.**
  - Sign-in is off on the demo: no env vars in the project, and `/api/auth` and `/api/callback` answer 503 with `no-store` and `noindex`.
  - The OAuth flow (state cookie, CSRF state check, origin-pinned `postMessage`, callback nonce CSP) is sound. Hardening gaps: F8.
  - There are no sessions, passwords or resets on the public site.
  - Account enumeration: none possible. The only accounts are GitHub's.
- [x] **CMS.**
  - Decap at `/admin` uses `publish_mode: editorial_workflow`, and GitHub repo permissions decide who can publish.
  - `local_backend` is absent from the live config (it is emitted only when `VERCEL` is unset).
  - The repo fallback names a stranger's GitHub org (F4).
  - `base_url` and `site_url` follow `SITE_URL` (`fullcircle.elf.rolln.ai`). They need to match the host editors use, or the OAuth popup handshake fails. That is functional, and HANDOFF covers it at cutover.
  - There are no preview tokens or webhooks. CMS HTML reaches pages (F3).
- [x] **Headers and CSP.** Checked live on `/`, `/admin`, `/admin/` (308), `/admin/config.yml`, `/api/auth`, `/api/callback`, `/api/forms/newsletter` (GET 405), a 404, the 410 pages (`/cart`, `/commercial`), redirects (`/work-1`, `/donate`, `/sitemap.xml`), `/media/uploads/` and `/thankyoupage`.
  - **Every response**, redirects included, carries HSTS (2 years, subdomains), `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation, usb and browsing-topics off), `COOP: same-origin-allow-popups` and `X-Robots-Tag: noindex, nofollow`.
  - **Header order:** `finalize-output.mjs` works as intended. In `.vercel/output/config.json` the 11 header routes come before the first 301 (route 11), and the live 301s carry every header.
  - **Public CSP:**
    - `default-src 'self'` and `script-src 'self'` plus one hash.
    - `style-src 'self' 'unsafe-inline'` (the inline styles are needed by `gone.ts` and the inline style attributes).
    - `img-src 'self' data:`, `connect-src 'self'`, `object-src 'none'` and `base-uri 'self'`.
    - `frame-src` allows only `calendar.google.com` and `docs.google.com`, which are the only two iframes. Both URLs are CMS settings, so this allowlist also limits what a bad edit can embed.
    - `form-action 'self' https://webto.salesforce.com`, `frame-ancestors 'none'` and `upgrade-insecure-requests`.
  - **Script hash:** the home page has exactly one inline non-JSON script. Its SHA-256 is `d+ARRmtX9oCVnHENdmffb+4LVXNloM5fJa67BY5m1CQ=`, which matches the CSP. There are no `on*=` attributes. JSON-LD escapes `<`. `site.js` writes `innerHTML` only from fixed strings and numbers.
  - **Admin CSP:** `script-src 'self'`, `connect-src` limited to `api.github.com` and `github.com`, and `Cache-Control: no-store`.
  - **Callback:** its own nonce CSP with `default-src 'none'`.
  - **Uploads:** `/media/uploads/*` gets `default-src 'none'; sandbox`. `/api/auth` has no CSP, but it only ever returns text/plain or a 302.
- [x] **Dependencies.** Audited, all build-time (F7). Pinned exactly, frozen lockfile, Decap vendored with SRI.
- [x] **Secrets.**
  - **History:** every added line under `sites/fullcircle` in the 9 branch commits since `origin/main` was scanned for Resend (`re_…`), SendGrid (`SG.…`), GitHub (`gh?_…`), AWS, private-key, JWT, Slack, Stripe and `client_secret` patterns, plus `VERCEL_OIDC_TOKEN`. The only hits were two false positives inside minified vendored Decap code.
  - **Files:** no `.env*` or `.vercel/` file was ever added in git history.
  - **Ignore rules:** `.env.local` and `.vercel/` are ignored today, via the untracked site `.gitignore` and the root `.gitignore`.
  - **Vercel:** the project has no environment variables, so there is nothing to rotate.
  - **Gaps:** the ignore file isn't committed and there is no `.env.example` (F5).
- [x] **Forms and spam.** Live results on `/api/forms/*`:

  | Probe | Result |
  | --- | --- |
  | Valid newsletter and general-interest posts | 303 → `/forms/<id>/unavailable` (no key, nothing sent) |
  | Honeypot filled | 303 → `sent` (fakes success) |
  | `Origin: https://evil.example` or `Origin: null` | 403, with Astro's "Cross-site POST form submissions are forbidden" plus the route's own check |
  | Salesforce form id (`self-referral`), `__proto__`, `toString`, unknown id | 404 |
  | CRLF in email, 9 KB body, chunked body (no Content-Length), JSON body, missing required field | `invalid` |
  | GET or PUT | 405 |

  - **Mail:** recipient fixed to `FORMS_TO` and subject fixed, so it is not an open relay. Errors log only the provider's status code. The response never echoes input. Status pages are static.
  - **Open:** no rate limit (F1) and loose email validation (F2).
  - **Salesforce:** F6.
- [x] **Admin exposure.**
  - `/admin` shows only Decap's login, which can't complete. `directoryListing: false` on the project.
  - These return 404: `/.env`, `/.env.local`, `/package.json`, `/.vercel/project.json`, `/src/lib/oauth.ts`, `/HANDOFF.md` and `/.git/config`.
  - Directory paths (`/docs/`, `/admin/decap/`, `/_astro/`, `/js/`, `/api/`) only 308 to the slashless path. No listing.
  - No `.map` files in the build output, and `/js/site.js.map` → 403.
  - `//evil.example` → 308 to `/evil.example` on the same host. `/%2F%2Fevil.example` and `/\evil.example` → 404.
  - All 20 `vercel.json` redirects are exact same-site paths, so there is no open redirect.
  - The Vercel project is Git-disconnected (`link: null`), so a push to the shared repo deploys nothing.
  - `robots.txt` disallows `/admin` and `/api/`. The sitemap excludes `/admin`, `/api`, `/forms` and `/thankyoupage`.

## Fixes made

Builder fix round, Dec 8, 2026, deployed to https://elf-fullcircle-site.vercel.app/ and checked live:

- **F1:** Vercel Firewall rule "Rate limit form posts" on `elf-fullcircle-site`: path starts with `/api/forms/`, method POST, 5 per 600 s per IP, fixed window, deny. HANDOFF "Forms and embeds" says not to set a key on a project without it, and to confirm newsletter sign-ups.
- **F2:** `src/pages/api/forms/[form].ts`: strict address pattern with a 254-character cap, `oneLine` strips C0, DEL, C1, U+2028 and U+2029, and Reply-To comes from the first validated email field. `a,b@c.co` and `<x>a@b.co` now redirect to `/forms/general-interest/invalid`.
- **F3:** `PageHero.astro` and `Form.astro` render those fields as text (none held markup). `scripts/check-uploads.mjs` runs first in `pnpm build`.
- **F4:** `oauthConfig().configured` requires `CMS_REPO` as well as the client id and secret. `/admin/config.yml` now shows `CMS_REPO_NOT_SET/fullcircle-site`, and `/api/auth` answers 503.
- **F5:** `sites/fullcircle/.gitignore` and `.env.example` committed.
- **F6:** `Form.astro` drops `action`, `method` and every hidden input when a Salesforce form is off; `grep` finds neither `00D3i000000EuAV` nor `webto.salesforce` in the preview's HTML. `astro.config.mjs` throws on `FORMS_LIVE=1` without `SITE_URL` or with a demo host (tested).
- **F8:** `readCookie` returns `''` on a bad encoding; the token exchange has a 10 s timeout.
- **F10:** HANDOFF cutover step 1.

## Remaining / deferred

- **F1:** if the site moves to another Vercel project, add the same Firewall rule there before setting an email key.
- **F7** is accepted for the demo. Re-run `pnpm audit` before handoff.
- **F9:** re-check noindex on `fullcircle.elf.rolln.ai` once DNS resolves.

## Evidence (reproduce)

- Headers: `curl -sI https://elf-fullcircle-site.vercel.app/` and `curl -sI https://elf-fullcircle-site.vercel.app/admin`
- CMS target: `curl -s https://elf-fullcircle-site.vercel.app/admin/config.yml | head -8`. Placeholder owner: `gh api users/YOUR-GITHUB-ORG --jq .type` (Organization)
- Sign-in off: https://elf-fullcircle-site.vercel.app/api/auth (expect 503)
- Email form with no key: submit https://elf-fullcircle-site.vercel.app/jointhecommunity → lands on https://elf-fullcircle-site.vercel.app/forms/general-interest/unavailable
- Loose email (F2): `curl -s -o /dev/null -w '%header{location}\n' --data-urlencode 'email=a,b@c.co' https://elf-fullcircle-site.vercel.app/api/forms/newsletter` (expect `/forms/newsletter/invalid` after the fix; today `unavailable`)
- Cross-origin post: `curl -s -o /dev/null -w '%{http_code}\n' -H 'Origin: https://evil.example' -d email=a@b.co https://elf-fullcircle-site.vercel.app/api/forms/newsletter` (expect 403)
- Salesforce form off but posting to Salesforce (F6): https://elf-fullcircle-site.vercel.app/family-resource-center, view source, look for `<fieldset disabled>`, the `webto.salesforce.com` action and `retURL`
- Firewall: `vercel api "/v1/security/firewall/config/active?projectId=prj_D0VH1Cnxc67guU14inNgalZpjI1u&teamId=team_vkagLDwxSJVlequw5q9LnFbB"` (404 today)
- Audit: `pnpm audit` in `sites/fullcircle`. Function bundle: `ls .vercel/output/functions/_render.func/node_modules` after `vercel build`
