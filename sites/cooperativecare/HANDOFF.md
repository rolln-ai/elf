# Pueblo Cooperative Care Center: handoff

A volunteer-built rebuild of https://cooperativecare.org/ for Elf Day 4 (Dec 4, 2026). The preview is at **https://cooperativecare.elf.rolln.ai/** and is noindexed. This is a first reviewable build: the design-review and security-review threads have not run yet.

## What changed

- One page with no menu becomes a site with a header and pages: Home, Get help, What we do, Give, Give food and goods, Volunteer, About, Stories (29), Contact and Privacy.
- The hours, address and phone sit in their own band under the header on the home page, and appear again on Get help, Contact and in the footer.
- Help and giving each keep one colour, both from PCCC's logo: navy is help and teal is giving. Get help and Give a gift appear in the header, the hero, the doors and the footer.
- A give card defaults to $50 monthly and finishes on PCCC's existing Colorado Gives page, with the confirmed Colorado Gives Day match line.
- PCCC's 2025 figures (53,975 services, 6,609 households and more) are shown large.
- PCCC's YouTube video, "NOW Client Testimonial", plays on Home and Get help, and loads only when clicked.
- 29 stories and the volunteer roles from the old Joomla site were recovered with their original text.
- All 163 old URLs redirect, each with one 301 to a specific page.
- The cookie modal and the UserWay overlay are gone. The site sets no cookies, runs no third-party scripts until a visitor plays the video, and passes axe with 0 serious issues.

## Run it

```sh
cd sites/cooperativecare
pnpm install
pnpm dev                 # http://localhost:4321
pnpm build               # static pages plus one small function (CMS sign-in)
```

## Edit content

Everything staff change lives in `src/content/`:

| File | What it holds |
| --- | --- |
| `settings/site.json` | Hours (the sign), the closure notice, address, phone, email |
| `settings/give.json` | Colorado Gives link, amounts, suggested amount, the match and Gives Day lines (each with an `until` date, after which it hides) |
| `settings/impact.json` | The yearly figures. Never round them |
| `settings/services.json` | The eight services, their photos and "what to bring" |
| `settings/volunteer.json` | Volunteer roles |
| `stories/*.md` | Stories, newest first by `date` |

Photos live in `src/assets/photos/`. Astro resizes them to WebP at build time.

The content editor is Decap CMS at `/admin/` (see "Own the CMS").

## Deploy

Vercel project **`elf-cooperativecare`** (team rolln, `prj_24LFWAcxEpWtNh43FyqZGCGHk8Cm`, Node 24.x), Git-disconnected. Deploy by hand from this folder:

```sh
vercel link --yes --project elf-cooperativecare --scope rolln   # once
vercel pull --yes --environment=production --scope rolln
vercel build --prod --scope rolln
vercel deploy --prebuilt --prod --scope rolln
```

- Env: `SITE_URL=https://cooperativecare.elf.rolln.ai`, a **Config** variable.
- Deployment Protection: preview deployments only.
- Domain: `cooperativecare.elf.rolln.ai`, a DNS-only CNAME `cooperativecare.elf` pointing to `5349b78f1e502576.vercel-dns-016.com` in Cloudflare (added Dec 4 by the manager).
- Never deploy this folder to any other project.

## Giving

Gifts finish on PCCC's existing Colorado Gives page, `https://www.coloradogives.org/donate/Pueblo-Cooperative-Care-Center`, unchanged. Colorado Gives does not accept the amount or frequency in the link, so the give card works as a chooser and the button repeats the choice. The Colorado Gives Day line ("Colorado Gives Day is Tuesday, December 8. New monthly gifts are matched up to $100.") appears in the give card at heading size, as the /give/ lede, and under the home hero buttons. When One time is selected, the card says "Choose monthly and your gift is matched up to $100." instead. All of these lines hide after Dec 8 (`give.json`, `givesDay.until`). The match was confirmed live on PCCC's Colorado Gives profile on Dec 4 ("$250K Match, New Recurring Donation Match, up to $100 per each donation"). The button says "Continue to Colorado Gives", and the summary line tells the visitor what to enter there.

## URLs

- The map is [docs/url-map.csv](docs/url-map.csv) (163 old paths: 2 kept, 161 with one 301). `node scripts/build-url-map.mjs` rebuilds it from `docs/old-urls.txt` and the stories' `oldPath`, and `node scripts/redirects.mjs` writes it into `vercel.json`.
- Check it with `node scripts/check-redirects.mjs https://cooperativecare.elf.rolln.ai`. Results are in [docs/redirect-check.md](docs/redirect-check.md).
- One path, `/get-help//get-help/258-guardian-angel-rescue-mission` (a malformed link the old site produced), is collapsed by Vercel's edge with a 308 before any project rule runs. It then takes one 301 to its story. The check reports it as a platform exception.
- After a cutover to cooperativecare.org, re-run the check against that domain.

## Own the CMS and auth

