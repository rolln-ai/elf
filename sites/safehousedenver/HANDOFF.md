# Handoff: SafeHouse Denver website

A volunteer-built rebuild of [safehouse-denver.org](https://www.safehouse-denver.org/) for Elf Day, day 3 (December 3, 2026). It uses SafeHouse Denver's own words, figures and photos. The preview is noindexed so it never competes with the real site, and nothing here changes safehouse-denver.org, its donation forms or its domain.

- **Preview:** https://safehousedenver.elf.rolln.ai/
- **Code:** this folder, `sites/safehousedenver/` in [rolln-ai/elf](https://github.com/rolln-ai/elf/tree/t3/day-03-safehousedenver/sites/safehousedenver)
- **Stack:** [Astro](https://astro.build/) (static pages plus three small server routes) on Vercel, [Decap CMS](https://decapcms.org/) at `/admin/`, content as JSON and Markdown in `src/content/`
- **Design:** v3, [docs/v3/art-direction-v3.md](docs/v3/art-direction-v3.md) ("The light is on"), tokens in `src/styles/tokens.css`. See "v3 concept" at the end of this file. Earlier versions are kept as git tags: v1 `safehousedenver-v1` (`1ded700`, [docs/art-direction.md](docs/art-direction.md), "Under this roof") and v2 `safehousedenver-v2` (`b240806`, [docs/v2/art-direction-v2.md](docs/v2/art-direction-v2.md), "Their site, done well"). `git checkout safehousedenver-v2 -- sites/safehousedenver` brings one back
- **Inventory of the old site and what each item became:** [docs/inventory.md](docs/inventory.md)
- **Every old URL:** [docs/url-map.csv](docs/url-map.csv), checked in [docs/redirect-check.md](docs/redirect-check.md)

## Safety and privacy rules this site keeps

These are the reasons for most of the build's choices. Keep them when you change anything.

1. **No third-party requests on any page.** No analytics, pixels, tag managers, chat widgets, embedded video or maps, newsletter widgets, cookie banners or remote fonts. Fonts (Lexend; SIL OFL) and images are served from this site. The Content-Security-Policy in `vercel.json` enforces it: `default-src 'self'`, `frame-src 'none'`, `form-action 'self'`, and one hashed inline script (Quick exit). `scripts/test-safety.mjs` checks every key page for third-party requests and cookies.
2. **No cookies.** The only cookie anywhere is a short-lived CMS sign-in state cookie on `/api/auth/`, which visitors never reach.
3. **`Referrer-Policy: no-referrer`**, and outside links carry `rel="noopener noreferrer"`, so the next site isn't told which SafeHouse page someone came from.
4. **Help pages carry no photographs, no donate banner and no email capture.** Photos appear only on donor and news pages, and only ones SafeHouse already publishes.
5. **Never publish anything that could locate a shelter:** no exterior or interior photos, no addresses, no maps. Remove location data (EXIF) from photos before uploading. Events list public venues only.
6. **Files are hosted here** (`/files/`, `/s/`), not on Google Drive, so opening a checklist doesn't leave a Drive trail. Document metadata was cleaned on the copies: the HCTC .docx had a staff member's name as author and last editor, and the emotional-safety checklist PDF named an individual as author; both now say "SafeHouse Denver". Check the properties of any new download before uploading it.
7. **No web app manifest or "add to home screen".** A home-screen icon would reveal a visit.
8. **Help pages are always dim.** The home page, the help paths, Browse more safely and `/es/` use the plum night ground whatever the phone's setting, so the page doesn't light up a dark room. Community and reading pages are pale by day and follow the phone's dark mode at night.

## Quick exit: how it works

- **Button:** "Leave this site ×" (the art direction's label; its accessible name adds "quick exit" and the shortcuts), fixed top right on every page at every width, above every other layer (`--z-exit` in tokens.css). A light block on the plum header: the one light object at the top of every page.
- **Action:** an instant blank overlay, the page title changes to "Weather", `sessionStorage` is cleared, then `window.location.replace()` opens the National Weather Service Denver/Boulder page (`https://www.weather.gov/bou/`). Replacing means Back doesn't return to the page that was exited; earlier pages of this site can still be in history (the browse-safely page says so).
- **Keyboard:** Escape twice, or Shift three times, each within one second. Shift is ignored while typing in a form field. Listeners run in the capture phase, so the menu can't swallow them.
- **Assistive tech:** a "Quick exit: leave this site now (press Escape twice)" link is the first tab stop; the button's accessible name includes the shortcuts.
- **Colours:** the button is plum on light (16.4:1) on every page, and the blank overlay is black.
- **Without JavaScript:** the button and skip link are ordinary links (`rel="nofollow noreferrer"`) to the same page.
- **Code:** `src/scripts/quick-exit.inline.js` (inline in `<head>` so it works before anything else loads), `src/components/FixedTools.astro`, `.quick-exit` and `.exit-overlay` in `src/styles/global.css`. If you edit the script, run `pnpm redirects` to update its CSP hash in `vercel.json`, or the browser will block it.
- **Destination and wording** live in `src/content/settings/safety.json` (CMS: "Quick exit and safety alert"). SafeHouse should confirm the destination.
- **Test:** `node scripts/test-safety.mjs https://safehousedenver.elf.rolln.ai` (needs Playwright from the repo root).

## Things for SafeHouse Denver to confirm

1. **Quick exit destination** (NWS Denver/Boulder) and label ("Leave this site"). The old site's button went to google.com, which can show personalised history.
2. **Safety alert wording.** It quotes the National Domestic Violence Hotline: "Internet usage can be monitored and is impossible to erase completely." The browse-safely page quotes NNEDV Safety Net. Both are credited.
3. **Spanish (`/es/`).** SafeHouse publishes no Spanish web copy. The page quotes the Hotline's own Spanish site, credited, and every other Spanish sentence is a **machine-assisted draft**, marked "Borrador" on the page and in the preview note. A native Spanish speaker on staff must review it before launch. Also confirm: do advocates take calls in Spanish directly, or with an interpreter? The "Salida rápida" label and the headline "Le escucharemos, le creeremos y le apoyaremos." are drafts too.
4. **HCTC minimum.** The donate page says gifts of **$100** or more qualify; the HCTC news post says **$500** or more. The state leaves the minimum to each nonprofit. Which is current? (Change it in "Donate page" in the CMS; the post is in News.) The credit itself is confirmed at 25% for urban nonprofits and is extended through tax year 2030 (HB26-1015).
5. **Wallet payments.** SafeHouse's two DonorPerfect forms take cards only (PayPal is switched off). DonorPerfect says its forms can take PayPal and Venmo; Apple Pay and Google Pay weren't confirmed. The donate page says this plainly. If SafeHouse turns wallets on, update the processor note in "Donate page".
6. **Statistics on What is DV?** The live page credits NCADV, which has merged into the Hotline. The rebuild quotes the Hotline's current wording and links it. Please approve.
7. **The "Word of Thanks" post** says 72 deaths were "a 24% increase". The Fatality Review Board report counts the 24% across victims and collateral fatalities, not all 72 deaths (which include perpetrators). Suggested wording: "In 2024, Colorado recorded 72 domestic violence-related deaths, and deaths of victims and others caught in the violence rose 24% from the year before."
8. **Staff contacts.** The rebuild doesn't republish staff names with direct emails and phone numbers on public pages (Safety Net guidance); it uses `communityed@safehouse-denver.org` and the information line. Choose the role address the contact form should send to (`FORMS_TO`).
9. **Photo consent.** Photos used: their campaign card on the appeal page and news-post photos, as already published. Confirm consent before adding portraits.
10. **Logo.** A vector logo with a transparent background would sharpen the header and night mode (the current file is a 1033px WebP; at night it sits on a paper-coloured chip).
11. **Current figures.** The site shows SafeHouse's 2023 figures (6,202 calls, 7,761 nights, 807 survivors) with a source line, because those are what the live site publishes. A photo in the Raising Our Voices for Hope post shows a newer sign: "In 2025, we provided 6,781 nights of shelter." Send the full 2025 figures and update them in the CMS (Impact figures).
12. **Careers.** The live page shows Squarespace template placeholders ("FOUNDER", "SALES MANAGER"). The rebuild shows only the EEO statement and says no positions are posted.
13. **Newsletter.** The Constant Contact widget isn't on the rebuild. If you want sign-ups, add a first-party form on donor and news pages only, never help pages.

## Copy edits, each deliberate

- Crisis-line links in the safety lists pointed at `safehouse-denver.org/services/crisis-line.html` (a 404). They now go to `/services/#crisis-line`.
- The leaving checklist repeated the heading "Safety In Your Own Home" over the documents list; it's "Legal papers" here.
- Sentence case for headings (the live site uses all caps).
- Every string written for this build is listed in "Strings for SafeHouse to approve" below.


## Strings for SafeHouse to approve

Everything else on the site is SafeHouse Denver's own published wording or a credited quote. These strings were written for the rebuild (functional labels and a few connecting lines). Where SafeHouse already had words for the job, theirs are used instead.

| Where | String | Notes |
| --- | --- | --- |
| Exit button | "Leave this site ×"; Spanish "Salir del sitio" | Art-direction label. The old site used "ESCAPE SITE" |
| Preview note on phones | "Preview of safehouse-denver.org" | Goes away at cutover |
| Menu drawer | "24-Hour Crisis Line (303) 318-9989" at the top, "Close menu" | |
| Figures | "Source: SafeHouse Denver, 2023 figures, as published on safehouse-denver.org." | |
| Exit skip link (first tab stop) | "Quick exit: leave this site now (press Escape twice)"; Spanish "Salir del sitio ahora (Escape dos veces)" | |
| Exit button, screen-reader text | "now (quick exit). You can also press Escape twice, or Shift three times." | |
| Safety strip | "Safety alert:" + the Hotline's sentence (credited) + "How to browse more safely." + "In danger now? Call 911." | The sentence itself is the Hotline's. "In danger now? Call 911." condenses SafeHouse's own 911 line |
| Fixed call chip / call bar | "24-Hour Crisis Line (303) 318-9989", "Call 24/7" | Label is theirs; "Call 24/7" is new |
| Home, beside the number | "What happens when you call" (link), "100% free of charge to survivors." | The second is their phrase from /donate |
| Home, door actions | "Get help", "Help someone", "Ways to give"; door titles "I’m experiencing abuse", "Someone I know is experiencing abuse", "Support SafeHouse" | Titles are their page names and footer heading |
| Home, door sentences | "You are not alone! We are here for you." / "Do you know someone who is in an abusive relationship?" / "Your gift of $100 covers 1 night of emergency shelter for a survivor fleeing violence." | All three are their sentences; the third joins "Your gift of $100…" with their ladder text |
| Home section headings | "What we do", "In 2023", "From the News/Blog", "All news" | |
| Home service one-liners | Counseling: "Advocacy-based counseling, support groups, safety planning, and resource referrals for survivors who are not in need of shelter." Shelter: "Safe and secure emergency housing for survivors of domestic violence and intimate partner violence and their children." Extended Stay: "A stepping stone to safe, long-term or permanent housing for survivors of domestic violence and their children." | Trimmed from their own service descriptions |
| Help pages | "Other ways to reach help", "On this page", "Get help" (breadcrumb) | National numbers are the Hotline's |
| Leaving checklist | Heading "Legal papers" | Their page repeats "Safety In Your Own Home" here |
| Donate panel | "One time", "Monthly", "Choose an amount", "More amounts", "Other amount", "Continue to give $100" (amount and "a month" follow the choice), "Become a Sustainer of Hope. $100 every month until you cancel.", "$25 back on $100, if your gift qualifies." / "Most monetary donations of $100 or more qualify.", "How it works" | "Sustainer of Hope" and the HCTC lead are theirs. The amount isn't passed to DonorPerfect (no documented URL parameter), so the button says "Continue to give" |
| Donate panel fine print | "Next: SafeHouse Denver’s secure DonorPerfect form, where you confirm the amount and pay by card (Apple Pay and Google Pay aren’t available on it yet). No account needed. Services are 100% free of charge to survivors." | Update if wallets are turned on |
| Donate page | "Gifts of any amount are appreciated and impactful." (theirs, moved up as the lead) | |
| Donate page | "Go straight to the donation form", "Monthly giving form", "An example: Jane Donor’s five gifts", "Questions about giving? Call the General Information Line…" | |
| Contact | "Send a message", "Email can be read by anyone with access to your account. If that isn’t safe, call instead." | Safety Net guidance |
| Careers | "No positions are posted on this page right now. For questions, call the General Information Line…" | Replaces template placeholders |
| In-kind, events | "Wish lists", "Questions? Call the General Information Line…", "No upcoming events are listed right now.", "Sign up for King Soopers Community Rewards", "Want to get involved? Please call the General Information Line… or use the contact form." | Replace staff emails |
| Resources | "For more information or to inquire about scheduling, email communityed@… or call the General Information Line…" | Replaces a staff name, email and direct line |
| Browse more safely | Headings "Leaving this site quickly", "What the button can’t do", "Ways to leave less of a trail", "What this website keeps", "Other ways to reach help"; the paragraph on how the button works; "This website sets no cookies and uses no analytics, ads, tracking pixels, chat widgets or embedded videos or maps…" | Tips and limits are NNEDV's words, credited |
| Footer | "This site sets no cookies and loads nothing from other websites."; on /es/ "Línea de crisis 24 horas", "Llamar 24/7", "Si está en peligro inmediato, llame al 911." (Spanish drafts) | |
| Search, 404 | "Find a page", "Every page on this site.", "This page isn’t here" | |
| `/es/` interface | "Llamar 24/7", "Línea de crisis las 24 horas", "Línea de información", "Salir del sitio", "Menú", "Cerrar menú", "Ir al contenido", "Atajos", "Idioma", "Principal", "En esta página", the Spanish draft note («Los textos marcados “Borrador”…») | Interface strings, unmarked on the page but drafts all the same |
| `/es/` | Every Spanish sentence not in quotation marks, including the headline "Le escucharemos, le creeremos y le apoyaremos." | **Machine-assisted drafts**, marked "Borrador" on the page. Needs a native speaker on SafeHouse staff |

## Run it locally

```sh
cd sites/safehousedenver
fnm use            # Node 24
pnpm install
pnpm dev           # http://localhost:4321
pnpm build         # static site + Vercel functions in .vercel/output
node scripts/serve-local.mjs 4330    # serve the build with vercel.json's redirects and headers
```

## Edit content

Staff edit at `/admin/` (Decap CMS) once sign-in is set up (below). See [docs/cms-editor-guide.md](docs/cms-editor-guide.md). Everything on the site is in the CMS:

- **Site settings:** phone lines, links (DonorPerfect, Colorado Gives, Amazon lists), impact figures, Quick exit and safety alert, donate page (amounts, monthly, tax credit), safety-planning lists.
- **Pages:** every help, services, resources, about, careers, contact, in-kind, events and appeal page.
- **Community events:** listed until they end, then hidden by themselves at the next build.
- **News.**

Without the CMS, edit the JSON in `src/content/settings/` and `src/content/pages/`, or the Markdown in `src/content/news/` and `src/content/events/`.

## Deploy

The preview runs on the Git-disconnected Vercel project **`elf-safehousedenver`** (team `rolln`, `prj_6oRu1RLGUz1hIzPlnblmr0xtQ50M`, Node 24.x). Pushing to GitHub deploys nothing. Deploy by hand from this folder:

```sh
cd sites/safehousedenver
vercel link --yes --project elf-safehousedenver --scope rolln   # once
vercel pull --yes --environment=production --scope rolln
vercel build --prod --scope rolln
vercel deploy --prebuilt --prod --scope rolln
```

- **Environment:** none needed for the preview. `SITE_URL` defaults to `https://safehousedenver.elf.rolln.ai` in `astro.config.mjs`. (The team marks new variables "sensitive", which pull back as placeholders and break `vercel build`; that's why there is no project variable.) No CMS or email variables are set on the preview, so CMS sign-in and form email are off.
- **Deployment Protection:** preview deployments only, so the production `*.vercel.app` aliases are public for reviewers.
- **Domain:** `safehousedenver.elf.rolln.ai` is added to the project. It needs one DNS-only CNAME in the `rolln.ai` Cloudflare zone: `safehousedenver.elf` → `6b7ed3b6d657c3d4.vercel-dns-016.com` (Vercel's rank-1 recommendation on Dec 3, 2026). The manager adds DNS; the build thread doesn't.
- **Domain live (Dec 3, 2026):** DNS-only CNAME `safehousedenver.elf` → `6b7ed3b6d657c3d4.vercel-dns-016.com` in Cloudflare (added by the manager), certificate issued. `elf-safehousedenver.vercel.app` and `elf-safehousedenver-rolln.vercel.app` answer one 301 to the same path and query on `https://safehousedenver.elf.rolln.ai` (the first rules in `vercel.json`; `REDIRECT_PREVIEW_HOSTS=false pnpm redirects` turns them off). Per-deployment URLs are left alone.
- **Checks after every deploy:** `node scripts/check-redirects.mjs https://safehousedenver.elf.rolln.ai`, `node scripts/test-safety.mjs https://safehousedenver.elf.rolln.ai`, and `curl -sI https://safehousedenver.elf.rolln.ai/ | grep -i x-robots-tag`.

For SafeHouse's own deployment, connect the repository to their own Vercel (or Netlify) account with Git, so every CMS publish redeploys. A daily scheduled redeploy keeps past events hidden on time.

## Own the CMS and auth

- Decap CMS 3.18.0 is vendored in `public/admin/decap/` (pinned with Subresource Integrity), so the admin page loads nothing from other sites. `src/pages/admin/config.yml.ts` builds the CMS config from the content files' own shape.
- Sign-in is GitHub OAuth served by this site (`/api/auth/`, `/api/callback/`, `src/lib/oauth.ts`). No third-party auth service. GitHub decides who can edit: anyone with write access to the content repository.
- To turn it on: create a repository SafeHouse owns, a GitHub OAuth app under their GitHub organization with callback `https://<their-domain>/api/callback/`, then set `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` (if the site isn't the repo root), `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in their hosting. See `.env.example`.
- Drafts open a pull request (editorial workflow); publishing merges it and the site redeploys.
- Remove an editor by removing their repository access. Rotate the OAuth secret in GitHub and the host if it ever leaks.

## Form email

**Before setting any email provider key, add a Vercel Firewall rule on SafeHouse's project:** path starts with `/api/forms/`, method `POST`, 5 requests per 10 minutes per IP, action deny (429). Without it, a bot can flood SafeHouse's inbox through their own authenticated sending domain (security review finding 1; Day 2 had the same gap).

Then set `FORMS_FROM` (a sender on a verified domain), `FORMS_TO` (a role address SafeHouse monitors) and either `SENDGRID_API_KEY` or `RESEND_API_KEY` (mail-send scope only). Without them the form sends nothing and shows the information line.

- **Controls in the code:** requests must carry this site's own `Origin` header (scripts that omit it get 403); a best-effort limit of 5 posts per 10 minutes per IP per function instance (429; instances aren't shared, so this is no substitute for the firewall rule); a honeypot field; a 32 KB size limit. Visitors' addresses are only ever a Reply-To, never a recipient.
- **The provider sees message bodies.** SendGrid or Resend receives and stores each message, and a survivor may write about their situation. SendGrid open and click tracking are switched off in each request (`tracking_settings`); with Resend, leave open and click tracking off on the domain. Choose a provider SafeHouse is comfortable holding that text, and set its log retention as short as it allows.

## Old URLs and redirects

`docs/url-map.csv` lists all 44 old URLs (29 kept, 15 permanent redirects). `pnpm redirects` turns it into `vercel.json` (and recomputes the Quick exit CSP hash). Squarespace URLs had no trailing slash; each one answers a single 301 to the same path with a slash. Re-run `node scripts/check-redirects.mjs <url>` after any change, and after a domain cutover against the real domain.

To re-crawl: `python3 scripts/crawl.py` (writes `docs/crawl/`), `python3 scripts/extract.py`, then `python3 scripts/build-url-map.py`.

## Domain and search

- The preview is noindexed twice: `<meta name="robots" content="noindex, nofollow">` on every page while `PUBLIC_INDEXABLE` is unset, and an `X-Robots-Tag: noindex, nofollow` header that `vercel.json` sends only on `*.vercel.app` and `*.elf.rolln.ai` hosts.
- **At cutover to safehouse-denver.org** (only with SafeHouse's written agreement, and not before Colorado Gives Day, December 8, 2026): set `PUBLIC_INDEXABLE=true` and `SITE_URL=https://www.safehouse-denver.org` in their project, delete the two `X-Robots-Tag` header blocks from `scripts/redirects.mjs` if you like (they never match their domain anyway), turn the preview-host redirects off (`REDIRECT_PREVIEW_HOSTS=false pnpm redirects`), rebuild, and check `curl -sI https://www.safehouse-denver.org/ | grep -i x-robots-tag` returns nothing.
- `PUBLIC_INDEXABLE=true` also removes the "Volunteer-built preview" note.

### The demo note

`src/components/DemoNote.astro`, settings in `src/lib/demo-note.json`: a one-line strip at the top (in the page flow, never over Quick exit) and "About this preview" in the footer with the GitHub link, an offer to help (haydn@rolln.ai), the Elf Day series link, and a line saying the Spanish page is a draft.

## Maintain the site

- `pnpm outdated` monthly; keep Astro and the Vercel adapter current. Decap upgrades: see `public/admin/decap/README.md`.
- **Turn on Dependabot or Renovate** on SafeHouse's repository. `pnpm audit --prod` reports advisories in `tar` 7.5.24, pulled in by `@astrojs/vercel` → `@vercel/nft` at build time only (file tracing, no untrusted archives). Accepted for the preview; it clears when `@vercel/nft` moves to tar 8. Re-run `pnpm audit --prod` before launch.
- Everything is in Git, so the repository is the backup.
- Watch: the safety test and redirect check after each deploy; Lighthouse mobile ([docs/lighthouse.md](docs/lighthouse.md)).

## What the build cost

Token ledger: `usage.json` (written by `elf-usage.py` on Dec 3, 2026, about 8:20 AM MT, synced into `src/content/days/03-safehousedenver.json` by `pnpm days:sync`), shown on the Elf Day hub's day page. Cost equivalent at public API list rates, not the amount paid.

| Role | Model | Output tokens | Total tokens | USD equivalent |
| --- | --- | ---: | ---: | ---: |
| Builder (incl. its research subagent) | Claude Opus 5.5 | 328,853 | 103.27 M | $32.42 |
| Art direction | Claude Fable 5.2 | 60,106 | 3.66 M | $5.97 |
| Design review | Claude Fable 5.2 | 47,714 | 6.03 M | $6.27 |
| Security review | Claude Opus 5.5 | 24,214 | 3.84 M | $2.15 |
| v2 redesign: art direction and build | Claude Fable 5.2 | 121,501 | 18.65 M | $13.41 |
| v2 design review | Claude Fable 5.2 | 34,502 | 2.26 M | $4.07 |
| v3 concept: art direction and build | Claude Fable 5.2 | 165,871 | 20.05 M | $16.88 |
| v3 design review | Claude Fable 5.2 | 54,915 | 4.54 M | $6.14 |
| **Total** | | **837,676** | **162.3 M** | **$87.31** |

The two v3 threads together: 24.6 M tokens, $23.02. The v3 build thread was still finishing (commit, push, report) when the ledger was cut, so its last messages are not counted.

## Design and security reviews

[docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md), written by separate review threads, with the fixes made.

## v2 redesign (Dec 3, 2026)

The owner asked for the site to look like SafeHouse Denver's current site, tidied, instead of like the two earlier Elf Day sites. v2 changes how every page looks. It does not change the content, the safety behaviour, the redirects, the CMS or the security work described above.

- **Direction:** [docs/v2/art-direction-v2.md](docs/v2/art-direction-v2.md). Style board: [docs/v2/style-board-v2.md](docs/v2/style-board-v2.md), tile [docs/v2/style-tile-v2-1440.png](docs/v2/style-tile-v2-1440.png). Comparison shots of their site, Day 1, Day 2 and v1: [docs/v2/compare/](docs/v2/compare/).
- **Hero photograph:** `src/assets/hero/im-a-survivor.png` is SafeHouse Denver's own home-page image ("I'M A SURVIVOR."), fetched at original size (2500×1073) from their Squarespace site on Dec 3, 2026. The build writes AVIF and WebP in five widths plus a phone crop (`src/lib/hero.ts`) and preloads it. **For SafeHouse to confirm:** that they hold the licence for this photograph for web use, as they already use it on safehouse-denver.org. To change the hero, replace that file with another 2500px-wide image; if the new picture has no lettering, the phone crop in `src/lib/hero.ts` can go.
- **Font:** Open Sans (variable, SIL OFL 1.1) in `public/fonts/`. Literata and Hanken Grotesk are removed. Open Sans is the lettering in the hero photograph.
- **Colour:** their purple `#8A4A95` as flat bands and buttons (white on it is 6.0:1), `#6B2C76` for links, white ground. A night set follows the phone's dark mode, as in v1. At night the logo is drawn in white with a CSS filter, so item 10 under "Things for SafeHouse Denver to confirm" (a transparent logo) is no longer needed for dark mode; a vector file would still be sharper.
- **News photos:** news cards on the home page and the news index show no photographs. A post's cover shows on its own page unless `showCover: false` is set in the post (CMS: "Show the photo on the post page"). It is off for three posts whose covers are stock photographs of people (Steady Survivor Support, Love is Respect, To Celebrate Women). SafeHouse can turn any of them back on.
- **Spanish page:** the five header labels on `/es/` are now Spanish (Obtener ayuda, Servicios, Participar, Acerca de, Donar). These are draft translations like the rest of that page and need the same review.
- **Share image:** `public/og/home.png` is rebuilt in the v2 style by `pnpm og` (their photograph over a purple band with the crisis line).
- **Review:** [docs/v2/design-review-v2.md](docs/v2/design-review-v2.md) (independent, no high findings, 5 medium, 9 low). All 14 are fixed; the table is in [docs/design-review.md](docs/design-review.md) under "v2 redesign".
- **Checks added:** `node scripts/check-v2-layout.mjs <url>` (no sideways scroll at 195px and 320px; the donate button and the crisis number inside the first screen) next to the existing `check-redirects.mjs` and `test-safety.mjs`. Results on the preview: [docs/v2/safety-test-v2.txt](docs/v2/safety-test-v2.txt), [docs/v2/layout-check-v2.txt](docs/v2/layout-check-v2.txt), [docs/redirect-check.md](docs/redirect-check.md) (the v1 run is kept as `docs/redirect-check-v1.md`), Lighthouse in [docs/lighthouse.md](docs/lighthouse.md).
- **Captures:** the hub's `after-*.webp` captures are now v2. The v1 captures are kept beside them as `after-v1-*.webp` with their manifest in `captures-v1.json`. Compare image: `handoff/safehousedenver-before-after-v2.png`.

## v3 concept (Dec 3, 2026): "The light is on"

The owner found v2 too close to SafeHouse Denver's current site and asked for a much more creative concept. v3 changes how every page looks and how the home page works. The safety behaviour, redirects, CMS and security work above are unchanged.

- **Earlier versions:** tag `safehousedenver-v1` = `1ded700`, tag `safehousedenver-v2` = `b240806` (both pushed).
- **Process and choice:** [docs/v3/references.md](docs/v3/references.md) (nine reference sites), [docs/v3/concepts.md](docs/v3/concepts.md) (three concepts with screenshots in `docs/v3/concepts/`), [docs/v3/art-direction-v3.md](docs/v3/art-direction-v3.md) (concept A chosen, with a comparison against Day 1, Day 2, v1, v2 and their live site).
- **Home page:** asks "What do you need right now?" with five choices inside the house from their logo, and the amber call as the house's last row. The choices open `/help/in-danger/`, `/help/safe-place/`, `/im-experiencing-abuse/` ("I want to talk to someone"), `/someone-i-know-is-experiencing-abuse/` ("I’m helping someone else") and `/donate/`. Donors and the community have their own house below the first screen.
- **One name per page.** The menu, footer, 404 and the house beside each page use the home page's five choices, in the same words and order (`nav` in `src/lib/data.ts`). The two old help pages keep their URLs and their words and are now two of the paths, so nothing is duplicated and no old URL redirects anywhere new.
- **New pages:** `/help/in-danger/`, `/help/safe-place/` and four Spanish drafts (`/es/peligro/`, `/es/lugar-seguro/`, `/es/hablar/`, `/es/ayudar/`). The 44-row URL map is the same; every old URL still lands in one hop.
- **The house on every page.** `src/components/House.astro` draws it (roof at the logo's pitch, never wider than 480px, amber call as the last row). `HelpAside.astro` puts one beside every reading page with that section's pages as rows; Services lists its four services and safety planning; the donate panel, the contact form and the appeal's gift box are houses.
- **Top of the page.** `src/components/Notice.astro` is one line: "Safety alert" (and "Preview" on the demo). Opening it shows the Hotline's sentence with its source, Browse more safely, 911 and the preview note. It replaces the separate preview strip and safety strip.
- **Call bar.** Fixed at every size, including a phone at 200% zoom (one 44px line with the number). On pages where the house on the first screen already holds the amber call, the bar is an amber outline.
- **History.** Home choices and "All options" replace the current history entry (`data-replace`, handled in `src/scripts/site.ts`). A reader who came in through the home page and uses Quick exit does not get back to the site with Back. A reader who moved between pages by ordinary links (menu, footer, community pages) can still reach an earlier page with Back; the browse-safely page says so, and `test-safety.mjs` reports that case as "limit", not "ok". With JavaScript off the links are ordinary links.
- **Content for the paths** is SafeHouse Denver's own wording, read from the same files as the Services and help pages, so it is edited once. The new labels are in `src/content/pages/help-paths.json` (CMS: "Home question and help paths") and the Spanish drafts in `src/content/pages/es-paths.json` (CMS: "Spanish help paths (drafts for review)").
- **No text or chat line is claimed.** SafeHouse Denver publishes none. "Other ways to reach help" lists the National Domestic Violence Hotline's numbers, including its text line, under the Hotline's name.
- **"A safe place to stay" promises nothing.** It says, in their words, that openings are first-call, first-serve and that an Advocate arranges entry if space is available.
- **Colour and type:** plum `#1B0F21`, their purple `#8A4A95`, amber `#FFC759` for calling only; Lexend (SIL OFL 1.1) in `public/fonts/`. Open Sans and the v2 hero photograph are removed.
- **Motion:** one 160ms cross-fade between help pages only (CSS cross-document view transition; only night-ground pages opt in), off with `prefers-reduced-motion`. The Quick exit script is unchanged, so the CSP hash is unchanged.
- **Captures:** the hub's `after-*.webp` captures are now v3 (copies kept as `after-v3-*.webp`). v2 is kept as `after-v2-*.webp` with `captures-v2.json`, v1 as `after-v1-*.webp` with `captures-v1.json`. Compare image: `handoff/safehousedenver-before-after-v3.png`.
- **Share image:** `public/og/home.png`, rebuilt by `pnpm og` (plum ground, the house with the crisis line; no photograph). It needs Playwright from the repo root.
- **Checks:** `node scripts/check-v3-layout.mjs <url>` replaces the v2 layout check: no sideways scroll at 195px and 320px on 24 pages; all five choices, the amber call and the donate button inside the first screen; at 195×422 (a phone at 200%) the crisis line and the h1 inside the first screen on every page; a choice visible on a phone on its side; the roof at 4:1 and no wider than 480px. `test-safety.mjs` covers the new pages at 195×422, 320, 390, 844×390 and 1440.
- **Review:** [docs/v3/design-review-v3.md](docs/v3/design-review-v3.md) (independent; 1 high, 6 medium, 9 low). The fixes table is in [docs/design-review.md](docs/design-review.md) under "v3 concept".

### New strings in v3 for SafeHouse to approve

| Where | String | Notes |
| --- | --- | --- |
| Home | "What do you need right now?" | The question |
| Home choices | "I’m in danger", "I need a safe place to stay", "I want to talk to someone", "I’m helping someone else", "I want to give" | Also the headings of the pages they open |
| Help paths | "All options" (back link), "What happens next", "Immediate danger", "Emergency" (above 911), "Call 911", "All safety planning lists", "Emergency Shelter, in full" | Labels |
| Top line | "Safety alert", "Preview" | The Hotline's sentence is inside the disclosure |
| Menu and the house beside pages | "Get help", "Services and learning", "Get involved", "About", "Our services", "On this page"; skip link "Call the crisis line (303) 318-9989"; on `/es/` "Menú en inglés" | Group labels |
| Home, lower | "For donors and the community" | Heading above their own page names |
| `/es/` | "¿Qué necesita en este momento?", the four Spanish choices and every sentence on the four Spanish path pages | **Machine-assisted drafts**, marked "Borrador". A native speaker on staff must review them. "Quiero donar" leads to the English donate page and says so |
