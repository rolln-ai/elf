# Day 21 design review task: The Matthews House

This is the brief for the design review thread (`Elf Day: matthewshouse design review`). It's self-contained. You are the critic, not the builder: review the site, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of thematthewshouse.org is live and noindexed at **https://matthewshouse.elf.rolln.ai/**. The same build is at https://elf-matthewshouse.vercel.app/.

- The source is `sites/matthewshouse/` on branch `t3/day-21-matthewshouse-build`. Fetch it, and work on a new branch from `origin/t3/day-21-matthewshouse-build`.
- The brief the builder followed is `sites/matthewshouse/docs/build-task.md`.

On Dec 21, 2026, Haydn looked at five concepts (https://elf-matthewshouse-concepts.vercel.app/). He chose GPT's concept, "Keep in Touch" (`sites/matthewshouse/concepts/gpt/`), and asked for it to be built out fully. Hold the build to that concept.

**The concept held, and nothing crept in.** Compare the build against `concepts/gpt/` and its README:
- **The first screen:** the staff panorama, then "Support for youth, young adults, and families in Northern Colorado." on deep navy, with the yellow receiver and The Landing's labeled 24/7 number beside it. On phones, the photo comes first.
- **The yellow call dock** on phones, on every page.
- **The home sections:** "A safe place to land" with the empty common room, "The Way We Help" as a native-disclosure directory, "From Day One" on yellow beside the rotary phone, and "Together We Are Stronger" beside the ambassadors.
- **The system:** Fraunces for display and Atkinson Hyperlegible Next for text. The navy, body, paper, cream, and yellow tokens, one job each. The twelve-column grid capped at 90rem.
- **Flag anything not in the concept:** a motif, ornament, eyebrow label, icon, illustration, or color band that the concept doesn't have. In particular, flag anything taken from the other concepts:
  - ropes or belay lines (Opus);
  - edge-to-edge photo ranks or a yellow poster first screen (Fable);
  - offset color blocks behind photos (Gemini);
  - a table or seat device (Muse).
- **Flag pages that went plain,** too. A page that lost the concept's character fails just as one that piles on extras does. Both failures are on record (Day 18 in `docs/LESSONS_LEARNED.md`).
- **Yellow stays scarce.** It belongs to the founder's story, Donate, the receiver, and the dock. Flag whole inner sections painted yellow.

**Motion.** The site has exactly two motions, both decorative SVG parts:
- the receiver's cord, which loosens on the home page head and at most the `/shelter/` head;
- the rotary phone's finger wheel, which turns in "From Day One" on the home page and in the story on `/about-us/`.

Check that:
- each means something;
- no headline, photo, or phone number moves;
- each is static and complete with reduced motion and forced colors;
- nothing else moves.

**People in crisis come first.** This is the series' second site, after La Puente (Day 15), that must serve people in crisis as well as donors.
- **On a phone:**
  - The Landing's 24/7 number is a labeled `tel:` link reachable at every scroll position on every page.
  - Get help is one tap away.
  - Donate is in the header.
- **The "It's An Emergency" numbers** keep their live wording and order.
- **The Landing's facts:** "Please call for an updated shelter schedule." sits beside the voice line, and The Landing's 15 to 20 age range, "Free. Confidential. Available right now.", and "We welcome everyone, including LGBTQ+ youth." are word for word.
- **Referrals:** each program page puts the right referral beside it, and SafeCare keeps its own state form.

Flag anything that makes a young person hunt for the number, or that puts a hours claim the org can't confirm next to The Landing.

**Five-second test.** A reader understands what The Matthews House does, how to reach The Landing now, and how to give.

**Dignity and people.** Use `docs/photos.md`, "Names and dignity." Check that:
- nobody pictured is identified or implied as homeless, in crisis, in foster care, a shelter resident, or a client;
- The Landing appears only in its empty rooms and its front door;
- people are named only where the site names them;
- no quote or story ("Guess what? I have a bed tonight," Lily, Mark, or Daniel) sits beside a photo of someone who didn't say it;
- the excluded stock portraits appear nowhere.

Keep text and drawings off every face at every width, and lead with people as far as the archive allows.

**The concept round's issues were fixed:**
- Labels with no source are replaced with the org's words, or listed in `docs/labels-ok.txt` with a reason. Judge whether each reason holds.
- "Keep in Touch" is not used as a heading.
- The gift levels read as the campaign page wrote them, every "could" kept.
- The tax credit says "may qualify."
- Each fact uses one count (the 2025 annual report's), in sentences, with no stat strip or counter.
- The founding year conflict (2005 against 2004) is quoted per page and listed, not silently resolved.
- The home page has about 450 visible words or fewer.
- The campaign callout hides by date after Dec 31.

**Day 13's lesson:** a strong first screen doesn't carry the rest of the site. **Check every kind of inner page** for these problems:
- small type, or text floating in tall empty columns
- lonely headings in narrow columns
- spacing that changes from section to section
- edges that don't line up, and half-empty boxes

**Days 14 to 16:** no invented headings or labels, no styling added to the org's words, and no "corrected" text. Every heading, label, button, and caption must come from the org's own site (`sites/matthewshouse/docs/crawl/`) or be listed in `labels-ok.txt`.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it. Days 8 and 11 to 18 are the most recent rounds of Haydn's feedback. Day 15 covers the crisis phone rules.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/matthewshouse/docs/brief.md` and `docs/photos.md`. Use them to tell the org's own words and photos from anything invented.
6. `sites/matthewshouse/concepts/gpt/README.md`, plus the builder's "Brand rationale" and "Judgment calls" in `sites/matthewshouse/HANDOFF.md`, so you can apply the swap test.
7. For the shape of a finished review, `sites/farmtotable/docs/design-review.md` (Day 20). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Look at desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: run `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/matthewshouse/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all), and link them from the findings.

**Pages.** Cover every page kind at 390 and 1440. Use the site's sitemap and `docs/url-map.csv` for the paths:
- the home page and the end-of-year campaign page (also with the clock moved past Dec 31)
- The Landing (`/shelter/`) and whatever Get help points at, Youth & Young Adult Programs, Parent & Caregiver Programs, Housing, Graduation Support, and Program Referral
- the audience pages (`/my-friend/`, `/my-teen-young-adult/`, `/my-student/`, and whatever `/my-family/` became)
- About Us, Our Work, and Annual Report 2025
- Volunteer, Ways to Give, Business Membership, and the Child Care Contribution Tax Credit
- Events (also with the clock moved forward), the blog, and four posts: "From Day One," "The Story Behind Our Logo," one older post that lost its images, and one recent one
- Contact and the Privacy Policy
- the 404 page, a 410 page, any 301, and `/admin` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, the drawings, and the photography. Do inner pages feel like the same site as the home page? Do the team, annual report, blog, and campaign pages avoid rows of equal cards?
- **UX and information architecture, especially on a phone.** Can each of these people finish their task?
  - a young person 15 to 20 who needs somewhere to go tonight
  - a parent or caregiver looking for help, a Parent Café, or SafeCare
  - a teacher, caseworker, or friend referring someone
  - a donor giving now, giving to the campaign, asking about the tax credit, or joining as a business member
  - a volunteer, an intern, or a board applicant
  - someone finding a location, its phone, and its hours
  - someone reading the founding story or the latest news
- **Calls to action:** one solid button per block, clear labels in the org's words, contrast, and placement.
- **Accessibility:**
  - contrast (spot-check against `scripts/contrast.mjs`)
  - keyboard order and visible focus, including the native disclosures and the menu
  - one h1 per page, alt text, and links to outside forms
  - zoom to 200%, `prefers-reduced-motion`, forced colors, and simulated color vision
- **Legibility:** body text at least 18 px on phones, nothing under 17 px, tap targets at least 48 px, tabular tappable phone numbers, and no thin gray text.
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps. No harsh band transitions (Day 17). The dock never covers content or the footer's last line.
- **Writing:** Oxford commas and no em dashes or spaced en dashes in anything the builder wrote, and any copy that isn't the org's own.
- **Legal text:** the EIN line, word for word.
- **SEO and sharing as they appear:** titles, headings, and the Open Graph images (look at each one).
- **AI-slop audit:** every banned pattern, on every page kind, plus the swap test on the brand rationale.
- **Science-led check:** start with "lead with people."
- **Haydn's standing checks** ("Checks every design review runs" in `BUILD_STANDARD.md`).

**Severity**
- **High:** anything that breaks a top task (especially reaching The Landing), fails accessibility for many people, breaks a dignity rule, or is a banned pattern that defines a page or the system.
- **Medium:** a problem in one section.
- **Low:** polish.

Each finding gets evidence (a screenshot, or a URL and selector) and a specific recommendation.

## Deliverable

`sites/matthewshouse/docs/design-review.md`, in the template's shape:
- The header: reviewer thread `Elf Day: matthewshouse design review`, the preview URL, the time in America/Denver, and status open.
- The scope.
- The findings table, with the Resolution column left for the builder.
- The AI-slop audit table and the science-led table.
- Your verdict on the builder's brand rationale. Copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it.

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't call any phone number.
- Use Oxford commas and no em dashes in what you write.
- Commit on a new branch, `t3/day-21-matthewshouse-design-review`, started from `origin/t3/day-21-matthewshouse-build`, and push it to origin.

End your final message with:
- the branch
- the commit SHA
- the count of findings by severity
- the three findings you'd fix first
