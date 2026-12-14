# Day 12 design review task: Respite Care

This is the brief for the design review thread (`Elf Day: respitecare design review`). It is self-contained. You are the critic, not the builder: review and write findings, and don't change the site. Work alone, with no subagents and no questions.

## Your checkout

Your checkout starts on another day's branch. First run `git fetch origin && git checkout -b t3/day-12-respitecare-design-review origin/t3/day-12-respitecare`.

## What you're reviewing

The full rebuild of respitecareinc.org, live and noindexed at **https://respitecare.elf.rolln.ai/** (the same build is at https://elf-respitecare.vercel.app/). The source is `sites/respitecare/` on branch `t3/day-12-respitecare` in your checkout. It was built from the "opus-alt" homepage concept, "Painted Edges" (`sites/respitecare/concepts/opus-alt/`). The brief the builder followed is `sites/respitecare/docs/build-task.md`.

Haydn's feedback so far, which the review must hold the build to:

- He picked this concept over seven others for its full-bleed photos of kids in motion, the crimson band with a hand-painted edge, and "THE GIFT OF TIME" in the brand's light-and-bold Montserrat. The first five concepts all opened on a split hero with shaped photos, which he passed over.
- On Day 13 he called a first draft "compact and sloppy" below the hero, and the design review's top finding there was body text squeezed beside empty columns. **Check every inner page for both failures:** small type, cramped or uneven section spacing, text floating in tall empty columns or squeezed into a narrow measure, lonely headings, and edges that don't line up.
- The painted edges must never cover a face, and paint and text never sit over a child.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it (Days 10, 11, and 13 are the most recent rounds of Haydn's feedback).
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/respitecare/docs/brief.md` and `docs/photos.md`, so you can tell the org's own words and photos from anything invented, and catch any stock or unverified photo, named person, or text over a face.
6. The builder's "Brand rationale" in `sites/respitecare/HANDOFF.md`, to test with the swap test.
7. For the shape of a finished review, `sites/stfrancis/docs/design-review.md` (Day 11) and Day 13's on `origin/t3/day-13-mowboulder` (`git show origin/t3/day-13-mowboulder:sites/mowboulder/docs/design-review.md`). Don't copy their findings.

## What to check

Review the running site, not just the code, on desktop (1440 and 1280) and on a phone (390), plus 1024 and 768 for alignment. Use Playwright from the repo's root `node_modules` (`eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed). Keep traffic light. Put your screenshots in `sites/respitecare/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

Cover every page at least once at 390 and 1440: every `kept` path in `sites/respitecare/docs/url-map.csv`, the 404 page, and `/admin/` (look only; don't sign in). Spot-check five 301s and two 410s.

The review must cover:

- Visuals and brand fit: type, color, imagery, the painted edges, and whether inner pages feel like the same site as the approved home page.
- UX and information architecture, especially on a phone: can a tired parent of a child with a disability find how to start as a new family, what ages and care are offered, the fee scale, and the phone number in one tap from every page? Can a current family find the family portal and scheduling? Can a volunteer find how to sign up? Can a donor give?
- Calls to action: one solid button per block, clear labels in the org's words, contrast, and placement.
- Accessibility: contrast (spot-check against `scripts/contrast.mjs`), keyboard order and visible focus, heading order (one h1 per page), alt text, forms, zoom to 200%, `prefers-reduced-motion`, and forced colors.
- Legibility on phones: body at least 18 px, tap targets at least 48 px, no thin gray text, and Montserrat's light weight only at display sizes.
- Motion: does the painted-edge pass work, and does it mean "a new section begins"? Is anything else moving that shouldn't? Nothing should move text while someone reads it.
- Layout: one grid on every page, edges aligned at 1440, 1280, 1024, 768, 390, and 320, one body measure, no half-empty boxes, no dead gaps.
- The writing rules (Oxford commas, no em dashes), any copy that isn't the org's own, no child named anywhere, no name badges in frame, and parent quotes exact and attributed only as "Respite Care parent" or "a parent."
- SEO and sharing as they appear: titles, headings, and the Open Graph images (look at each one).
- The AI-slop audit against every banned pattern, on every page, plus the swap test on the brand rationale.
- The science-led check, starting with "lead with people."
- The standing checks from Haydn's earlier rounds ("Checks every design review runs" in `BUILD_STANDARD.md`).

Severity: high for anything that breaks a top task, fails accessibility for many people, or is a banned pattern that defines a page or the system; medium for one section; low for polish. Each finding gets evidence (a screenshot or a URL and selector) and a specific recommendation.

## Deliverable

`sites/respitecare/docs/design-review.md`, in the template's shape: header (reviewer thread `Elf Day: respitecare design review`, preview URL, time in America/Denver, status open), scope, findings table (leave the Resolution column for the builder), the AI-slop audit table, the science-led table, and your verdict on the builder's brand rationale. Put the builder's rationale into the file's "Brand rationale" section as the builder wrote it, and add your swap-test verdict under it.

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on that branch, `t3/day-12-respitecare-design-review`, and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
