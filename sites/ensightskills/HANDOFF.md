# Ensight Skills Center: handoff

A volunteer-built rebuild of https://ensightskills.org/ for Elf Days, Day 5 (Dec 5, 2026). The preview is at **https://ensightskills.elf.rolln.ai/** and is noindexed. This is a first reviewable build. The design-review and security-review threads have not run yet.

- **Ensight's public contact:** info@ensightskills.org, 970-407-9999 (Fort Collins).
- **Donate destination:** https://www.paypal.com/donate/?campaign_id=NGMQ2HTWGHUMA (unchanged; see [Giving](#giving)).
- **Draft PR:** https://github.com/rolln-ai/elf/pull/29. Not for merge.

## What changed

- **Design.** "Reading Window" (concept A in [docs/art-direction/concepts/](docs/art-direction/concepts/README.md)) uses the logo's own black, yellow, and white with Atkinson Hyperlegible Next, a typeface the Braille Institute designed for low vision readers.
  - Photos sit in a thick black frame, like a typoscope reading aid.
  - A yellow underline marks the key phrase, like a reading guide.
  - Body text is 20px. See [docs/art-direction.md](docs/art-direction.md).
- **People first.** The home page leads with Ensight's own 2026 staff photo and the headline "Helping people with low vision live independently." Haydn chose it on Dec 5, replacing "Ensight Skills Center can help." and, briefly, "Living with vision loss? We'll help you stay independent." Get services, Volunteer, and Donate sit right under the lede. Volunteer is in both the header and the hero at every width. On phones, the header's second row is Volunteer and Donate, and Get services leads the hero. See [docs/captures/](docs/captures/) for live first-view captures at 390, 960, and 1440.
- **Programs.** Six whole-card links on one grid, each going to its section on the programs page or to the Curtis Strong Center.
- **Video.** Ensight's own video is large on the home page and loads YouTube (privacy-enhanced) only when someone presses Play.
- **Impact.** Ensight's published figures from its 25th-anniversary post are shown large: 6,944 client interactions, 4,989 phone contacts, 415 service appointments, 402 support group and activity participants, 351 home visits, and 302 volunteer hours.
- **Giving.** Ensight's own gift ladder from its Nov 23 appeal ($25, $50, $100, and $250, with what each does). Every row goes to Ensight's existing PayPal giving campaign, unchanged.
  - The Colorado Gives Day line appears because Ensight's own appeal uses it. It is an inline line, never a modal, and it hides on Dec 9.
  - The $25 for 25 Years campaign has its own callout.
