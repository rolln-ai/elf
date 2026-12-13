# Day 13 design review task: Meals on Wheels Boulder

This is the brief for the design review thread (`Elf Day: mowboulder design review`). It is self-contained. You are the critic, not the builder: review and write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of mowboulder.org, live and noindexed at **https://mowboulder.elf.rolln.ai/** (the same build is at https://elf-mowboulder.vercel.app/). The source is `sites/mowboulder/` on branch `t3/day-13-mowboulder` in your checkout. It was built from the "opus" homepage concept, "The noon window" (`sites/mowboulder/concepts/opus/`). The brief the builder followed is `sites/mowboulder/docs/build-task.md`.

Haydn's feedback so far, which the review must hold the build to:

- He liked the concept's header and hero: the snowy doorstep photo, the amber band with the headline, and the plate clock whose fork hand sweeps the 10:45 to 12:45 delivery window.
- He found everything below the header "compact and sloppy" in the first version. The revision fixed it with larger type, one rhythm, the morning as a timetable, and photos and text that share top edges. **Check every inner page for the same failure:** small type, text floating in tall empty columns, lonely headings in narrow columns, spacing that changes from section to section, and edges that don't line up.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it (Days 8, 10, and 11 are the most recent rounds of Haydn's feedback).
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/mowboulder/docs/brief.md` and `docs/photos.md`, so you can tell the org's own words and photos from anything invented, and catch any stock or unverified photo, named person, or text over a face.
6. The builder's "Brand rationale" in `sites/mowboulder/HANDOFF.md`, to test with the swap test.
7. For the shape of a finished review, `sites/stfrancis/docs/design-review.md` (Day 11). Don't copy its findings.

## What to check

Review the running site, not just the code, on desktop (1440 and 1280) and on a phone (390), plus 1024 and 768 for alignment. Use Playwright from the repo's root `node_modules` (`eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed). Keep traffic light. Put your screenshots in `sites/mowboulder/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

Cover every page at least once at 390 and 1440: the home page, every page under Meals and menus, Volunteer, Give and its sub-pages, Eat Well Café, The Niche Market and its sub-pages, Events, About and its sub-pages, Contact, Press, Stories, Join our team, Community Champions Week, the blog index, at least five blog posts, the 404 page, and `/admin/` (look only; don't sign in).

The review must cover:

- Visuals and brand fit: type, color, imagery, the clock, and whether inner pages feel like the same site as the approved home page.
- UX and information architecture, especially on a phone: can an older adult, or an adult child looking for a parent, find how to start meals and the phone number in one tap from every page? Can a volunteer find how to apply? Can a donor give?
- Calls to action: one solid button per block, clear labels in the org's words, contrast, and placement.
- Accessibility: contrast (spot-check against `scripts/contrast.mjs`), keyboard order and visible focus, heading order (one h1 per page), alt text, forms, zoom to 200%, `prefers-reduced-motion`, and forced colors.
- Legibility for an older audience: body at least 19 px on phones, tap targets at least 48 px, no thin gray text, no tiny caps.
- Motion: is the clock's sweep working and meaningful? Is anything else moving that shouldn't? Nothing should move text while someone reads it.
- Layout: one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, no dead gaps.
- The writing rules (Oxford commas, no em dashes), and any copy that isn't the org's own.
- SEO and sharing as they appear: titles, headings, and the Open Graph images (look at each one).
- The AI-slop audit against every banned pattern, on every page, plus the swap test on the brand rationale.
- The science-led check, starting with "lead with people."
- The standing checks from Haydn's earlier rounds ("Checks every design review runs" in `BUILD_STANDARD.md`).

Severity: high for anything that breaks a top task, fails accessibility for many people, or is a banned pattern that defines a page or the system; medium for one section; low for polish. Each finding gets evidence (a screenshot or a URL and selector) and a specific recommendation.

## Deliverable

`sites/mowboulder/docs/design-review.md`, in the template's shape: header (reviewer thread `Elf Day: mowboulder design review`, preview URL, time in America/Denver, status open), scope, findings table (leave the Resolution column for the builder), the AI-slop audit table, the science-led table, and your verdict on the builder's brand rationale. Put the builder's rationale into the file's "Brand rationale" section as the builder wrote it, and add your swap-test verdict under it.

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-13-mowboulder-design-review` and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