Decap CMS 3.18.0 is vendored in `public/admin/decap/`. GitHub OAuth is served by this site (`/api/auth/`, `/api/callback/`), the same code as Day 3. The demo's CMS points at the placeholder `YOUR-GITHUB-ORG/cooperativecare-site` and has no OAuth keys, so sign-in answers 503 and nobody can edit the Elf Day repo through it. To use it, PCCC:

1. creates a GitHub repo they own,
2. sets `CMS_REPO`, `CMS_BRANCH`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in their Vercel project.

Editors with write access can then publish. Drafts open a pull request.

## Domain and search (cutover)

- The footer GitHub link (`repoUrl` in `src/lib/demo-note.json`) points at `/tree/main/sites/cooperativecare`; it was switched from the branch path in the merge of main (Dec 4, 2026).
- Do not switch cooperativecare.org before PCCC agrees in writing, and not before Colorado Gives Day (Dec 8, 2026).
- At cutover, set `PUBLIC_INDEXABLE=true` and `SITE_URL=https://cooperativecare.org`. Then remove the two `X-Robots-Tag` header blocks for `*.vercel.app` and the demo host from `vercel.json`, set `repoUrl` in `src/lib/demo-note.json`, and redeploy. The demo note and noindex disappear when `PUBLIC_INDEXABLE=true`.

## v2 fix pass (Dec 4, 2026)

These changes follow the independent design review ([docs/design-review-independent.md](docs/design-review-independent.md)); what changed is listed in [docs/design-review.md](docs/design-review.md), under "v2 fix pass". Two notes for PCCC:

- **"We recommended that you explore available resources..."** on /get-help/ was kept as written in v2. v4 corrects it (see below).
- **EndTheHunger.org**, linked from the old Blueprint to End Hunger page, is now a parked domain: it redirects to a `/lander` page. It is left as plain text, not a link.

## v4 (Dec 4, 2026): both reviews and the CTA hierarchy

Every recommendation from the Neon and Fable reviews, and what happened to it, is in [docs/review-v4.md](docs/review-v4.md). The calls-to-action pattern is documented in [docs/cta-hierarchy.md](docs/cta-hierarchy.md) and implemented in `src/lib/cta.ts` and `src/components/CtaGroup.astro`.

### Edits to PCCC's own text (for PCCC to approve)

