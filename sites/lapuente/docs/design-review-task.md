# Day 15 design review task: La Puente

This is the brief for the design review thread (`Elf Day: lapuente design review`). It's self-contained. You are the critic, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of lapuentehome.org is live and noindexed at **https://lapuente.elf.rolln.ai/**. The same build is at https://elf-lapuente.vercel.app/. The source is `sites/lapuente/` on branch `t3/day-15-lapuente-build` in your checkout. The brief the builder followed is `sites/lapuente/docs/build-task.md`.

The site is a blend:
- The base is the "gemini" concept (Gemini 4 Neon), "The Welcome Sign" (`sites/lapuente/concepts/gemini/`).
- The animations and illustrations come from the "gpt" concept (GPT-6.3 Astra), "Valley Grown" (`sites/lapuente/concepts/gpt/`): the valley drawing, the sun, the flowering stems and wreath, the harvest crew, and the paper grain, plus two scroll motions (the sun sinking and the stems growing).

Haydn's direction, which the review must hold the build to:

- **He asked for exactly this blend:** "build Neon's concept with GPT's animations and illustrations." Check that Gemini's structure, type (Bitter and Work Sans), palette, and first screen survived. Check that GPT's drawing and motion are in and working, and that nothing else from GPT (its layout, Fraunces, the staff cut-out hero) crept in.
- **The blend must read as one site, not two pasted together.** Check where the drawing meets the photos, the signboard, and the bands at every width.
- **Lead with the people La Puente serves:** no text or illustration over a face, at any width.
- **Day 13's lesson:** a strong first screen doesn't carry the rest of the site. **Check every inner page** for:
  - small type
  - text floating in tall empty columns
  - lonely headings in narrow columns
  - spacing that changes from section to section
  - edges that don't line up
- **Day 14's lesson:** deslop means no invented headings or labels, and no styling added to the org's words.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it. Days 8 and 10 to 14 are the most recent rounds of Haydn's feedback.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/lapuente/docs/brief.md` and `docs/photos.md` (especially "Names and dignity"). Use them to tell the org's own words and photos from anything invented, and to catch any excluded photo, named person, quote beside a portrait, or text over a face.
6. The builder's "Brand rationale" in `sites/lapuente/HANDOFF.md`, to test with the swap test.
7. For the shape of a finished review, `sites/durangoadulted/docs/design-review.md` (Day 14). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light.
- Put your screenshots in `sites/lapuente/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

**Pages.** Cover every page at least once at 390 and 1440:
- the home page, the Get help page, and Programs
- every program page: Community Shelter, Food Bank Network, Crisis Prevention, Street Outreach, Adelante, PALS, VEGI, ReThreads, and Social Enterprises
- About, Who we are (with the timeline), Events, and every event page
- Book a tour and Presentations
- the Volunteer and Careers pages: community volunteers, work groups, full-time volunteers, and careers
- AmeriCorps and its two application pages
- Support us, Donate, In-kind donations, Tax credits, and Legacy fund
- Voice of La Puente and Contact
- the 404 page, and `/admin/` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, imagery, the signboard and seals, and the valley drawing, sun, stems, and harvest crew. Do inner pages feel like the same site as the home page?
- **UX and information architecture, especially on a phone:**
  - Can someone in crisis (a bed tonight, a meal, food, help with rent or a utility shutoff, street outreach) find the right phone number and address in one tap from every page?
  - Can a donor give, a volunteer apply, and an AmeriCorps applicant find the application?
- **Calls to action:** one solid button per block, clear labels in the org's words, contrast, and placement.
- **Accessibility:**
  - contrast (spot-check against `scripts/contrast.mjs`)
  - keyboard order and visible focus
  - heading order (one h1 per page)
  - alt text
  - links to outside forms
  - zoom to 200%
  - `prefers-reduced-motion`, forced colors, and simulated color vision
- **Legibility for people reading under stress, on phones, and sometimes in Spanish:**
  - body at least 18 px on phones and tap targets at least 48 px
  - tabular, tappable phone numbers
  - no thin gray text, no tiny caps, and plain words
  - Spanish text carries `lang="es"`
- **Motion:**
  - Do the sun and the stems work, reach their end, and mean something?
  - Is anything else moving that shouldn't?
  - Nothing should move text while someone reads it.
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps.
- **Writing:** the rules (Oxford commas, no em dashes), and any copy that isn't the org's own.
- **SEO and sharing as they appear:** titles, headings, and the Open Graph images (look at each one).
- **AI-slop audit:** every banned pattern, on every page, plus the swap test on the brand rationale.
- **Science-led check:** start with "lead with people."
- **Haydn's standing checks** from earlier rounds ("Checks every design review runs" in `BUILD_STANDARD.md`).

**Severity**
- **High:** anything that breaks a top task, fails accessibility for many people, or is a banned pattern that defines a page or the system.
- **Medium:** a problem in one section.
- **Low:** polish.

Each finding gets evidence (a screenshot, or a URL and selector) and a specific recommendation.

## Deliverable

`sites/lapuente/docs/design-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: lapuente design review`, the preview URL, the time in America/Denver, and status open
- the scope
- the findings table, with the Resolution column left for the builder
- the AI-slop audit table and the science-led table
- your verdict on the builder's brand rationale: copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-15-lapuente-design-review` and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
