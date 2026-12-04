# EFAA rebuild: handoff

A volunteer-built rebuild of [www.efaa.org](https://www.efaa.org/) for Elf Day (Day 3, Dec 3, 2026). Preview: https://efaa.elf.rolln.ai/ (noindexed). Code: this folder. It reuses EFAA's own words, photos, forms and Spanish pages; nothing about EFAA was invented. Sources for every figure and story are in [docs/inventory.md](docs/inventory.md).

## v2 design pass (Dec 3, 2026)

The design was redone the same day after Haydn's review. v1 is recoverable at the git tag **`efaa-v1`** (commit `80464ab`). Full notes, the three hero comps, before and after captures and the checks are in [docs/v2/README.md](docs/v2/README.md). An independent review followed (19 findings, on branch `t3/efaa-v2-review`); every one is answered in that file under "Review fixes". The headings were then changed from League Gothic to Source Serif 4 ("v2 typography" in that file); v2 before that change is the tag **`efaa-v2`** (commit `fbea30b`). The palette then changed from navy and blue to deep teal ("Palette 3, deep teal" in that file); the serif build with the navy palette is the tag **`efaa-v2-serif`** (commit `6a170f8`). A polish pass followed Haydn's four notes on the teal demo ("Polish pass" in that file); the teal build before it is the tag **`efaa-v2-teal`** (commit `8ea93b3`). The live demo is built from commit `832e426`.

- **Type.** Headings, the hero quote, proof numbers and gift amounts are Source Serif 4 semibold (`public/fonts/source-serif-4-display.woff2`, 32 KB, OFL, weight 600 only). Everything else is Libre Franklin. The file covers English and Spanish; if a heading ever needs a character outside Latin-1 (for example ő or ś), cut the file again from the upstream font (the fonttools commands are in [docs/v2/font-comps/README.md](docs/v2/font-comps/README.md)). The hero quote sizes itself to its column so it always sets as its two lines; check with `node scripts/quote-sweep.mjs <url>`.
- **Colour.** EFAA's own two colours and nothing else: the seal gold `#B1841D` and the teal from efaa.org, deepened to an ink `#0F2F33` for text and the band and to `#0E6B62` for the filled button and focus ring. All of it is in `src/styles/tokens.css` (the button colour is the token `--blue`; the name was kept). Gold is for rules and marks only: white on it is 3.39:1, so it must never be a button or text. After any colour change run `node scripts/contrast.mjs <url> / /donate/ /es/`; it fails if any text is under AA. Why teal, with the two palettes that were turned down: [docs/v2/color-comps/README.md](docs/v2/color-comps/README.md).
- **Header.** A utility row (today's hours, Hours & location, phone, News, English / Español) and a main row (Food bank, Ways to give, Volunteer, About, Blog, then Get help and a filled Donate). Donate is filled on every page, English and Spanish. Ways to give goes to /donate/funds/. The main row sticks and its bar condenses from 84px to 60px on scroll. On phones the whole header is 118px and the phone number is always one tap away.
- **Hero.** Telma's words in white on an ink band, her photograph breaking out of the band, and a give card on the band's edge: Monthly pre-selected, $25 / $50 / $100, "Give $50 monthly". One press opens EFAA's real Blackbaud form on /donate/ with that amount and frequency filled in (`/donate/?frequency=monthly&amount=50&open=1`). The form cannot load on the home page itself, because only the donate routes' CSP allows Blackbaud. Without JavaScript the card is a plain form to /donate/.
- **Three doors.** Under the hero: I need help, I want to give, I want to volunteer. Each is a card with EFAA's sentence and one button; the whole card is clickable and the phone number is a tap-to-call link. Edit the sentences and button labels in the CMS (Home page, Three doors).
- **Our impact.** 7,921 people, 95 households housed, 589 volunteers and 89% of expenses to programs on the teal band, each from the 2025 Annual Report, then three badges: the Charity Navigator rating, Since 1918, and 501(c)(3) with the tax ID. Each number has a bold phrase and one line under it (CMS: Home page, Proof numbers). Only use figures EFAA has published.
- **Our services.** Four cards with EFAA's photographs on the home page and six rows on /get-help/, every one with an image in the same frame and a link line. Financial assistance uses the photograph from the top of EFAA's own Financial Assistance page (`financial-assistance-desk.jpg`; it is only 1140 x 400, so send the original if you have it). **Brand tile substitution:** Resources on /get-help/ has no photograph, because EFAA's own Resources page uses a stock image; it shows the gold seal on teal (`src/components/BrandTile.astro`). Send a real photograph and add `photo` and `alt` to that row in `src/pages/get-help/index.astro` to replace it. The blog and history lists use a pale version of the same tile for a post with no photograph when other posts on that page have one. **Donate band** near the end with the full ledger, the Colorado Gives match (hides itself after Dec 8) and the tax credit. **Partners** by name, as on www.efaa.org.
- **Motion.** The proof numbers count up as they are revealed while their gold rules draw in, the service cards and the video and story blocks rise in, gift amounts answer a choice, the header condenses. Nothing else fades and the hero renders at once. `public/js/motion.js`, 5.2 KB, no library. All of it stops under reduced motion and the page reads the same without JavaScript.
- **Inside pages** use the same ink band with the page's photo in a 5:4 frame; help pages carry their action in a white card on it. To set where a photo is cropped, add `position` (for example `32% 30%`) to its entry in `src/lib/page-photos.ts`.
- **Charity Navigator.** The home page prints "Four-Star Charity, 95%" as text with a link to EFAA's profile (`donate.json`, `proof`). Recheck the score after each new Form 990.

### Video

- The home page plays EFAA's own YouTube video `5PvZd7_nGlE` ("Life Happens. EFAA Is Here When You Need It."); /es/ plays `pe6B9sFN0kk`. Both use a facade: a self-hosted poster the full width of the page and a labelled play control in its lower left corner. The English poster is the still EFAA uses for this video on www.efaa.org (`src/assets/photos/onek-portrait.jpg`; CMS: Home page, Video, Poster); the Spanish one is the video's own thumbnail. Nothing loads from YouTube until a visitor presses play, and then it loads from `www.youtube-nocookie.com`.
- The CSP allows that frame on `/` and `/es/` only (`vercel.json`, the `/(|es/)` rule). To put a video on another page, add its route there and to the public rule's exclusion list.
- To change the video: CMS, Home page, Video (the 11-character id and the title), and replace the poster in `src/assets/video/<id>.jpg` (the import is at the top of `src/pages/index.astro`).
- **A looping hero clip is wired and off.** EFAA has no video file it can host (its media library has no mp4). If EFAA supplies 8 to 15 seconds of silent footage, put `hero.mp4` and `hero.webm` in `public/video/` and set `heroLoop` in `src/content/settings/home.json` to `{ "enabled": true, "mp4": "/video/hero.mp4", "webm": "/video/hero.webm" }`. The photograph stays as the poster; the clip is muted, loops, plays inline, pauses off screen and never plays under reduced motion (`src/components/HeroLoop.astro`).

### Design checks

```sh
node scripts/shoot.mjs https://efaa.elf.rolln.ai/ out/home          # first views at 1440, 1024, 390
node scripts/probe.mjs https://efaa.elf.rolln.ai/                   # horizontal overflow at five widths
node scripts/states.mjs https://efaa.elf.rolln.ai out/states        # header, card, video, reduced motion, keyboard, zoom
node scripts/axe.mjs https://efaa.elf.rolln.ai path/to/axe.min.js out/axe.json / /donate/
node scripts/quote-sweep.mjs https://efaa.elf.rolln.ai/              # the hero quote is two lines at every width
node scripts/contrast.mjs https://efaa.elf.rolln.ai / /donate/ /es/   # every text run against its ground, AA or better
```

These use the repository root's Playwright (`pnpm install` at the root).

## What changed (v1)

- The first screen is a named EFAA family and their own words: Telma, “Now, I can sleep at night.” (her 2019 story). Statistics sit below a story, from the 2025 Annual Report.
- Three doors with help first: I need help, I want to give, I want to volunteer. Today's hours and the phone are in the utility row at the top of every page; the address is one tap away under Hours & location.
- One donate page. **Monthly is pre-selected** and One time is one tap away; each amount row shows EFAA's own impact line where EFAA published one ($50 feeds a family for a week, $100 supplements a family for a month), the yearly total and the exact Colorado tax credit. The button states the gift ("Give $50 monthly") and opens EFAA's real Blackbaud form under it with that amount filled in.
- The real Colorado Gives Day 2026 match (Colorado Gives Foundation, new recurring gifts on ColoradoGives.org, 100% up to $100) shows inline until Dec 8, then hides itself. No modal, no countdown.
- Help pages carry the phone, the request form, hours, address and a Spanish link, and load no third-party scripts, maps or signup forms.
- Removed: the carousel, the newsletter popup over the hero, the cookie modal (nothing tracks visitors), the UserWay overlay (the site is built to WCAG 2.2 AA instead), Google Tag Manager, the welcome bar.
- Every old URL works: 280 kept, 426 one-hop 301s (docs/url-map.csv, docs/redirect-check.md).

## Run it

```sh
cd sites/efaa
fnm use            # Node 24 (.node-version)
pnpm install
pnpm dev           # http://localhost:4321
pnpm build         # static build in .vercel/output
pnpm serve:local   # serves the build with vercel.json's redirects and headers (port 4330, or pass one)
pnpm check:redirects http://localhost:4330
```

## Edit content

Decap CMS at `/admin/` (see [docs/cms-editor-guide.md](docs/cms-editor-guide.md)). Collections: hours and the closure notice, home page, giving (ledger amounts, match, tax credit), contact details, stories, blog, every page, history. Locally: `pnpm cms` and open http://localhost:4321/admin/.

Date-limited things hide themselves: the closure notice (`hours.json`, `alert.until`) and the match (`donate.json`, `match.until`), at build time and again in the visitor's browser (Denver time).

## Deploy

Vercel project **`elf-efaa`** (team rolln, `prj_Fp2us0SSt0vUlp3ZwHdHo4VgvviV`, Node 24.x), Git-disconnected. Deploy by hand from this folder:

```sh
vercel link --yes --project elf-efaa --scope rolln   # once
vercel pull --yes --environment=production --scope rolln
vercel build --prod --scope rolln
vercel deploy --prebuilt --prod --scope rolln
```

- Env: only `SITE_URL=https://efaa.elf.rolln.ai`, as a **Config** variable (`vercel env add SITE_URL production --type config`). Secret variables pull back as placeholders and break `vercel build`.
- Deployment Protection: preview deployments only.
- Domain: `efaa.elf.rolln.ai`, DNS-only CNAME `efaa.elf` → `84c1760ffe86a975.vercel-dns-016.com` in Cloudflare (added Dec 3). `elf-efaa.vercel.app` and `elf-efaa-rolln.vercel.app` answer one 301 to the same path on the demo host (`REDIRECT_PREVIEW_HOSTS=false pnpm redirects` turns that off).

For EFAA's own deployment, connect this folder's repository to their Vercel (or Netlify) account with Git so every CMS publish redeploys, and add a daily scheduled redeploy.

## Donations, tickets and forms (all EFAA's existing accounts)

| What | Processor | Where it lives now |
| --- | --- | --- |
| Monthly gift (default) | Blackbaud form `20d49f37-…` | /donate/ ledger, /donate/give-monthly/ |
| One-time gift | Blackbaud form `1e631ec3-…` | /donate/ ledger, /donate/give-now/ and the campaign pages |
| PayPal / Venmo, QR, event, giving tree | Blackbaud forms `46c2053c-…`, `b9d38c29-…`, `deeffb2b-…`, `9ccfb5b7-…` | Their own pages, unchanged paths |
| Event tickets | Blackbaud registration `a79f8b19-…`, `f45a497a-…`, `1effa3ea-…` | Ticket pages, unchanged paths |
| Colorado Gives, Funraise, JustGiving, Vehicles for Charity, wish lists | External | Links |
| Help request, food bank reservation, food donation | Jotform | Links (not embedded) |
| Newsletter | Mailchimp list `42d0290cac` | Footer form, same list |
| Volunteer application and login | Volgistics | Links |

Full ids and every page are in [docs/inventory.md](docs/inventory.md). Blackbaud loads only on the donate and ticket routes, only when a form is near the screen, under a CSP that allows only `sky.blackbaudcdn.net` (loader), `host.nxt.blackbaud.com` (the form frame) and `payments.blackbaud.com` (checkout) there. Everything else Blackbaud uses (Stripe, reCAPTCHA, its analytics) runs inside its own frame and is listed on the privacy page. `pnpm build` fails if a page gets a Blackbaud form without being on that CSP's route list (`scripts/lint-content.mjs`). Every other page allows no third-party script.

Not carried over as embeds, with what to do:

- **Double the Donation** employer-match search is embedded on /donate/employer-matching/ and /donate/funds/ only, with EFAA's own public plugin key, under its own route CSP (`doublethedonation.com`, plus the two CDNs its widget styles load from).
- **Adopt a Shelf** (Gravity Forms on WordPress) and the **contact form** (Contact Form 7): WordPress-only. Rebuild Adopt a Shelf in Jotform; the contact page already gives the phone and info@efaa.org.
- **Google Maps and Teamup** iframes: removed from help pages on purpose; the address links to Google Maps.

## The tax credit and the match (checked Dec 3, 2026)

- HCTC: 25% Colorado credit for non-rural projects, $100 cash minimum, $100,000 per taxpayer per year ([doh.colorado.gov/hctc](https://doh.colorado.gov/hctc)). EFAA's page says the minimum rises to $500 for tax year 2027; the state page doesn't say so yet. Donors claim it by writing "HCTC" in the form's comments and emailing donations@efaa.org; the Blackbaud form has no field for it, so the site says so instead of showing a checkbox that would do nothing.
- Year-end match: **not shown.** /donate/double-your-impact/ still describes the 2025 Niveau Philanthropy match as met. If EFAA has a 2026 year-end match, enter it in the CMS (giving → match) with its matcher, cap and end date.

## Before launch (EFAA to confirm)

- **Story consent.** Reconfirm consent for every named family: Telma (2019; her story mentions domestic abuse), Johanna and Ricardo (2021), Andrew “Que” Jones (2019), Robert, Matt and Rory, Beth.
- **Photographer credits** for the 2020 `ACP_EFAA` set and the OneK Creative shoot; captions say "Photo: EFAA" until then.
- **Per-dollar impact figures** beyond the $50 and $100 lines from the healthy food appeal.
- **A vector logo**; the roundel is cropped from the PNG.
- **Spanish.** Every Spanish page keeps EFAA's own Spanish copy. Telma's quote has no published Spanish version, so /es/ leads with EFAA's own line. The short interface strings below were written for the rebuild (not machine translated, but not EFAA's either) and need EFAA's approval; the Spanish preview note says so on the page:
  - Top strip and hours: "Abierto hoy", "Cerrado hoy.", "Horario lunes a viernes", "Banco de Comida desde las 12:00pm", "Horario de citas", "Recepción", "Horario del banco de comida", "EFAA está cerrada el primer miércoles de cada mes."
  - Help actions: "Hacer una reservación", "Las reservaciones no son obligatorias, pero se recomiendan.", "Alertas por mensaje de texto", "Todas las solicitudes de asistencia financiera deben enviarse a través de nuestro formulario de solicitud de ayuda financiera en línea." (adapted from EFAA's /recibir-ayuda/ sentence)
  - Footer and navigation: "Reciba noticias de EFAA", "Correo electrónico", "Suscribirse", "Empleo", "Recursos", "Comuníquese con nosotros", "Noticias e informes", "Ingreso de voluntarios", "Menú", "Principal", "Qué lo trae a EFAA", "Recibir ayuda en español"
  - Pages: "Solicitar ser voluntario", "Lea la historia de … (en inglés)", "Vea el video de EFAA en YouTube", "Blog en español", "Publicaciones de EFAA con información en español.", the /es/ door sentences (built from EFAA's /inicio/ and /ser-voluntario/ wording)
  - Captions and alt text: "Telma con sus dos hijos. Foto: EFAA.", "Telma abraza a su hija y a su hijo en una acera soleada de Boulder. Los tres sonríen.", "En el banco de comida de EFAA, 1575 Yarmouth Ave. Foto: EFAA.", "Una madre y su hijo eligen comida en los estantes del banco de comida de EFAA."
  - Buttons added Dec 3: "Pedir ayuda", "Donar ahora", "Ver oportunidades" (the three doors), "Más información" (service cards), "Reproducir el video", "Se carga desde YouTube cuando usted lo inicia"
  - Preview note: "Vista previa hecha por voluntarios…", "Acerca de esta vista previa" and its paragraph
- **Pages with no counterpart in the other language** (/es/recibir-ayuda/programa-de-ninos/, /es/recibir-ayuda/regalos-y-comida/, /donate/give-monthly/ and most give and blog pages): the language switch goes to the other language's home page.
- **Phone typo fixed:** the Spanish help pages printed 303.442.3024; the rebuild uses 303-442-3042. The Family Housing page's link pointed at 720-442-7813; the text and the rebuild use 720-422-7813.
- The Spanish home page on www.efaa.org shows older impact figures; the rebuild leaves them out.
- **Stale campaign pages.** /donate/double-your-impact/ (the 2025 Niveau Philanthropy match, met) and /donate/summer-match/ (the Leffingwell Foundation match to August 31) keep their URLs and forms. Their titles now say what EFAA's own text says (the match was met, or ran until August 31) instead of claiming a live match; summer-match is left out of the sitemap. EFAA to update or retire both.
- **Two SharePoint documents** (the /donate/food/ shopping list, the 2025 Stamp Out Hunger document) were private on www.efaa.org; send public versions.

## Own the CMS and auth

Decap CMS 3.18.0 is vendored in `public/admin/decap/` with an SRI hash. GitHub OAuth is served by this site (`/api/auth/`, `/api/callback/`). The preview's CMS points at the placeholder `YOUR-GITHUB-ORG/efaa-site` and has no OAuth keys, so sign-in answers 503 and nobody can edit the Elf Day repository through it. EFAA creates a repository it owns, sets `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` (`.env.example`), and editors with write access can publish. Drafts open a pull request (editorial workflow).

## Domain and search (cutover)

Don't move www.efaa.org before EFAA agrees in writing, and not before Colorado Gives Day (Dec 8, 2026).

1. **Copy the PDFs in first.** Until cutover the old PDF paths 301 to the originals on www.efaa.org (WordPress). Before switching DNS, install qpdf (`brew install qpdf`) and run `python3 scripts/pdfs.py` (157 files, about 245 MB): it strips author and XMP metadata from every copy. Skim the list for any PDF that names a participant and leave that one out. Then `python3 scripts/build-url-map.py && pnpm redirects` so they become "kept". `pnpm build` refuses to build with `SITE_URL` on efaa.org while any redirect still points at www.efaa.org, because those would loop.
2. Set `PUBLIC_INDEXABLE=true` and `SITE_URL=https://www.efaa.org` in EFAA's project. That removes the robots meta tag and the preview note. The `X-Robots-Tag` header in vercel.json only matches `*.vercel.app` and `efaa.elf.rolln.ai`, so it never reaches www.efaa.org. Remove the two preview-host redirect rules too.
3. Re-run `pnpm check:redirects https://www.efaa.org`.

## Security notes (from the security review, Dec 3, 2026)

- **HSTS** is sent with `includeSubDomains`. Before www.efaa.org moves here, check that no efaa.org subdomain is served only over http (mail webmail, a staging site); if one is, drop `includeSubDomains` from vercel.json first.
- **Dependencies.** `pnpm audit --prod` reports advisories in `tar` 7.5.24, pulled in at build time by `@astrojs/vercel` → `@vercel/nft`. Nothing in this site extracts untrusted archives, so the risk is accepted for now (as on Days 1 and 2). Turn on Dependabot or Renovate for the repository and take the `@vercel/nft` update that moves to tar 8.
- **Links.** Content links to mail-security wrappers (Proofpoint, Outlook Safe Links), staff OneDrive or SharePoint files and URL shorteners fail the build. The 62 links changed in the migrated content are listed in [docs/link-fixes.md](docs/link-fixes.md). EFAA to supply public versions of two SharePoint documents that were already private on www.efaa.org: the shopping list on /donate/food/ and the linked document on the 2025 Stamp Out Hunger post (both now plain text). Nineteen links to sites that serve only http are left as http.
- **Markdown** from the CMS is rendered with escaped attributes and a link allow-list (https, http, mailto, tel, site paths, anchors); `pnpm test` covers the payloads. Settings files are schema-checked at build time.
- **Referrers.** `Referrer-Policy: same-origin` everywhere except the Blackbaud form routes; every outbound link has `rel="noopener noreferrer"` (added at build time).
- **/fundraise/** now goes to /donate/; the Funraise campaign it used to open has ended, as have the ones four older stories linked (now /donate/).

## Maintenance

- Hours, closures, the match and the ledger: CMS. Blackbaud form ids: `src/content/settings/donate.json` and page frontmatter.
- Dependencies are pinned (`pnpm-lock.yaml`); update with `pnpm up` and re-run `pnpm build`.
- Backups: the content is in Git.
- Migration scripts (`scripts/crawl.py`, `scripts/migrate/`) are a record of where each line came from. Don't re-run them after launch: the CMS owns the content.
