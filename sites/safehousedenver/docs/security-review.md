# Security and privacy review: SafeHouse Denver

- Reviewer: independent security red team (Claude Opus 5.5). I did not build this site.
- Code: `sites/safehousedenver/` on `t3/day-03-safehousedenver`, reviewed at `4bd61b9`. This review is on `t3/safehousedenver-security-review`. No code was changed.
- Live target: https://safehousedenver.elf.rolln.ai/ (DNS live, certificate issued). The aliases https://elf-safehousedenver.vercel.app/ and https://elf-safehousedenver-rolln.vercel.app/ were checked too.
- Date: Thursday, December 3, 2026 (America/Denver).
- Bar: BUILD_STANDARD security red team, `docs/LESSONS_LEARNED.md`, the DV section of `docs/research/nonprofit-conversion-playbook.md`, and Day 2's [Westside CARES review](../../westsidecares/docs/security-review.md) (W1–W11). I checked whether any of those findings came back.
- **Status: no high findings.** One medium finding is a gate that must close before form email is switched on. It repeats Day 2's W2. Everything else is low or informational. On a domestic-violence site the privacy posture is the main concern, and it is strong: no third-party request, cookie, storage, service worker or prefetch on any page tested, `no-referrer` everywhere, and Quick exit works by click, by keyboard and with JavaScript off.

## Findings

