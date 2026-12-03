# Handoff: Westside CARES website

A volunteer-built rebuild of https://www.westsidecares.org/ for Elf Day (day 2, December 2, 2026). It is a **private, noindexed preview**: nothing here touches westsidecares.org, its domain, or its donation flow, and nothing should change before Colorado Gives Day (December 8, 2026).

Status: preview on branch `t3/day-02-westsidecares` (draft PR, not merged), deployed to the Vercel project `elf-westsidecares` at https://westsidecares.elf.rolln.ai/.

The current deployment is `dpl_145FtX8kZonXQxoVXLhA1SK6rLiy` (`elf-westsidecares-6uhc2z6hf-rolln.vercel.app`), Dec 2, 2026, about 6:25 PM, from commit `08fc801`. It is the static home page:

- the mountain band as before the climb, with no scroll animation;
- the spacing and Neighbors work kept;
- Haydn's 6:15 PM edits:
  - the hero headline "Providing Care and Compassion" and subheadline "To our neighbors in need";
  - the footer history block;
  - the Get Help title in green and the Give Help title in crimson;
  - "Donate now" for every giving button;
  - all hero portraits one height;
  - the Get Help and Give Help cards (and their buttons) equal height at every width.

Live checks after that deploy:
- Redirects: 1,070 paths, 2,702 requests, 0 failed, 0 chains, 0 platform 308s; the 1,073 alias requests each answered one 301.
- `X-Robots-Tag: noindex, nofollow` and the robots meta tag are both present.
- Security headers are unchanged.
- Lighthouse mobile 99, 100, 100; desktop 100 ×3.
- axe: 0 violations at 1440, 1024, 390 and 320.

The previous deployment was `dpl_AhQ4UPvU9ReF4eVwTMaaswRWaKmx` (commit `ac158fb`).

Design, security and spacing reviews have passed.

## What every old item becomes

Source: the inventory in [`docs/inventory.md`](docs/inventory.md), crawled Dec 2, 2026. Nothing on the old site is dropped without a line here.

### Pages

Every one of the 22 WordPress pages keeps its path, so links in flyers, newsletters and partner sites keep working.

