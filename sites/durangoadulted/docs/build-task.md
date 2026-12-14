# Day 14 build task: Durango Adult Education Center, full site

This is the brief for the build thread (`Elf Day: durangoadulted build`). It is self-contained. Work alone: no subagents, no questions. Make sensible calls and write them down in `HANDOFF.md`.

## The decision

Haydn picked the **gpt** concept, "Side by Side," and asked for the full site. Two changes were made to it with him on Dec 14, 2026 (commits `c5ee7da` and `76ebfaa` on `t3/day-14-durangoadulted`), and the revised concept is the approved direction:

- **The two programs are two separate choices, never one path.** Haydn didn't like that "Earn your diploma. Improve your English." read like "learn English to earn your diploma." Each half now sits under its own audience label ("No high school diploma?" and "Learning English?"), with its own link, and on phones the two sit side by side with a thin rule between them. Keep that separation everywhere the two programs appear together (home, Classes, Register, Donate). Never write or lay out copy that implies one program leads to the other.
- **Citizenship tutoring sits under the English side.** In the hero it's a smaller link below "English classes." The live site has no citizenship page, so the full build adds a **Citizenship** section on the ESL page at `/esl-durango/#citizenship`, built only from the org's own words (see "Citizenship" below), and the hero link points there.
- **A deslop pass:** no italic accent words in section headings (only the hero pair keeps them), no emphasis added inside quotes, and no invented headings or button labels. Keep that standard on every page.

Keep the concept's look: the rail-poster first screen (the graduate and her tutor cut out over the orange sun, the San Juan valley illustration, the two choices either side), the plum "Classes are free." band with both phone numbers, Fraunces and Atkinson Hyperlegible, the railroad track, and the accordions. Carry the same system to every inner page. Day 13's lesson applies: a strong first screen doesn't carry the rest of the site. Inner pages need the same type scale, grid, and spacing as the home page, with one body measure of about 60 to 75 characters.

## Read first