| Where | Was | Now |
| --- | --- | --- |
| /get-help/, other help | We recommended that you explore … out of pocket expenses. | We recommend that you explore … out-of-pocket expenses. |
| Voucher Program (all pages) | …Driver's License. Our staff can assist you… | …Driver's License, our staff can assist you… |
| /about/, history | CF&I, now known as EVRAZ Rocky Mountain Steel | CF&I (later EVRAZ Rocky Mountain Steel, and since 2025 Rocky Mountain Steel). Atlas Holdings bought EVRAZ North America on July 31, 2025 and formed Orion Steel ([Business Wire](https://www.businesswire.com/news/home/20250731856704/en/)). |
| /about/, history | the cities lifeblood | the city’s lifeblood |
| Story title | Girl's On the Run! | Girls on the Run! |
| /what-we-do/ h1 | We do something every day that brings people closer to a better tomorrow, we make a difference! | Eight ways we help people in Pueblo County. |
| /get-help/ h1 | If you are in need of food assistance we are here to help. (now the lede) | Food, clothing, showers and more, Monday to Thursday. |
| Colorado Gives Day match | New monthly gifts are matched up to $100. | Start a new monthly gift by then and your first month is matched up to $100 while matching funds last. Source: [coloradogives.org/p/match](https://www.coloradogives.org/p/match), checked Dec 4. |

### Not verified, so not published (PCCC to supply)

- **A donor wish list,** and what PCCC cannot accept. /give/goods/ asks donors to call first.
- **How and when to register for the Shower Program.** The site says only "Clients must register", which is what PCCC publishes.
- **Intake requirements** (for example ID or proof of Pueblo County residency) for food, clothing and vouchers. Nothing is shown until PCCC publishes them.
- **The USDA non-discrimination statement** is linked from PCCC's Google Drive. PCCC may want it on its own site.

### The Fable review's five decision items (built in v2 at the manager's direction; Haydn to confirm)

1. **Colorado Gives Day treatment.** Now: a dated line at heading size in the give card, the /give/ lede, and a line under the home hero buttons; all of them hide after Dec 8.
   - Options: (a) keep; (b) card only; (c) add a slim site-wide notice until Dec 8.
   - Recommendation: **(a)**. It is the strongest reason to give this week, it is now factually exact, and it removes itself after Dec 8.
2. **Stories index split.** Now: six photo cards, then a text list, under "Stories from 2018 and 2019", and out of the top nav.
   - Options: (a) keep; (b) show only the six photo stories and drop the archive list; (c) hide /stories/ until PCCC posts something new (keeping the redirect targets).
   - Recommendation: **(a)**. The archive keeps 29 legacy URLs meaningful, and the heading is honest about the dates.
3. **Dark impact section.** Now: navy with 53,975 at 152px.
   - Options: (a) keep navy; (b) warm paper with large ink figures (the art direction's original); (c) kraft.
   - Recommendation: **(a)**. It is the one dark block between light sections, so the figures carry, and it sits well on the warmer palette.
4. **Hero photo swap.** Not needed: the v3 crop keeps every face whole from 320 to 1440px.
   - Options: (a) keep PCCC's family photo, cropped; (b) swap to the volunteers in blue shirts; (c) wait for PCCC's original file.
   - Recommendation: **(a) now, then (c)**: replace it with the full-resolution original when PCCC sends it.
5. **Give button relabel.** Now: "Continue to Colorado Gives", because Colorado Gives can't receive the amount.
   - Options: (a) keep; (b) "Give $50 monthly" (promises a prefill that won't happen); (c) "Give on Colorado Gives".
   - Recommendation: **(a)**. It says what happens next, and the summary line carries the amount.

## Brand and motion (Dec 4, 2026): not on the live site yet

After Haydn's review of the merged site, branch `t3/day-04-ccc-directions` tried three other looks, then came back to PCCC's own brand and added motion. The write-up is [docs/directions/README.md](docs/directions/README.md). The v2 and v4 sections above describe the first navy and aqua build, so read their colour names as history.

- **Colours.** Navy `#155475` and teal `#2E95A6`, both measured from PCCC's logo file. Aqua `#02D3C9`, which the official site uses for one pair of rules, is used for rules and as the highlight on navy. `node scripts/brand-colours.mjs` repeats the measurement. The tokens are in `src/styles/tokens.css`.
- **Hours.** The hours, open-or-closed line, address and phone are a band of their own between the header and the hero. Haydn's rule: the hours are not about the photo, so they never sit on it, under it or in its frame.
- **Hero photo.** It stands alone on the navy hero with two aqua brackets outside its corners. All three children's faces are whole at every width, and `scripts/interactions.mjs` checks that at eight widths.
- **Impact.** One spacing rhythm, and the five service figures as a ledger, so no label wraps under a number.
- **Motion.** A hero entrance, scroll reveals, counting impact figures and hover and press feedback. It is off under reduced motion, absent on /get-help/ and /contact/, and never hides content if the script fails. The list is in the directions README. The CSS is the last section of `src/styles/global.css` and the script is the last part of `public/js/site.js`.
- **Share image.** `node scripts/og.mjs` rebuilds `public/og.jpg`.

For PCCC to approve: the line drawing of their mark in the impact band (it is their logo's cross and three Cs, redrawn in a thin white line), and the use of aqua on navy.

The branch is a draft pull request. Do not merge it or deploy it to production until Haydn says so.

## Before launch (PCCC to confirm)

1. Consent for the hero photo of children, and permission to use the other recovered photos.
2. The 2025 figures may be shown on the site.
3. Holiday closures, and whether the hours are still Monday to Thursday, 9am to 1pm.
4. `info@cooperativecare.org` is the right public email. The current site's "Email Us" has no link.
5. Which volunteer roles are still open, and whether to show current staff and board.
6. Whether to keep the "Website Proudly Donated by Pueblo Web Design" credit.
7. The original (larger) hero photo.
8. A contact form: the old WordPress form is not rebuilt. Contact uses phone and email. If PCCC wants a form, use a form service with spam protection.

## Security notes (builder, before the security review)

- CSP on every page: `script-src 'self'` plus one hash for the one-line inline `js` class script; `frame-src` youtube-nocookie only; `form-action` self and coloradogives.org; `frame-ancestors 'none'`. The admin route has its own CSP.
- HSTS, nosniff, `X-Frame-Options: DENY`, `Referrer-Policy: same-origin` and a Permissions-Policy are set. `X-Robots-Tag: noindex, nofollow` is set on both demo hosts.
- There are no forms that post anywhere, no cookies and no analytics.
- The OAuth endpoints answer 503 until configured.

## Maintenance

- Update `settings/impact.json` each year with PCCC's new figures.
- Change `give.json`'s `until` dates for each year's Colorado Gives Day.
- `pnpm install` respects the lockfile. Update dependencies with `pnpm up` and redeploy.

## Docs

- [docs/inventory.md](docs/inventory.md): every form, embed and link, and what each became
- [docs/url-map.csv](docs/url-map.csv) and [docs/redirect-check.md](docs/redirect-check.md)
- [docs/lighthouse.md](docs/lighthouse.md): Lighthouse, axe, interaction checks
- [docs/design-review.md](docs/design-review.md): builder self-review (the design-review thread is still to run)
- [docs/art-direction.md](docs/art-direction.md) and [docs/art-direction/](docs/art-direction/)
- `docs/captures/` and `docs/handoff/`: after captures and before/after images
- `usage.json`: token ledger
