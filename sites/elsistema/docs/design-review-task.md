# Day 17 design review task: El Sistema Colorado

This is the brief for the design review thread (`Elf Day: elsistema design review`). It's self-contained. You are the critic, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of elsistemacolorado.org is live and noindexed at **https://elsistema.elf.rolln.ai/**. The same build is at https://elf-elsistema.vercel.app/.

- The source is `sites/elsistema/` on branch `t3/day-17-elsistema-build`. Fetch it and work on a new branch from `origin/t3/day-17-elsistema-build`.
- The brief the builder followed is `sites/elsistema/docs/build-task.md`.

The site is a blend. On Dec 17, 2026, Haydn asked to "build Fable's concept with Opus's instrument stage." Hold the build to that and to his standing direction.

**The blend held, and nothing else crept in.**
- From Fable ("Three Hundred Strokes", `sites/elsistema/concepts/fable/`), check for:
  - the black-shirt idea
  - the kids in ESC shirts across the first screen, with the headline below them on black
  - the header and phone dock with one solid Donate
  - the 300 strokes around "We currently serve over 300 students from all across Denver every week."
  - Poppins at 400, 600, and 800
  - the palette and its ground tokens
  - the twelve-column grid with its split at column 8
  - Fable's section order
- From Opus ("Bigger Than They Are", `sites/elsistema/concepts/opus/`), only the instrument stage:
  - the violin, viola, cello, and bass at their true relative sizes, standing up as the stage scrolls in
  - on the home page, After School Music, and Instrument Donation, and nowhere else
  - Flag anything else from Opus.
- **Motion.** The site has exactly two motions, the strokes lighting and the instruments standing. The first-screen burst is still. Check:
  - Both mean something.
  - Both reach their end.
  - Both show finished with reduced motion.
  - Nothing else moves.

**Parents come first.** A parent on a phone, possibly reading in Spanish, has to understand in five seconds that this is a free after-school orchestra, and reach the interest form in English or Spanish in one tap. Donors need Donate at every scroll position, and volunteers need a clear path.

**Lead with people,** and keep text, strokes, and instruments off every face, at every width. Check the Early Childhood ring of strokes around the paper-violin photo in particular.

**The concept round's issues were fixed.**
- No person was removed from a photo.
- The labels Fable invented ("Who," "When," "Instruments," "Attendance," "Interested preschools," "Watch the film") were replaced with ESC's words, or listed in `docs/labels-ok.txt` with a reason.
- The home page is about 450 visible words or fewer. The builder reports 463.

**Day 13's lesson:** a strong first screen doesn't carry the rest of the site. **Check every kind of inner page** for:
- small type
- text floating in tall empty columns
- lonely headings in narrow columns
- spacing that changes from section to section
- edges that don't line up
- half-empty boxes

**Days 14 to 16:** no invented headings or labels, no styling added to ESC's words, and no "corrected" text. Every heading, label, button, and caption must come from ESC's own site (`sites/elsistema/docs/crawl/`).

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it. Days 8 and 11 to 16 are the most recent rounds of Haydn's feedback.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/elsistema/docs/brief.md` and `docs/photos.md` (especially "Names and dignity"). Use them to tell ESC's own words and photos from anything invented.
6. Both concept READMEs, and the builder's "Brand rationale" and "Judgment calls" in `sites/elsistema/HANDOFF.md`, so you can apply the swap test.
7. For the shape of a finished review, `sites/rmrp/docs/design-review.md` (Day 16). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/elsistema/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

**Pages.** Cover every page at 390 and 1440. There are about 37:
- the home page, `/home`, and What We Do
- After School Music, Early Childhood Music, Partner Preschools, and Summer Programs
- the Calendar, with `?date=2027-09-01` to see the empty state, and at least two kept past-event pages
- Donate (Instrument Donation), Giving Circles, and Colorado Gives Day
- Volunteer, Work With Us, the teaching-artist job page, and the board application
- Staff, Faculty, and Board
- Partners, Community Partners, Donors and Partners, Stories, Social Media, Newsletters, and Annual Reports
- Contact
- the 404 page, a 410 page (for example `/store`), and `/admin` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:**
  - type, color, the strokes, the stage, and the photography
  - Do inner pages feel like the same site as the home page?
  - Do the staff, faculty, board, and partner indexes avoid rows of equal cards?
  - Does the stage sit well on Fable's grid? Watch for an empty stretch of black beside the small instruments.
- **UX and information architecture, especially on a phone.** Can each of these people finish their task?
  - a parent enrolling a child in after school (English and Spanish)
  - a family registering for early childhood classes
  - a preschool asking to partner
  - a donor giving once or monthly
  - someone donating an instrument
  - a volunteer
  - a job seeker
- **Calls to action:** one solid button per block, clear labels in ESC's words, contrast, and placement.
- **Accessibility:**
  - contrast (spot-check against `scripts/contrast.mjs`)
  - keyboard order and visible focus
  - heading order (one h1 per page)
  - alt text
  - `lang="es"` on Spanish text
  - links to outside forms
  - zoom to 200%
  - `prefers-reduced-motion`, forced colors, and simulated color vision
- **Legibility:**
  - body at least 18 px on phones, and tap targets at least 48 px
  - tabular, tappable phone numbers
  - no thin gray text, no Poppins 300, and no tiny caps
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps.
- **Writing:**
  - the rules: Oxford commas, and no em dashes or spaced en dashes
  - any copy that isn't ESC's own
- **SEO and sharing as they appear:** titles, headings, and the Open Graph images (look at each one).
- **AI-slop audit:** every banned pattern, on every page kind, plus the swap test on the brand rationale.
- **Science-led check:** start with "lead with people."
- **Haydn's standing checks** from earlier rounds ("Checks every design review runs" in `BUILD_STANDARD.md`).

**Severity**
- **High:** anything that breaks a top task, fails accessibility for many people, or is a banned pattern that defines a page or the system.
- **Medium:** a problem in one section.
- **Low:** polish.

Each finding gets evidence (a screenshot, or a URL and selector) and a specific recommendation.

**Known already, so don't spend time proving it:** staff bios are missing because the crawl didn't open the "Click for Bio" accordions. They are now in `sites/elsistema/docs/crawl/staff-bios.md` on branch `t3/day-17-elsistema`, and the fix round will add them. File it as one finding and move on.

## Deliverable

`sites/elsistema/docs/design-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: elsistema design review`, the preview URL, the time in America/Denver, and status open
- the scope
- the findings table, with the Resolution column left for the builder
- the AI-slop audit table and the science-led table
- your verdict on the builder's brand rationale: copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-17-elsistema-design-review`, started from `origin/t3/day-17-elsistema-build`, and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
