# Pueblo Cooperative Care Center: handoff

A volunteer-built rebuild of https://cooperativecare.org/ for Elf Day 4 (Dec 4, 2026). The preview is at **https://cooperativecare.elf.rolln.ai/** and is noindexed. This is a first reviewable build: the design-review and security-review threads have not run yet.

## What changed

- One page with no menu becomes a site with a header and pages: Home, Get help, What we do, Give, Give food and goods, Volunteer, About, Stories (29), Contact and Privacy.
- The hours, address and phone sit on the hero photo as a sign, and appear again on Get help, Contact and in the footer.
- Navy means help and aqua means giving. Get help and Give a gift appear in the header, the hero, the doors and the footer.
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

- Do not switch cooperativecare.org before PCCC agrees in writing, and not before Colorado Gives Day (Dec 8, 2026).
- At cutover, set `PUBLIC_INDEXABLE=true` and `SITE_URL=https://cooperativecare.org`. Then remove the two `X-Robots-Tag` header blocks for `*.vercel.app` and the demo host from `vercel.json`, set `repoUrl` in `src/lib/demo-note.json`, and redeploy. The demo note and noindex disappear when `PUBLIC_INDEXABLE=true`.

## v2 fix pass (Dec 4, 2026)

These changes follow the independent design review ([docs/design-review-independent.md](docs/design-review-independent.md)); what changed is listed in [docs/design-review.md](docs/design-review.md), under "v2 fix pass". Two notes for PCCC:

- **"We recommended that you explore available resources..."** on /get-help/ is PCCC's own sentence. The typo ("recommended" for "recommend") is kept as written. PCCC should fix it.
- **EndTheHunger.org**, linked from the old Blueprint to End Hunger page, is now a parked domain: it redirects to a `/lander` page. It is left as plain text, not a link.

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