- **Offices.** The address signs: "1101" for Fort Collins (Ensight's street number, set in yellow), plus Greeley and Denver. Each sign shows its days, hours, phone, map link, and whether it is open today (Denver time, worked out in the browser).
- **New Get services page.** It is assembled only from Ensight's own words on How to Refer, About, Donate, and Education: three steps, who is served, costs and insurance, and where.
- **All of Ensight's content is kept.** That covers all 129 blog posts and 29 pages at their old addresses, every category, tag, author, and date archive with WordPress-style `/page/N/` pages, and every file under `/wp-content/uploads/` at its old path. Images were recompressed, from 103 MB to 45 MB.
- **URLs.** 1,184 old URLs are checked: 701 kept, 407 with one 301, and 76 answering 410. There are 0 failures, 0 404s, and 0 chains. See [URLs](#urls).
- **Dropped:**
  - the WP Accessibility contrast toggle (the site is high contrast by default)
  - GTranslate
  - Google Tag Manager and MonsterInsights analytics
  - comments
  - site search (see open questions)

  The site sets no cookies and runs no third-party script until a visitor plays a video or opens the Donate page's PayPal frame.

## Run it

```sh
cd sites/ensightskills
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # content-check, thumbs, astro build, img-size, then copy-check (see below)
```

`pnpm build` runs, in order:

1. `scripts/content-check.mjs`: fails the build if CMS content has `<script>`, `<iframe>`, `on…=` attributes, or `javascript:` links, or if `public/media/uploads/` holds anything other than real images and PDFs (security review M-1).
2. `scripts/thumbs.mjs`: writes 360×240 thumbnails of each post's first picture to `public/thumbs/` (gitignored) for the blog lists.
3. `astro build`.
4. `scripts/img-size.mjs`: adds image sizes.
5. `scripts/copy-check.mjs`: the house style check.

## Edit content

| File | What it holds |
| --- | --- |
| `src/content/settings/site.json` | Name, mission, phone, fax, email, tax id, newsletter and referral links, social links, and the three offices (the signs) |
| `src/content/settings/give.json` | PayPal campaign link, the gift ladder, the year-end line (with `until`), and the $25 for 25 Years callout |
| `src/content/settings/impact.json` | The published figures. Never round them |
| `src/content/settings/programs.json` | The six programs, their photos, and their text |
| `src/content/settings/testimonials.json` | Client quotes |
| `src/content/settings/volunteer.json` | Volunteer roles |
| `src/content/posts/*.md` | Blog posts. `oldPath` is the address |
| `src/content/pages/*.md` | Ensight's other pages. `path` is the address |

The designed pages are `src/pages/index.astro`, `get-services.astro`, `comprehensive-vision-rehabilitation-program-and-services.astro`, `volunteer-opportunities-with-ensight.astro`, `donate/index.astro`, `about/index.astro`, `about/our-staff.astro`, and `contact-us.astro`. Their Markdown copies in `src/content/pages/` are kept for reference and are not rendered (`designedPaths` in `src/lib/site.ts`).

The content editor is Decap CMS at `/admin/` (see "Own the CMS").

## Deploy

Vercel project **`elf-ensightskills`** (team rolln, `prj_ofTF99afEpW3fjW8oWhbuNODJ7gG`, Node 24.x), Git-disconnected. Deploy by hand from this folder:

```sh
vercel link --yes --project elf-ensightskills --scope rolln   # once
vercel pull --yes --environment production --scope rolln
vercel build --prod --scope rolln
vercel deploy --prebuilt --prod --scope rolln
```

- Run `vercel build`. A plain `pnpm build` also writes `.vercel/output`, but without `vercel.json`'s redirects and headers.
- `SITE_URL` defaults to `https://ensightskills.elf.rolln.ai` in `astro.config.mjs`. No env vars are needed for the demo.
- Deployment Protection: all deployments except custom domains (Vercel default).
- Domain: `ensightskills.elf.rolln.ai`, a DNS-only CNAME to `9bcf8f50b67caab5.vercel-dns-016.com` in Cloudflare (added Dec 5 by the manager).
- Never deploy this folder to any other project.

## Giving

The destinations are unchanged from ensightskills.org (`src/content/settings/give.json`):

- **Every Donate link** (the Give on PayPal button and the ladder rows) goes to `https://www.paypal.com/donate/?campaign_id=NGMQ2HTWGHUMA`, the same link as the live site's buttons.
- **The Donate page** embeds the campaign card, `https://www.paypal.com/giving/campaigns?campaign_id=NGMQ2HTWGHUMA`, in the same 382×550 frame the live site uses.
- PayPal does not take an amount in the link, so the ladder explains that the amount is entered on PayPal.
- The campaign card's data shows no monthly option (`recurring_selection: 0`), so the site offers no monthly toggle. PayPal's `/donate/` page refused our automated check, so whether it offers monthly giving is unverified. As Ensight's own appeal says, recurring and tribute gifts go through the team: 970-407-9999 or info@ensightskills.org.

## URLs

- **The map.** [docs/url-map.csv](docs/url-map.csv) lists all 1,184 old paths, with the status on the live site on Dec 5 and the new status.
  - Old paths came from the WordPress sitemaps, the links inside pages, and the Wayback Machine (including the pre-2010 FrontPage site). See [docs/inventory.md](docs/inventory.md).
  - Also included: standard WordPress URLs (`/hello-world/`, `/wp-login.php`, `/wp-admin/`, `/xmlrpc.php`, `/wp-json/`, `/feed/`, `/?s=`) and the `?p=` shortlink of all 158 crawled pages ([docs/shortlinks.json](docs/shortlinks.json)).
  - Rebuild the map with `node scripts/build-url-map.mjs` after `pnpm build`.
  - `node scripts/redirects.mjs` writes the map into `vercel.json`.
- **Check.** Run `node scripts/check-redirects.mjs https://ensightskills.elf.rolln.ai`. Results are in [docs/redirect-check.md](docs/redirect-check.md): 1,827 requests (each path, plus its other trailing-slash form), 0 failures, 0 404s, and 0 chains.
  - Four 301s land on the home page. Each is an old home page (`/home/`, `/index.htm`, `/toc.htm`, and the bare `/`).
- **Kept:** every post, page, and archive, plus all live uploads at their old paths.
- **301s:**
  - Old date permalinks (`/2017/07/14/slug/`) go to the post.
  - Old redirects go to the same destination in one hop (`/about-ensight-skills/our-staff/` → `/about/our-staff/`).
  - Attachment pages go to the file, or to the page the photo belonged to.
  - The pre-2010 site's pages (`/services.htm`, `/staff.htm`) go to their topic.
  - Removed posts go to the closest topic: a category, tag, or post.
  - `/new/the-curtis-strong-center/`, a 404 that the live home page still links to, goes to the Curtis Strong Center page.
  - `/assistive-technology/`, an empty page on the live site, goes to the Assistive Technology section.
  - `/?p=123` shortlinks go to their page. `/hello-world/` (WordPress's sample post), `/feed/`, and searches (`/?s=`) go to the blog. `/index.php` goes to the home page.
- **410s:**
  - Images and PDFs that were already missing on the live site (43, plus thumbnails)
  - The analytics plugin's `/wpa-stats-type/*` pages
  - WordPress's own paths: `/wp-login.php`, `/wp-admin/`, `/xmlrpc.php`, and `/wp-json/`. This site is not WordPress, and its editor is `/admin/`.
  - Plugin script URLs (`/index.php?wpsc_user_dynamic_js=...`), `ads.txt`, and two stray WordPress ids

  These answer 410 in place, from small server routes in `src/pages/` (`src/lib/gone.ts` holds the list). A missing upload that is not in the map still answers 404. Two cases take one 301 to `/api/gone/`, which answers 410:
  - the query forms of `/` (`/?sccss=1`, an old custom-CSS URL), because `/` is a static file;
  - `/_derived/nortbots.htm`, because Astro skips folders that start with `_`.

  A `vercel.json` rewrite cannot do this: it hands the function the original path, and Astro answers 404.
- After a cutover to ensightskills.org, re-run the check against that domain.

## Own the CMS and auth

Decap CMS 3.18.0 is vendored in `public/admin/decap/`. GitHub OAuth is served by this site (`/api/auth/`, `/api/callback/`), the same code as Days 3 and 4.

The demo's CMS points at the placeholder `YOUR-GITHUB-ORG/ensightskills-site` and has no OAuth keys. Sign-in answers 503, so nobody can edit the Elf Days repo through it. To use it, Ensight:

1. creates a GitHub repo it owns, holding this folder;
2. creates a GitHub OAuth app with the callback `https://<their domain>/api/callback/`;
3. sets `CMS_REPO`, `CMS_BRANCH`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET` in its Vercel project.

Editors with write access can then publish. Drafts open a pull request (editorial workflow). The CMS edits the settings files, posts, and pages. New uploads go to `public/media/uploads/`. That folder (and `/wp-content/uploads/`) is served with a sandboxed CSP, except PDFs, and the build rejects anything there other than images and PDFs.

From the security review:

- **Scope (L-2).** Decap's GitHub sign-in asks for `public_repo`, which reaches every public repository an editor can write to. Editors should use GitHub accounts that write only to the content repository, or Ensight can move to Decap's Git Gateway or a GitHub App later.
- **First sign-in (L-4).** After setting the keys, do one real sign-in from `/admin/` and note the date here. The popup passes through github.com, and every page sends `Cross-Origin-Opener-Policy: same-origin-allow-popups`; if the popup ever loses its opener, sign-in fails closed (no token leaks) and editors cannot sign in.

## Domain and search (cutover)

- Every demo host sends `X-Robots-Tag: noindex, nofollow` (`*.vercel.app` and `ensightskills.elf.rolln.ai`, set in `vercel.json`). Every page also carries `<meta name="robots" content="noindex, nofollow">`.
- At cutover:
  1. set `PUBLIC_INDEXABLE=true` and `SITE_URL=https://ensightskills.org`;
  2. remove the demo host's `X-Robots-Tag` rule;
  3. update `public/robots.txt`'s sitemap line;
  4. remove the preview banner (`src/components/DemoNote.astro`);
  5. check HSTS first (security review L-3). `vercel.json` sends `Strict-Transport-Security: max-age=63072000; includeSubDomains`. On `ensightskills.org` that forces HTTPS on every Ensight subdomain for two years. Confirm every `*.ensightskills.org` host serves HTTPS, or launch with `max-age=300` and raise it after a week.
- The sitemap is `/sitemap-index.xml`. It leaves out the admin, the API, and `/page/N/` archive pages. `/sitemap.xml` and the old `/wp-sitemap*.xml` files take one 301 to it. `/llms.txt` summarizes the site for AI answer engines.
- Schema: NGO (with the three offices, phone, email, logo, and social profiles), WebSite on Home, and BlogPosting on posts.

## Fixes made to Ensight's own content

These are link and markup fixes. No words were changed.

- **How to Refer** (`/doctors-refer-patients-to-ensight/`): the email link pointed to `info@abvisc.org` and the fax links to a South Carolina number (843-577-4312), while the text showed `info@ensightskills.org` and 970-207-9844. The links now match the text.
- **Low Vision Rehabilitation** (`/low-vision-rehabilitation/`): the Northern Colorado and Weld County "Call" buttons both dialed the Denver number. They now dial 970-407-9999 and 970-353-9417, as their labels say.
- **Accessibility statement:** the `lynda@` email link repeated the address three times. It now works.
- **Headings:** five pages and posts had a second `<h1>` inside the body. Those are now `<h2>`.
- **Duplicate photos:** 14 old posts showed their lead photo twice (the featured image and a small copy in the text). The small copy is removed.
- **Broken images:** 43 images were already missing on the live site. They are left out of the pages.

## Suggested edits for Ensight

Ensight's own text is kept word for word. These are suggestions for Ensight to approve.

### Em dashes and serial commas in Ensight's text

The house style for this rebuild is no em dashes, plus serial ("Oxford") commas. The designed pages follow it, and `scripts/copy-check.mjs` checks them. Ensight's migrated posts and pages are marked `data-verbatim` and skipped. These are the places where their text has an em dash:

- **"Celebrating 25 years of impact: Join our $25 for 25 Years campaign" (Jul 15, 2026):**
  - "we’re launching our **$25 for 25 Years** campaign — and inviting our community…"
  - "foster independence — ensuring that individuals…"
  - "It’s not the same as blindness—people with low vision…"
- **Low Vision Rehabilitation:** "living independently—even when medical treatment…" and "accessible technology—with training to use what fits."
- **What is Low Vision:** "loses part of their vision—most often due to an eye disease or trauma."
- **Patients and families:** "our team of volunteers—many of whom have vision loss—facilitate activities…"
- **Types of eye diseases:** "Macular degeneration—also known as…" and "Diabetic retinopathy—also known as diabetic eye disease—is…"
- **Financials:** "Form 990—Return of Organization Exempt from Income Tax—provides…"
- **Blog posts:** 34 posts contain at least one em dash. `grep -l "—" src/content/posts/*.md` lists them. They were found by pattern and not reviewed one by one.
- **Serial commas (examples):** "name, address, phone number, email and birthday" (How to Refer, VisionRefer paragraph) and "patient’s name, date of birth and best contact phone number" (How to Refer). There are more in older posts.

Two sentences on designed pages trip the serial-comma check but contain no list. They are listed in [docs/ensight-verbatim.txt](docs/ensight-verbatim.txt): "To stay connected and up-to-date…" and "Every gift, big or small, makes a lasting difference."

### Other wording

- "On reading with a video magnifier **also know as** a CCTV": the quote's context line on Home is kept as written. Suggest "also known as".
- Some pages still call Denny Moyer the CEO: About and Volunteer (both are Markdown copies, replaced here by designed pages), Patients and families, Support and Education ("Our CEO Denny Moyer"), "Creating inclusive communities in Northern Colorado", and two posts whose titles name her as CEO. The staff page lists Melody Bettenhausen as CEO/President and Denny Moyer as Founder/Strategic Advisor.
  - The designed pages use the staff page's titles.
  - The Sterling Lions Club photo's own caption ("with CEO Denny and COO Melody") is kept as its alt text, because it describes the photo when it was taken.
- **Accessibility statement:** it gives `1 866 375 5693`, `lynda@ensightskills.org`, and "1740 South College Ave." as contacts. Elsewhere, Ensight lists 970-407-9999, info@ensightskills.org, and 1101 Oakridge Drive. Please confirm which is current.
- **How to Refer:** "directly at970-407-9999or" is missing spaces in the source. "HIPPA" should be "HIPAA".

## Open questions (for Ensight)

1. **Site search.** WordPress search is not rebuilt. The blog has categories, tags, and dates. Is search needed? A static index such as Pagefind would add one small script.
2. **GTranslate.** It was dropped because browsers translate pages on request. Is the Spanish audience large enough to justify human-translated key pages instead?
3. **curtisstrongcenter.org** answered 403 to our crawler. Is it current, or should the Curtis Strong Center page be the main address?
4. **Monthly giving.** The PayPal campaign has no recurring option, but Ensight's donate page lists "Monthly giving". Turning on recurring gifts in PayPal (or using another processor Ensight chooses) would let the ladder offer it.
5. **The CEO title** on older pages (see above).
6. **Two images** whose attachment pages still redirect on the live site could not be fetched (the live site began answering 403 to the crawler partway through). `Todd-and-Margret.jpg` was recovered from the Wayback Machine. `Painting-class.jpg` was not, so `/painting-class/` takes one 301 to Support and Education, which lists the adaptive painting classes.

## Security

The independent security review ([docs/security-review.md](docs/security-review.md)) found nothing critical or high. Fixed on this branch: M-1 (upload CSP and the content check), M-2 (JSON-LD and the OAuth callback escape `<`), L-1 (410 and 404 pages send `noindex, nofollow` and a CSP, and `/api/gone/` gets one too), I-2 (malformed encodings answer 404), and I-4 (`browsing-topics` replaces `interest-cohort`). L-2, L-3, and L-4 are cutover steps (above).

## Token ledger

[usage.json](usage.json) is written by `elf-usage.py` at the repo root. It covers all four threads, with model names from each session's own metadata:

| Role | Model | Thread | USD (API list rates) |
| --- | --- | --- | ---: |
| Builder | Claude Opus 5.5 | `mcp:launch:bdc7f9d084c0a138f21575dfbd7609c68a156061d9b8924039741a3397852b4d` | $32.51 |
| Design review | Claude Fable 5.2 | `mcp:launch:b35ac70f5811ec816dc79289f8799c1a7d899c2e87a1a6c9ac7f2cd13ca3b457` | $4.94 |
| Security review | Claude Opus 5.5 | `mcp:launch:d2a12a69009f6d308be3b8add92c5a2d8eed6b86cfe87222d489229f8d3e4572` | $2.94 |
| Hub work for this day (merge, two headline changes, and hub publish) | Claude Opus 5.5 | `mcp:launch:46ccbf584876c58db06e79dabd92b3f62efa6a5f3bdaa8dc73e5797decd68d2e` | $6.79 |

Total: 123.0M tokens, $47.19, measured Dec 5 at 3:32 PM MT, after the second headline change. The hub thread's last few steps (this hub PR, its deploy, and the checks) come after this run. To re-run it from `sites/ensightskills`:

```sh
python3 ../../elf-usage.py --slug ensightskills --title "Ensight Skills Center" \
  --thread-id builder=mcp:launch:bdc7f9d084c0a138f21575dfbd7609c68a156061d9b8924039741a3397852b4d \
  --thread-id design-review=mcp:launch:b35ac70f5811ec816dc79289f8799c1a7d899c2e87a1a6c9ac7f2cd13ca3b457 \
  --thread-id security-review=mcp:launch:d2a12a69009f6d308be3b8add92c5a2d8eed6b86cfe87222d489229f8d3e4572 \
  --thread-id hub=mcp:launch:46ccbf584876c58db06e79dabd92b3f62efa6a5f3bdaa8dc73e5797decd68d2e \
  --out usage.json
```

## Docs

- [docs/inventory.md](docs/inventory.md): the full content, URL, form, embed, and document inventory of the live site
- [docs/art-direction.md](docs/art-direction.md), [docs/art-direction/concepts/](docs/art-direction/concepts/README.md), [docs/art-direction/references.md](docs/art-direction/references.md), and [docs/style-board-entry.md](docs/style-board-entry.md)
- [docs/design-review-independent.md](docs/design-review-independent.md): the independent design review (Claude Fable 5.2), with captures in [docs/captures/independent-review/](docs/captures/independent-review/)
- [docs/design-review.md](docs/design-review.md): the builder's first-pass design review, and the fixes made for the independent review
- [docs/security-review.md](docs/security-review.md): the independent security review, and the builder's fixes at the end
- [docs/captures/](docs/captures/): live first-view captures at 390×844, 960×800, and 1440×900, retaken Dec 5 after the headline change
- [docs/url-map.csv](docs/url-map.csv), [docs/old-urls.txt](docs/old-urls.txt), and [docs/redirect-check.md](docs/redirect-check.md)
- [usage.json](usage.json): the token ledger for this build
