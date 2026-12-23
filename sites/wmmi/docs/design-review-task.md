# Day 23 design review task: Western Museum of Mining & Industry

This is the brief for the design review thread (`Elf Day 23: wmmi design review`). It's self-contained. You are the critic, not the builder: review the site, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of wmmi.org is live and noindexed at **https://wmmi.elf.rolln.ai/**. The same build is at https://elf-wmmi.vercel.app/.

- The source is `sites/wmmi/` on branch `t3/day-23-wmmi` (the build landed there at commit b0ae421c from `t3/day-23-wmmi-build`). Fetch it, and work on a new branch from `origin/t3/day-23-wmmi`.
- The brief the builder followed is `sites/wmmi/docs/build-task.md`.

On Dec 23, 2026, Haydn looked at five concepts (https://elf-wmmi-concepts.vercel.app/). He said: "Go with Opus, add Fable's big Marcellus type." So the build is Opus's "Post & Beam" (`sites/wmmi/concepts/opus/`) with Fable's display type (`sites/wmmi/concepts/fable/`, "Type"). Hold the build to that blend.

**The blend held, and nothing crept in.** Compare the build against both concept READMEs:
- **The frame:** two timber posts on the grid's outer lines down every page, each section one bay under its own beam, and short knee braces in the corners where beam meets post. The braces are joints, never page dividers.
- **The type:** Marcellus SC is the only display face (Unbounded is gone), set big the way Fable set its phrase heads: each bay's main heading across the full content width, sized so its longest word fills the grid. Archivo for text. Both self-hosted. Big headings never break inside a word.
- **The first screen:** the headline (option 5, word for word) in Marcellus SC across the full width, the lead photo `docent-kids-machine-hall` below it on columns 1 to 8, the hero's text beside the photo, Museum Tickets as the one solid header button, Donate as the outline beside it, and the hours line under the header. On phones the photo comes first and the copy follows on black.
- **The system:** the per-bay role tokens in Opus's README, one job per color in each bay; one frame and one twelve-column grid.
- **Flag anything not in the blend:** a motif, ornament, eyebrow label, icon, illustration, or color band neither part of the blend asked for. In particular:
  - from Fable, anything beyond its type: headline phrases as links, one color field per phrase, sticky portraits, a header progress line, a centered portrait column;
  - from GPT: a lens or eyepiece, circle crops, "+" accordion rows, mineral dots;
  - from Gemini: chamfered or cut-corner photo windows, Cinzel, foundry slabs;
  - from Muse: blur-to-focus photos, a single centered column;
  - gears, cogs beyond the logo, ore carts, headlamps, gold glitter, steam, shafts, rails, blueprints, timelines, or stat strips.
- **Flag pages that went plain,** too. A page that lost the frame or the big type fails just as one that piles on extras does (Day 18 in `docs/LESSONS_LEARNED.md`).

**Does the big type work as a system, not just a headline?** This is the new thing today, so look hard at it:
- Is the scale balanced against the body text, the photos, and the bay? Look for text blocks that feel tiny or stranded beside a huge heading, and for headings so big that a bay is mostly heading.
- Where a heading meets a brace or beam, does the type fit the frame cleanly, or is it nudged or indented to dodge the timber?
- Do long headings (on inner pages especially) still read well, or does the size cap make them inconsistent from page to page?
- Is the h3 rule consistent site-wide?

**The concept's known weaknesses were fixed** (build-task, "The concept's known weaknesses"):
1. The lead photo shows at least about 40% of its height at 1440 by 900 and more at 1440 by 1110. Measure it, and judge whether the first screen reads as people and machines or as a wall of type.
2. Phones and tablets have a menu: keyboard, Escape, focus return, works without JavaScript, and holds every top-level section.
3. No two consecutive bays on any page share a composition. Check the home page and every inner page kind, and judge whether the variety stayed inside the concept's language.

**Motion.** Exactly one motion: each bay's beam slides from the left post, then the braces set. Check that:
- it runs on at most about four bays a page and never on the first screen;
- no heading, photo, button, or the logo moves;
- in-between states at 1440 by 900 and 1440 by 1110 read as a frame going up, and no state touches type;
- everything is in place and still with reduced motion and forced colors;
- nothing else on the site moves (no load fades, hover lifts, or smooth scroll).

**Planning a visit comes first.** On a phone, Museum Tickets and Donate stay in the header at every scroll position on every page, and the phone and Plan Your Visit are one tap away in the menu. The regular hours and the address are on Plan Your Visit and the hours line. Dated rows (holiday hours and closures, camps, Homeschool Days, lectures, Super Saturdays, the pumpkin patch) hide by date: test with the `?date=` override the builder documented, past Jan 2, 2027 and past later dates.

**Five-second test.** A reader understands what the museum is, when it's open, where it is, how to buy tickets, and how to give.

**Dignity and people.** Use `docs/photos.md`. Check that:
- the site names nobody in its photos, and no alt text labels anyone's age, gender, or role beyond what the site says;
- the in-reach girl's name tag is blurred wherever that photo appears;
- no quote sits beside a photo of someone who didn't say it;
- the "Left out on purpose" photos appear nowhere, and nothing from the private volunteer page appears anywhere.

Keep text, the big headings, and the timber off every face at every width, and lead with people.

**Words.** Every heading, label, button, and caption comes from the museum's site (`sites/wmmi/docs/crawl/`, including `full-text/`) or is listed in `docs/labels-ok.txt` with a reason that holds. "Post & Beam" and "Through" are not used as headings. The museum's typos stay verbatim and are listed in HANDOFF's "Suggested edits," not silently fixed. The conflicts (three mission statements, the admission age, the two Executive Directors, the donation paths) are quoted on their own pages and listed, not settled. The home page has about 450 visible words or fewer. Numbers sit in sentences, never in a stat strip.

**Day 13's lesson:** a strong first screen doesn't carry the rest of the site. Check every kind of inner page for small type, text floating in tall empty columns, lonely headings in narrow columns, spacing that changes from section to section, edges that don't line up, and half-empty bays.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/wmmi/docs/brief.md` and `docs/photos.md`, to tell the museum's own words and photos from anything invented.
6. `sites/wmmi/concepts/opus/README.md` and `sites/wmmi/concepts/fable/README.md` ("Type"), plus the builder's "Brand rationale" and judgment calls in `sites/wmmi/HANDOFF.md`, so you can apply the swap test.
7. For the shape of a finished review, `sites/bikestogether/docs/design-review.md` (Day 22). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Look at desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: run `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/wmmi/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all), and link them from the findings.

**Pages.** Cover every page kind at 390 and 1440. Use the site's sitemap and `docs/url-map.csv`:
- the home page (also with the date moved past Jan 2, 2027)
- Plan Your Visit: `/plan-your-visit/`, Hours, Tours & Location, Tickets, Featured Exhibits, Outdoor Exhibits & Historic Campus, the Rock N' Gift Shop, and the calendar
- Education: the hub, School Trips, In-Reach, Out-Reach, STEAM Camps, Homeschool Days, Pumpkin Patch field trips, and an inquiry-form page
- News & events: the hub, Monthly Lecture, Rental Facilities, Weddings, the Miners Pumpkin Patch, and the Farm Stand
- Research: the hub, the library, Archives, Notes for Researchers, Resources, and Machine Videos
- Get involved: the hub, Donate, Membership, Volunteer, Legacy Gifts, and the Mailing List
- Who we are: the hub, Mission & History, Board Members, Team, Financials, Sponsors, and Media
- Contact
- the 404 page, a 410 page (including `/education/education-volunteer.html`), any 301, and `/admin` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, the frame, and the photography. Do inner pages feel like the same site? Do the admission table, exhibits, education programs, membership levels, team and board, and rentals avoid rows of equal cards?
- **UX and information architecture, especially on a phone.** Can each of these people finish their task?
  - a family planning a visit: hours, prices, where it is, tickets
  - a December donor, a member joining or renewing, someone leaving a legacy gift
  - a volunteer or docent
  - a teacher booking a field trip, in-reach or out-reach lesson, or kit
  - a family looking for STEAM Camp, Homeschool Days, Super Saturdays, or the pumpkin patch
  - an adult coming for a lecture, the Reynolds House tour, or the research library
  - a planner renting a space or planning a wedding
- **Calls to action:** one solid button per block, clear labels in the museum's words, contrast, and placement.
- **Accessibility:** contrast (spot-check against `scripts/contrast.mjs`); keyboard order and visible focus, including the menu; one h1 per page; alt text; links to outside services; zoom to 200%; `prefers-reduced-motion`; forced colors; and simulated color vision.
- **Legibility:** body text at least 18 px on phones, nothing under 17 px, tap targets at least 48 px, tabular tappable phone numbers, and no thin gray text. Marcellus SC never sets long passages.
- **Layout:** one frame and grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty bays, and no dead gaps. No harsh band transitions (Day 17).
- **Writing:** Oxford commas and no em dashes or spaced en dashes in anything the builder wrote, and any copy that isn't the museum's own.
- **Legal text:** the footer's name, address, and phone, and the Legacy Gifts bequest language, word for word.
- **SEO and sharing as they appear:** titles, headings, and the Open Graph images (look at each one).
- **AI-slop audit:** every banned pattern, on every page kind, plus the swap test on the brand rationale.
- **Science-led check:** start with "lead with people."
- **Haydn's standing checks** ("Checks every design review runs" in `BUILD_STANDARD.md`).

**Severity**
- **High:** anything that breaks a top task (especially planning a visit, buying tickets, or donating), fails accessibility for many people, breaks a dignity rule, or is a banned pattern that defines a page or the system.
- **Medium:** a problem in one section.
- **Low:** polish.

Each finding gets evidence (a screenshot, or a URL and selector) and a specific recommendation.

## Deliverable

`sites/wmmi/docs/design-review.md`, in the template's shape:
- The header: reviewer thread `Elf Day 23: wmmi design review`, the preview URL, the time in America/Denver, and status open.
- The scope.
- The findings table, with the Resolution column left for the builder.
- The AI-slop audit table and the science-led table.
- Your verdict on the builder's brand rationale. Copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it.

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't call any phone number.
- Use Oxford commas and no em dashes in what you write.
- Commit on a new branch, `t3/day-23-wmmi-design-review`, started from `origin/t3/day-23-wmmi`, and push it to origin.

End your final message with:
- the branch
- the commit SHA
- the count of findings by severity
- the three findings you'd fix first