1. `sites/durangoadulted/concepts/gpt/`: `index.html`, `style.css`, `menu.js`, `README.md`, and its `assets/`. This is the design. Port it, don't redesign it.
2. `sites/durangoadulted/docs/brief.md` (all of it: contacts, brand, what's broken, the inventory, suggested edits), `docs/photos.md` (photos in `docs/photos/`, logos in `docs/photos/brand/`), `docs/url-map.csv`, and the crawl in `docs/crawl/` (every page and post as Markdown, plus `_index.json`, `_images.json`, and `_links.json`). Use only these words and facts. Don't fetch durangoadulted.org; everything you need is local. If something is truly missing, say so in `HANDOFF.md` rather than fetching or inventing.
3. `BUILD_STANDARD.md` (all of it) and `docs/LESSONS_LEARNED.md` (all of it, especially Days 8, 10, 11, 12, and 13).
4. `docs/science-led-design.md`.
5. The Day 13 site, `sites/mowboulder/`, is the most recent finished build. Reuse its project skeleton where it fits: Astro, pinned exact versions, Decap CMS vendored under `public/admin/decap/`, the GitHub OAuth functions switched off on demo hosts, `src/lib/links.ts` and `link-hosts.json` (editor links checked at build, Donate pinned), the build-time checks in `scripts/` (contrast, uploads, guards, vendor, CMS config, copy, links, redirects, overflow, focus, motion, dates, axe, edges, map), `scripts/release.mjs` and `finalize-output.mjs`, `robots.txt.ts`, and the `vercel.json` headers and CSP. Read its `HANDOFF.md`, `docs/design-review.md`, and `docs/security-review.md` so you start with its fixes already in. Don't copy any of its look, words, or component designs.

## What to build

An Astro site in `sites/durangoadulted/`, next to the existing `docs/`, `concepts/`, and `gallery/`, which stay as they are. Static output, Vercel, Node 24, pnpm 10.28.2 (`packageManager`), every dependency pinned exactly, and a committed lockfile.

### Pages and paths

Every row in `docs/url-map.csv` is `todo` now. Give each one exactly one status (`kept`, `301` to one specific page, or `410` with a reason) and implement it.

- **Keep** the real pages at their old paths, with their own words from the crawl, tightened and arranged, never invented. That includes the home page, GED (Durango and Cortez), ESL (Durango and Cortez), the Spanish ESL page (`/esl-programa-espanol-durango/`, in Spanish, `lang="es"`), Register, Why study with us, BOOST, Community Education, Pearson VUE testing, Our mission, Our staff, Volunteer, Donate (`/donate-now/`), Sponsorship, Contact, Spellebration, the calendars, the orientation video pages, the blog index, and every blog post at its own path.
- **301** the WordPress leftovers to the one page that matches: category and tag archives (to the blog index or the matching program page), `/element_category/` builder pages, the unused `/donation-form/` (to `/donate-now/`), the "Password Page Redirect" page, and the "remove-term" junk tag. Never to the home page unless it truly is the match, and say why in the notes.
- **410** only for content that is truly gone (for example a 2020 registration form or the 2014 to 2019 strategic plans, if nothing replaces them), with the reason in `notes`.
- One hop, no chains, no trailing-slash bounce. Keep `docs/url-map.csv` and the config in sync.

Header: keep the concept's nav (Classes menu, About, Volunteer, En español, Donate, and the solid "Register for classes" button). On phones, keep the concept's call to action row and a large tappable phone number on every page.

### Citizenship

The live site has no citizenship page. Build the ESL page's `#citizenship` section from these, and only these:

- `docs/crawl/esl-durango.md`: "volunteer tutors provide one-on-one assistance with English reading, writing, conversational skills, citizenship study and basic literacy."
- `docs/crawl/donate-now.md`: "$725 Covers the expense for one student to apply for U.S. Citizenship."
- `docs/crawl/unspoken-courage.md`: "Inquire about our citizenship program with Libby Baumchen at lbaumchen@durangoadulted.org."
- The student stories about citizenship in the crawl (for example "The Sandcastle Citizen," "Two Suitcases," and "Leap to Freedom") as links. Stay off immigration politics.

The home page hero's "Citizenship tutoring" link goes to `/esl-durango/#citizenship`.

### Forms and outside services

- **Register.** Both JotForm registration request forms are dead ("Form is missing"), and registration is in person. The Register page says so in the org's words, gives both centers' phone numbers and hours, and links the orientation videos. No form. Never link the dead JotForms or the Spellebration form as registration. Record the change in `HANDOFF.md`.
- **Donate.** `/donate-now/` keeps the org's own page words and its "How Your Support Helps" amounts, with the PayPal hosted button (`https://www.paypal.com/donate/?hosted_button_id=8DGWJ5NL47JX2`) as the one solid Donate button, and Colorado Gives (`https://www.coloradogives.org/organization/DurangoAdultEducationCenter`) as a text link. Pin both hosts in `link-hosts.json`. Every Donate in the header and on pages goes to `/donate-now/`. QuickClick stays only where a page sells something that isn't a donation (the fun run or class carts), and is listed in `HANDOFF.md`.
- **Newsletter sign-up, the Spellebration team form, and the community education form** are Gravity Forms on the live site. On the demo hosts, don't post anywhere. Link to the org's own page for each, and record in `HANDOFF.md` what each becomes on their own domain. Day 11 lesson: demo forms must never reach real lists.
- **YouTube orientation videos:** use a click-to-load facade (no YouTube request until the visitor presses play), `youtube-nocookie.com`, and the CSP to match.
- **The academic calendar** is an image on the live site. Show it, with its text written out if it's readable in the crawl or photos, and add its dates to the CMS if you can read them; otherwise say so in `HANDOFF.md`.
- Every other outside link (Pearson VUE, GED.com, Microsoft and Google Forms, social accounts, partners) is listed in `HANDOFF.md` with what it became. Nothing silently dropped.

### Facts that conflict

Don't pick a side on the org's behalf. List each in `HANDOFF.md` under "Suggested edits":

- **Cortez address:** two different street addresses. Show Cortez's phone and "Monday to Thursday, by appointment only," with no street address, until the org confirms one.
- **GED exam fees:** "$43.50" for each of four tests, shown as a "$150.00" total. Show the per-test fee as written, and don't show a total.
- **ESL days** differ between the English and Spanish pages. Show each page's own days on that page.
- "36 years," "Pierson Vue," and "high equivalency diploma": quote as written where they appear verbatim, and list them.

### CMS (Decap, git-based)

What staff change during the year: **class schedules and session dates** for each program and center, **events** (Spellebration, the fun run, and others; hide by date automatically with no rebuild, as Day 11 does), **blog posts** (student stories), **staff**, the home page's copy, contact details, hours, and the donate amounts. Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

- One container and one twelve-column grid for every section on every page (the concept's), with edges checked at 1440, 1280, 1024, 768, and 390.
- Role tokens, and `scripts/contrast.mjs` declaring every text and UI pair and failing the build below 4.5:1 for text or 3:1 for UI. Orange and lime carry plum or near-black text only, never white. Teal with white is 4.55:1, so keep teal off small white text.
- Adult learners and English learners: body at least 19 px on phones, tap targets at least 48 px, short sentences kept as the org wrote them, no thin gray text, no tiny caps, and no meaning carried by color alone.
- Motion: one signature motion that means something here (the concept's sun and train, if it has scroll motion), CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Put `animation-timeline` in its own more specific rule after any shorthand (Lightning CSS folds it otherwise), and use `overflow: clip`, never `hidden`, around a `view()` animation. No load or hover animations beyond a simple arrow nudge.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page, not only the home page. Home page under about 450 visible words.
- No text over faces. No names on photos. Never use the photos `docs/photos.md` lists as stock, excluded, or unverified, and keep the jail-class photos off the home page.
- Writing rules: Oxford commas, no em dashes (and no spaced en dashes), the org's own words kept as they wrote them, and suggested corrections listed in `HANDOFF.md` under "Suggested edits."

### Demo requirements

- Noindex everywhere: the robots meta tag on every page and `X-Robots-Tag: noindex, nofollow` on every route and host.
- The "About this preview" note on every page: a volunteer-built concept, not the official site; the repo link (`https://github.com/rolln-ai/elf/tree/main/sites/durangoadulted`, since this is merging to main today); the first-person offer to help with haydn@rolln.ai; and the series link to https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- SEO and sharing: unique titles and descriptions, canonical URLs, sitemap, `robots.txt`, Organization (EducationalOrganization) structured data that matches visible content, custom Open Graph images (1200x630) from the org's own photos with real faces, and favicons from the logo's three figures.
- Speed: responsive images (AVIF/WebP), self-hosted fonts with their OFL texts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- No analytics or trackers of any kind.

## Deploy

The Vercel project is `elf-durangoadulted` (team rolln, Git-disconnected), already attached to `https://durangoadulted.elf.rolln.ai/` with DNS and a certificate in place. It currently serves the concept gallery, which has moved to its own project (`elf-durangoadulted-concepts`), so your site replaces it there. Run `vercel link --yes --project elf-durangoadulted --scope rolln` in `sites/durangoadulted/` (not `gallery/`) **before** any `vercel pull` (Day 12 lesson), and deploy with the release script pattern (`vercel build --prod`, then `vercel deploy --prebuilt --prod`) from a clean, pushed tree. Keep `.vercel/` and any pulled `.env` files gitignored and never committed. After each deploy, check that both hosts return 200 with the `X-Robots-Tag` header, run the redirect check against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), deployed to `elf-durangoadulted`.
- `HANDOFF.md` (run, edit, deploy, own the CMS and auth, maintain, remove noindex at cutover, the forms and embeds inventory and what each became, suggested edits), `README.md`, `docs/redirect-check.md`, and an updated `docs/url-map.csv`.
- `docs/design-review.md` and `docs/security-review.md` are written by separate review threads later, so don't write them. Do leave a short "Brand rationale" section in `HANDOFF.md` (type, color, layout, motion, and the style-board idea it borrows, if any) for the design reviewer to check.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes (nothing under `src/` at the repo root, no day file). Don't touch durangoadulted.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Work on a branch `t3/day-14-durangoadulted-build` started from `t3/day-14-durangoadulted`, commit as you go, and push it.

## Finish

End your final message with: the branch and last commit SHA, the live URLs, every page path and its status, the `pnpm build` result, the redirect check result, what's in the CMS, the forms and embeds and what each became, anything you couldn't finish, and the judgment calls you made.
