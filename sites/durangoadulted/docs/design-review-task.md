# Day 14 design review task: Durango Adult Education Center

This is the brief for the design review thread (`Elf Day: durangoadulted design review`). It is self-contained. You are the critic, not the builder: review and write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of durangoadulted.org, live and noindexed at **https://durangoadulted.elf.rolln.ai/** (the same build is at https://elf-durangoadulted.vercel.app/). The source is `sites/durangoadulted/` on branch `t3/day-14-durangoadulted-build` in your checkout. It was built from the "gpt" homepage concept, "Side by Side" (`sites/durangoadulted/concepts/gpt/`). The brief the builder followed is `sites/durangoadulted/docs/build-task.md`.

Haydn's feedback so far, which the review must hold the build to:

- He picked "Side by Side": the graduate and her tutor over an orange sun and the San Juan valley, with the two programs on either side.
- He didn't like that "Earn your diploma. Improve your English." read like "learn English to earn your diploma." **The GED and English programs must read as two separate choices everywhere they appear together, never as one path or a sequence.** Check the home page, Classes, Register, Donate, and every page that names both.
- Citizenship tutoring sits under the English side, and the ESL page has a Citizenship section built only from the org's words.
- He asked for a deslop pass: no italic accent words in section headings, no emphasis added inside quotes, and no invented headings or labels.
- Day 13's lesson: a strong first screen doesn't carry the rest of the site. **Check every inner page** for small type, text floating in tall empty columns, lonely headings in narrow columns, spacing that changes from section to section, and edges that don't line up.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it (Days 8 and 10 to 13 are the most recent rounds of Haydn's feedback).
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/durangoadulted/docs/brief.md` and `docs/photos.md`, so you can tell the org's own words and photos from anything invented, and catch any stock or unverified photo, named person, or text over a face.
6. The builder's "Brand rationale" in `sites/durangoadulted/HANDOFF.md`, to test with the swap test.
7. For the shape of a finished review, `sites/mowboulder/docs/design-review.md` (Day 13). Don't copy its findings.

## What to check

Review the running site, not just the code, on desktop (1440 and 1280) and on a phone (390), plus 1024 and 768 for alignment. Use Playwright from the repo's root `node_modules` (`eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed). Keep traffic light. Put your screenshots in `sites/durangoadulted/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

Cover every page at least once at 390 and 1440: the home page, GED and ESL for Durango and Cortez, the Spanish ESL page, Register, Why study with us, BOOST, Community Education, Pearson VUE testing, Our mission, Our staff, Volunteer, Donate, Sponsorship, Contact, Spellebration, the calendar and video pages, the blog index, at least five blog posts, the 404 page, and `/admin/` (look only; don't sign in).

The review must cover:

- Visuals and brand fit: type, color, imagery, the sun, valley, and train artwork, and whether inner pages feel like the same site as the approved home page.
- UX and information architecture, especially on a phone: can an adult with no diploma, or someone learning English (some reading in Spanish), find how to register and the phone number in one tap from every page? Can someone find citizenship tutoring? Can a tutor volunteer? Can a donor give?
- Calls to action: one solid button per block, clear labels in the org's words, contrast, and placement.
- Accessibility: contrast (spot-check against `scripts/contrast.mjs`), keyboard order and visible focus, heading order (one h1 per page), alt text, forms, zoom to 200%, `prefers-reduced-motion`, and forced colors.
- Legibility for adult learners and English learners: body at least 19 px on phones, tap targets at least 48 px, no thin gray text, no tiny caps, and plain words. Check that the Spanish page and any Spanish text carry `lang="es"`.
- Motion: is the signature motion working and meaningful? Is anything else moving that shouldn't? Nothing should move text while someone reads it.
- Layout: one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, no dead gaps.
- The writing rules (Oxford commas, no em dashes), and any copy that isn't the org's own.
- SEO and sharing as they appear: titles, headings, and the Open Graph images (look at each one).
- The AI-slop audit against every banned pattern, on every page, plus the swap test on the brand rationale.
- The science-led check, starting with "lead with people."
- The standing checks from Haydn's earlier rounds ("Checks every design review runs" in `BUILD_STANDARD.md`).

Severity: high for anything that breaks a top task, fails accessibility for many people, or is a banned pattern that defines a page or the system; medium for one section; low for polish. Each finding gets evidence (a screenshot or a URL and selector) and a specific recommendation.

## Deliverable

`sites/durangoadulted/docs/design-review.md`, in the template's shape: header (reviewer thread `Elf Day: durangoadulted design review`, preview URL, time in America/Denver, status open), scope, findings table (leave the Resolution column for the builder), the AI-slop audit table, the science-led table, and your verdict on the builder's brand rationale. Put the builder's rationale into the file's "Brand rationale" section as the builder wrote it, and add your swap-test verdict under it.

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-14-durangoadulted-design-review` and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
