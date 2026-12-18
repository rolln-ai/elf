# Day 18 design review task: Mt. Carmel Wellness & Community Center

This is the brief for the design review thread (`Elf Day: mtcarmel design review`). It's self-contained. You are the critic, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of mtcarmelcenter.org is live and noindexed at **https://mtcarmel.elf.rolln.ai/**. The same build is at https://elf-mtcarmel.vercel.app/.

- The source is `sites/mtcarmel/` on branch `t3/day-18-mtcarmel-build`. Fetch it and work on a new branch from `origin/t3/day-18-mtcarmel-build`.
- The brief the builder followed is `sites/mtcarmel/docs/build-task.md`.

On Dec 18, 2026, Haydn turned down two blends of the five concepts: one that layered motifs ("messy and ai sloppy") and one that stripped them out ("plain and boring"). He then said "Lets go back to using the gpt one as the base," approved `concepts/blend/` ("The Ribbon Hem, completed": GPT's concept unchanged, plus content the other concepts covered, set in GPT's own styles), and asked to "build the full site from this one." Hold the build to that.

**The concept held, and nothing crept in.** Compare against `sites/mtcarmel/concepts/blend/` and `concepts/gpt/README.md`:
- the cut-out folklórico dancers and ribbon loops around the headline, with the dancers above the headline on phones
- the striped hem sweeping into the navy calendar with gold dates
- the weekly strip, the directory under the campus aerial, the history rows with the roof photo
- the gold gift section with the ribbon around the garden and brick photos
- Jost, the paper, ink, navy, white, leaf, gold, mint, grass, and poppy tokens, one job each, and the twelve-column grid capped at 81rem
- Flag any motif, ornament, eyebrow label, icon, or color band that isn't in the blend. Flag any page that went plain and lost the concept's character, too: both failures are on record.

**Motion.** The site has exactly two motions, both GPT's: the hem sweep (home, Event Calendar, Wellness Programs) and the ribbon wrap (home, Ways to Support, Emily's Garden). Check that both mean something, reach their end, show finished with reduced motion, and that nothing else moves.

**Residents come first.** Many readers are older Trinidad and Las Animas County residents on phones. In five seconds they must understand that Mt. Carmel runs low to no cost classes, see what's on, and know which number to call to register. Donate must be in reach at every scroll position. People who need the clinic or dentist must reach Salud without confusing it with Mt. Carmel's own line. Couples and families planning a wedding or memorial need the venues and Noreen Perri's number.

**Lead with people,** as far as Mt. Carmel's archive allows (see `docs/photos.md`, "Read this first"). Keep text, the hem, and the ribbon off every face at every width. Check the dancer clips: no person cut out, and no clip through a child's face.

**The concept round's issues were fixed.**
- Labels with no source ("Every week," "Gardens and venues," and any others) are replaced with Mt. Carmel's words or listed in `docs/labels-ok.txt` with a reason. Judge whether each listed reason holds.
- Each event carries its own registration phone (845-4838 by default, Sam McDonald's 845-4873 where the event page names it), and 845-4877 is labeled as Ashley DiPaola's line.
- The home page is about 450 visible words or fewer. The builder reports 491 counting the preview note, about 425 without it.

**Day 13's lesson:** a strong first screen doesn't carry the rest of the site. **Check every kind of inner page** for small type, text floating in tall empty columns, lonely headings in narrow columns, spacing that changes from section to section, edges that don't line up, and half-empty boxes. The builder set long pages (About Us, Sponsorship) with headings in their own column beside the text on wide screens; judge whether that leaves dead space.

**Days 14 to 16:** no invented headings or labels, no styling added to Mt. Carmel's words, and no "corrected" text. Every heading, label, button, and caption must come from Mt. Carmel's own site (`sites/mtcarmel/docs/crawl/`) or be listed in `labels-ok.txt`.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it. Days 8 and 11 to 17 are the most recent rounds of Haydn's feedback.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/mtcarmel/docs/brief.md` and `docs/photos.md` (especially "Names and dignity"). Use them to tell Mt. Carmel's own words and photos from anything invented.
6. `sites/mtcarmel/concepts/blend/README.md`, `concepts/gpt/README.md`, and the builder's "Brand rationale" and "Judgment calls" in `sites/mtcarmel/HANDOFF.md`, so you can apply the swap test.
7. For the shape of a finished review, `sites/elsistema/docs/design-review.md` (Day 17). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/mtcarmel/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all) and link them from the findings.

**Pages.** Cover every page kind at 390 and 1440 (about 30 pages plus events):
- the home page and `/home`
- Wellness Programs, the Event Calendar (with `?date=2027-02-15` and `?date=2027-06-01` to see rows leave and the empty state), and at least three event pages, including a random-slug one and a "(listing 2)" twin
- About Us, Our Team, Contact, Newsletter, Photo Album, Thank You
- Physical Health and Dental Health
- Event Spaces and each venue: the Chapel, Ziccardi Hall, Legacy Hall, the Garden Room (`/garden-hall`), the Mezzanine, the Dining Room, the Outdoor Stage, and Emily's Garden
- Weddings, Memorial Services, and Catering
- Sister Blandina Gardens and Sister Blandina Wellness Gardens
- Ways to Support and Sponsorship Opportunities
- Food Boxes and the two grant pages
- the 404 page, a 410 page (for example `/raffle`), a PDF at its old path, and `/admin` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, the hem, the ribbon, the dancers, and the photography. Do inner pages feel like the same site as the home page? Do Our Team, Event Spaces, and Sponsorship avoid rows of equal cards?
- **UX and information architecture, especially on a phone.** Can each of these people finish their task?
  - a senior finding a weekly class and the number to call
  - a parent registering a child for the Ziccardi Strings Youth Orchestra
  - a caregiver or a veteran finding their gathering
  - a donor giving, or buying a Legacy Brick
  - a sponsor comparing levels
  - someone who needs the clinic or the dentist
  - a couple planning a wedding, and a family planning a memorial
  - a visitor checking whether Sister Blandina Wellness Gardens is open
- **Calls to action:** one solid button per block, clear labels in Mt. Carmel's words, contrast, and placement.
- **Accessibility:** contrast (spot-check against `scripts/contrast.mjs`), keyboard order and visible focus, one h1 per page, alt text, the calendar rows' disclosure, links to outside forms, zoom to 200%, `prefers-reduced-motion`, forced colors, and simulated color vision.
- **Legibility:** body at least 18 px on phones, nothing under 17 px, tap targets at least 48 px, tabular tappable phone numbers, and no thin gray text. Look closely at the calendar and program rows, where times sometimes wrap mid-range (for example "5:30-8:00" breaking from "pm"), and at the footer's "About this preview" note, where inline links leave stray gaps before punctuation.
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps.
- **Writing:** Oxford commas and no em dashes or spaced en dashes in anything the builder wrote, and any copy that isn't Mt. Carmel's own.
- **Content placement:** anything on a page where it doesn't belong (for example, a one-off holiday event listed among weekly wellness programs).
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

`sites/mtcarmel/docs/design-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: mtcarmel design review`, the preview URL, the time in America/Denver, and status open
- the scope
- the findings table, with the Resolution column left for the builder
- the AI-slop audit table and the science-led table
- your verdict on the builder's brand rationale: copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-18-mtcarmel-design-review`, started from `origin/t3/day-18-mtcarmel-build`, and push it to origin.

End your final message with the branch, the commit SHA, the count of findings by severity, and the three findings you'd fix first.
