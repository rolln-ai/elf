# Day 26 security review for Posada

| Review record | Value |
| --- | --- |
| Date | December 26, 2026, from about 10:17 a.m. MST |
| Source | Commit `a204d29f` on `t3/day-26-posada`, [draft PR #84](https://github.com/rolln-ai/elf/pull/84) |
| Preview | [posada.elf.rolln.ai](https://posada.elf.rolln.ai/) and [elf-posada.vercel.app](https://elf-posada.vercel.app/), deployment `dpl_3NVoz5futRNEgL9dqPM2fZ9yEqAA` |
| Concept gallery | [elf-posada-concepts.vercel.app](https://elf-posada-concepts.vercel.app/) |
| Findings | **0 high, 3 medium, 7 low, 3 info** |

## Summary

No high-severity issue. The preview form can't send: the Vercel project has no environment variables, and the endpoint refuses preview hosts. CMS sign-in is off. I found no DOM XSS, header injection, or open redirect, and no private credential in this branch's commits.

**A squash merge is not enough for S1.** Fix S1 and S2 together, before the merge. S3 is not exposed today, but must be closed before an email key is added.

## Findings

### S1. Medium: an unedited photo is still in this repository's older public history

One of Posada's own photos shows children's first names on a sign. Every current file has the names smoothed out, but an unedited copy is in older commits, and a squash merge won't remove those. Posada publishes the same photo on its own site, which limits the added harm. The exact locations were given to Haydn and are left out here because this repository is public.

**Recommendation:**

1. Commit the final tree as one new commit on a new branch from `origin/main`. Open a new PR from it and close the old one.
2. Delete the old branches from GitHub, and local copies too, so they can't be pushed again.
3. Ask GitHub Support to remove the old PR's stored commits.
4. Update the gallery, which links to the old day branch.
5. Tell Posada about the names, since their own site still shows them.

### S2. Medium: two unused photos listed the full names of people who died

Two memorial photos in the notes folder showed readable full names. Neither was used on the site or in a concept, but a merge would have put both on `main`.

**Recommendation:** Delete both files and their inventory rows before making the clean commit in S1. Don't copy any of the names into the notes.

### S3. Medium, before email is turned on: the form has no rate limit

With dummy settings and a stubbed provider, 200 identical posts in a row produced 200 sends. The only spam control is a hidden field, which a targeted script can leave empty. The endpoint also accepts posts with no `Origin` header, as any script would send.

There is no exposure today. After cutover, a script could fill Posada's inbox, use up the email quota, and bury requests for housing help.

**Recommendation:** Before setting a provider key:

- Add a Vercel Firewall rate limit on `POST /api/message/`, for example 5 per 10 minutes per IP. Allow for shared addresses, such as a library or shelter.
- Add Vercel BotID or a similar check, and set a daily send cap or alert at the provider.
- Use a send-only key limited to Posada's verified domain, and turn on SPF, DKIM, and DMARC.
- Add a line by the form asking people not to send Social Security numbers, medical details, or immigration details.
- Describe the form in the privacy policy. It currently covers only Google Analytics.
- Test one real send, one provider failure, and the rate limit.

### S4. Low: the endpoint blocks known preview hosts instead of allowing only Posada's

`message.ts` refuses `elf.rolln.ai`, its subdomains, and `*.vercel.app`. Any other host name passes. With sending settings present, the handler sent for `unknown.example`, `localhost`, and `elf-posada.vercel.app.` with a trailing dot.

I couldn't reach this on the live site. Spoofed `Host`, `X-Forwarded-Host`, `Forwarded`, and `X-Forwarded-Proto` headers didn't change the host the endpoint saw. A trailing-dot request with a matching origin returned 403.

`auth.ts` is stricter: it requires the request origin to equal `SITE_URL`, and returned 503 in the same trailing-dot test.

**Recommendation:** Send only when `url.origin` equals the origin of `SITE_URL`, and `SITE_URL` is HTTPS and not a preview host. Keep the current check as a second guard.

### S5. Low: some bad links still pass the pinned link check

Yesterday's main problem is fixed. The check now rejects unknown hosts, look-alike hosts, other Colorado Gives pages, plain `//host` links, single-quoted and unquoted links, `http:`, and `javascript:`. These still passed when added to a scratch build:

| Added to the page | Why it passes |
| --- | --- |
| `href="/&#47;evil.example/x"`, also `&#x2f;` and `&sol;` | Only a few entities are decoded, so it looks internal. A browser reads `//evil.example/x`. |
| `href="/<tab>/evil.example/x"`, also `&#9;` | Browsers drop the tab |
| `<a title="a"href="https://evil.example">`, `<a/href="...">` | The pattern needs a space before `href` |
| `<meta http-equiv="refresh">`, `srcset`, `<object data>`, `xlink:href` | Not inspected |
| `mailto:` or `tel:` with any address or number | Only the format is checked |
| Any path on `github.com` or `elf.rolln.ai`, any port on the site's own host | Allowed by host |
| Any 32-digit report ID on `posadapueblo.org/_files/ugd/` | Matched by pattern, not exact URL |
| The donate page's Colorado Gives links swapped for the Walmart registry | Both are pinned, and the right link remains elsewhere |
| A redirect added to `js/site.js` | Scripts aren't scanned |

These need a bad commit, or a bad CMS edit once editing is on. No bad link is in the build.

**Recommendation:** Parse the HTML with a real parser and resolve each link with `new URL(value, siteOrigin)` before checking it. Reject control characters. Pin the exact phone numbers, email addresses, report URLs, and GitHub URLs. Require the Colorado Gives link on the donate page itself. Keep the cases above as a test.

### S6. Low: a person caught by the spam trap is told the message was sent

If the hidden `website` field has any value, the endpoint returns `/message-sent/` and sends nothing. Tested live and locally. `autocomplete="off"` doesn't stop every browser or password manager from filling a field with that name. Someone asking for housing help could believe Posada has their message.

**Recommendation:** Give the field a name that autofill won't recognize, and send trapped posts to `/message-not-sent/`, which shows the phone number.

### S7. Low: the live site was deployed from uncommitted changes

Vercel records commit `092f8fc2` with `gitDirty: 1`, not `a204d29f`. The admin page and `site.js` match the local build, but `/`, `/donate/`, `/contact/`, `/our-team/`, and `/gone/` don't. On the three pages I compared line by line, the first difference was the footer's GitHub link. This repeats Manna's S2.

**Recommendation:** Commit, push, build, and deploy from a clean tree. Confirm there is no `gitDirty` flag, and record the final deployment ID here.

### S8. Low: a Google Maps browser key is in the crawl notes

`docs/crawl/_forms_embeds.json` holds a Google Maps key inside a Wix map address. It loads in every visitor's browser on Posada's contact page, so it isn't a private credential, and it appears to be Wix's. The site doesn't use it. Secret scanners will still flag it.

**Recommendation:** Remove the key from the file before the clean commit in S1. The St. Francis crawl notes from Day 11 have the same kind of key in the shared history.

### S9. Low: finish GitHub sign-in before it is enabled

Sign-in is off on both hosts, and the local tests passed (see below). Yesterday's error handling, repository-name, and callback CSP gaps are fixed. What remains:

- There is no PKCE.
- `public_repo` covers every public repository the editor can write to.
- The admin page points to `HANDOFF.md`, which wasn't in the reviewed commit. A draft appeared during the review, and I haven't read it.

**Recommendation:** Prefer a GitHub App installed only on Posada's repository. Otherwise add PKCE. Protect the publish branch, and check that `HANDOFF.md` has the full steps.

### S10. Low: 31 audit advisories in build tools

`pnpm audit` and `pnpm audit --prod` both report 23 high and 8 moderate, the same totals as Manna.

| Package | Advisories | Path |
| --- | --- | --- |
| tar 7.5.24 | 21 high, 1 moderate | `@astrojs/vercel`, through `@vercel/nft` |
| domutils 3.2.2 | 2 high, 4 moderate | `astro`, through `svgo` |
| css-what 7.0.0 | 3 moderate | `astro`, through `svgo` |

The build handles only repository files. Direct dependencies are pinned, and all 414 lockfile entries have SHA-512 hashes.

**Recommendation:** Update the parent packages when fixes are available, then repeat the audit. Otherwise record the accepted risk in `HANDOFF.md`.

### S11. Info: ask Posada about photo permission

The site shows recognizable faces at a free fair that serves people without housing, and children in two photos. The captions don't say anyone is a client. All the photos came from Posada's site, but that doesn't prove consent.

**Recommendation:** At handoff, ask Posada to confirm permission for each photo with a recognizable guest or child, and explain how to have one removed quickly.

### S12. Info: review HSTS before using Posada's domain

Every page sends `max-age=63072000; includeSubDomains; preload`. On Posada's own domain, that could break any subdomain without HTTPS for two years.

**Recommendation:** Start without `includeSubDomains` and `preload`. Add them only after Posada confirms every subdomain supports HTTPS.

### S13. Info: small setup items

- `.env.example` isn't in Git, because line 9 of `.gitignore` (`.env*`) cancels the exception on line 7.
- The Vercel project is set to Node 26. `package.json` and the function use Node 24.
- The Muse concept loads Google Fonts, which sends visitor IP addresses to Google. The main site doesn't.

## Checks that passed

### Message form

| Case | Result |
| --- | --- |
| Valid post on either preview host | 303 to `/message-not-sent/` |
| Other origin, `null` origin, or cross-site post without an origin | 403 |
| Spoofed `X-Forwarded-Host` or `Forwarded` with a matching fake origin | 403 |
| Spoofed `Host` | 404 from Vercel |
| Over 32,000 bytes, chunked, or JSON body | Not sent |
| Unknown topic, `__proto__`, `constructor`, blank name | Not sent |
| GET or PUT | 405 |
| Line breaks and `Bcc:` in name and contact fields | Flattened to one line, no added header or recipient |
| Two addresses, quoted address, or display name as contact | No Reply-To set |
| 20,000-character message | Cut to 4,000 |
| Provider returns 500 or the network fails | Not sent. Logs hold only the status or error type |

The recipient always comes from `FORMS_TO`. Redirects go to two fixed local pages. The code logs no message content.

### Browser code

`?topic=` is only compared with the existing menu options, and a script payload in it wasn't reflected in the page. The `innerHTML` write is a fixed string. The CSP allows only the site's own scripts.

### CMS sign-in

| Case | Result |
| --- | --- |
| Live `/api/auth/` and `/api/callback/` | 503 |
| Live `/admin/config.yml` | `test-repo` backend, no repository named |
| Full settings on a preview host, a Vercel host, or the apex domain | 503 |
| `SITE_URL` set to the preview, or repository set to `rolln-ai/elf` or `../..` | 503 |
| Missing or mismatched state | 400, no request to GitHub |
| User without push permission | 403, token not in the body |
| GitHub error page or network failure | 502, state cookie cleared |
| Valid state and push permission | 200, nonce CSP, token safely escaped |

### Headers, redirects, and files

- Pages, the 404s, the 410, and the API routes send noindex. The CSP is on all of them except the bare `/api/callback` redirect, which has no page content.
- `/play-around` returns 410 with and without a slash. `//example.com` redirects to a path on the same host.
- `/_image/` returns 404. Yesterday's unused endpoint is gone.
- `INDEXABLE=1` is refused for every origin tested except `https://www.posadapueblo.org`, including the HTTP version.
- `.env`, `.env.local`, `.vercel/project.json`, `package.json`, and `docs/photos.md` return 404 on the preview. The gallery returned 404 for the first four.
- `.env.local` and `.vercel/.env.production.local` are ignored by Git and have never been committed.

### Private data

- No image in the site folder has GPS data. Of 200 checked, four brand marks have other metadata.
- There are no PDFs or tax filings in the site folder. Annual reports are links to Posada's own site.
- The only email address and direct extension in the site content are the Development Director's, which Posada publishes.
- The donate page mentions the Social Security number needed for the tax credit and tells donors not to send it through the site.
- The shelter photo on the site shows no readable street number, and I found no shelter street address in the site or notes.

## What I didn't check

- Real email delivery, a real GitHub sign-in, or Vercel firewall rules and function logs.
- CMS collection contents, which were being rewritten during the review.
- The contents of the annual report PDFs.
- Physical devices, load, or denial of service.
- Every photo at full size. I looked closely at those with people, signs, or paperwork, and at the photos used on the site that show people.
- Changes made after `a204d29f`.

## Method notes

- I sent about 65 signed-out requests to the preview, slightly over the 60 planned, plus fewer than 10 to its Vercel address and about 20 to the gallery. Every form post used fake data.
- I ran the endpoint, sign-in, link check, and routing scripts from copies in `/tmp/posada-security-review/`, with the provider and GitHub stubbed. I searched the history with patterns for common keys and tokens.
- I listed the setting names in `.vercel/.env.production.local` with every value masked. That file holds a Vercel token. No value was shown or saved. I didn't open `.env.local`.
- I read Vercel project and deployment metadata, and changed nothing there or on GitHub.

## Fixes made after this review

Added December 26, 2026, by the build thread.

| Finding | Status |
| --- | --- |
| S1 | **Partly fixed.** The site moved to a new branch, `t3/day-26-posada-site`, as one new commit from `main`, so the unedited photo is not in its history. The old branches and PR #84's stored commits are still on GitHub until Haydn approves deleting them and asks GitHub Support to clear the PR. |
| S2 | Fixed. Both memorial photos and their notes are gone, and the notes say not to add them back. |
| S3 | Open on purpose, because the form can't send. `HANDOFF.md`, "Turn on the message form," lists the rate limit, bot check, send-only key, and sensitive-details note as steps before a key is added. |
| S4 | Fixed. The form sends only when the page's address equals `SITE_URL`, which must be HTTPS and not a preview host. 12 handler cases pass with a stubbed provider, including the trailing-dot host. |
| S5 | Fixed. The link check now reads the pages with an HTML parser (`parse5`), matches every outside address exactly, scans the site script, and requires the right link on each giving page. The cases in the table above are a self-test in every build: 35 of 35 are caught. |
| S6 | Fixed. The field has a new name, password managers are told to skip it, and a filled field leads to "Message Not Sent" and the phone number. |
| S7 | Fixed from the next deployment on: commit first, then build and deploy from a clean tree. |
| S8 | Fixed. The key is removed from the crawl notes. |
| S9 | Open on purpose, because sign-in is off. `HANDOFF.md` now says to use a GitHub App or add PKCE first. |
| S10 | Accepted for the preview and recorded in `HANDOFF.md`. |
| S11 | Added to `HANDOFF.md`, "Cutover." |
| S12 | Already in `HANDOFF.md`, "Cutover." |
| S13 | `.env.example` is now in Git. The function runs on Node 24, as `package.json` asks. The Muse concept stays as it was made. |
