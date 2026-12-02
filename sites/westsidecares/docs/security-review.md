# Security review: Westside CARES

> This review is of the first build (draft PR #11). Branch `t3/rebuild-westside-cares-preview` changes the visual layer only, with one security-relevant edit: the inline script in `src/layouts/Base.astro` now also reads the Lights choice from `localStorage` (key `wsc-lights`, values `on` or `off`), so the `script-src` hash in `vercel.json` changed to `sha256-4fdqjyDTQx3rpvMKVyyR6gSxqGNUwQoka1X4BBmxykc=`. No new dependency, endpoint, header or third-party host. That change has not been through a security review yet.

- Reviewer thread: `Elf Day: westsidecares security review` (Claude Opus 5.5)
- Code: `sites/westsidecares/` on `t3/day-02-westsidecares` (draft PR https://github.com/rolln-ai/elf/pull/11), reviewed at `e9dccae`. Fixes are on `t3/westsidecares-security-review`.
- Preview: https://elf-westsidecares.vercel.app/ (Vercel project `elf-westsidecares`, `prj_cP9jmnPDTVJOz10o1wAEEaKgoh79`, team `rolln`). https://westsidecares.elf.rolln.ai/ did not resolve yet (no DNS record), so live checks ran on the `*.vercel.app` host only.
- Reviewed: Wednesday, December 2, 2026, 03:00–03:20 MST (America/Denver)
- Bar: BUILD_STANDARD "Security review", `docs/LESSONS_LEARNED.md`, and WeeCycle's [security-review.md](../../weecycle/docs/security-review.md) (S1–S12, F1–F9).
- **Status: no high findings.** Two medium findings stay open for the builder (W1 CMS repo, W2 form rate limit before email goes on). Six low findings are fixed on the review branch. The rest are accepted or informational.

## Findings

| ID | Severity | Area | Finding and evidence | Exact fix | Resolution |
| --- | --- | --- | --- | --- | --- |
| W1 | **medium** | CMS / repo | The deployed CMS config names the shared Elf Day repo. `curl -s https://elf-westsidecares.vercel.app/admin/config.yml` returns `repo: rolln-ai/elf`, `branch: main`, and paths under `sites/westsidecares/`. The project env holds `CMS_REPO=rolln-ai/elf` and `CMS_PATH_PREFIX=sites/westsidecares`, as HANDOFF "Deploy" documents. This repeats WeeCycle S2, which was fixed by pointing the demo at a placeholder. `.env.example` itself says "never a shared multi-site repository". Today there is no write path: no `GITHUB_CLIENT_ID`/`SECRET` in the project (Vercel API), `/api/auth/` and `/api/callback/` answer 503, `rolln-ai/elf` is public, and `main` is unprotected (`gh api repos/rolln-ai/elf/branches/main/protection` → 404). If OAuth values were ever added to this project, anyone with push rights on `rolln-ai/elf` could publish here. Anyone invited to edit Westside CARES would then hold write access to the hub and every other site, and Decap "Publish" would merge to `main` without review. | Builder: `vercel env rm CMS_REPO production` and `… preview`, then the same for `CMS_PATH_PREFIX` and `CMS_BRANCH` (`--scope rolln`, from `sites/westsidecares`). The code falls back to the placeholder `westsidecares/westsidecares-site`, branch `main`, no prefix. Redeploy, then check that `curl -s https://elf-westsidecares.vercel.app/admin/config.yml \| grep -E 'repo:\|file:' \| head -3` shows no `rolln-ai/elf` and no `sites/westsidecares/`. Update the HANDOFF "Deploy" env bullet to match. | **open (builder)** |
| W2 | **medium** (gate) | Forms / abuse | `POST /api/forms/volunteer/` has no rate limit. The spam controls are a honeypot and the old form's "which state" question, and that answer is public and never changes, so a script passes it every time. Today nothing is sent: there is no provider key, and every valid post ends at `/forms/volunteer/unavailable/` (tested live). Once `SENDGRID_API_KEY` or `RESEND_API_KEY` is set, a bot could flood `info@westsidecares.org` through Westside CARES's authenticated sending domain and run up function invocations. | Make it a precondition, not a follow-up. Add a Vercel Firewall rule on the Westside CARES production project **before** any provider key is set: path starts with `/api/forms/`, method `POST`, rate limit 5 requests per 10 minutes per IP, action deny (429). HANDOFF "Form email" already asks for a rule. Add "do not set the key until this rule exists". If spam still gets through, add a same-origin challenge (WeeCycle F9). | **open (cutover gate)**. It does not block the demo, because sending is off. |
| W3 | low | Docs accuracy | HANDOFF "Forms" said the form uses "a honeypot and a minimum fill time instead of Google reCAPTCHA". There is no timing check in `SiteForm.astro`, `src/scripts/site.ts` or the endpoint. A false claim in a handoff makes the owner think a control exists. | Describe what is there. | **fixed** (`abbb5e7`): HANDOFF now says honeypot only, no timing check, and points to the rate limit. |
| W4 | low | Forms / injection | The Reply-To check (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) accepted `a,b@c.co`, `"a b"@c.co` and similar strings. `oneLine` removed only `\r\n`, not U+2028/U+2029 or other control characters. The subject and Reply-To were built from the raw form values, not the length-limited ones. Both providers take JSON, so classic header injection was not possible, and the visitor's address is never a recipient. But a malformed Reply-To can make a staff reply go somewhere unexpected, or make the provider refuse the send. | Strict single-address pattern with a length cap. Strip all control and Unicode line-separator characters in one-line values. Build the subject and Reply-To from the validated values. | **fixed** (`abbb5e7`). Tested against the built function with the provider stubbed: commas, angle brackets, quotes, CRLF and a dotless domain → `invalid`. `A\r\nBcc: x@y.z` and `A Subject:` in the name become one line in the subject. Mail only ever goes to `FORMS_TO`. |
| W5 | low | Content validation | `z.string().url()` (zod 4.6.7) accepts `javascript:alert(1)`, `data:text/html,…` and `http:`. Verified with `astro/zod`. It guarded the member faith-community links and the Saint Arnold sponsor links, both rendered as `href`. `award.video` (Membership & Leadership) was an unchecked string placed into the YouTube embed URL. The public CSP (no `'unsafe-inline'`) blocks `javascript:` execution, so the risk is a bad or hostile CMS edit sending visitors somewhere wrong. | Use the existing `https` validator for those link fields. Check `award.video` with the same ID pattern as the other videos. Encode the ID in `VideoEmbed.astro`. | **fixed** (`abbb5e7`). The two `http://` links in that data (manitouchurch.org, huntmortgage.com) now use their working `https://` addresses. Build passes. |
| W6 | low | Outside links | A 2019 news post linked `https://www.cognitionvision.com/`. That domain now serves a script redirect to a GoDaddy "for sale" lander (`forsale.godaddy.com/forsale/www.cognitionvision.com`). Lapsed domains in old posts are a common way to put a new owner's content behind a nonprofit's link. A sweep of all 230 outside links found no other parked or hijacked domain. | Unlink it and keep the name. | **fixed** (`abbb5e7`). HANDOFF "Outside links" lists it as a deliberate exception. |
| W7 | low | Dependencies | `pnpm audit`: 21 advisories (18 high, 2 moderate, 1 low), all in build-time or local-only code. **tar 7.5.24** (16 advisories, patched in ≥ 8.0.2) via `@astrojs/vercel` → `@vercel/nft` → `@mapbox/node-pre-gyp`. nft only traces files and our build extracts no archives. **zod 3.25.76** and **@hapi/joi 17.1.1** (no patch) via `decap-server` → `@decap/cli`, the local CMS server. **fflate 0.7.3** via `satori`, the local `pnpm og` script. The deployed function bundle (`.vercel/output/functions/_render.func/node_modules`) contains only `sharp`. Direct dependencies are pinned exactly, the lockfile is committed, `satori` is at the reviewed 0.63.2 (WeeCycle S5), and `path-to-regexp@6` is overridden to 6.3.0 (WeeCycle S10). | Accept for the demo. Re-run `pnpm audit` before handoff. Westside CARES should turn on Dependabot or Renovate. When `@vercel/nft` moves to tar 8, drop the exposure, or try `overrides: tar@7: 8.0.2` and keep it only if `pnpm build` passes. | accepted (build/dev-only) |
| W8 | info | CMS / handoff | The fallback CMS repo `westsidecares/westsidecares-site` belongs to an account that doesn't exist (`gh api users/westsidecares` → 404), so anyone could register it. While sign-in is off this changes nothing. | At handoff, Westside CARES creates or claims its GitHub organization first, then sets `CMS_REPO` to a repository it owns before turning on OAuth. | handoff note |
| W9 | info | Hosts | Deployment Protection covers preview deployments only, so `elf-westsidecares.vercel.app` and `elf-westsidecares-rolln.vercel.app` are public (documented in HANDOFF). Both send `X-Robots-Tag: noindex, nofollow` (checked live). The staged `REDIRECT_PREVIEW_HOSTS` 301 sends both aliases to a fixed origin (`https://westsidecares.elf.rolln.ai`) with exact host matches, so it is not an open redirect. | Switch on the alias 301 once the CNAME verifies, as HANDOFF says. Re-check noindex on `westsidecares.elf.rolln.ai`. | as planned |
| W10 | info | Outside links | Old news posts keep 5 `http://` links, and markdown allows `http:`. About 25 outside links now return 404, mostly old government COVID pages and moved articles. Neither is a security issue. | Upgrade or prune when Westside CARES edits those posts. | info |
| W11 | info | Headers / cutover | HSTS sends `includeSubDomains`. If the rebuild ever answers on westsidecares.org, any HTTP-only subdomain there breaks for returning visitors (WeeCycle S12). | Add a cutover check. | **fixed (docs)**: HANDOFF "Domain and search" has an HSTS-at-cutover bullet. |

## Checklist

- [x] **Headers and CSP.** Checked live on `/`, `/volunteer/inquiry/`, a 404, a 410 (`/10/`), `/feed/`, `/sitemap-index.xml`, `/robots.txt`, `/admin/`, `/admin/config.yml` and `/api/*`. Every path sends HSTS (2 years, subdomains), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, mic, geolocation, payment, usb off) and `COOP: same-origin-allow-popups`.
  - **Public CSP:** `default-src 'self'`, `script-src 'self'` plus one hash, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `upgrade-insecure-requests`, `connect-src 'self'`.
  - **Script hash:** the built site has exactly one inline script, `document.documentElement.classList.add('js');`, on all 57 pages that use the layout. Its SHA-256 is `/x7W7R75k8Roq0WaVRQX9blP4OufE5xbAdzklGxsgpw=`, which matches the CSP. No `on*=` attributes. JSON-LD and the hours JSON are data blocks, with `<` escaped.
  - **Video:** `frame-src` allows only `https://www.youtube-nocookie.com` and `https://player.vimeo.com`, which is exactly what `VideoEmbed` builds. The iframe is created only on click, with `referrerPolicy` set. No iframe exists in the built HTML.
  - **form-action:** `'self'`. The only `<form>` on the site posts to `/api/forms/volunteer/`, which answers 303 to a same-origin page.
  - **Admin CSP:** `script-src 'self'` with no `'unsafe-eval'`, `connect-src` limited to `api.github.com` and `github.com`, and `Cache-Control: no-store`.
  - **Callback:** its own nonce CSP with `default-src 'none'`.
- [x] **Noindex.** The robots meta tag `noindex, nofollow` is on every page (`PUBLIC_INDEXABLE` unset). `X-Robots-Tag: noindex, nofollow` was seen live on every path above, on `elf-westsidecares.vercel.app` and on `elf-westsidecares-rolln.vercel.app`. The `vercel.json` host rules match `^.+\.vercel\.app$` and `<slug>.elf.rolln.ai`, but not `www.elf.rolln.ai`, `elf.rolln.ai` or westsidecares.org. The form, feed and 410 responses also set the header in code. `westsidecares.elf.rolln.ai` couldn't be checked live (NXDOMAIN at review time). **Re-run `curl -sI https://westsidecares.elf.rolln.ai/ | grep -i x-robots-tag` once DNS is in.**
- [x] **Forms and spam.**
  - **Validation:** checkbox values must be among the defined options. Required fields are enforced. Text is capped per field (names 80, email 200, phone 40, message 3,000). The body must have a valid Content-Length of 1–32,000 bytes, so chunked uploads are refused. Origin must match when present (`evil.example` and `null` → 403). `__proto__` → 404, `GET` → 405.
  - **Spam:** honeypot (fakes success) and the state question.
  - **Mail:** never mails the visitor, so it can't relay mail to strangers. Recipient is fixed to `FORMS_TO`, and the visitor's address is Reply-To only. 10-second provider timeout; errors log the status code only.
  - **No provider key:** `unavailable`, which gives the phone and email. Nothing is sent and nothing is lost silently.
  - **Rate limit:** missing (W2).
  - **Live tests:** valid, honeypot, wrong state, bad option, CRLF email, oversized and chunked posts.
  - **Built-function tests** (provider stubbed): see W4.
- [x] **CMS and auth (Decap at `/admin/`).**
  - Decap 3.18.0 is vendored. The SRI was recomputed: `sha384-Vu0vdYOB…WMM` matches `public/admin/decap/decap-cms.js` and the built `<script integrity>`.
  - **Demo login is genuinely off.** The project has no `GITHUB_CLIENT_ID`/`SECRET`, and `/api/auth/` and `/api/callback/` return 503 live. Decap's GitHub backend can't commit without a token, and it has no token-paste path.
  - `local_backend` is emitted only off Vercel (not in the live config).
  - The OAuth code matches WeeCycle's reviewed version: 256-bit state in a `__Host-` HttpOnly cookie, constant-time compare, fixed `redirect_uri`, `public_repo` default scope, and `postMessage` only to the site's own origin.
  - **Repo target:** wrong (W1).
- [x] **Redirects and open redirect.**
  - All 1,001 redirect rules in `vercel.json` (at `e9dccae`) are exact, static, same-site paths, all 301. There are no captures or wildcards, no external destinations, and no `//` destinations. The query rules match exact IDs.
  - **Live:** `//evil.example` → 308 to `/evil.example` on the same host. `/%2F%2Fevil.example` and `/\evil.example` → 404.
  - The staged alias 301 goes to a fixed origin (W9).
- [x] **RSS.** `/feed/` is rendered on demand from the News collection. It escapes `& < >` in titles and summaries, uses fixed site URLs, and sends an RSS content type and noindex. It takes no query input. `/comments/feed/` → 410.
- [x] **Outside links.**
  - **Donate, Colorado Gives, Give Pikes Peak and Empty Stocking Fund:** host-allowlisted at build time (`www.paypal.com`, `www.coloradogives.org`, `campaign.givepikespeak.org`, `emptystockingfundco.org`). A bad edit fails the build.
  - **Other settings links:** Bonfire, Amazon wish list, King Soopers, vehicle donation, Mailchimp and social links must be `https://`. Event links (including Eventbrite) must be https, a site path, `tel:` or `mailto:`.
  - **Markdown:** raw HTML in CMS text is escaped. Only https/http/site/`#`/`tel:`/`mailto:` links render, and external ones get `rel="noopener"`.
  - **Tabs:** no link opens a new tab (`target="_blank"` appears nowhere), so there is no reverse-tabnabbing surface.
  - **Google Translate:** a plain link to `<host>.translate.goog`, built from `SITE_URL`. No Google script runs on the site.
  - **Sweep:** all 230 outside URLs in the build were fetched once. Results: W6 (one parked domain) and W10 (http and dead links).
- [x] **PII.**
  - **Portraits:** the 21 neighbor portraits are `portrait-NN.jpg` with alt text that describes only what is visible. No names appear in alt text, filenames, captions or the CMS hints ("No names, no needs").
  - **Image metadata:** none of the source or built images carries EXIF, IPTC or XMP (checked with sharp, including GPS).
  - **Old attachment pages:** pages with a person's name in the path (`/joyce-kunkle/`, `/santa-and-maryann/`, …) are westsidecares.org's own public attachment URLs. They answer a neutral 410 page or a 301.
  - **Contacts:** `docs/contacts.md` lists only contact details published on westsidecares.org.
  - **Form data:** submissions are not stored. They exist only in the email to `FORMS_TO`.
- [x] **Secrets.**
  - **History:** every added line in the branch's 9 builder commits since `origin/main` (through `e9dccae`) (`git log -p`) was scanned for provider-key, token, private-key and JWT patterns. No hits; the one match was a variable name.
  - **Env files:** only `.env.example` is committed. `.env*` and `.vercel/` are gitignored.
  - **Vercel:** the project env holds only `SITE_URL` and `CMS_*`. No OAuth secret, no mail key, nothing to rotate.
- [x] **Admin and deploy exposure.**
  - **Paths:** `/admin/` shows only Decap's login, which can't complete. `directoryListing: false`. `/.env`, `/package.json`, `/src/…`, `/.vercel/…`, `/docs/…`, `/HANDOFF.md`, `/admin/decap/` and `/_astro/` return 404. `/.git/config` → 308 → 404.
  - **Git:** the Vercel project is Git-disconnected (`link: null`), so a push can't deploy it or overwrite another project (WeeCycle S1).
  - **Crawl rules:** `robots.txt` disallows `/admin/` and `/api/`, and the sitemap excludes `/admin`, `/api/` and `/forms/`.

## Fixes made (branch `t3/westsidecares-security-review`)

- `abbb5e7`: W3, W4, W5, W6, plus the `src/lib/indexing.ts` comment (it said `*.vercel.app` only). Files: `src/pages/api/forms/[form].ts`, `src/lib/data.ts`, `src/components/VideoEmbed.astro`, `src/content/pages/leadership.json`, `src/content/pages/saint-arnold.json`, the 2019 "Benevolence" post, `HANDOFF.md`.
- The commit that adds this file covers W11, plus the HANDOFF note for W6.
- Verified: `pnpm build` passes, `node scripts/tests/status.test.mjs` passes, the built function was exercised with the provider stubbed (W4), and the built Membership page still renders the award video and the https community link.

Nothing was deployed from this branch. The live preview still runs the builder's code until the builder merges these commits and redeploys.

## Builder must still do

1. **W1:** remove `CMS_REPO`, `CMS_PATH_PREFIX` and `CMS_BRANCH` from the `elf-westsidecares` env (production and preview), redeploy, confirm `/admin/config.yml` no longer names `rolln-ai/elf`, and fix the HANDOFF "Deploy" env bullet.
2. Merge `t3/westsidecares-security-review` into `t3/day-02-westsidecares` (it is rebased on `e9dccae`, so it fast-forwards) and redeploy.
3. **W2:** in HANDOFF "Form email", make the Firewall rate limit a precondition for setting any email provider key.
4. When `westsidecares.elf.rolln.ai` resolves: check `X-Robots-Tag` there, switch on `REDIRECT_PREVIEW_HOSTS`, and re-run the redirect check (W9).

## Evidence (reproduce)

- Headers: `curl -sI https://elf-westsidecares.vercel.app/` and `curl -sI https://elf-westsidecares.vercel.app/admin/`
- CMS target: `curl -s https://elf-westsidecares.vercel.app/admin/config.yml | head -8`
- Login off: https://elf-westsidecares.vercel.app/api/auth/ (expect 503)
- Form with no provider key: submit https://elf-westsidecares.vercel.app/volunteer/inquiry/ → lands on https://elf-westsidecares.vercel.app/forms/volunteer/unavailable/
- Cross-origin post: `curl -s -o /dev/null -w '%{http_code}' -H 'Origin: https://evil.example' -d first_name=a https://elf-westsidecares.vercel.app/api/forms/volunteer/` (expect 403)
- Vercel project (read only): `vercel api "/v9/projects/elf-westsidecares?teamId=rolln"` (fields `link`, `env[].key`, `ssoProtection`)
- Branch protection: `gh api repos/rolln-ai/elf/branches/main/protection` (404)
- Parked domain: `curl -sL https://www.cognitionvision.com/` (JS redirect to `/lander`, then GoDaddy for-sale)
- Audit: `pnpm audit` in `sites/westsidecares`. Function bundle contents: `ls .vercel/output/functions/_render.func/node_modules` after `pnpm build`
- `z.string().url()` accepting `javascript:`: `z.string().url().safeParse('javascript:alert(1)')` with `astro/zod` → success