| Old page | On the rebuild |
| --- | --- |
| `/` Home (logo over building photo, Get Help / Give Help buttons, 21-portrait carousel) | `/` rebuilt per the art direction: “We are glad you’re here.” (their phrase), Get Help and Give Help doors, five of their neighbor portraits along the fence, the live open status with the week and the morning rail, the six services, Neighbors (mission, vision, values, Kristy’s remark, more portraits), Give Help, and the member faith communities. Nothing auto-rotates. Two portraits (13 and 19) are left out, per the art direction, until Westside CARES says otherwise. |
| `/get-help/` and its six service pages | Kept at the same paths. The repeated "Service Area / Service Hours / Closures / Flyer" accordion becomes one shared, always-visible block. Pantry schedule, health team, SNAP, hot meal, rent and utility rules, clothing/mail services, seasonal programs and the referral directory are CMS content. |
| `/give-help/` | Kept. Links to Volunteer, Donate, In-kind needs, About, Newsletters and the Mailchimp sign-up. |
| `/donate/`, `/donate/financial/`, `/donate/in-kind/` | Kept. Every giving route stays: PayPal, Colorado Gives, check by mail, stock (Raymond James, via Maryann), HCTC tax credit, IRA QCD, bequests, vehicle donation, Bonfire shop, King Soopers rewards, Amazon wish list, food/toiletry/clothing needs, Goodwill note, seasonal programs. |
| `/volunteer/` | Kept, with the "no immediate openings" message, group/short-term ideas (the red-hand flyer PDF), greatest need, supply drives, and the six book recommendations. |
| `/volunteer/inquiry/` | Kept, with the Volunteer Inquiry form rebuilt (see Forms). |
| `/about/` and its seven sub-pages | Kept: mission, vision, values; Service Area and Hours (closures list is CMS data and past dates hide themselves); Membership & Leadership (29 faith communities, executive board, staff, Kristy's 2025 Cathy O. Robbins Award); History; Annual Reports & 990s; Newsletters & Videos; Events; Feast of Saint Arnold (sponsor list). |

### Posts, archives, feeds, files

| Old item | On the rebuild |
| --- | --- |
| 29 article posts (2013–2021) under `/news/`, `/events/`, `/uncategorized/`, `/home-page/` | All migrated as News posts at `/news/<same-slug>/`. Posts already under `/news/` keep their path; the rest get one 301. Dead links inside them (already 404 on the live site) are dropped, keeping the link text. |
| 4 "Home Page" widget posts (Location, Hours of Operation, Who We Are video, 2019 Scheduled Closures) | One 301 each to the page that now carries that information (Service Area and Hours, or the Videos section). The 2014 Vimeo video is listed with the other videos. |
| Category, category-base, date, author and paginated archives | One 301 each to the News page (by year where it applies), the Events page, or the staff list. |
| `/feed/` | Kept: an RSS feed of News. Atom and category feeds 301 to it. Per-page comment feeds 301 to their page. `/comments/feed/` is 410 (the site never had comments). |
| WordPress sitemaps | 301 to the rebuild's `/sitemap-index.xml`. |
| `?p=`, `?page_id=`, `?cat=`, `?attachment_id=` URLs | One 301 each to the specific page (Vercel carries the old query string along, e.g. `/get-help/?p=2202`; canonical tags point at the clean URL). The home page's own IDs (`?p=2375`, `?page_id=2375`) have no rule, since `/` already serves them and a rule would loop. |
| 343 attachment pages | One 301 each to the page that shows the file, the re-hosted PDF, or the page for that kind of document. 30 are 410: 21 for the October 2026 neighbor portraits (their photos now live on the home page, which is never a redirect target) and 9 for images no page uses (listed in `docs/url-map.csv`). Their `?attachment_id=` URLs simply load the home page. |
| 36 live PDFs linked from pages | Re-hosted at the same `/wp-content/uploads/...` path. |
| 38 orphaned PDFs, 5 videos and 1 audio file in the media library (linked from no page) | Not re-hosted. One 301 each to the page for that kind of document (newsletters, annual reports, events, videos). They remain in Westside CARES's WordPress media library and export. |
| Images under `/wp-content/uploads/` | Not mapped one by one (hundreds of size variants, and `robots.txt` already blocks `/wp-content/` from search engines). The images the pages use are re-served, optimized, from the rebuild's own asset paths. |
| `/wp-login.php`, `/wp-admin/`, `/xmlrpc.php`, `/wp-json/` | Not carried over (WordPress admin and API). The rebuild's editor is `/admin/`. |
| Legacy redirects (`/give-help-get-help/...`, `/about/service-area/`, old CEO post slug, `/index.php`, `/home/`, `/donate`), Pretty Link `/lojr`, mixed-case section URLs | One 301 each, straight to the final page (no chains). |
| Site search (`/?s=`) | Dropped. Search covered only the 2013–2021 posts. The rebuild has a News archive grouped by year and a full navigation instead. |

The full map: [`docs/url-map.csv`](docs/url-map.csv) (1,070 old paths: 108 kept, 931 single-hop 301s, 31 410s). The plain list: [`docs/old-urls.txt`](docs/old-urls.txt).

### Forms

| Old form | On the rebuild |
| --- | --- |
| Volunteer Inquiry (WPForms #2294, reCAPTCHA, honeypot, "which state" question) | **Rebuilt** at `/volunteer/inquiry/` with the same fields, choices and spam question, plus a honeypot field instead of Google reCAPTCHA (no timing check; add a Vercel Firewall rate limit before it goes live, see "Form email"). It posts to this site's own `/api/forms/volunteer/` and emails Westside CARES once they add an email provider key (`SENDGRID_API_KEY` or `RESEND_API_KEY`, `FORMS_FROM`, `FORMS_TO`, default `info@westsidecares.org`). Until then it does not pretend to send: it shows the office phone and email instead. |
| Mailchimp newsletter sign-up | **Linked out** to the same Mailchimp page from the footer, Give Help, and Newsletters & Videos. |
| PayPal donate button | **Linked out** to the same hosted PayPal button (header Donate, `/donate/`, `/donate/financial/`). |
| Colorado Gives, Give Pikes Peak, Empty Stocking Fund | **Linked out** to the same campaign pages, by name rather than only as logos. |
| Vehicles for Charity, Eventbrite (FOSA tickets) | **Linked out**, unchanged. The 2026 FOSA ticket link stays with that (past) event entry. |
| Site search | Dropped (see above). |
| GTranslate English/Spanish switcher | Replaced by an "Español" link on every page that opens the same page through Google Translate. No third-party script runs on the site. |

### Embeds

| Old embed | On the rebuild |
| --- | --- |
| Google Map iframe (Service Area and Hours) | Their building photo with the address across its base, a Directions button to Google Maps, and their own service-area map. No map iframe, so the strict Content-Security-Policy holds and no Google cookies load. |
| Five YouTube videos, one Vimeo video | Each shown as a play button with its real title; the player loads only when someone presses play (privacy-enhanced `youtube-nocookie.com`, Vimeo with `dnt=1`). |
| Home photo carousel | A static set of their portraits. |
| Closure banner | A CMS-controlled green alert strip above the header, with an optional last day (it hides itself) and a Dismiss button. |
| Fourteen tinted page-header banners (`Website-Header*.jpg`) | Retired. Most are stock photos with a green-to-crimson wash. Pages use Westside CARES's own photos instead: portraits, staff, nurses, pantry buildings, the building. |
| Google reCAPTCHA, Google Fonts | Not used. Fonts are self-hosted. |

### Outside links

Every donate, shop, wish-list, newsletter, ticket and social link listed in the inventory is kept. All referral, pantry-direction, faith-community and sponsor links move with their page. Exceptions, each deliberate:

- **Four faith-community links that point at another church's website** on the old Membership page (Bear Creek Christian Church → All Souls UU's site; Temple Beit Torah, First United Methodist Church and Temple Shalom → Wilson UMC's site). The names stay; the wrong links are left off until Westside CARES supplies the right ones.
- **"Springs Dentistry"** in the FOSA sponsor list linked to an unrelated old post. The name stays, without that link.
- **The X/Twitter link** stays off, as on the live site (it is commented out there). See [`docs/contacts.md`](docs/contacts.md).
- **"Cognition" (cognitionvision.com)** in the 2019 post "Benevolence at its best" is left unlinked: the domain has lapsed and is parked for sale (security review W6).


### Copy edits, each deliberate

The rebuild reuses Westside CARES's own words. The only changes:

- Buttons in sentence case ("Get Help", not "GET HELP"). The giving button says "Donate now" everywhere (Haydn, Dec 2, 2026; it was "Make a gift" before). Page titles and URLs keep "Donate".
- Home hero, at Haydn's request (Dec 2, 2026): headline "Providing Care and Compassion", subheadline "To our neighbors in need". That is their own phrase from the old lede, "Providing care and compassion to our neighbors in need.", split in two; "We are glad you’re here." is no longer the headline.
- Footer history (Dec 2, 2026), on every page: "Serving the west side since 1984", then four sentences, every fact from their History page (`site.history` in `settings/site.json`, editable in the CMS). Their 2023 Annual Report is titled "40th Anniversary", which would put the founding in 1983; the History page says 1984. The footer follows the History page. Worth asking them which year is right.
- "you may do so either through PayPal (the icon at the top), or through Colorado Gives (the icon at the bottom)" became "through PayPal or through Colorado Gives", because the icons moved.
- The typo "local food panties" on Volunteer is fixed to "pantries", and "does NOT have immediate volunteer openings" is in lower case, with that sentence first under the title.
- Email addresses written with spaces to dodge scrapers ("info @ westsidecares.org") are real links.
- A few interface labels that had no text on the old site: "Before you come", "Nurses and providers", "Availability", "Rent assistance this month", "Community giving campaigns", "Service hours". No taglines or new claims.
- Portrait alt text describes what is visible ("A neighbor in a green cap sits with a black dog in front of a cedar fence"). No names, no needs.

## Run it locally

```sh
cd sites/westsidecares
fnm use                 # Node 24 (.node-version)
pnpm install            # pnpm 12, lockfile preserved
pnpm dev                # http://localhost:4321
pnpm build              # static pages + the Vercel function, in .vercel/output
node scripts/tests/status.test.mjs   # the open/closed sentence, against the art-direction cases
```

Other scripts: `pnpm og` (share cards in `public/og/`), `node scripts/icons.mjs` (favicons), `pnpm url-map` (rebuild `docs/url-map.csv` from `docs/crawl/`), `pnpm redirects` (write `vercel.json` redirects and 410 endpoints), `pnpm check:redirects <base-url>`, and `node scripts/serve-local.mjs` (a local server that applies `vercel.json` the way Vercel does, for checks before a deploy).

## Edit content

Staff edit at `/admin/`; see [docs/cms-editor-guide.md](docs/cms-editor-guide.md). Everything they change during the year is in the CMS:

- **Hours and closures** (`src/content/settings/hours.json`): open days and times drive the live status; past closures drop off by themselves.
- **Closure alert** (`settings/alert.json`): the green banner, with a last day.
- **Home page copy** (`settings/home.json`), **contact details and links** (`settings/site.json`).
- **Services**: every Get Help page, including the pantry schedule and the referral directory (`src/content/pages/*.json`).
- **Events** (`src/content/events/*.md`): upcoming until they end, then "Past Events", at build time and in the browser.
- **News** (`src/content/news/*.md`): the 29 old posts and anything new.
- Giving pages, volunteer status, faith communities, board, staff, newsletters, reports, videos, FOSA sponsors.

Settings are validated when the site builds (`src/lib/data.ts`, `src/content.config.ts`), so a bad edit fails the build instead of breaking a page. Money links may only point at the donation sites they already use (PayPal, Colorado Gives, Give Pikes Peak, Empty Stocking Fund).

## Deploy

The preview runs on the Git-disconnected Vercel project **`elf-westsidecares`** (team `rolln`, `prj_cP9jmnPDTVJOz10o1wAEEaKgoh79`, Node 24.x). Pushing to GitHub deploys nothing. Deploy by hand from this folder (BUILD_STANDARD, "Deploys"):

```sh
cd sites/westsidecares
vercel link --yes --project elf-westsidecares --scope rolln   # once
vercel pull --yes --environment=production --scope rolln
vercel build --prod --scope rolln
vercel deploy --prebuilt --prod --scope rolln
```

- **Project env (production and preview):** only `SITE_URL=https://westsidecares.elf.rolln.ai`. No `CMS_*` values (security review W1): the preview's CMS config names the placeholder repository `YOUR-GITHUB-ORG/westsidecares-site`, branch `main`, so it never points at the shared Elf Day repository. No GitHub OAuth values (demo login off) and no email provider key (the form shows the phone and email instead). Set variables as plain "encrypted" ones, not "sensitive": sensitive values pull back as `[SENSITIVE]` placeholders and break `vercel build`.
- **Deployment Protection:** preview deployments only, so the production `*.vercel.app` aliases are public for reviewers. (elf-weecycle protects everything except custom domains.)
- **Domain:** `westsidecares.elf.rolln.ai` is added to the project. It needs one DNS-only CNAME in the `rolln.ai` Cloudflare zone: `westsidecares.elf` → `39120c728fe2407c.vercel-dns-016.com` (Vercel's rank-1 recommendation on Dec 2, 2026; use whatever Settings → Domains shows if it differs). Haydn adds that record; the build thread doesn't touch DNS.
- **Domain live (Dec 2, 2026):** DNS-only CNAME `westsidecares.elf` → `39120c728fe2407c.vercel-dns-016.com` in Cloudflare (added by Haydn), Let's Encrypt certificate issued. `elf-westsidecares.vercel.app` and `elf-westsidecares-rolln.vercel.app` answer one 301 to the same path and query on `https://westsidecares.elf.rolln.ai` (the first rules in `vercel.json`; `REDIRECT_PREVIEW_HOSTS=false pnpm redirects` turns them off). Per-deployment URLs are left alone.
- **Noindex:** check both hosts with `curl -sI <host>/ | grep -i x-robots-tag`.

For Westside CARES's own deployment, connect the repository to their own Vercel (or Netlify) account with Git, so every CMS publish redeploys. A daily scheduled redeploy keeps date-based content exact between edits; the browser also hides passed closures and events, so a missed rebuild is never wrong for long.

## Own the CMS and auth

- **CMS:** Decap CMS 3.18.0, vendored in `public/admin/decap/` with a Subresource Integrity hash, so `/admin/` loads scripts from this site only. Config is generated from `src/pages/admin/config.yml.ts`.
- **Auth:** GitHub OAuth served by this site (`/api/auth/`, `/api/callback/`), with a state cookie and a strict CSP on the callback. No third-party auth service and no license fee. GitHub decides who can publish: anyone with write access to the content repository.
- **Repository placeholder (W8):** the code's fallback repository is `YOUR-GITHUB-ORG/westsidecares-site`, deliberately not a real account (`westsidecares` is unregistered on GitHub, so anyone could claim it). Westside CARES creates or claims its GitHub organization first, puts this folder in a repository it owns, sets `CMS_REPO` to that repository, and only then turns on OAuth.
- **Demo login is OFF.** The preview has no `GITHUB_CLIENT_ID`/`SECRET`, so sign-in answers 503 and nobody can edit the Elf Day repository through it. Westside CARES switches it on in their own project (`.env.example`).
- **Drafts:** `editorial_workflow`, so edits open a pull request and go live on Publish.

## Form email

The Volunteer Inquiry form posts to `/api/forms/volunteer/` on this site. It checks a honeypot field and the old form's "In which state is Westside CARES located?" question (wrong answers get their own "We’re not interested in SPAM" message), accepts same-origin posts only, validates every field, and never emails the address a visitor types (it goes in Reply-To only). The state answer is public, so it stops casual bots, not a script.

**Do not set an email provider key until the rate limit exists (security review W2).** First add a Vercel Firewall rule on the production project: path starts with `/api/forms/`, method `POST`, rate limit **5 requests per 10 minutes per IP**, action deny (429). Only then set `SENDGRID_API_KEY` or `RESEND_API_KEY` (a key limited to sending mail), `FORMS_FROM` (a verified sender on their domain) and `FORMS_TO`. Without the key the form says it isn't connected and gives the office phone and email, so nothing is lost. If spam still gets through, add a same-origin challenge (WeeCycle F9).

## Climb animation: removed

The home page has no scroll animation. This is live since `dpl_AhQ4UPvU9ReF4eVwTMaaswRWaKmx` (Dec 2, 2026), after a spacing review passed it ([docs/climb/design-review-v4-spacing-round2.md](docs/climb/design-review-v4-spacing-round2.md)). Between Dec 2 drafts it carried a "climb": walkers and signposts, then a trail with a dot, then layered ridges with a drawn trail. Haydn removed it: "Lets get rid of the scrolling animation thing, its really distracting." The hero and the green mountain band are the static design from before that work (`MountainBand.astro` and `Base.astro` as of commit `9d5dca4`). What stayed from that work:

- the Neighbors layout (statements beside a pull quote);
- the home page's spacing scale (`--section`, `--gap-block`, `--gap-head`, `--gap-text` in `global.css`);
- three accessibility fixes (hero portrait row focusable and labelled, preview banner as a labelled `<aside>`, home Service Area as a `<section>`).

History and reasons: [docs/climb/art-direction.md](docs/climb/art-direction.md) and [docs/climb/CHANGELOG.md](docs/climb/CHANGELOG.md). Measurements: [docs/climb/perf.md](docs/climb/perf.md). Screenshots: `docs/climb/evidence-v4/`, made by `node scripts/home-capture.mjs` against a local build.

The only motion left on the site:

- hover and focus transitions;
- the status sentence's flip when it changes on the clock;
- the hours rail's marker;
- on phones, the Get Help / Give Help dock sliding up after the doors scroll away.

None of it is scroll-driven decoration, and reduced motion turns the flip and transitions off.

## Old URLs and redirects

- The crawl snapshot is in `docs/crawl/`; `scripts/build-url-map.py` turns it into `docs/url-map.csv` (one row per old path: kept, one 301 to a specific page, or 410 with a reason). Never a blanket homepage redirect; the script refuses one.
- `pnpm redirects` writes the 301s into `vercel.json` (exact paths, one hop, `?p=`/`?page_id=` URLs as query rules on `/`) and writes a small 410 endpoint for each gone path.
- 36 live PDFs are re-hosted at their old `/wp-content/uploads/...` paths in `public/`.
- [docs/redirect-check.md](docs/redirect-check.md): **1,070 paths, 2,702 requests, 0 failures, 0 chains, 0 platform 308s**. Run against https://westsidecares.elf.rolln.ai on Dec 2, 2026 at 6:03 PM, after the `dpl_AhQ4UPvU9ReF4eVwTMaaswRWaKmx` deploy, with `--alias https://elf-westsidecares.vercel.app`. The 1,073 alias requests each answered one 301 to the same path and query. Re-run after any domain cutover. `scripts/serve-local.mjs` runs the same check locally before a deploy.

### Add or change a redirect

Edit `scripts/build-url-map.py` (or a row in `docs/url-map.csv`), run `pnpm url-map` if you edited the script, then `pnpm redirects`, build, and `pnpm check:redirects <url>`. Commit the CSV, `vercel.json` and the check.

## Domain and search

- The preview is **noindex everywhere**: a `noindex, nofollow` robots meta tag on every page, and an `X-Robots-Tag: noindex, nofollow` header on `*.vercel.app` and `*.elf.rolln.ai` hosts (`vercel.json`). `robots.txt` allows crawling on purpose, so search engines see the noindex.
- **Never** point westsidecares.org at this site without Westside CARES's written agreement, and not before Colorado Gives Day (December 8, 2026).
- **At cutover:** set `PUBLIC_INDEXABLE=true` and `SITE_URL=https://www.westsidecares.org` in their project. That removes the robots meta tag and the preview banner and note. The `X-Robots-Tag` header rules only match demo hosts, so they never reach their domain. Then submit `/sitemap-index.xml` in Google Search Console and re-run the redirect check on the real domain.
- **HSTS at cutover:** `vercel.json` sends `Strict-Transport-Security: max-age=63072000; includeSubDomains`. Before the rebuild answers on westsidecares.org, confirm every westsidecares.org subdomain serves HTTPS, or drop `includeSubDomains` first (security review W11).
- **SEO and sharing:** unique titles and descriptions from their copy, canonical URLs, a sitemap, Open Graph and X cards per section (`public/og/`, made by `pnpm og`), and JSON-LD: NGO on every page, BreadcrumbList on inner pages, Place with opening hours on Service Area and Hours, Event for upcoming events, NewsArticle on posts.

### The demo note

Every page carries a one-line "Volunteer-built preview" banner and an "About this preview" note in the footer, from `src/lib/demo-note.json`: the code on GitHub (`https://github.com/rolln-ai/elf/tree/main/sites/westsidecares`, which 404s until this branch is merged, as expected), an offer to help at haydn@rolln.ai, and "See the other Colorado Front Range nonprofit sites in this series." linking https://elf.rolln.ai/. Both disappear when `PUBLIC_INDEXABLE=true`.

## Known gaps and questions for Westside CARES

- **Founding year.** Their History page says 1984; their 2023 Annual Report is titled "40th Anniversary", which implies 1983. The footer says "since 1984", following the History page. It is one CMS field (`site.history`).
- **Handoff email draft:** [../../handoff/westsidecares-email.md](../../handoff/westsidecares-email.md). Not sent; Haydn sends it.
- **Medicaid days conflict on their site.** Food says Benefits in Action helps with Medicaid on Wednesday and Thursday; Health says Monday and Tuesday, not Wednesday or Thursday. Both are shown as published; the Health availability table follows the Health page.
- **Four faith-community links** pointed at another church's site (see above). Names kept, links left off until confirmed.
- **Portraits 13 and 19** are not used (art direction §10: a rude novelty on one bike; a shirt naming a gang on the other). Their call.
- **Photographer credit and the Photo Shoot Day caption** are unconfirmed, so the caption is "Our neighbors".
- **A sharper street photo of the building.** Their March 2025 photo has the leaves in focus and the building soft, so the Visit page sets "2808 West Colorado Ave." beside the photo rather than straddling its base (design review R3; style board entry 02 describes the straddle). With a sharp daylight photo from across the street, the address can cross its lower edge as designed.
- **Vivian's photo** (volunteer RN). The Health page shows her initial until they send one.
- **Phone logo:** their "WSC" icon at 50 px tall from 375 px wide up; on the narrowest phones (under 375) it is 40 px so the chip, "Donate now" and Menu stay on one row.
- **No vector logo** in their files; the site uses their 897 px PNG.
- **Events:** both 2026 events (FOSA June 13, creek clean-up May 31) are past, so the Events page says nothing is upcoming. The old site still listed them as upcoming.
- **Performance:** Lighthouse on the live host ([docs/lighthouse.md](docs/lighthouse.md)): mobile home 99 (LCP 2.0 s), Food and Financial 100, Service Area and Hours 99; desktop 100 on all four; accessibility and best practices 100.
  - Home again after the Dec 2, 6 PM deploy (Lighthouse 13.6.0, three runs): mobile 99, 100, 100 (LCP 1.80, 1.69, 1.69 s); desktop 100, 100, 100 (LCP 0.33 to 0.40 s). TBT 0 and CLS 0.0032 or less, with accessibility and best practices at 100. SEO is 69 only because of the preview's intended `noindex`.
  - axe-core 4.14.1 and 4.10.3: 0 violations at 1440 and 390 on the live home page.
- **Phone home height** was 7,485 px including the preview banner and note (target 7,500). It is now 7,570 px, still over the target (docs/climb/perf.md).
- **The X/Twitter account** exists but the site doesn't show it (docs/contacts.md).

## What the build cost

`usage.json` comes from `elf-usage.py` and is synced to the hub day file with `pnpm days:sync westsidecares`. Run on Dec 2, 2026 at 6:06 PM: **390,326,112 tokens, $160.87** at public API list rates (a cost equivalent, not the amount paid). By model: Claude Opus 5.5, 298,259,168 tokens and $86.68; Claude Fable 5.2, 92,066,944 tokens and $74.19.

| Role | Model | Cost | What |
| --- | --- | --- | --- |
| Art direction | Claude Fable 5.2 | $12.39 | |
| Builder | Claude Opus 5.5 | $80.20 | $57.79 for the site; $22.41 for climb v4, its removal and this deploy (that thread, counted up to the ledger run) |
| Builder | Claude Fable 5.2 | $25.12 | The climb's earlier versions |
| Design review | Claude Fable 5.2 | $36.68 | Site $19.36; first climb review $3.66; v4 review $3.35; v4 round 2, stopped early, $4.64; spacing reviews $3.33 and $2.34 |
| Design review | Claude Opus 5.5 | $1.93 | The trail's review |
| Security review | Claude Opus 5.5 | $4.55 | |

No hub-thread turns were counted for this day. The day was 309,579,357 tokens and $124.47 before v4. The site before any climb work was 266,827,512 tokens and $92.85.

## Design and security reviews

Both ran on Dec 2, 2026 and their fixes are deployed: [docs/design-review.md](docs/design-review.md) (15 reviewer fixes, B1–B22 resolved by the builder) and [docs/security-review.md](docs/security-review.md) (no high findings; W1 and W8 fixed, W2 is a cutover gate in "Form email").

Two design decisions to confirm with Haydn: the phone dock uses paper buttons with colored titles instead of two filled buttons (B1, art direction §13 bans green and crimson side by side as equal blocks), and "Directions" on the Visit page stays a green help button (B20). The manager runs separate design-review and security-review threads next; their findings go in `docs/design-review.md` and `docs/security-review.md`, and this thread fixes them before anything ships.
