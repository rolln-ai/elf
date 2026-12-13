# Day 13 build task: Meals on Wheels Boulder, full site

This is the brief for the build thread (`Elf Day: mowboulder build`). It is self-contained. Work alone: no subagents, no questions (make sensible calls and write them down in `HANDOFF.md`).

## The decision

Haydn picked the **opus** concept, "The noon window," and asked for the full site. He liked its header. On a first look he found everything below the header "compact and sloppy," so the section below the hero was rebuilt the same day (commit `5814488`) and that revision is the approved direction:

- The header and hero exactly as the concept has them: the sticky white header with the logo, four nav links, "Start meals (720) 780-3380", "Get meals", and the orange Donate button; the snowy doorstep photo; the amber band with the h1 and the plate clock whose fork hand sweeps 10:45 to 12:45 on scroll.
- Below the hero: one larger type scale (body 19 px on phones, 22 px on desktop), one section rhythm, the morning as a **timetable** (time in large numerals, words, photo, all sharing a top edge under a heavy rule, the 10:45 to 12:45 row's rule in amber), the story as one left column with the officer's words one sentence per line, photo and text sharing top edges, a larger weekday menu, and the café and market side by side, each led by its own photo.

Carry that same system to every inner page. Inner pages must feel as calm, roomy, and aligned as the revised home page. "Compact and sloppy" is the failure to avoid: small type, floating text in tall empty columns, lonely headings in narrow columns, and spacing that changes from section to section.

## Read first

1. `sites/mowboulder/concepts/opus/`: `index.html`, `styles.css`, `menu.js`, and `README.md` (including "Revision after review"). This is the design. Port it, don't redesign it.
2. `sites/mowboulder/docs/brief.md`, `docs/photos.md` (photos in `docs/photos/`, logos in `docs/photos/brand/`), `docs/url-map.csv`, and the crawl in `docs/crawl/` (every page's text, `_links.txt`, `_images.json`, the 2025 annual report and the December 2026 menu as text). Use only these words and facts. Don't fetch mowboulder.org (its robots.txt asks for 10 seconds between requests, and everything is local).
3. `BUILD_STANDARD.md` (all of it) and `docs/LESSONS_LEARNED.md` (all of it, especially Days 8, 10, and 11).
4. `docs/science-led-design.md`.
5. The Day 11 site, `sites/stfrancis/`, is the most recent finished build. Reuse its project skeleton where it fits: Astro, pinned exact versions, Decap CMS vendored under `public/admin/decap/`, the GitHub OAuth functions switched off on demo hosts, `src/lib/links.ts` and `link-hosts.json` (editor links checked at build, Donate pinned), the build-time checks in `scripts/` (contrast, uploads, guards, vendor, CMS config, copy, links, redirects, overflow, focus, motion, dates, axe), `scripts/release.mjs` and `finalize-output.mjs`, `robots.txt.ts`, `vercel.json` headers and CSP. Read its `HANDOFF.md`, `docs/design-review.md`, and `docs/security-review.md` so you start with its fixes already in. Don't copy any of its look, words, or components' design.

## What to build

An Astro site in `sites/mowboulder/` (next to the existing `docs/`, `concepts/`, and `gallery/`, which stay as they are). Static output, Vercel, Node 24, pnpm 10.28.2 (`packageManager`), every dependency pinned exactly, a committed lockfile.

### Pages

Every `kept` row in `docs/url-map.csv` exists at the same path and returns 200, with that page's own words from the crawl, tightened and arranged, never invented. That includes the home page, Meals and menus (meal delivery, menus, enroll, Project Homecoming and its enroll page), Volunteer, Give (and its sub-pages, the gift guide, and legacy), Eat Well Café, The Niche Market and its quiche, soup, and fruit pie pages, Events, About (finances and reports, partners and resources, team), Contact, Press, Stories, Join our team, Community Champions Week, the blog index, and every blog post at its dated path. Every `301` and `410` row is implemented exactly (one hop, no chains, never to the home page), and `docs/url-map.csv` stays in sync with the config. If you find a row that's wrong, fix the row and say why in its notes.

Group the inner pages so the header stays the concept's four links plus the actions. Keep the phone call bar and the large tappable phone number on every page.

### Forms and outside services

- **Donate** always goes to `https://secure.qgiv.com/for/mealsonwheelsofboulder` (pinned in `link-hosts.json`). The live donate page reports "technical difficulties"; this replaces it.
- **Enrollment, Project Homecoming enrollment, and the volunteer application** are JavaScript forms with reCAPTCHA on the live site. On the demo hosts, don't post anywhere: show the page's own words and send people to call (720) 780-3380 or to the live form on mowboulder.org. Record in `HANDOFF.md` what each form becomes on their own domain. Day 11 lesson: demo forms must never reach real lists.
- Newsletter signup, any calendar, map, video, store, or ticket links: list each from `brief.md` section 9 ("Forms and embeds inventory") and the crawl, and record what each became in `HANDOFF.md`. Nothing silently dropped.

### CMS (Decap, git-based)

What staff change during the year: the **monthly home-delivered menu** (each date's entrée, in English and Spanish where the menu has it), **events** (hide by date automatically, with no rebuild, as Day 11 does), **blog posts**, the home page's copy, contact details, hours, and Eat Well Café and Niche Market details. Seed the December 2026 menu from `docs/crawl/home-delivered-menu-dec-2026.txt` (Beef & Macaroni and 3 Bean Chili with Cornbread are two dishes on two days; Dec 25 is "No Home Delivery, Christmas"). The home page's "On the menu" week reads the CMS. When the current week has no menu entries, it shows a plain link to the Menus page instead of an empty or stale week. Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

- One container and one ten-column grid for every section on every page; check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens, and `scripts/contrast.mjs` declaring every text and UI pair and failing the build below 4.5:1 text or 3:1 UI. Amber and green carry charcoal text only.
- Older audience: body at least 19 px on phones, tap targets at least 48 px, no thin gray text, no tiny caps.
- Motion: the clock's sweep is the site's one signature motion. Don't add others unless one means something specific on that page. CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`; `animation-timeline` in its own more specific rule after any shorthand (Lightning CSS folds it otherwise); `overflow: clip`, never `hidden`, around a `view()` animation.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page, not only the home page. Home page under about 450 visible words.
- No text over faces. No names on photos. Never use the photos `docs/photos.md` lists as stock or unverified.
- Writing rules: Oxford commas, no em dashes (and no spaced en dashes), the org's own words kept as they wrote them, with suggested corrections listed in `HANDOFF.md` under "Suggested edits".

### Demo requirements

- Noindex everywhere: the robots meta tag on every page and `X-Robots-Tag: noindex, nofollow` on every route and host.
- The "About this preview" note on every page: a volunteer-built concept, not the official site, the repo link (`https://github.com/rolln-ai/elf/tree/t3/day-13-mowboulder/sites/mowboulder` until merged), the first-person offer to help with haydn@rolln.ai, and the series link to https://elf.rolln.ai/ ("See the other Colorado Front Range nonprofit sites in this series.").
- SEO and sharing: unique titles and descriptions, canonical URLs, sitemap, `robots.txt`, Organization structured data that matches visible content, custom Open Graph images (1200x630) from the org's own photos with real faces, favicons from the logo's rings.
- Speed: responsive images (AVIF/WebP), self-hosted fonts (Baloo 2 and Atkinson Hyperlegible Next, with their OFL texts), no blocking scripts. Aim for mobile Lighthouse 90+.
- No analytics or trackers of any kind.

## Deploy

The Vercel project is `elf-mowboulder` (team rolln, Git-disconnected), already attached to `https://mowboulder.elf.rolln.ai/` with DNS and a certificate in place. It currently serves the concept gallery; the gallery has moved to its own project (`elf-mowboulder-concepts`), so your site replaces it there. Link `sites/mowboulder/` (not `gallery/`) to `elf-mowboulder`, and deploy with the release script pattern (`vercel build --prod`, then `vercel deploy --prebuilt --prod`), from a clean, pushed tree. Make sure `.vercel/` and any pulled `.env` files are gitignored and never committed. After each deploy, check both hosts return 200 with the `X-Robots-Tag` header, and run the redirect check against the live host; commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), deployed to `elf-mowboulder`.
- `HANDOFF.md` (run, edit, deploy, own the CMS and auth, maintain, remove noindex at cutover, the forms and embeds inventory and what each became, suggested edits), `README.md`, `docs/redirect-check.md`, and an updated `docs/url-map.csv`.
- A `docs/design-review.md` and `docs/security-review.md` are written by separate review threads later, so don't write them. Do leave a short "Brand rationale" section in `HANDOFF.md` (type, color, layout, motion, and the style-board idea it borrows, if any) for the design reviewer to check.
- Screenshots for your own checking go in the scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, no form submissions to the live site.
- No merging, no PRs, no hub changes (nothing under `src/` at the repo root, no day file), and don't touch mowboulder.org's domain or DNS.
- Work on a branch `t3/day-13-mowboulder-build` started from `t3/day-13-mowboulder`, commit as you go, and push it.

## Finish

End your final message with: the branch and last commit SHA, the live URLs, every page path and its status, the `pnpm build` result, the redirect check result, what's in the CMS, the forms and embeds and what each became, anything you couldn't finish, and the judgment calls you made.
