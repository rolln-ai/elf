# Day 12 build task: Respite Care, full site

This is the brief for the build thread (`Elf Day: respitecare build`). It is self-contained. Work alone: no subagents, no questions (make sensible calls and write them down in `HANDOFF.md`).

## The decision

On Dec 13, 2026, Haydn picked the **opus-alt** concept, "Painted Edges," and asked for the full site, built end to end. What he picked:

- The first screen: the bowling-pins photo full bleed under the white header, and below it the crimson band whose hand-painted top edge reaches up into the photo over the floor only. On it, "Respite Care gives **THE GIFT OF TIME** to families." with the subhead, "Start as a new family," and the phone number. On phones the photo comes first and the copy follows on solid crimson, so no text sits on a photo.
- Full-bleed photos, never cut into shapes. Every section meets the next on a hand-painted brush edge in the next section's color, thinning near faces. Montserrat in the brand's light-and-bold-caps play, Noto Serif for body. Four role tokens: crimson paint, white paper, teal-navy ink, mint relief.
- The one motion: the edges where a color band meets the photo above it paint themselves left to right as they scroll into view. Everything else stays still.

Carry that same system to every inner page. The concept's README already sketches the inner pages ("Inner pages"). Two failures from recent days to avoid on every page:

- **"Compact and sloppy"** (Haydn on Day 13's first draft): small type, cramped sections, spacing that changes from section to section, photos dropped wherever they fit. Inner pages must be as roomy and aligned as the home page, with one type scale and one section rhythm.
- **Narrow text beside empty space** (Day 13's top design finding): body text squeezed into a few hundred pixels next to a blank column. Give body text one measure (about 60 to 75 characters) and check the longest inner pages at 1440, not only the home page.

## Read first

1. `sites/respitecare/concepts/opus-alt/`: `index.html`, its CSS and assets, and `README.md`. This is the design. Port it, don't redesign it. The script that drew the brush strokes wasn't kept. The SVG paths are in the HTML. If you need more edges, write a small seeded generator in `scripts/` and commit it, so edges can be redrawn later.
2. `sites/respitecare/docs/brief.md` (all of it, especially sections 4, 5, 8, and 10), `docs/photos.md` (photos in `docs/photos/`, logos in `docs/photos/brand/`), `docs/url-map.csv`, and the crawl in `docs/crawl/`. Use only these words and facts. Don't fetch respitecareinc.org; everything is local.
3. `BUILD_STANDARD.md` (all of it) and `docs/LESSONS_LEARNED.md` (all of it, especially Days 10, 11, and 13).
4. `docs/science-led-design.md`.
5. The Day 13 site, `sites/mowboulder/` on branch `t3/day-13-mowboulder` (`git show origin/t3/day-13-mowboulder:<path>`, or `git worktree` it read-only), is the most recent finished build and has both reviews' fixes in. Day 11 (`sites/stfrancis/` on `main`) is the one before. Reuse their project skeleton where it fits: Astro, pinned exact versions, Decap CMS vendored under `public/admin/decap/`, the GitHub OAuth functions switched off on demo hosts (with Day 13's strict `public_repo` scope check), `src/lib/links.ts` and `link-hosts.json` (editor links checked at build, Donate pinned), the post sanitizer, the build-time checks in `scripts/` (contrast, uploads, guards, vendor, CMS config, copy, links, redirects, overflow, focus, motion, dates, axe), `scripts/release.mjs` and `finalize-output.mjs`, `robots.txt.ts`, `vercel.json` headers and CSP. Read both sites' `HANDOFF.md`, `docs/design-review.md`, and `docs/security-review.md`, so you start with their fixes already in. Don't copy either site's look, words, or component design.

## What to build

An Astro site in `sites/respitecare/` (next to the existing `docs/`, `concepts/`, and `gallery/`, which stay as they are). Static output, Vercel, Node 24, pnpm 10.28.2 (`packageManager`), every dependency pinned exactly, a committed lockfile.

### Pages

Every `kept` row in `docs/url-map.csv` exists at the same path and returns 200, with that page's own words from the crawl, tightened and arranged, never invented. The three kept PDFs are served at their old paths (copy them from the crawl if they're there; if one isn't, say so and treat it as a redirect to its page). Every `301` and `410` row is implemented exactly: one hop, no chains, never to the home page. Keep `docs/url-map.csv` in sync with the config. If a row is wrong, fix the row and say why in its notes.

The current site's problems (brief section 8) are fixed, not carried:

- Our Team gets a real page from the crawl's names and roles, or, if the crawl has none, a page that doesn't pretend to have them.
- Past events are not shown as upcoming.
- Where numbers disagree, use one figure with its source and year, and list the conflict under "Suggested edits."
- Dated pages follow the URL map.

Keep the header to the concept's links plus For families, the phone number, and Donate. Donate and the phone number must be on the phone's first screen on every page.

### Forms and outside services

Brief section 10 lists every form and outside service. For each one, record in `HANDOFF.md` what it became on the demo and what it becomes on their own domain. Nothing gets dropped silently.

- **Donate** always goes to the org's live donation page or to the hosted Bloomerang form address, if the crawl has one. Pin that address in `link-hosts.json`, and pin Venmo, Colorado Gives, and Seeds of Gratitude (Qgiv) the same way.
- **Forms with real lists** (the WPForms contact form, the Google Forms for families, volunteers, testimonials, feedback and nominations, and the newsletter) never post from the demo hosts. Show the page's own words, then link to the org's live page or form, labeled as the org's form. Or point people to the phone number and email. Day 11 lesson: demo forms must never reach real lists.
- **Tours (Calendly), the volunteer portal (Bloomerang Volunteer), job applications (Gusto), and family scheduling (ChildPilot, MyProCare)** are outside links, pinned.
- **YouTube:** link to the videos rather than embedding them (no third-party scripts), as on Day 13.

### CMS (Decap, git-based)

Staff should be able to edit what changes during the year:

- **events**, which hide by date with no rebuild, as on Days 11 and 13
- **news or announcements**, if the crawl has any
- the home page's copy
- contact details and hours
- age groups and activities text
- the outside links, checked against `link-hosts.json`

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

- One container and the concept's one 12-column grid for every section on every page. Check edges at 1440, 1280, 1024, 768, 390, and 320.
- Role tokens. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI. Slate blue never carries white text. Check simulated color vision, forced colors (where the painted edges are hidden and buttons get a border), and `prefers-contrast`.
- Readers are parents on phones, often tired and in a hurry. Body text at least 18 px on phones, tap targets at least 48 px, no thin gray text.
- Motion: the painted-edge pass is the site's one motion. CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Put `animation-timeline` in its own, more specific rule after any shorthand. Use `overflow: clip`, never `hidden`, around a `view()` animation.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page, not only the home page. The home page stays under about 450 visible words.
- No text over faces. No paint over faces. No child named anywhere, and no name badges in frame. Never use the photos `docs/photos.md` rules out: the Brizy `d03-` template stock and the watering-can photo.
- Writing rules: Oxford commas, no em dashes, and no spaced en dashes. Keep the org's own words as they wrote them, and list suggested corrections in `HANDOFF.md` under "Suggested edits." Parent quotes are quoted exactly and attributed only as "Respite Care parent" or "a parent."

### Demo requirements

- Noindex everywhere: the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host.
- The "About this preview" note on every page. It says this is a volunteer-built concept, not the official site, and gives the repo link (`https://github.com/rolln-ai/elf/tree/t3/day-12-respitecare/sites/respitecare` until merged). It includes the first-person offer to help, with haydn@rolln.ai, and the series link to https://elf.rolln.ai/ ("See the other Colorado Front Range nonprofit sites in this series.").
- SEO and sharing:
  - unique titles and descriptions, and canonical URLs
  - a sitemap and `robots.txt`
  - Organization structured data that matches what the page shows
  - custom Open Graph images (1200x630) made from the org's own photos, with real faces
  - favicons from the logo's heart mark
- Speed: responsive images (AVIF or WebP), self-hosted fonts (Montserrat and Noto Serif, with their OFL texts), and no blocking scripts. Aim for mobile Lighthouse 90+.
- No analytics or trackers of any kind.

## Deploy

The Vercel project is `elf-respitecare` (team rolln, Git-disconnected). It's already attached to `https://respitecare.elf.rolln.ai/`, with DNS and a certificate in place. It currently serves the concept gallery. The gallery has moved to its own project (`elf-respitecare-concepts`), so your site replaces it.

- Link `sites/respitecare/` (not `gallery/`) to `elf-respitecare`.
- Deploy with the release-script pattern (`vercel pull`, `vercel build --prod`, then `vercel deploy --prebuilt --prod`), from a clean, pushed tree.
- Gitignore `.vercel/` and any pulled `.env` files, and never commit them.
- After each deploy, check that `https://respitecare.elf.rolln.ai/` and `https://elf-respitecare.vercel.app/` both return 200 with the `X-Robots-Tag` header. Then run the redirect check against the live host and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), deployed to `elf-respitecare`.
- `HANDOFF.md`, covering:
  - how to run, edit, and deploy the site
  - owning the CMS and auth
  - maintenance
  - removing noindex at cutover
  - the forms and embeds inventory, and what each became
  - suggested edits
  - labels you wrote
- `README.md`, `docs/redirect-check.md`, and an updated `docs/url-map.csv`.
- Separate review threads write `docs/design-review.md` and `docs/security-review.md` later, so don't write them. Do leave a short "Brand rationale" section in `HANDOFF.md` (type, color, layout, motion, and the style-board idea it borrows, if any) for the design reviewer to check.
- Screenshots for your own checking go in the scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes (nothing under `src/` at the repo root, and no day file). Don't touch respitecareinc.org's domain or DNS.
- Work on a branch `t3/day-12-respitecare-build` started from `t3/day-12-respitecare`. Commit as you go, and push it.

## Finish

End your final message with:

- the branch and last commit SHA
- the live URLs
- every page path and its status
- the `pnpm build` result
- the redirect check result
- what's in the CMS
- the forms and embeds, and what each became
- anything you couldn't finish
- the judgment calls you made
