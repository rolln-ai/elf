# Colorado Therapeutic Riding Center: handoff

A volunteer-built rebuild of https://ctrcinc.org/ for Elf Days, Day 24 (December 24, 2026). The preview is at **https://ctrc.elf.rolln.ai/** (also https://elf-ctrc.vercel.app/) and is noindexed. It is built to drop in: every major page, program, story, herd profile, and external form link from the old site has a home here, and every one of the 190 old URLs answers cleanly.

- **CTRC's public contact:** (303) 652-9131, Fax (720) 340-1872, 11968 Mineral Road, Longmont, CO 80504. Emails: `volunteer@ctrcinc.org`, `development@ctrcinc.org`.
- **Mental health partner:** All in Stride, LLC (Angelique Saunders, MA, LPC), (720) 583-3977, `allinstridecounseling@gmail.com`.
- **Donate destination:** CTRC's own NeonCRM donation form (`https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/donate`) and Paint the Pony form (`https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/paintthepony`), unchanged.
- **Hosting offer:** Haydn has offered to host this site for CTRC for a year, free, at no cost to them. If they accept, cutover happens on this Vercel project and only the domain moves.

## What changed

- **Design ("High Five"):** Built faithfully from GPT-6.3 Astra's High Five concept ([concepts/gpt/](concepts/gpt/README.md)). Five meadow-green strokes celebrate the high five between rider Dakota and her volunteer on the first screen, reappear over the raised hands in the giving section, and open into a five-horse curved herd portrait fan (Roarke, Trigger, Handsome, Saunder, and Dilly).
- **Type and accessibility:** Self-hosted Archivo Black for display headings (echoing the wide "Colorado" in CTRC's logo) and Atkinson Hyperlegible Next for body text (designed for low-vision readers, at 18 to 20 px). Every text and UI color pair passes WCAG 2.1 AA contrast (`scripts/contrast.mjs` fails the build otherwise), fixing the live site's low-contrast white-on-sky-blue buttons and lime-on-white headings.
- **People first:** Every page leads with CTRC's own photography of riders, volunteers, therapists, and horses. Donate (solid meadow-green pill) and Volunteer (outlined pill) stay visible in the header at every width without opening a menu.
- **All motion is CSS-only:** Scroll-driven animations (`animation-timeline: view()`) are gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`.
- **Zero cookies, analytics, or third-party scripts:** All fonts and images are self-hosted.

## Run it locally

```sh
cd sites/ctrc
pnpm install       # pnpm 10, Node 24
pnpm dev           # http://localhost:4321
pnpm og            # regenerate public/og.jpg (1200x630)
pnpm build         # redirects + contrast check + astro build + finalize-output + copy-check
pnpm check:browser # Playwright overflow, axe-core, keyboard menu, and date-hiding checks
```

## Edit content (Decap CMS)

Decap CMS configuration is prepared at `/admin/config.yml`, with hardened GitHub OAuth endpoints at `/api/auth` and `/api/callback`. On preview hosts (`elf.rolln.ai` and `*.vercel.app`), sign-in is blocked (`503`) and `/admin/` shows a static status page until CTRC enables editing on its own repository (see "Own the CMS and auth" below).

| File | What it controls |
| --- | --- |
| `src/content/site.json` | Organization name, address, phone, hours, emails, social profiles, and external NeonCRM/JotForm/Constant Contact URLs |
| `src/content/home.json` | Homepage hero headline, Dakota photo/story links, Ride with us, Sarah's volunteer quote, five-horse herd fan, and $55 gift block |
| `src/content/events.json` | Session schedule note and upcoming volunteer training dates (`until` dates hide automatically in Mountain Time once past) |
| `src/content/herd.json` | Active therapy horse roster, bios, and sponsors |
| `src/content/sanctuary.json` | GFAS-accredited Retired Horse Sanctuary intro, quote, and retired horses |
| `src/content/stories.json` | Featured rider and volunteer stories at their exact live URLs |
| `src/content/team.json` | Staff, Certified Instructors, and Therapists |

## Forms, embeds, and external links

| Live item | Page | Destination on rebuild | Preview behavior |
| --- | --- | --- | --- |
| Donate / Paint the Pony | Header, `/becomeasupporter/`, `/2026-paint-the-pony/`, `/horsehero/` | NeonCRM (`coloradotherapeuticridingcenter.app.neoncrm.com/forms/donate` and `/paintthepony`) | Live link out |
| Volunteer Application | `/become-a-volunteer/`, `/volunteeropportunities/` | NeonCRM (`.../forms/createaccount`) | Live link out |
| Volunteer Portal | Header drawer, `/become-a-volunteer/`, `/session-schedule/` | NeonCRM (`.../login`) | Live link out |
| Background Screening | `/become-a-volunteer/`, `/volunteer-faqs/` | Sterling Volunteers (`app.sterlingvolunteers.com/en`) | Live link out |
| Participant Application | `/rider/`, `/therapeuticriding/`, `/hippotherapy/` | JotForm (`form.jotform.com/202873944303961`) | Live link out |
| Instructor Training Application | `/instructortraining/` | JotForm (`form.jotform.com/223186601343046`) | Live link out |
| Planned Giving Questionnaire | `/legacy-giving/` | NeonCRM (`.../forms/planning-giving-questionnaire`) | Live link out |
| Newsletter Signup | Footer, `/contact/` | Constant Contact (`visitor.r20.constantcontact.com/...`) | Live link out (no form posts from preview) |
| Contact Form | `/contact/` | Phone, department emails, and link to `ctrcinc.org/contact/` on preview | Preview-safe notice (no form submits from demo) |
| King Soopers / Goodshop / iGive | `/becomeasupporter/` | Official partner pages (King Soopers account code `HM411`) | Live links out |

## Deploy

The Vercel project is `elf-ctrc` (team `rolln`), Git-disconnected and deployed by hand:

```sh
cd sites/ctrc
vercel link --yes --project elf-ctrc --scope rolln
vercel pull --yes --environment production --scope rolln
pnpm build
vercel deploy --prebuilt --prod --scope rolln
```

- **Custom domain:** `ctrc.elf.rolln.ai`, DNS-only CNAME in Cloudflare to `5960d97ead39b5e7.vercel-dns-016.com`.
- **Concept gallery archive:** separate Vercel project `elf-ctrc-concepts` (`https://elf-ctrc-concepts.vercel.app/`), deployed from `sites/ctrc/gallery/`.
- **Headers:** `scripts/finalize-output.mjs` places `X-Robots-Tag: noindex, nofollow` (when `INDEXABLE !== '1'`), HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and strict `Content-Security-Policy` ahead of every redirect and page route.

## URLs and redirects

- [docs/url-map.csv](docs/url-map.csv): every old URL from `ctrcinc.org` classified as `kept` (200), single-hop `301` to its exact matching page, or `410` Gone with a reason (retired past fundraisers, archived posts, old uploaded PDF flyers, and empty WordPress pages).
- [docs/redirect-check.md](docs/redirect-check.md): live check proving 0 404s, 0 redirect chains, and 100% noindex coverage.
- Re-run after cutover: `node scripts/check-redirects.mjs https://ctrcinc.org`.

## Own the CMS and auth

1. Copy `sites/ctrc/` into CTRC's own dedicated GitHub repository (the OAuth endpoints refuse `rolln-ai/elf` and refuse preview hosts).
2. Create a GitHub OAuth App (or fine-grained GitHub App scoped solely to CTRC's site repo) with callback URL `https://ctrcinc.org/api/callback`. Note that `/api/auth` defaults to the narrower `public_repo` scope (set `CMS_OAUTH_SCOPE=repo` only if CTRC's repo is private), and `/api/callback` verifies the signed-in account has write (`push`) permission on `CMS_REPO` before releasing a token.
3. Set `SITE_URL=https://ctrcinc.org`, `CMS_REPO`, `CMS_BRANCH`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET` in Vercel (see `.env.example`).
4. Replace `public/admin/index.html` with a pinned, self-hosted or SRI-verified Decap CMS bundle and add a scoped `/admin/` CSP rule allowing Decap's script and `connect-src https://api.github.com`.
5. Note on `stories.json`: because `stories.json` is a JSON array, edit it directly in GitHub or convert stories to a Markdown folder collection before enabling in-browser story editing.

## Cutover to ctrcinc.org

1. Confirm all `ctrcinc.org` subdomains support HTTPS (this site sends HSTS with `includeSubDomains`).
2. Deploy CTRC's live site in its own dedicated Vercel project (or remove `ctrc.elf.rolln.ai` and disable `*.vercel.app` indexing). As a defense-in-depth safeguard, `scripts/redirects.mjs` always emits a host-scoped `X-Robots-Tag: noindex, nofollow` header for `*.elf.rolln.ai` and `*.vercel.app` even when `INDEXABLE=1`, and refuses `INDEXABLE=1` unless `SITE_URL` is `https://ctrcinc.org`.
3. Attach `ctrcinc.org` and `www.ctrcinc.org` in Vercel, set `SITE_URL=https://ctrcinc.org` and `INDEXABLE=1` in Vercel production environment variables, and redeploy (`pnpm build && vercel deploy --prebuilt --prod`). That removes `<meta name="robots" content="noindex, nofollow">` on `ctrcinc.org`, switches `robots.txt` to allow crawling with the sitemap URL, and removes the preview footer note and preview-only links on `/contact/` and `/careers/`.
4. Re-run `node scripts/check-redirects.mjs https://ctrcinc.org` and submit `https://ctrcinc.org/sitemap-index.xml` in Google Search Console.

## Suggested edits for CTRC

CTRC's own wording was preserved where quoted; staff may want to reconcile these items from the live site:

- **Southeast vs. southwest Longmont:** `/about/` says "southeast Longmont" while `/contact/` says "southwest Longmont" (11968 Mineral Road is in southwest Longmont). This rebuild uses the street address consistently.
- **Mission punctuation:** The homepage mission reads "physical, psychological and social well being through equine assisted activities" while `/about/` adds an extra comma after "and". Consider adding the Oxford comma after "psychological" and hyphenating "well-being" and "equine-assisted."
- **Homepage typo:** The live homepage "Ride With Us" box says "We invite you grab life by the reins and Donate for Roses."
- **Broken meta descriptions on live site:** `/becomeasupporter/` currently outputs raw Avada shortcode (`[/fusion_text]...`) and `/rider/` outputs raw image URLs as its SEO meta description; both are fixed here.
- **COVID-19 mask note on Volunteer FAQs:** The live `/volunteer-faqs/` still carries a COVID-19 indoor mask requirement; confirm whether it is still current.
- **Horse Hero heading typo:** The live `/horsehero/` spells Platinum as "PLATNIUM"; fixed in this rebuild.
