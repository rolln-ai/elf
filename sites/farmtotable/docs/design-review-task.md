# Day 20 design review task: Colorado Farm to Table

This is the brief for the design review thread (`Elf Day: farmtotable design review`). It's self-contained. You are the critic, not the builder: review the site, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of coloradofarmtotable.org is live and noindexed at **https://farmtotable.elf.rolln.ai/**. The same build is at https://elf-farmtotable.vercel.app/.

- The source is `sites/farmtotable/` on branch `t3/day-20-farmtotable-build`. Fetch it, and work on a new branch from `origin/t3/day-20-farmtotable-build`.
- The brief the builder followed is `sites/farmtotable/docs/build-task.md`.

On Dec 20, 2026, Haydn looked at eight concepts (https://elf-farmtotable-concepts.vercel.app/). He chose GPT's round-two concept, "The Harvest Print" (`sites/farmtotable/concepts/gpt-alt/`), and asked for it to be built out fully. Hold the build to that concept.

**The concept held, and nothing crept in.** Compare the build against `concepts/gpt-alt/` and its README:
- The corn-yellow poster: CFTT's page title in two monumental Anton lines, with the full-width Salida broccoli harvest between them, and the harvest first on phones.
- The tractor appeal on Red Dirt, Our impact on paper, How to volunteer on ink with the corn title, and the corn tagline band above the footer.
- Anton for display only, with Wix Madefor Display and Wix Madefor Text. The corn, ink, paper, dirt, and action tokens, one job each. The twelve-column grid capped at 1,560 px.
- Flag any motif, ornament, eyebrow label, icon, or color band that isn't in the concept. In particular, flag anything taken from the other concepts (giant "Grow More." chapters, word-sized photos in headlines, cutouts, ledger rules, or hearts). Flag any page that went plain and lost the poster's character, too. Both failures are on record (Day 18 in `docs/LESSONS_LEARNED.md`).
- The split headline around a photo belongs to the home page and at most two inner page heads. Flag it if it spreads further.

**Motion.** The site has exactly one motion, GPT's second printing pass: a halftone dot layer recedes so the color "prints" in as a photo comes into view. It is on the tractor and transplanter photos on the home page, and on at most one photo each on the tractor campaign page and the volunteer page. Check that:
- it means something;
- it ends in full color, with faces and text never moving;
- it shows full color with reduced motion and forced colors;
- nothing else moves.

**Donors and volunteers come first.** In five seconds, a reader must understand that Colorado Farm to Table grows vegetables in Salida and gives them away to food banks, and see how to give or volunteer. Donate goes to general giving on Colorado Gives. The tractor appeal's own button goes to the tractor campaign. Volunteer goes to ChaffeeVolunteers.org, with the Spanish page beside it. Both actions are in reach at every scroll position on a phone. There is no "get help" path, because CFTT serves the public through partners. Flag it if one was invented.

**Lead with people,** as far as CFTT's archive allows (see `docs/photos.md`). Keep text and the halftone off every face at every width. Check that:
- recipients are never shown or implied;
- people are named only where CFTT names them;
- no quote sits beside a photo of someone else;
- the yellow-squash T-shirt photo appears nowhere.

**The concept round's issues were fixed:**
- Labels with no source are replaced with CFTT's words, or listed in `docs/labels-ok.txt` with a reason. Judge whether each listed reason holds.
- The concept's combined intro sentence is replaced with one CFTT wrote.
- Each fact uses one count, in its own page's words, with no stat strip.
- No tractor model number appears near the tractor photo.
- The home page has about 450 visible words or fewer.

**Day 13's lesson:** a strong first screen doesn't carry the rest of the site. **Check every kind of inner page** for these problems:
- small type, or text floating in tall empty columns
- lonely headings in narrow columns
- spacing that changes from section to section
- edges that don't line up, and half-empty boxes

**Days 14 to 16:** no invented headings or labels, no styling added to CFTT's words, and no "corrected" text. Every heading, label, button, and caption must come from CFTT's own site (`sites/farmtotable/docs/crawl/`) or be listed in `labels-ok.txt`.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it. Days 8 and 11 to 18 are the most recent rounds of Haydn's feedback.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/farmtotable/docs/brief.md` and `docs/photos.md` (especially "Names and dignity"). Use them to tell CFTT's own words and photos from anything invented.
6. `sites/farmtotable/concepts/gpt-alt/README.md`, plus the builder's "Brand rationale" and "Judgment calls" in `sites/farmtotable/HANDOFF.md`, so you can apply the swap test.
7. For the shape of a finished review, `sites/greccio/docs/design-review.md` (Day 19). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Look at desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: run `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/farmtotable/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all), and link them from the findings.

**Pages.** Cover every page kind at 390 and 1440:
- the home page
- About, Our Team, Our Impact, Volunteer, the Spanish volunteer page, and Volunteer Openings
- the Colorado Gives and tractor pages, Members and Partners (Harvest Circle), Our Partners, Donations Appreciated, Contact, Newsletter Signup, Board Application, and Equipment For Sale
- the events list (also with the clock moved forward) and the Earth to Table 2025 recap
- the blog, two category pages, a tag path, T.J.'s tractor letter, the 30 years post, the Meet TJ post, Janie Allen's story, and James Oberheide's poem
- the newsletter articles archive and three old newsletter pages (one recipe, one Creative Corner, and one dated issue)
- the stale pages (`/volunteers-needed-today` and `/cftt-seeks-executive-director`), whatever the builder made of them
- the 404 page, a 410 page, any 301, and `/admin` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, the poster, the halftone, and the photography. Do inner pages feel like the same site as the home page? Do the blog, team, partners, and impact pages avoid rows of equal cards?
- **UX and information architecture, especially on a phone.** Can each of these people finish their task?
  - a donor giving to the farm, giving to the tractor, joining the Harvest Circle, or mailing a check
  - a volunteer learning the season, the hours, and what to bring, then signing up (in English or Spanish)
  - a neighbor looking for gleaning day or Earth to Table
  - a food bank or partner finding the partner list and a contact
  - someone reading T.J.'s letter or the latest news
  - a board applicant, a newsletter subscriber, or someone buying used equipment
  - someone finding the farm or the greenhouse
- **Calls to action:** one solid button per block, clear labels in CFTT's words, contrast, and placement.
- **Accessibility:** contrast (spot-check against `scripts/contrast.mjs`), keyboard order and visible focus, one h1 per page, alt text, links to outside forms, zoom to 200%, `prefers-reduced-motion`, forced colors, and simulated color vision.
- **Legibility:** body text at least 18 px on phones, nothing under 17 px, tap targets at least 48 px, tabular tappable phone numbers, and no thin gray text. Anton never sets body text or small labels.
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps. No harsh band transitions (Day 17).
- **Writing:** Oxford commas and no em dashes or spaced en dashes in anything the builder wrote, and any copy that isn't CFTT's own.
- **Legal text:** the 501(c)(3) and tax ID line on every page, word for word.
- **SEO and sharing as they appear:** titles, headings, and the Open Graph images (look at each one).
- **AI-slop audit:** every banned pattern, on every page kind, plus the swap test on the brand rationale.
- **Science-led check:** start with "lead with people."
- **Haydn's standing checks** ("Checks every design review runs" in `BUILD_STANDARD.md`).

**Severity**
- **High:** anything that breaks a top task, fails accessibility for many people, or is a banned pattern that defines a page or the system.
- **Medium:** a problem in one section.
- **Low:** polish.

Each finding gets evidence (a screenshot, or a URL and selector) and a specific recommendation.

## Deliverable

`sites/farmtotable/docs/design-review.md`, in the template's shape:
- The header: reviewer thread `Elf Day: farmtotable design review`, the preview URL, the time in America/Denver, and status open.
- The scope.
- The findings table, with the Resolution column left for the builder.
- The AI-slop audit table and the science-led table.
- Your verdict on the builder's brand rationale. Copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it.

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes.
- Use Oxford commas and no em dashes in what you write.
- Commit on a new branch, `t3/day-20-farmtotable-design-review`, started from `origin/t3/day-20-farmtotable-build`, and push it to origin.

End your final message with:
- the branch
- the commit SHA
- the count of findings by severity
- the three findings you'd fix first
