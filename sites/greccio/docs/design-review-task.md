# Day 19 design review task: Greccio Housing

This is the brief for the design review thread (`Elf Day: greccio design review`). It's self-contained. You are the critic, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of greccio.org is live and noindexed at **https://greccio.elf.rolln.ai/**. The same build is at https://elf-greccio.vercel.app/.

- The source is `sites/greccio/` on branch `t3/day-19-greccio-build`. Fetch it and work on a new branch from `origin/t3/day-19-greccio-build`.
- The brief the builder followed is `sites/greccio/docs/build-task.md`.

On Dec 19, 2026, Haydn looked at seven concepts (https://elf-greccio-concepts.vercel.app/) and pointed at GPT's round-two concept, "Rain, Sun, or Snow" (`sites/greccio/concepts/gpt-alt/`), with "build this out fully." Hold the build to that concept.

**The concept held, and nothing crept in.** Compare against `concepts/gpt-alt/` and its README:
- the drawn Colorado neighborhood (from Uintah Park and Woodbine) around the hand-traced cut-out of the woman smiling on the front walk, the warm sun, the paper edge, and the sky field; the portrait above the copy on phones
- the properties directory on subgrid rows, resident resources on frost, maintenance with the Teller County snow photo, giving with Gordon at the pantry and the Adopt-A-Family gifts, and the Notice of Right to Effective Communication
- Barlow Condensed and Source Sans 3; the ink, action, paper, sky, frost, and print tokens, one job each; the ten-column grid capped at 1,264 px
- Flag any motif, ornament, eyebrow label, icon, or color band that isn't in the concept. Flag any page that went plain and lost the concept's character, too: both failures are on record (Day 18 in `docs/LESSONS_LEARNED.md`).
- The drawn neighborhood belongs to the home page and at most two inner page heads. Flag it if it spreads further.

**Motion.** The site has exactly two motions, both GPT's: rain across the drawn apartment fronts as the first screen scrolls away (home only), and snow across the Teller County photo as the maintenance links come into view (home and What We Do only). Check that both mean something, end clear of faces and text, show their static state with reduced motion, and that nothing else moves.

**Home seekers come first.** Many readers are looking for an affordable home, often on a phone and under stress. In five seconds they must understand that Greccio offers affordable housing in Colorado Springs and Teller County and that the first step is to call (719) 475-1422. Then: residents must reach Pay rent and Maintenance (AppFolio) and the habitability notice; seniors must find the two 62+ communities; donors must reach Colorado Gives at every scroll position; volunteers must find the roles and Greccio's own application.

**Lead with people,** as far as Greccio's archive allows (see `docs/photos.md`; the property photos are buildings, and that's fine on property pages). Keep text, rain, snow, and the drawing off every face at every width. Check the cut-out keeps the whole woman, and that she's never called a resident or set beside someone else's quote.

**The concept round's issues were fixed.**
- Labels with no source are replaced with Greccio's words or listed in `docs/labels-ok.txt` with a reason. Judge whether each listed reason holds.
- One portfolio count per sentence, in its own page's words, and no stat strip.
- The home page is about 450 visible words or fewer.

**Day 13's lesson:** a strong first screen doesn't carry the rest of the site. **Check every kind of inner page** for small type, text floating in tall empty columns, lonely headings in narrow columns, spacing that changes from section to section, edges that don't line up, and half-empty boxes.

**Days 14 to 16:** no invented headings or labels, no styling added to Greccio's words, and no "corrected" text. Every heading, label, button, and caption must come from Greccio's own site (`sites/greccio/docs/crawl/`) or be listed in `labels-ok.txt`.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it. Days 8 and 11 to 18 are the most recent rounds of Haydn's feedback.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/greccio/docs/brief.md` and `docs/photos.md` (especially "Names and dignity"). Use them to tell Greccio's own words and photos from anything invented.
6. `sites/greccio/concepts/gpt-alt/README.md` and the builder's "Brand rationale" and "Judgment calls" in `sites/greccio/HANDOFF.md`, so you can apply the swap test.
7. For the shape of a finished review, `sites/mtcarmel/docs/design-review.md` (Day 18). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/greccio/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

**Pages.** Cover every page kind at 390 and 1440:
- the home page
- About, Our Story, What We Do, Volunteer Opportunities, Ways to Give, Financial Donations, Financial Information, Greccio Commercial, GPR Properties, and Events (`/event-list`, also with the clock moved forward)
- Properties, and at least six property pages: The Atrium and Sunrise at Shiloh Mesa (seniors), Jet Wing Flats (rendering and interest list), Bentley Commons and Bentley Commons Leasing, Hybrook Townhomes, Village at Solid Rock (screening notice), and `/copy-of-teller-county`
- the Habitability Request page (English and Spanish, whole)
- the blog, both category pages, a 2026 newsletter with its transcript, an older newsletter, the Gordon and Thea story, and `/post/manage-your-blog-from-your-live-site`
- the 404 page, a 410 page (for example `/meet-the-team`), the `/sunriseatshilohmesa` redirect, and `/admin` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, the drawing, the cut-out, the weather, and the photography. Do inner pages feel like the same site as the home page? Do Properties, What We Do, and Financial Information avoid rows of equal cards?
- **UX and information architecture, especially on a phone.** Can each of these people finish their task?
  - someone looking for an affordable home: see if they qualify, find a property by town and size, get on the waitlist
  - a senior looking for a 62+ community
  - someone interested in Jet Wing Flats
  - a resident paying rent, requesting maintenance, or filing a habitability request
  - a resident looking for the food pantry, eviction prevention, or this month's newsletter
  - a donor giving on Colorado Gives, or through the Enterprise Zone
  - a volunteer or a group signing up
  - a property owner looking at Greccio Commercial
- **Calls to action:** one solid button per block, clear labels in Greccio's words, contrast, and placement.
- **Accessibility:** contrast (spot-check against `scripts/contrast.mjs`), keyboard order and visible focus, one h1 per page, alt text, the qualifying-income tables (real tables, readable on phones), the newsletter images and transcripts, links to outside forms, zoom to 200%, `prefers-reduced-motion`, forced colors, and simulated color vision.
- **Legibility:** body at least 18 px on phones, nothing under 17 px, tap targets at least 48 px, tabular tappable phone numbers, and no thin gray text.
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps. No bright full-bleed photo band right under the sky hero.
- **Writing:** Oxford commas and no em dashes or spaced en dashes in anything the builder wrote, and any copy that isn't Greccio's own.
- **Legal text:** the anti-discrimination notice on every page, the Notice of Right to Effective Communication, the screening report notice, and the habitability page, word for word.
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

`sites/greccio/docs/design-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: greccio design review`, the preview URL, the time in America/Denver, and status open
- the scope
- the findings table, with the Resolution column left for the builder
- the AI-slop audit table and the science-led table
- your verdict on the builder's brand rationale: copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-19-greccio-design-review`, started from `origin/t3/day-19-greccio-build`, and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