| # | Severity | Area | Finding and evidence | Fix |
| --- | --- | --- | --- | --- |
| 1 | **medium** (gate) | Forms / abuse | `POST /api/forms/contact/` has no rate limit. The controls are a honeypot, a same-origin `Origin` check (a missing `Origin` passes, so scripts pass), and a 32 KB cap. Sending is off today: there is no provider key, so every valid post ends at `/forms/contact/unavailable/`. Once `SENDGRID_API_KEY` or `RESEND_API_KEY` is set, a bot can flood SafeHouse's role inbox through their authenticated sending domain, and burn function invocations. HANDOFF "Form email" lists the spam controls but does not ask for a rate limit. **This is Day 2 W2 again.** | In HANDOFF "Form email", make this a precondition: "Do not set a provider key until a Vercel Firewall rule exists on SafeHouse's project: path starts with `/api/forms/`, method `POST`, 5 requests per 10 minutes per IP, deny (429)." Add it to `LESSONS_LEARNED.md` so Day 4 builds it into the template. |
| 2 | low | Forms / privacy | Contact Us messages go through SendGrid or Resend. SendGrid applies the account's open and click tracking unless the request turns it off. For plain-text mail this mostly matters for open tracking. A survivor may write about their situation in this form, so the message should pass through the processor with as little added tracking as possible. The page already warns that email may not be safe (`contact-us.astro:22`). | In `send()` (`src/pages/api/forms/[form].ts`), add `tracking_settings: { click_tracking: { enable: false, enable_text: false }, open_tracking: { enable: false } }` to the SendGrid body. For Resend, leave open and click tracking off on the domain. Note in HANDOFF that the chosen provider receives message bodies. |
| 3 | low | Outbound links | The three DonorPerfect links on `/donate/` have `rel="noopener"` without `noreferrer` (`src/pages/donate.astro:68,74,99`). No referrer leaks today, because the site sends `Referrer-Policy: no-referrer` and `<meta name="referrer" content="no-referrer">`. However, the payment processor is the one place where the referrer matters most, and the policy in the link markup is the last guard if the header ever changes (a new host, a proxy, a cutover config). Every other outbound link checked has `noopener noreferrer`, apart from the demo-note links (`elf.rolln.ai`, GitHub, `safehouse-denver.org`). | Use `rel="noopener noreferrer"` on the three DonorPerfect links. The demo-note links go away at cutover, so they can stay. |
| 4 | low | Dependencies | `pnpm audit --prod`: 19 advisories (18 high, 1 moderate), all in **tar 7.5.24** via `@astrojs/vercel` → `@vercel/nft` → `@mapbox/node-pre-gyp`. That path is build-time file tracing and extracts no untrusted archives. The site is `output: 'static'` apart from three small API routes. This is the same exposure Day 2 accepted (W7). Direct dependencies are pinned exactly, the lockfile is committed, and `pnpm install --frozen-lockfile` is the install command. The one override is `path-to-regexp@6: 6.3.0` (WeeCycle S10). No dependency outside the usual Astro, sharp, satori and decap tree runs an install script. | Accept for the demo. Re-run `pnpm audit --prod` before handoff and add Dependabot or Renovate on SafeHouse's repository. Drop the exposure when `@vercel/nft` moves to tar 8. |
| 5 | low | Files / metadata | The mirrored `public/s/HCTC-Two-Pager-StorySpring.docx` carries a staff member's full name in `dc:creator` and `lastModifiedBy`. The file is SafeHouse's own and is public on their current site, so this is not new exposure. Staff names in document metadata still matter at a DV agency. The PDF only names Google Docs as producer. | At cutover, ask SafeHouse whether to strip author metadata from downloads (re-save as PDF, or clear document properties). |
| 6 | info | Quick exit | Measured on the live site (`probe-results.json`, `qe`): click, Esc×2 and Shift×3 each call `location.replace` to `https://www.weather.gov/bou/`. They took 8–49 ms in a test harness. `history.length` stays the same, and the request carries no `Referer`. **Without JavaScript**, the plain link works, but it *adds* a history entry, so Back returns to the help page. That is inherent to a no-JS link. Even with JS, Back returns to the page the visitor read *before* the current one (for example the home page), because `replace` only swaps the current entry. `/browse-safely/` already explains both limits. The exit link sits first in the DOM and on top of every layer (`scripts/test-safety.mjs`). The `pageshow` handler re-exits if the page comes back from the back-forward cache. No `pushState` is used anywhere. | None needed. |
| 7 | info | Headers | `Access-Control-Allow-Origin: *` is Vercel's default on static files. The content is public, so nothing extra is exposed. The public CSP keeps `style-src 'unsafe-inline'` (inline styles only). `script-src` is `'self'` plus one hash, and that hash is live: the Quick exit inline script runs under the CSP, as the keyboard tests show. | Optional: remove `style="…"` attributes and drop `'unsafe-inline'` from `style-src` later. |
| 8 | info | CMS | `/admin/` is public (as Decap needs), `noindex`, `no-store`, and has its own CSP (`script-src 'self'`, with the Decap bundle vendored and pinned by SRI). `/admin/config.yml` names the placeholder `YOUR-GITHUB-ORG/safehousedenver-site`, not `rolln-ai/elf`, **so Day 2 W1 did not recur**. `/api/auth/` and `/api/callback/` answer 503, because no OAuth env is set. The OAuth code uses a `__Host-` state cookie (HttpOnly, Secure, SameSite=Lax), compares the state in constant time, defaults to `public_repo` scope, and the callback posts the token only to its own origin after an origin-checked handshake, under a nonce CSP. Decap keeps the editor's token in `localStorage` on the same origin as the help pages, and no survivor-facing code reads it. CMS markdown renders raw HTML as text, drops unsafe link schemes, and adds `noopener noreferrer` to outbound links (`src/lib/md.ts`). Content-collection URLs must be `https://`, `/`, `tel:` or `mailto:` (`content.config.ts:9`), **so Day 2 W5 did not recur**. Images are limited by `img-src 'self' data:`, so a CMS edit can't add a tracking pixel. The fallback org `YOUR-GITHUB-ORG` cannot be registered, because the name is invalid (unlike Day 2 W8). | At handoff, SafeHouse creates its own GitHub org and repo first, then sets `CMS_REPO` and the OAuth app. Editors should use a dedicated browser profile for `/admin/`. |

## Checklist (what was run, with results)

