# Day 25 security review for Manna, The Durango Soup Kitchen

| Review record | Value |
| --- | --- |
| Date | December 25, 2026, from 9:50 a.m. MST |
| Source | Commit `99b9c58f7a016a70861471bc838d10f9c3600f0d` on `t3/day-25-manna`, local only when reviewed (GitHub was at `d6bb3097`) |
| Preview | [manna.elf.rolln.ai](https://manna.elf.rolln.ai/) and [elf-manna.vercel.app](https://elf-manna.vercel.app/), deployed at 9:48 a.m. from a tree with uncommitted changes (S2) |
| Concept gallery | [elf-manna-concepts.vercel.app](https://elf-manna-concepts.vercel.app/) |
| Findings | **0 high, 1 medium, 8 low, 4 info** |

## Summary

No high-severity issue. The preview has no forms, trackers, third-party scripts, or outside fonts. I found no committed secret. GitHub sign-in is off on both hosts, and every page, redirect, error, and asset path tested sends `X-Robots-Tag: noindex, nofollow`.

Fix S1 before ship. Every giving link in today's build is one Manna uses, but the script that pins those links passes a build containing a wrong donation host. S2 needs a redeploy: the live admin page still names CTRC, the Day 24 nonprofit. Close S3 and S4 before anyone turns on CMS sign-in.

## Scope and method

- Read the build standard, the hub and CTRC reviews, the Manna source, routing, scripts, lockfile, branch history, and built output.
- Sent about 40 signed-out GETs to each host with redirects off, plus a few method, host-header, and path-override probes. Requested each outside action link once. Submitted no form and attempted no live sign-in.
- Ran the real `auth.ts`, `callback.ts`, and `config.yml.ts` locally with dummy settings and a stubbed GitHub.
- Built scratch copies twice, as the demo and as a cutover (`INDEXABLE=1`), and planted bad links in the scratch output to test the pinning script.
- Read Vercel project, domain, and deployment metadata. Changed nothing there.

**Not tested:** a real GitHub sign-in, a live cutover host, or the accounts behind the outside services. The build thread was editing source during the review, so later changes are not covered.

## Findings

### S1. Medium: the link-pinning check passes wrong donation links

`scripts/check-destinations.mjs` only inspects links whose host is already in `CONTROLLED_HOSTS` (line 19), and only absolute `http(s)` URLs inside double-quoted `href`s. The newsletter link is not pinned, although the file's header comment says it is.

I added one link at a time to a scratch build and ran the script:

```text
exit 1  https://donorbox.org/other              (control, caught)
exit 0  https://donorbox.org.evil.example/manna
exit 0  https://www.donorbox.org/other
exit 0  https://www.paypal.com/donate/?id=1
exit 0  //donorbox.org/other
exit 0  href='https://donorbox.org/other'       (single quotes)
exit 0  javascript:alert(1)
exit 0  https://mailchi.mp/other/x
```

The CMS also exposes free-text link fields for news and supporters (`src/pages/admin/config.yml.ts` lines 159 to 203), and the first news item's link appears on the home page. Removing the only copy of a pinned link does fail the build. An added or look-alike link does not.

**Recommendation:** Reverse the rule. Parse every link in the built HTML and fail on any outside URL that is not in a reviewed allowlist. Use exact URLs for giving, wishlist, sign-up, store, newsletter, and Google Drive links, and exact hosts for the rest. Allow only `https:`, `mailto:`, `tel:`, and internal links. Keep the eight cases above as a test, and add a `pattern` to the CMS link fields.

### S2. Low: the live site is not the committed build, and its admin page names CTRC

```text
$ curl -s https://manna.elf.rolln.ai/admin/ | grep title
  <title>Content Editor | Colorado Therapeutic Riding Center</title>

Vercel deployment elf-manna-hqlibl589: gitCommitSha d6bb3097, gitDirty 1
```

The same text is on the Vercel host. Commit `99b9c58f` fixes it, and no other CTRC text remains in `src`, `public`, or `scripts`. My rebuild of that commit also differs from the live home, donate, staff, contact, and gone pages. This repeats CTRC's S11.

**Recommendation:** Commit, push, build, and deploy from a clean tree. Confirm Vercel does not record `gitDirty`, compare several live pages with the build, and record the deployment ID here. Add former-client names to `scripts/copy-check.mjs`, which already scans every built HTML file.

### S3. Low: the admin instructions would not produce a working or safe editor

- `/admin/` is a static notice with no Decap client. It lists three settings, but the code also requires `SITE_URL` and a non-preview host.
- The site CSP has `connect-src 'self'`, which blocks the GitHub API that Decap needs.
- The notice points to `HANDOFF.md`, which does not exist yet.
- A CMS commit would not publish anything, because the Vercel project has no Git connection.
- Uploads go to `public/images/uploads` on the site's own origin with no file-type check in the build. An uploaded HTML file plus a script file would satisfy `script-src 'self'` and run beside the editor, where Decap keeps its GitHub token.

Nobody can sign in or publish today, so there is no current exposure. This is the remaining part of CTRC's S2.

**Recommendation:** Say plainly on `/admin/` and in `HANDOFF.md` that the editor is not active. List what activation needs: all settings, a self-hosted and version-pinned Decap bundle, a CSP scoped to `/admin/`, a Manna-owned repository, a reviewed publish step, and an end-to-end test. Fail the build if uploads contain anything but approved raster image types.

### S4. Low: tighten GitHub sign-in before it is enabled

The main controls work in the local test:

| Case | Result |
| --- | --- |
| Demo host, Vercel host, apex, or unknown host | 503 |
| `SITE_URL` set to the demo, or repository set to `rolln-ai/elf` | 503 |
| Missing, mismatched, or malformed state | 400, with no request to GitHub |
| User without push permission, or no repository access | 403, token not in the body |
| Valid state and push permission | 200, `no-store`, nonce CSP, state cookie cleared |

The state cookie is `HttpOnly; Secure; SameSite=Lax`, scoped to `/api/callback`, and lasts 10 minutes. These gaps remain:

- There is no PKCE (`code_challenge` is absent).
- The `public_repo` scope covers every public repository the editor can write to. The optional `repo` scope adds their private ones.
- `callback.ts` lines 96 to 122 do not catch network or JSON errors. A stubbed 502 HTML reply from GitHub threw `SyntaxError`, which would return a 500 and leave the state cookie in place.
- `CMS_REPO=../..` passes validation in all three files. Only someone with access to the project settings can set it. Newline and quote injection were rejected.

**Recommendation:** Prefer a GitHub App installed only on Manna's repository. Otherwise add PKCE. Wrap both GitHub calls in a timeout and error handler that clears the cookie, reject `.` and `..` as owner or repository names, and protect the publish branch.

### S5. Low: paths starting with `/api/callback` have no fallback CSP

The CSP rule in `scripts/redirects.mjs` line 115 excludes a prefix, not one route:

```text
/api/callback            308  no CSP
/api/callback/           503  no CSP (plain text)
/api/callbackx/          404  no CSP (full HTML page)
/api/auth/               503  CSP present
```

The other security headers are present on all four. The successful callback sets its own nonce CSP. I found no injection on these pages.

**Recommendation:** Exclude only `/api/callback` and `/api/callback/`, and have `callback.ts` send `default-src 'none'; frame-ancestors 'none'` on its 400, 401, 403, and 503 responses.

### S6. Low: an unused public image endpoint fails with a 500

```text
/_image/?href=/og.jpg&w=100&f=webp       500 Internal Server Error
/_image/?href=https://example.com/a.png  403 Forbidden
/_image/?href=//example.com/a.png        403
```

Astro adds this route, and the site does not use it. The function bundle contains the `darwin-arm64` build of sharp from the Mac, which is the likely cause of the 500. I did not check the function logs. It does not fetch outside images, but each request runs a public function that carries an image parser.

**Recommendation:** Drop the `/_image` and `/_server-islands` routes in `scripts/finalize-output.mjs`, or return 404 for them, and keep sharp out of the function.

### S7. Low: 31 audit advisories in build-time packages

`pnpm audit` and `pnpm audit --prod` both report 23 high and 8 moderate:

| Package | Advisories | Path |
| --- | --- | --- |
| tar 7.5.24 | 21 high, 1 moderate | `@astrojs/vercel`, through `@vercel/nft` |
| domutils 3.2.2 | 2 high, 4 moderate | `astro`, through `svgo` |
| css-what 7.0.0 | 3 moderate | `astro`, through `svgo` |

None of these packages is in the deployed function, and the build handles only repository files. The counts match CTRC's S9. All six direct dependencies are pinned to exact versions, all 414 lockfile entries have SHA-512 integrity, and a frozen-lockfile install passed.

**Recommendation:** Update the parent packages when patched versions are available, then repeat the audit and build. If this ships as accepted risk, record that here and in `HANDOFF.md`.

### S8. Low: the indexing guard accepts HTTP, and utility pages lose noindex at cutover

```text
INDEXABLE=1 SITE_URL=https://evil.example               exit 1
INDEXABLE=1 SITE_URL=https://manna.elf.rolln.ai         exit 1
INDEXABLE=1 SITE_URL=(empty)                            exit 1
INDEXABLE=1 SITE_URL=http://www.mannasoupkitchen.org    exit 0
```

An HTTP value would put `http://` in canonical and sitemap URLs. In the cutover build, `/gone/`, `/thank-you/`, and `/404.html` also have no noindex tag, and the first two return 200 when requested directly.

The cutover build does keep a noindex header rule for `*.elf.rolln.ai` and `*.vercel.app`, and it drops the preview footer. That host rule is confirmed in the config only, since today's general rule hides its effect.

**Recommendation:** Require the exact origin `https://www.mannasoupkitchen.org`. Always set noindex on `/gone/`, `/thank-you/`, and `/404.html`. After cutover, check headers separately on Manna's host and both demo hosts.

### S9. Low: the concept gallery has weaker headers and loads Google Fonts

The gallery sends noindex, HSTS, `nosniff`, a referrer policy, and `X-Frame-Options: SAMEORIGIN` on the pages, 404s, and JSON tested. It has no CSP or Permissions-Policy. Three other points:

- The Opus, Muse, and blend prototypes load stylesheets from `fonts.googleapis.com`, which sends visitor IP addresses to Google.
- `robots.txt` disallows everything, so crawlers may never see the noindex header (CTRC's S10).
- The page calls itself "a private review page," but it returns 200 to anyone.

It has no forms or frames.

**Recommendation:** Self-host the fonts, then add a CSP and Permissions-Policy to `gallery/vercel.json`. Allow crawling so noindex can be read. Remove "private," or put the gallery behind Vercel sign-in.

### S10. Info: `.env.example` is ignored, and Node versions differ

`.gitignore` line 7 allows `.env.example`, but line 9 (`.env*`) ignores it again, and no example file exists. The Vercel project is set to Node 26, while `package.json` and the deployed function use Node 24.

**Recommendation:** Delete the duplicate lines 8 and 9, commit an example with placeholders only, and set the project to Node 24.

### S11. Info: review HSTS before using Manna's domain

Every response sends `max-age=63072000; includeSubDomains; preload`. On `mannasoupkitchen.org` itself, that would commit all of its subdomains to HTTPS for two years.

**Recommendation:** At cutover, start without `includeSubDomains` and `preload`. Add them only after Manna confirms that every subdomain supports HTTPS.

### S12. Info: personal details match what Manna publishes

Every `mannasoupkitchen.com` address and every 970 phone number in the build also appears in the crawl of Manna's site, including one staff cell number. The only added address is the preview contact in the footer. Donate uses a Manna photo of two children, and another photo carries handling notes in `docs/photos.md`. Public availability does not establish consent.

**Recommendation:** Ask Manna at handoff to confirm the staff list, the cell number, and photo permissions, and explain how to have an item removed quickly.

### S13. Info: double-slash requests skip the site's headers

`//example.com` returns a 308 to `/example.com` with HSTS but none of the other headers, including noindex. Vercel appears to answer before the site's routes run. The target stays on the same host, so this is not an open redirect.

**Recommendation:** No change needed. Do not count this response in header checks.

## Checks that passed

### Headers

Both hosts gave the same results. "All" means noindex, CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy, and Permissions-Policy.

| Route type | Status | Headers |
| --- | --- | --- |
| `/`, `/donate/` | 200 | All |
| `/donate`, `/our-team`, `/our-team/` | 301 | All |
| `/cart`, `/cart/` | 410 | All |
| `/nope/`, `/nope.txt`, `/api/nope/` | 404 | All |
| `/api/auth`, then `/api/auth/` | 308, 503 | All |
| `/api/callback`, then `/api/callback/` | 308, 503 | All except CSP (S5) |
| `/admin/`, `/admin/config.yml` | 200 | All |
| JavaScript, font, images, robots, sitemaps | 200 | All |
| `/s/2025-Manna-Food-Drive-Donation-Needs.pdf` | 200 | All |

- All 24 built HTML files carry the noindex meta tag. `robots.txt` lets crawlers read public pages.
- `/.env`, `/package.json`, `/routing.json`, and `/.vercel/output/config.json` return 404. The build has no source maps.
- Backslash, encoded-slash, tab, and CRLF paths produced no outside redirect or injected header. Spoofed `X-Forwarded-Host` and `x-astro-path` headers did not turn on sign-in or change the route.

### Forms, links, and privacy

- The build has no form, input, or frame, no inline script or event handler, and no outside script, font, or image. The two site scripts send no data. The CSP allows inline styles only.
- No link uses `target="_blank"`, so there is no tabnabbing path.
- All ten outside action and document links returned 200. The two Donorbox and two VOMO pages name Manna in their titles, and the newsletter and nondiscrimination links open the expected documents. The Amazon and Bonfire responses had no title, so I could not confirm the list owner from the response. Those URLs match Manna's own site.
- "Newsletter" opens a past Mailchimp issue, not a sign-up form.

### PDF

The file is byte-identical to [Manna's current copy](https://www.mannasoupkitchen.org/s/2025-Manna-Food-Drive-Donation-Needs.pdf) (SHA-256 begins `f5ef6035c7be`). It is one page listing food, clothing, and hygiene needs, with no form or JavaScript. Its metadata names only "Manna Soup Kitchen," Canva, and the title "Chip Huntoon Annual Food Drive." Its QR code opens `https://www.mannasoupkitchen.org/donate`. None of the 138 public images carries EXIF, XMP, or IPTC data.

### Secrets

A pattern scan of the Manna files and all 10 branch commits found no token, key, password, or environment file. The gallery's local `.vercel/.env.production.local` contains a Vercel OIDC token entry. It is ignored by Git and untracked. GitHub secret scanning and push protection are on for the public repository.

### Deployment

- Both Vercel projects have no Git connection and no environment variables.
- All four deployment URLs, plus `elf-manna-rolln.vercel.app`, redirect to Vercel sign-in. Only the custom domain and the two main `vercel.app` names are public.

## Compared with CTRC (Day 24)

| CTRC finding | Manna |
| --- | --- |
| S1, S5, S6, S7: sign-in, escaping, state, config | Fixes carried over. PKCE and error handling remain (S4). |
| S2: editor and CSP | Partly carried over (S3, S5) |
| S3: cutover isolation | Fix carried over, with small gaps (S8) |
| S4: link pinning | Carried over, but incomplete (S1) |
| S8: tracking values in the crawl | One page has harmless `utm_` tags. No click or email identifiers. |
| S9: dependencies | Same 31 advisories (S7) |
| S10: robots | Fixed on the site, not in the gallery (S9) |
| S11: release provenance | Repeated (S2) |
| S12: self-referring contact links | Not present |

## Fixes


Fixed by the build thread on December 25, 2026, then rebuilt and redeployed from a committed, clean tree.

| Finding | Status | What changed |
| --- | --- | --- |
| S1 (medium) | Fixed | `scripts/check-destinations.mjs` is now an allowlist over every `href`, `src`, `action`, and `formaction` in the built HTML, in any quoting. A link must be internal, `mailto:`, `tel:` (with an optional extension), an exact pinned URL (donate, culinary donate, both wishlists, both VOMO sign-ups, the Bonfire store, the newsletter, the two Google Drive documents, the anti-discrimination notice, and the map), or on a short list of reviewed partner and social hosts. Pinned hosts accept only their exact URLs. All eight cases from this review now fail the build (look-alike host, `www.donorbox.org`, PayPal, protocol-relative, single-quoted, `javascript:`, another Mailchimp page, and `http:`). |
| S2 (low) | Fixed | Deployed from the committed tree. `/admin/` names Manna. `scripts/copy-check.mjs` fails the build if any page names an earlier Elf Days organization. |
| S3 (low) | Fixed (documented) | `/admin/` and `HANDOFF.md` say plainly that the editor is not active and list everything activation needs (own repo, OAuth app, `SITE_URL`, pinned Decap bundle, scoped `/admin/` CSP, a publish step, protected branch, and an end-to-end test). The build fails on anything but raster images in `public/images/uploads`. |
| S4 (low) | Partly fixed | Both GitHub calls in `/api/callback` now time out after 10 seconds and return a 502 that clears the state cookie. Owner or repository names of `.` or `..` are rejected in all three files. A GitHub App or PKCE is left for activation and is listed in `HANDOFF.md`. |
| S5 (low) | Fixed | The site CSP now skips only `/api/callback` and `/api/callback/` exactly. Every `callback.ts` error response (400, 401, 403, 502, 503) sends `default-src 'none'; frame-ancestors 'none'`. |
| S6 (low) | Fixed | `scripts/finalize-output.mjs` drops Astro's `/_image` and `/_server-islands` routes, so those paths now fall through to the 404 page. |
| S7 (low) | Accepted | Build-time only; recorded in `HANDOFF.md` ("Maintain it") with the packages to watch. |
| S8 (low) | Fixed | `INDEXABLE=1` now requires `SITE_URL` to be exactly `https://www.mannasoupkitchen.org`. `/404`, `/gone/`, and `/thank-you/` always carry `noindex, nofollow` (and `thank-you` stays out of the sitemap). |
| S9 (low) | Partly fixed | The gallery now sends a CSP and Permissions-Policy, its `robots.txt` allows crawling so the noindex header can be read, and the word "private" is gone. Self-hosting the prototypes' Google Fonts is deferred: the gallery is an archive of the overnight prototypes as they were made. |
| S10 (info) | Fixed | `.env.example` is committed (placeholders only), and both Vercel projects are set to Node 24 to match `engines`. |
| S11 (info) | Documented | `HANDOFF.md` cutover step 3: start Manna's domain without `includeSubDomains` and `preload`. |
| S12, S13 (info) | No change | As recommended. |
