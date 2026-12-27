# Day 27 security and privacy review for Poudre Wilderness Volunteers

| Review record | Value |
| --- | --- |
| Date | December 27, 2026, about 12:40 to 12:50 p.m. MST |
| Source | Commit `ca672383` on `t3/day-27-pwv`, [PR #87](https://github.com/rolln-ai/elf/pull/87) |
| Preview | [pwv.elf.rolln.ai](https://pwv.elf.rolln.ai/). The live home page matches the local build byte for byte |
| Findings | **1 high, 2 medium, 7 low, 2 info** |

## Summary

**S1 blocks shipping.** One news photo shows children's first names on their name tags. It is on the live preview and in the public repository.

The code is in good shape. The message form and CMS sign-in do nothing on preview hosts, and I found no header injection, open redirect, DOM XSS, committed secret, or image GPS data. S3 and S7 must be closed before the form or the editor is turned on.

This report gives personal details by location only, because the repository is public.

## Outcomes

Added by the builder on December 27, 2026. Fixes are live on the preview unless a row says otherwise.

| Finding | Outcome |
|---|---|
| S1 | Photo removed from the site, the importer, and the branch, and the old deployment deleted. The replaced commit may still be reachable on GitHub by its SHA. Removing it fully takes a request to GitHub Support. |
| S2 | Open. PWV is told in the suggested edits, and cutover waits for its review. No PDF was copied. |
| S3 | Open by design. The form is off. Steps are in `HANDOFF.md`. |
| S4 | Fixed, except the calendar titles, which are built from `events.json`. The self-test covers 46 cases, and `--approve` takes one exact address. |
| S5 | Partly done. Small-organization sites checked by page title, and sfl.org now uses https. Six sites that refuse scripts need opening by hand. |
| S6 | Fixed. Names on hats and badges are blurred in all 22 source photos where one showed, the concept copies, the site's copies, and the concept gallery. The nickname is gone from `docs/photos.md` |
| S7 | Open by design. Sign-in is off. Steps are in `HANDOFF.md`. |
| S8 | The build now refuses frames, outside form addresses, and any script that isn't the site's own. Sanitizing is a step before the editor is turned on. |
| S9 | Accepted for now, and recorded in `HANDOFF.md`. |
| S10 | Fixed. 30 days, this host only. |
| S11 | Listed in the cutover steps. |
| S12 | Node setting listed in `HANDOFF.md`. The other two are unchanged. |

## Findings

### S1. High: children's first names are readable in a news photo

- **Location:** `public/news/mike-corbin-kin.webp`, added in `ca672383`. Shown on [the 2021 "new chair looking ahead" post](https://pwv.elf.rolln.ai/news-and-information/news/494-pwv-s-new-chair-looking-ahead-to-2021/).
- **Evidence:** One child's tag, left of the leader, is clearly readable at 750 px. A second, just below it, is partly readable, and a third, on the blue shirt at right, may be. The live file is identical to the committed one. It is a crop of the scene in `docs/photos/kids-in-nature-creek-talk.jpg`, where the tags were blurred. `scripts/news-blur.json` has no entry for this file.
- **Impact:** Names can be matched to children's faces in a public repository and on a public site. PWV publishes the photo too, which limits the added harm but doesn't justify another copy.

**Fix:**

1. Remove the photo, or cover every tag and lanyard card with solid or heavy blur. Add the boxes to `scripts/news-blur.json` so a new import can't undo it. Redeploy, and delete or protect older deployments that serve the file.
2. Fixing it in a new commit isn't enough. Commit the final tree as one new commit on a new branch from `origin/main`, open a new PR, and close #87 unmerged.
3. Delete the old day branch on GitHub and locally. Ask GitHub Support to remove the old PR's stored commits.
4. Tell PWV, since pwv.org shows the same photo.

The four concept branches don't contain this file. In `public/news/kin.webp`, the one tag facing the camera isn't readable at 270 px; blur it as a precaution.

### S2. Medium: PWV should review its linked board PDFs

- **Location:** `src/content/documents.json`, shown on [Documents & Minutes](https://pwv.elf.rolln.ai/about-us/documents-minutes/).
- **Evidence, from titles only:** The page lists 179 board months, with about 170 sets of minutes and more than a dozen treasurer's reports. It also links a contract invoice, a bus rental agreement, an insurance document, candidate information, mailing-list information, and a USFS family support motion. Two approved PDFs are under pwv.org's `/images/members/downloads/` folder.
- **Impact:** Such files can hold account numbers, signatures, home addresses, phone numbers, or details about individual members. They are already public on pwv.org. A cleaner, searchable list makes them easier to find, and cutover would copy them to the new site.
- **Fix:** Tell PWV now. Ask them to check invoices, contracts, insurance, treasurer's reports, candidate and mailing-list files first, then minutes that discuss individuals. Get an explicit yes on the two members-folder files. Don't copy any PDF into this public repository before that review. The 2020 stock flyer linked from post 477 may still show the contact detail that was removed from the post's text.

### S3. Medium, before launch: the message form has no abuse protection

- **Location:** `src/pages/api/message.ts`.
- **Evidence:** With test settings and a stubbed provider, a valid post on `pwv.org` sent one email. The only bot defenses are a hidden field and an `Origin` check, and a script can satisfy both. The newsletter option accepts any address without confirmation.
- **Impact:** None today. After launch, a script could flood PWV's inbox, use up the email quota, or sign up other people.
- **Fix:** Before adding a provider key, add a Vercel Firewall rate limit on `POST /api/message/`, a bot check such as BotID, and a daily send cap. Confirm newsletter sign-ups by email. Use a send-only key limited to PWV's domain. Name the email provider in the privacy page, which now says only that messages go to PWV by email.

### S4. Low: some bad links still pass the link check

- **Location:** `scripts/check-destinations.mjs`.
- **Evidence:** I ran these through its exported functions. All passed:

| Added to a page or script | Why it passes |
| --- | --- |
| `<noscript><a href="https://evil.example">` | The parser treats `noscript` content as text |
| `<iframe srcdoc="...">` with a link inside | `srcdoc` isn't parsed |
| SVG `<set attributeName="href" to="https://evil.example">` | Animated links aren't checked |
| Inline `<script>` and CSS `url()` | Not checked, though the CSP blocks both |
| An approved non-donation link labeled "Donate" by image `alt` or `aria-label` | Only text is compared |
| "Donate with this form" on an approved non-donation link | Any text containing "form" is exempt |
| `form.action = x; form.submit()`, `self.open(x)`, or a scripted link click | The script patterns are narrow |
| A Google Calendar link with any title and place | Only the parameter names and action are checked |

- `--approve` adds every new `http` or `https` address at once and prints only a count. One bad link can hide among many good ones. It does stop the build, and it doesn't approve `mailto:` or `tel:`.
- Redirect targets in `routing.json` aren't checked by this script. All current targets are local.
- **Impact:** This needs a bad commit or CMS edit. The calendar rule is a small hole: the link still goes to Google, but an edit could put misleading text in the event.
- **Fix:** Parse with `scriptingEnabled: false`. Reject `srcdoc`, SVG `set` and `animate`, and inline scripts other than JSON-LD. Compare the accessible name, and exempt only the exact mail-in form link. Compare calendar links with the ones built from `events.json`. Make `--approve` take one exact URL and print it. Reject redirects that leave the site. Add these cases to the self-test.

### S5. Low: approved outside links need a check by eye

- **Location:** `scripts/approved-links.json`, 656 entries, all in use.
- **Evidence:** `fortcollinsshoes.com` is gone from the list. No remaining address looks off-topic by name. I couldn't open them under this review's limits, so **I can't say that none is parked or hijacked**.
- **Check first:** `tellusoutdoor.com`, `trailcats.org`, `coloradowildflower.com`, `myfloratracker.com`, `wildernessskillsinstitute.org`, `sustainmusicandnature.org`, and `sfl.org`, which is linked over plain HTTP. The `x-default-stgec.uplynk.com` video in post 571 is on a third-party delivery host with a staging-style name and may not last.
- Six Vimeo links include the private hash used for unlisted videos. PWV's own posts publish them, but ask whether that was intended.
- **Impact:** A lapsed domain can send visitors to a scam under a sponsor's name.
- **Fix:** Open each small-organization link in a browser before launch, record the date, and repeat every quarter. A 200 status isn't enough.

### S6. Low: adult volunteers' names are readable in unused source photos

- **Location:** `docs/photos/`: `crosscut-saw-by-river.jpg`, `restoration-team-cheering.jpg`, `north-fork-workday-group.jpg`, `crew-lifting-rock-green-hats.jpg`, `crew-setting-rocks.jpg`, and `public-workday-digging-wide.jpg`. `docs/photos.md` also lists `two-riders-with-horse-wide.jpg` and `patrollers-montgomery-pass.jpg`. Some concept copies aren't blurred, including `concepts/fable/assets/restoration-team-cheering-830.webp`.
- **Evidence:** The hard-hat names are blurred in the `public/photos` copies I viewed, but not in these sources. `docs/photos.md` also spells out one nickname. Some member-profile posters show name badges, but those pages already name the member.
- **Impact:** Small. These are adults in photos PWV publishes. Still, the public repository undoes the blur.
- **Fix:** Blur the sources and concept copies, and remove the nickname from `docs/photos.md`, in the same clean commit as S1.

### S7. Low, before launch: finish CMS sign-in

- **Location:** `src/pages/api/auth.ts`, `callback.ts`, `admin/config.yml.ts`, `public/admin/index.html`.
- **Evidence:** Sign-in is off, and the local tests passed (below). There is no PKCE. `public_repo` covers every public repository the editor can write to. With full settings, `/admin/config.yml` names the real repository on any non-preview host, while `auth.ts` requires the exact `SITE_URL` origin. The admin page and `.env.example` refer to `HANDOFF.md`, which doesn't exist yet.
- **Impact:** A stolen editor token would reach beyond this site.
- **Fix:** Prefer a GitHub App installed only on PWV's repository, or add PKCE. Protect the publish branch. Use the same origin check in all three endpoints. Write `HANDOFF.md`. Give `/admin/` its own CSP when Decap is added; don't loosen the site-wide one.

### S8. Low, before launch: news posts can contain raw HTML

- **Location:** `src/lib/news.ts` and the `set:html` in `src/pages/news-and-information/news/[slug].astro`.
- **Evidence, from reading the code:** Astro keeps raw HTML in Markdown, and `postHtml` rewrites it with regular expressions but doesn't sanitize it. The dead-link rule matches only `<a href="` with `href` first and an exact address. The CSP blocks inline scripts, but `script-src 'self'` would allow a script file uploaded through the CMS, and the link check accepts a same-site `<script src>`.
- **Impact:** None now: the files are reviewed and none contains a script, frame, or form. Later, a CMS editor could publish a script or a fake form.
- **Fix:** Sanitize post HTML with an allowlist of tags and attributes, and make the link and image changes on the parsed tree. Limit CMS uploads to images and PDFs. Fail the build on any script except `/js/site.js` and JSON-LD.

The other HTML writes are safe. Trail text is escaped first, and JSON-LD escapes `<`, `>`, and `&`.

### S9. Low: 34 audit advisories in build tools

- **Evidence:** `pnpm audit` reports 23 high and 11 moderate, in `tar` 7.5.24 (through `@astrojs/vercel`), `domutils` 3.2.2, and `css-what` (through `node-html-parser`, among others). Direct dependencies are pinned, and all 422 lockfile entries have SHA-512 hashes.
- **Impact:** Low. These packages process the project's own files during the build, not visitor input.
- **Fix:** Update the parent packages when fixes are out. `node-html-parser` could be replaced by `parse5`, which is already installed. Record any accepted risk in `HANDOFF.md`.

### S10. Low, before launch: HSTS is too broad for pwv.org

- **Location:** `scripts/redirects.mjs`.
- **Evidence:** Every page sends `max-age=63072000; includeSubDomains; preload`.
- **Impact:** On pwv.org, this could break any subdomain without HTTPS for two years, including a future member site.
- **Fix:** Start with a short `max-age` and no `includeSubDomains` or `preload`. Add them after PWV confirms every subdomain uses HTTPS.

### S11. Info: ask PWV to confirm names and photos

The site repeats donor names with giving levels (`donors.json`), board names, a memorial post that mentions relatives by first name, and photos of recognizable children. All of it came from pwv.org. That doesn't prove current consent.

**Fix:** At handoff, ask PWV to confirm the donor list, the memorial post, and permission for each photo of a child. Explain how to have one removed quickly.

### S12. Info: small setup items

- The Vercel project is set to Node 26, but `package.json` asks for Node 24.
- Commits show the author's personal email address, as in the rest of the repository. Use GitHub's no-reply address if that isn't intended.
- The crawl notes hold a public hCaptcha site key. It isn't a secret, but scanners may flag it.

## Checks that passed

### Message form

Live tests used only the preview, which can't send. The `pwv.org` cases ran the handler locally with fake settings and a stubbed network.

| Case | Result |
| --- | --- |
| Live: valid post, no `Origin`, JSON body, or 40,000 bytes | 303 to `/message-not-sent/` |
| Live: other origin, `null` origin, or spoofed `X-Forwarded-Host` | 403 |
| Live: GET or PUT | 405 with `Allow: POST` |
| Local: full settings on `www`, preview, Vercel, trailing-dot, `localhost`, or unknown hosts | Not sent |
| Local: line breaks and `Bcc:` in the name | Flattened to one line, with no added recipient |
| Local: two addresses, display name, or line break in the email field | Not sent |
| Local: unknown topic, `__proto__`, filled hidden field, or no length | Not sent |
| Local: provider error or network failure | Not sent. Logs hold only the status or error type |

### CMS sign-in

| Case | Result |
| --- | --- |
| Live `/api/auth/` and `/api/callback/` | 503 |
| Live `/admin/config.yml` | `test-repo`, with no repository named |
| Local: full settings on `www`, preview, or Vercel hosts | 503 from `auth` |
| Local: missing or mismatched state | 400, with no request to GitHub |
| Local: user without push permission | 403, token not in the body |
| Local: GitHub error page | 502 |
| Local: valid state and push permission | 200, nonce CSP, token safely escaped |

The state cookie is random, `HttpOnly`, `Secure`, `SameSite=Lax`, limited to the callback path, and lasts 10 minutes.

### Browser code, headers, and redirects

- `site.js` compares filter values with existing options and writes with `textContent`. Video addresses come from links already on the page.
- The sampled pages, 301s, 404s, script, and API routes send noindex. All have a CSP except the `/api/callback` slash redirect, which has no page content. Vercel's own redirect for `//example.com` has neither header, and it stays on the same host.
- All 515 redirects go to local paths. A query string is carried along but can't change the target.
- `/.env`, `/package.json`, and `/_image/` return 404.

### Private data

- No EXIF, XMP, or IPTC data in any tracked image in the site folder.
- No API keys, private keys, local paths, meeting links, or passcodes matched in the current tracked text files. Only `.env.example` is tracked, and it has no secret values.
- The only email addresses in site content or crawl notes are Haydn's contact address and a PWV committee address. The only phone number is the Forest Service visitor center's. The street addresses are organizations' or venues'.

## What I didn't check

- pwv.org, clrdvol.org, or any other outside site, including the approved links.
- The contents of any PDF or video.
- Real email delivery, a real GitHub sign-in, Vercel firewall rules, environment variables, or logs.
- The 122 trail maps, sponsor logos, and concept screenshots by eye. News photos and posters were viewed mostly at reduced size, so a small badge could have been missed.
- Older text on the four concept branches. On the day branch, no removed line matched an email, phone number, token, or local path.
- The separate concept gallery deployment.