- **Network per page** (Playwright HAR, content omitted, `har/*.har`). Pages: `/`, `/im-experiencing-abuse/`, `/someone-i-know-is-experiencing-abuse/`, `/what-is-dv/`, `/get-help/` (one 301 to `/im-experiencing-abuse/`), `/es/`, `/donate/`, `/browse-safely/` and `/contact-us/`. Each page made 5–7 requests: the document, two self-hosted fonts, the logo and the site script, all first-party. **Zero third-party requests** on every page, after scrolling and hovering 60 links per page to trigger any lazy or hover prefetch. No iframes, no pixels, no remote fonts, no analytics.
- **Storage:** no cookies, no `localStorage` and no `sessionStorage` keys on any of those pages. No service worker registration, no `<link rel="manifest">` (and the CSP sends `manifest-src 'none'` and `worker-src 'none'`). No `prefetch`, `prerender`, `preconnect`, `dns-prefetch` or speculation rules. Astro `prefetch: false`.
- **Referrer:** `Referrer-Policy: no-referrer` header on every path checked, plus `<meta name="referrer" content="no-referrer">` on every page. The Quick exit request carried no `Referer`.
- **Headers** on `/`, a 404, `/news/rss.xml`, a PDF under `/s/`, `/forms/contact/sent/`, `/admin/`, `/admin/config.yml` and `/api/auth/`: HSTS 2 years with `includeSubDomains`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Permissions-Policy` (camera, microphone, geolocation, payment, usb, interest-cohort and browsing-topics off), COOP `same-origin` (`unsafe-none` on `/admin/` for the OAuth popup), and CORP `same-origin`. Public CSP: `default-src 'self'`, `script-src 'self' 'sha256-…'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `frame-src 'none'`, `upgrade-insecure-requests`. No `unsafe-eval`, and no `unsafe-inline` for scripts.
- **Noindex:** `X-Robots-Tag: noindex, nofollow` on the demo host and both aliases, plus `<meta name="robots" content="noindex, nofollow">` on pages. `robots.txt` disallows `/admin/` and `/api/`.
- **Preview hosts:** `elf-safehousedenver.vercel.app` and `elf-safehousedenver-rolln.vercel.app` each answer one 301 to the same path and query on `https://safehousedenver.elf.rolln.ai`. The host matches are exact and anchored, and the destination is fixed, so this is not an open redirect.
- **Redirects / open redirect:** `/get-help`, `/about`, `/home/`, `/services/crisis-line.html`, `/sitemap.xml` and `/news?format=rss` each answer one 301 to the right page. `//evil.example/` normalizes to the same-host path `/evil.example/`. `/%2F%2Fevil.example` returns 404. `?next=https://evil.example` is carried along as an inert query string. No redirect takes its target from user input. (The builder's `docs/redirect-check.csv` covers all 44 old URLs.)
- **Forms:** the one form posts to `/api/forms/contact/` on the same origin (`form-action 'self'`). With no provider key, nothing leaves the site. The code checks the field allow-list and lengths, uses a strict single-address Reply-To, and folds control characters (including U+2028/2029) out of the subject. Mail goes only to `FORMS_TO`. This is Day 2 W4's fix, carried over.
- **Secrets:** `git log -p --all -- sites/safehousedenver` grepped for Stripe, SendGrid, Resend, GitHub, AWS and private-key patterns and for `*_SECRET=` / `API_KEY=` assignments found no matches. The HANDOFF says no project env variables are set. `vercel env ls` was not run, because the Vercel connector needs authorization in this session.
- **Dependencies:** `pnpm audit --prod` output is in `pnpm-audit-prod.json` (finding 4).
- **Not run:** a check that served images have their EXIF removed (Astro re-encodes through sharp, which drops metadata by default, but I did not verify it live), physical-device tests (all browser tests were desktop Chromium), and a live POST to the form endpoint (skipped to avoid hitting a production function. The code path was reviewed instead).

## Day 2 recurrence check

| Day 2 | Status here |
| --- | --- |
| W1 CMS points at shared repo | Not recurred (placeholder repo live). |
| W2 no form rate limit | **Recurred** (finding 1). |
| W3 HANDOFF overstates spam controls | Not recurred (HANDOFF lists exactly honeypot, same-origin and size). |
| W4 Reply-To / one-line injection | Not recurred (fixed pattern in place). |
| W5 `z.string().url()` accepts `javascript:` | Not recurred (https/path/tel/mailto refine). |
| W6 parked outbound domains | Not swept in full. The 22 outbound hosts on the pages tested are all live organizations. |
| W7 tar via nft | Same, accepted (finding 4). |
| W8 registrable fallback org | Not recurred (invalid org name). |
| W9 alias redirect | Done: aliases 301 to the demo host. |
| W11 HSTS `includeSubDomains` at cutover | Same header. Before cutover, check that `safehouse-denver.org` has no HTTP-only subdomains. |

## Evidence (reproduce)

Run from `sites/safehousedenver/`, with `pnpm install` in the repo root for Playwright:

```sh
node docs/security-review-evidence/probe/har.mjs https://safehousedenver.elf.rolln.ai docs/security-review-evidence/har > docs/security-review-evidence/probe-results.json
node docs/security-review-evidence/probe/summarize.mjs docs/security-review-evidence/probe-results.json
curl -sI https://safehousedenver.elf.rolln.ai/
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' 'https://elf-safehousedenver.vercel.app/what-is-dv/?x=1'
curl -s https://safehousedenver.elf.rolln.ai/admin/config.yml | head -8
pnpm audit --prod
```

Files: `docs/security-review-evidence/probe-results.json` (per-page requests, storage, outbound links with `rel`, Quick exit timings), `docs/security-review-evidence/har/*.har`, and `docs/security-review-evidence/pnpm-audit-prod.json`.

## Fixes applied

Builder thread, Dec 3, 2026, about 3:47–4:05 AM MT, after merging this review (`2835693`). Verified on https://safehousedenver.elf.rolln.ai after redeploy (results in the PR).

| # | Finding | Status | What changed |
| --- | --- | --- | --- |
| 1 | No rate limit on `/api/forms/contact/` (medium, gate) | Fixed in code + gated in HANDOFF | The endpoint now refuses any POST without this site's own `Origin` (403), and keeps a best-effort in-function limit of 5 posts per 10 minutes per IP (429, `Retry-After: 600`). HANDOFF "Form email" makes the Vercel Firewall rule (`/api/forms/`, POST, 5 per 10 min per IP, deny 429) a precondition for setting any provider key. Lesson added to `docs/LESSONS_LEARNED.md` |
| 2 | SendGrid tracking; provider sees bodies (low) | Fixed | `send()` sets `tracking_settings` with click and open tracking off. HANDOFF says the provider receives and stores message bodies, and to keep Resend tracking off and logs short |
| 3 | DonorPerfect links lacked `noreferrer` (low) | Fixed | All four DonorPerfect links on `/donate/` use `rel="noopener noreferrer"`. News-post Markdown links (rendered by Astro, not `md.ts`) now get the same through a small rehype step in `astro.config.mjs`. Demo-note links are left as they are (removed at cutover) |
| 4 | tar advisories via `@vercel/nft` (low) | Accepted | Build-time only. HANDOFF "Maintain the site" asks for Dependabot or Renovate and a `pnpm audit --prod` before launch |
| 5 | Staff name in the mirrored .docx metadata (low) | Fixed | `dc:creator`, `cp:lastModifiedBy` and the company field now read "SafeHouse Denver". The builder also found an individual's name as Author in `public/files/emotional-safety-checklist.pdf` (re-hosted from SafeHouse's Google Drive); it now reads "SafeHouse Denver" and the XMP packet was removed (4 pages, content unchanged) |
| 6–8 | Info | No change | Quick exit, headers and CMS confirmed as designed |
