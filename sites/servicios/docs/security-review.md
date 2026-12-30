# Security and privacy review for Servicios de La Raza

- **Reviewer:** Claude Opus 5.6 (`claude-opus-5-6`), working as the independent red team. I did not build the site.
- **Date:** December 30, 2026 (America/Denver)
- **Reviewed:** commit `d19ef0b3`. The builder was editing the working tree during the review, so I tested a clean export of that commit. Later edits are not covered.
- **Hosts:** [servicios.elf.rolln.ai](https://servicios.elf.rolln.ai/), [elf-servicios.vercel.app](https://elf-servicios.vercel.app/) (home page only), and the [concept gallery](https://elf-servicios-concepts.vercel.app/)
- **Status:** fixes made December 30, 2026, except the history clean-up in S2, which waits for Haydn

## Verdict

**The preview is safe to show. Fix S1, S2, and S3 before merging or sending it to Servicios.**

There are no Critical or High findings, 3 Medium, 7 Low, and 4 Info. I found no secrets, trackers, cookies, forms, or open redirects. The two that matter most are about people: Quick Exit tells Google which site the visitor left, and a photo withdrawn for privacy is still public in the Git history.

## Fixes

For the builder to fill in.

| ID | Severity | What to do | Before | Resolution |
| --- | --- | --- | --- | --- |
| S1 | Medium | Send no referrer from any page | Merge | Fixed. `Referrer-Policy: no-referrer` on every response and a `no-referrer` meta tag on every page. `check-browser.mjs` fails if the request to Google carries a `Referer`, and `check-output.mjs` pins the header |
| S2 | Medium | Remove the withdrawn photo from public Git history, not only from the latest commit | Merge | Partly fixed. Notes shortened to "withdrawn for privacy." The site moves to a new single-commit branch and pull request. Closing PR 95, deleting the old branches, and asking GitHub Support to purge the old commits wait for Haydn |
| S3 | Medium | Replace two photos that suggest a visitor's health history | Merge | Fixed. The calendar uses the main office with the painted seal, and Healthcare Access a staff member carrying a box. Both photos are removed from the site, the photo pool, and the three concepts that used one |
| S4 | Low | Stop Back from returning to the site after Quick Exit, or say what Quick Exit doesn't do | Handoff | Fixed in part. The `site.js` comment now says what Quick Exit does and doesn't do. A visible line needs Servicios' words, so it's in suggested edits |
| S5 | Low | Check headers, crisis words, and testing addresses in the build | Handoff | Fixed. The build pins the full header set, the crisis words, the text code, 9-1-1, and the walk-in testing hours and addresses. It matches unformatted phone numbers and written email addresses, and refuses a hidden Quick Exit. Six new self-test cases |
| S6 | Low | Let the documented cutover build pass, and read settings from one place | Handoff | Fixed. The Español link is relative, so a new `WP_ORIGIN` needs no approval. Every script and the Astro config read `.env`, with the shell winning. The cutover build passed from `.env` and from the shell on December 30 |
| S7 | Low | Move `tar` to 8.2.1 or later | Merge | Fixed. `tar` 8.2.3. `pnpm audit` finds no known vulnerabilities |
| S8 | Low | Remove leftover details about photos we left out | Merge | Fixed. The entries are gone from `scripts/photos.mjs` and the notes. The youth photo detail is for Servicios, privately |
| S9 | Low | Send no referrer from the gallery, and host Muse's fonts there | Merge | Fixed. The gallery sends `no-referrer`, Muse's fonts are hosted in the gallery, and the Google addresses are gone from its security policy |
| S10 | Low | Ask Servicios to review its sign-up forms and privacy policy | Handoff | Handed off in suggested edits and the handoff email |
| S11 to S14 | Info | See below | | |

## What was tested, and how

- **Live requests:** about 40 signed-out requests to our own hosts, covering pages, 301, 308, 404, and 410 responses, files, and path tricks. The custom domain answered normally, with no firewall checkpoint, except for one encoded `../` path that got a 403.
- **Quick Exit:** Chromium on the live site, with scripts on and off, and WebKit with scripts on. Requests to Google were intercepted, so none reached it.
- **Build guard:** 10 full builds with a deliberate mistake or a cutover setting, plus 8 bad `WP_ORIGIN` values.
- **Photos:** all 46 shared photos and the 28 images in the portrait folder, with closer looks at signs, shirts, lanyards, plaques, license plates, and framed pictures in 20 of them. I also viewed the desktop "before" capture and one concept's desktop screenshot. A script checked all 383 tracked images in `sites/servicios` for metadata.
- **Repository:** every commit on the build branch and the four concept branches, searched for keys, tokens, email addresses, and private files.
- **Vercel:** Git link, environment variable names, and deployment protection for both projects, read only.

**Not tested:** outside sites and forms, including where Servicios' forms send their answers; the Spanish WordPress pages; a real phone; WebKit with scripts off, because the test browser crashed; and `/wp-login.php` or `/.env` live, because probing them made the firewall block this Mac on Day 29. I checked those paths against the built files and routes instead.

## Findings

### Medium

#### S1. Quick Exit tells Google the visitor came from Servicios

- **Evidence:** the Quick Exit links have `rel="noreferrer"`, but [site.js](../public/js/site.js) cancels the click and calls `location.replace()`, which ignores `rel`. On the live victim support page, Chromium and WebKit both sent `Referer: https://servicios.elf.rolln.ai/` to Google. With scripts off, Chromium sent nothing. The build check looks only for the attribute, so it passes.
- **Also:** `Referrer-Policy: strict-origin-when-cross-origin` sends the site's address with every other outside link, including HIV testing and legal help sign-ups. The page path isn't sent.
- **Why it matters:** the address alone names an organization that helps victims of crime. Quick Exit should leave the least trace.
- **Fix:** set `Referrer-Policy: no-referrer` for the whole site in [redirects.mjs](../scripts/redirects.mjs). Nothing here needs a referrer. In `check-browser.mjs`, fail if the request to Google carries a `Referer`.

#### S2. A photo withdrawn for privacy is still public

- **Evidence:** one photo was withdrawn from the current files for privacy, but it can still be reached in our public repository. Some of our notes also say too much about it. The exact places went to the builder privately.
- **Why it matters:** the plan is to squash and delete the branches, but **that isn't enough**. GitHub keeps a pull request's original commits after the branch is gone, and this branch already has a pull request.
- **Fix:**
  1. Shorten every public note about it to "withdrawn for privacy."
  2. Rebuild the branch without the photo, and delete the four concept branches.
  3. Ask GitHub Support to remove the old pull request commits and cached copies. Haydn needs to approve this, since it rewrites pushed history.
  4. Check that the old commit addresses return 404.

#### S3. Two photos suggest a visitor's health history

- **Evidence:** the [Community Calendar](https://servicios.elf.rolln.ai/events/) opens with a close photo of two recognizable people, directly above recovery support groups. The photo's file name adds to that impression. [Healthcare Access](https://servicios.elf.rolln.ai/healthcare-access/) opens with a recognizable person getting a vaccine. The builder already left out an HIV testing photo for that same reason.
- **Why it matters:** the first page can read as "these people are in recovery." The crawl has no caption saying who they are or what they agreed to. Being on the old site isn't consent to this placement.
- **Fix:** use a staff, building, or supplies photo on both pages. Rename or remove the calendar photo everywhere, including the concepts. Bring either photo back only if Servicios confirms consent for that use.

### Low

#### S4. Back can still return to Servicios after Quick Exit

- **Evidence:** I opened the home page, All Services, and Victim Support, then used Quick Exit. Back opened All Services. With scripts off, Back opened Victim Support itself. Browser history keeps every page either way, and nothing on the page says so.
- **Fix:** add one short line near the button: "Quick Exit doesn't clear your browser history." If the visitor's safety calls for more, open a neutral page in a new tab and replace this one too, then test it on real phones. Correct the comment in `site.js`, which is true only of the current page.

#### S5. The build misses some changes that matter most here

- **Evidence:** each of these built and passed [check-output.mjs](../scripts/check-output.mjs):
  - a security policy open to any script, with the main `noindex` header removed
  - the crisis text number changed from 38255 to 38256
  - "call 9-1-1" changed to "call 9-1-2"
  - a wrong crisis number written without dots or dashes
  - a made-up email address in the page text
  - the wrong street number for HIV testing on Sexual Health, in the same build as a `hidden` attribute on the Quick Exit links
- **What it caught:** a changed crisis phone link and a changed main office address.
- **Fix:** compare the finished headers in `config.json` with a saved copy. Pin the crisis sentences, the text code, and the testing places and times. Match phone numbers in any format and email addresses in plain text. Refuse `hidden` on Quick Exit.

#### S6. The documented cutover build fails

- **Evidence:** with `SITE_URL=https://serviciosdelaraza.org`, `INDEXABLE=1`, and `WP_ORIGIN=https://wp.serviciosdelaraza.org`, the build stops because the new Spanish address isn't approved. `--approve` doesn't fix that. This is safe, but it would stop the move partway.
- **Settings are also read two ways.** With the same values in a `.env` file, the pages dropped their `noindex` tag and used the new WordPress address, while `redirects.mjs` still used the old one. The link check stopped that build too.
- **Fix:** build the approved Spanish and upload addresses from `WP_ORIGIN`. Either load `.env` in every script or say in [.env.example](../.env.example) that the values must be set in the shell. Test the full cutover build before handoff.

#### S7. The `tar` override is out of date

- **Evidence:** `pnpm audit` finds 2 advisories, 1 moderate and 1 low, both in `tar` 8.1.6. It is pinned in [pnpm-workspace.yaml](../pnpm-workspace.yaml) and comes in through `@astrojs/vercel`. It is a build tool and never reaches visitors.
- **Fix:** set the override to 8.2.1 or later, rebuild, and audit again.

#### S8. Leftover entries for photos we chose not to use

- **Evidence:** a photo script and our notes still carry details about photos left out for privacy. The exact lines went to the builder privately.
- **Fix:** delete the entries, and shorten the notes to "left out for privacy." Anything Servicios should know goes to them privately.

#### S9. The gallery has the same referrer leak

- **Evidence:** all four concepts have Quick Exit links. The Opus link has no `noreferrer` and uses the same script method. The Muse link has no protection at all. Muse also loads fonts from Google, which gives Google each visitor's IP address.
- **Fix:** set `Referrer-Policy: no-referrer` in [vercel.json](../gallery/vercel.json). Host Muse's fonts in the gallery, then remove both Google addresses from its security policy.

#### S10. Sensitive sign-ups and the privacy policy need Servicios' review

- **Evidence:** the site has no forms of its own. It links to Servicios' existing forms at Google, Microsoft, Zoom, and Findhelp, and some of those are for sensitive services. The [Privacy Policy](https://servicios.elf.rolln.ai/privacy-policy/) is copied faithfully, but it covers donors, not people seeking services. It also mentions a cookie and PayPal, and this site uses neither.
- **Fix:** beside each sensitive sign-up, name the outside service and offer the phone number. Ask Servicios who can read the answers, how long they are kept, and whether the policy should be updated. Don't rewrite their policy for them.

### Info

#### S11. Connecting the real domain too early would cause a loop

If `serviciosdelaraza.org` is connected before a cutover build is live, `/es/` and old uploads would redirect to themselves, and the real domain would send `noindex`. WordPress can also cause a loop if its own settings still use the old address. **Fix:** in `HANDOFF.md`, move and test WordPress first, deploy the cutover build second, and connect the domain last.

#### S12. Vercel's own redirects have no `noindex`

The HTTP to HTTPS redirect and the double-slash cleanup (`//page`) happen before our rules. They have no page content, and their destinations are `noindex`. **Fix:** none needed.

#### S13. Some links can change without us knowing

The bylaws use a `tr.ee` short link, and several forms use `forms.gle`. The check confirms the short address, not where it leads. **Fix:** use the full address where Servicios can provide it.

#### S14. Photo permission isn't recorded

The notes say most photos are by a professional photographer, but the footer credits only Servicios. Many show families and children, and 23 of the 46 aren't used on the site. **Fix:** ask Servicios about the photographer's terms and consent, and remove photos that aren't needed from the public repository.

## What passed

- **Headers:** every response our rules handled had the full set: HSTS, content policy, frame protection, referrer policy, permissions policy, and `nosniff`. Scripts may come only from this site, and forms and frames are blocked. `style-src 'unsafe-inline'` is needed for the built-in styles and is acceptable here.
- **Search:** `noindex` was on pages, 301, 308, 404, and 410 responses, scripts, and the sitemap, except as noted in S12. Both site hosts and the gallery send it. `robots.txt` returns 404, which lets crawlers in to see `noindex`.
- **Redirects:** double slashes, encoded slashes, backslashes, tabs, `@`, and `?u=` values never led to another site. Only `/es/` and old uploads go to WordPress, and `/concepts/` goes to our gallery. The builder's check passed all 310 old addresses with no chains. I didn't repeat it.
- **`WP_ORIGIN`:** look-alike domains, `http`, ports, paths, usernames, and same-site values were all refused.
- **Secrets:** no keys, tokens, `.env` files, or `.vercel` files in any commit on the five branches. Neither Vercel project has environment variables, and no token file was left on this Mac.
- **Private files:** no crawl text, photo originals, PDFs, or tax filings in any commit. Reports are links, not copies.
- **People:** apart from S2, I found no private person's name readable in the photos. The names on the truck mural belong to public figures. Staff, board, and honoree names come from Servicios' public pages. No image has EXIF, XMP, or IPTC data.
- **Visitor privacy:** no cookies, analytics, storage, or outside fonts on the main site. The hub's analytics script isn't here.
- **Deployments:** neither project is connected to Git. Every per-deployment address I tried asks for a Vercel sign-in. There are no source maps, notes, or server functions in the output.
- **Packages:** direct versions are exact, and the lockfile has integrity hashes.

## Checklist

- [x] **Auth:** not applicable. The site is static, with no accounts, sessions, or server code.
- [x] **CMS:** not applicable. Content is JSON and page files in the repository. WordPress stays with Servicios and wasn't tested.
- [ ] **Headers:** S1, S5, S9
- [ ] **Dependencies:** S7
- [x] **Secrets:** none found
- [x] **Forms and spam:** no forms on the site. S10 covers the outside ones.
- [x] **Admin exposure:** no admin, debug pages, directory listings, or draft addresses
- [ ] **Private information in the repository:** S2, S3, S8

## Remaining and deferred

For the builder to fill in after the fixes.

- **S2:** the old commits stay reachable through PR 95 and the four concept branches until Haydn approves closing and deleting them and asking GitHub Support to purge the PR's commits.
- **S11:** the cutover order in `HANDOFF.md` moves and tests WordPress first, deploys the cutover build second, and connects the domain last.
- **S12:** no change needed.
- **S13 and S14:** in suggested edits, for Servicios.
