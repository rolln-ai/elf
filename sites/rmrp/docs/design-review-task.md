# Day 16 design review task: Rocky Mountain Raptor Program

This is the brief for the design review thread (`Elf Day: rmrp design review`). It's self-contained. You are the critic, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of rmrp.org is live and noindexed at **https://rmrp.elf.rolln.ai/**. The same build is at https://elf-rmrp.vercel.app/.

- The source is `sites/rmrp/` on branch `t3/day-16-rmrp-build` in your checkout.
- The brief the builder followed is `sites/rmrp/docs/build-task.md`.

The site is built from one concept: the "gpt" concept (GPT-6.3 Astra), "Under the Cottonwood" (`sites/rmrp/concepts/gpt/`). Haydn asked on Dec 16, 2026 to "build out the gpt one fully and get it ready for release." Hold the build to that and to his standing direction:

- **The concept survived.** Check for:
  - the first screen: a volunteer with a screech owl under the cottonwood, the clip-path cutout on lavender, and "When they cannot fly, we are ready."
  - the large hotline link with the advice link under it, and one solid Donate
  - Volunteer visible on phones
  - Source Serif 4 and Open Sans
  - the role palette
  - the twelve-track grid
  - the Tycho photo pair
  - the growing cottonwood branches as the only motion
- **The concept round's weaknesses got fixed.** The page was short, the leaves leaned ornamental, and Giving and Events were thin. Check that:
  - Giving and Events are real and date-gated
  - the branches mean something (recovery and release) rather than decorate
  - the home page stays under about 450 visible words
- **Lead with people,** and keep text and artwork off every face, at every width.
- **The most urgent visitor comes first.** Someone standing over an injured hawk, on a phone, has to reach the Raptor Hotline and "when to take action" from every page at every scroll position.
  - Handling and transporting advice must not imply the building is open 24/7.
  - Injured-bird photos are used with care, never as shock.
- **Day 13's lesson:** a strong first screen doesn't carry the rest of the site. **Check every kind of inner page** for:
  - small type
  - text floating in tall empty columns
  - lonely headings in narrow columns
  - spacing that changes from section to section
  - edges that don't line up
- **Days 14 and 15:** no invented headings or labels, and no styling added to RMRP's words. Every heading, label, button, and caption must come from RMRP's own site (`sites/rmrp/docs/crawl/`).

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it. Days 8 and 10 to 15 are the most recent rounds of Haydn's feedback.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/rmrp/docs/brief.md` and `docs/photos.md` (especially "Names and dignity"). Use them to tell RMRP's own words and photos from anything invented.
6. The builder's "Brand rationale" in `sites/rmrp/HANDOFF.md`, to test with the swap test.
7. For the shape of a finished review, `sites/lapuente/docs/design-review.md` (Day 15). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/rmrp/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

**Pages.** The site has well over 200 pages, so cover every kind at 390 and 1440, and spot-check the rest:
- the home page
- Raptor in distress, When to take action, Handling, and Transporting
- Help Raptors
- Rehabilitation, Triage, Enclosures for Recovery, Release, Research, and Publications
- Education, Program fees, Tours, and the program request page
- the Educational Ambassadors index, the memorial, and at least five biography pages (Tycho, a golden eagle, a kestrel, a red-tailed hawk, and Persephone)
- Volunteer and at least three of its position pages, plus Jobs and Internships
- Donate, The 1987 Club, SOAR, Watson's Wish List, Other ways to help, Giving clubs, and one society page
- Events, the Gala, the Freedom Flight Award, and Eggstravaganza
- About, Our history, Our facilities, Values, Our staff with two staff pages, and the Board
- the news index and at least three posts (one from 2012 to 2014, one recent)
- Contact
- the 404 page, and `/admin/` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, the cutouts, the cottonwood art, and the photography. Do inner pages feel like the same site as the home page? Do the ambassador and staff indexes avoid rows of equal cards?
- **UX and information architecture, especially on a phone:**
  - Can someone with an injured raptor call the hotline and learn whether to act in one tap from every page?
  - Can a donor give once or monthly, a sponsor pick a bird, a volunteer find the positions and apply, and a teacher request a program?
- **Calls to action:** one solid button per block, clear labels in RMRP's words, contrast, and placement.
- **Accessibility:**
  - contrast (spot-check against `scripts/contrast.mjs`)
  - keyboard order and visible focus
  - heading order (one h1 per page)
  - alt text
  - the Tycho radio controls
  - links to outside forms
  - zoom to 200%
  - `prefers-reduced-motion`, forced colors, and simulated color vision
- **Legibility for people outdoors, under stress, and older readers:**
  - body at least 18 px on phones and tap targets at least 48 px
  - tabular, tappable phone numbers
  - no thin gray text and no tiny caps
- **Motion:**
  - Do the branches work, reach their end, and mean something?
  - Is anything else moving that shouldn't?
  - Nothing should move text while someone reads it.
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps.
- **Writing:** the rules (Oxford commas, no em dashes or spaced en dashes), and any copy that isn't RMRP's own.
- **SEO and sharing as they appear:** titles, headings, and the Open Graph images (look at each one).
- **AI-slop audit:** every banned pattern, on every page kind, plus the swap test on the brand rationale.
- **Science-led check:** start with "lead with people."
- **Haydn's standing checks** from earlier rounds ("Checks every design review runs" in `BUILD_STANDARD.md`).

**Severity**
- **High:** anything that breaks a top task, fails accessibility for many people, or is a banned pattern that defines a page or the system.
- **Medium:** a problem in one section.
- **Low:** polish.

Each finding gets evidence (a screenshot, or a URL and selector) and a specific recommendation.

## Deliverable

`sites/rmrp/docs/design-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: rmrp design review`, the preview URL, the time in America/Denver, and status open
- the scope
- the findings table, with the Resolution column left for the builder
- the AI-slop audit table and the science-led table
- your verdict on the builder's brand rationale: copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-16-rmrp-design-review` and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
