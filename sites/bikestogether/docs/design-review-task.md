# Day 22 design review task: Bikes Together

This is the brief for the design review thread (`Elf Day 22: bikestogether design review`). It's self-contained. You are the critic, not the builder: review the site, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of bikestogether.org is live and noindexed at **https://bikestogether.elf.rolln.ai/**. The same build is at https://elf-bikestogether.vercel.app/.

- The source is `sites/bikestogether/` on branch `t3/day-22-bikestogether-build`. Fetch it, and work on a new branch from `origin/t3/day-22-bikestogether-build`.
- The brief the builder followed is `sites/bikestogether/docs/build-task.md`.

On Dec 22, 2026, Haydn looked at five concepts (https://elf-bikestogether-concepts.vercel.app/). He chose Opus's concept, "Plus" (`sites/bikestogether/concepts/opus/`), and asked for it to be built out. Hold the build to that concept.

**The concept held, and nothing crept in.** Compare the build against `concepts/opus/` and its README:
- **The first screen:** black, with "Bike Shop + Learning Community + Social Change" in huge white Barlow Condensed Black Italic with hot-pink pluses, `class-mac-teaching.jpg` from column 7 to the window edge, and the sun-yellow move line. On phones, the photo comes first and the headline follows on black.
- **The plus:** one big slanted hot-pink plus where two blocks meet, drawing itself on scroll. The pluses inside headings are glyphs in hot pink.
- **The system:** Barlow Condensed and Barlow, self-hosted. The seven role tokens (night, paper, ink, light, plus, sky, sun), one job each. One twelve-column grid in a 1360 px container.
- **Flag anything not in the concept:** a motif, ornament, eyebrow label, icon, illustration, or color band the concept doesn't have. In particular, flag anything taken from the other concepts or the brand's loud extras:
  - question or exclamation marks as graphics (Fable);
  - a drawn hub, wheel, or parts illustration (GPT);
  - screenprint offsets or misregistered ink (Gemini);
  - rounded photo frames or a sky-blue poster first screen (Muse);
  - the brand's wavy lines, triangles, confetti, starbursts, or halftone plus-dot pattern.
- **Flag pages that went plain,** too. A page that lost the concept's character fails just as one that piles on extras does (Day 18 in `docs/LESSONS_LEARNED.md`).
- **The plus stays meaningful.** The brief asks for drawn pluses only where two blocks actually join, about four per page at most. Flag pages where it became wallpaper.
- **Sun yellow stays with the move and the new shop.** Flag unrelated inner sections painted yellow.

**The concept's two known weaknesses were fixed** (build-task, "The concept's two known weaknesses"):
1. Below the first screen, the concept fell into a routine photo-left, text-right alternation. Check the home page and every inner page for it: no two consecutive blocks should share a composition. Judge whether the fix stayed inside the concept's own language.
2. Phones and tablets had no menu. Check the new menu: keyboard, Escape, focus return, works without JavaScript, and holds every top-level page.

**Motion.** Exactly one motion: the drawn plus between bands, crossbar then upright. Check that:
- no headline, photo, button, or heading glyph moves;
- each plus is static and complete with reduced motion and forced colors;
- nothing else on the site moves (no load fades, hover lifts, or smooth scroll).

**Get or fix a bike comes first.** The shop is closed until January 20, 2027.
- **On a phone:** Donate and Get or fix a bike stay in the header at every scroll position on every page, and the phone number is one tap from Get or fix a bike.
- **The reopening:** January 20, 2027 at 2617 W Holden Pl is clear on the home page and on every page about getting or fixing a bike, and no old-shop hours or appointment times read as the new shop's.
- **Learn + Repair** keeps its own words, including "Pay what you can down to $0."
- **Dated rows** (class starts, GEM Night, the move's Quick Repairs and drop-off days, the New Hub Club) hide by date. Test with the clock moved forward past Jan 20, 2027 and past Dec 31, 2026.

**Five-second test.** A reader understands what Bikes Together does, that the shop reopens January 20, 2027 in Sun Valley, how to get or fix a bike, and how to give.

**Dignity and people.** Use `docs/photos.md`, "Names and dignity." Check that:
- nobody pictured is labeled by gender, income, or program in text or alt (GEM photos especially);
- people are named only where the site names them (the staff page, and the alts the org wrote);
- no quote sits beside a photo of someone who didn't say it;
- the "Left out on purpose" and "Uncertain" photos appear nowhere, unless a page's own text explains them.

Keep text and the drawn pluses off every face at every width, and lead with people.

**Words.** Every heading, label, button, and caption comes from the org's site (`sites/bikestogether/docs/crawl/`) or is listed in `docs/labels-ok.txt` with a reason that holds. "Plus" is not used as a heading. The org's typos stay verbatim and are listed in HANDOFF's "Suggested edits," not silently fixed. The home page has about 450 visible words or fewer. Numbers sit in sentences, never in a stat strip or counter.

**Day 13's lesson:** a strong first screen doesn't carry the rest of the site. Check every kind of inner page for small type, text floating in tall empty columns, lonely headings in narrow columns, spacing that changes from section to section, edges that don't line up, and half-empty boxes.

## Read first

1. `BUILD_STANDARD.md`: "No AI-slop design" (all of it, including "Checks every design review runs"), "Writing rules", "Red-team passes, 1. Design critique", and "Noindex on demo sites".
2. `docs/LESSONS_LEARNED.md`, all of it.
3. `docs/science-led-design.md`.
4. `templates/docs/design-review.md`: the shape of your file.
5. `sites/bikestogether/docs/brief.md` and `docs/photos.md`, to tell the org's own words and photos from anything invented.
6. `sites/bikestogether/concepts/opus/README.md`, plus the builder's "Brand rationale" and "Judgment calls" in `sites/bikestogether/HANDOFF.md`, so you can apply the swap test.
7. For the shape of a finished review, `sites/matthewshouse/docs/design-review.md` (Day 21). Don't copy its findings.

## What to check

**How to look**
- Review the running site, not just the code.
- Look at desktop at 1440 and 1280, a phone at 390, and 1024 and 768 for alignment.
- Use Playwright from the repo's root `node_modules`: run `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` if needed. Keep traffic light, and run checks in the foreground with timeouts.
- Put your screenshots in `sites/bikestogether/docs/design-review-evidence/` (WebP or compressed PNG, a few MB in all), and link them from the findings.

**Pages.** Cover every page kind at 390 and 1440. Use the site's sitemap and `docs/url-map.csv`:
- the home page (also with the clock moved past Jan 20, 2027)
- the bike shop: `/shop-service` (or where it went), `/shop` with the refurb list, `/services` with the price list, `/bike-parts`, and `/donate-a-bike`
- Classes + Events: `/learn`, `/mechanics-classes`, GEM, and the repair clinics (also with the clock moved forward), and the class gift voucher page
- Get involved: `/join-us`, `/engage-with-us`, `/donate`, `/move`, `/about`, `/staff-board`, `/contact`, and `/work-with-us`
- the 404 page, a 410 page, any 301, and `/admin` (look only; don't sign in)

**What the review covers**
- **Visuals and brand fit:** type, color, the plus, and the photography. Do inner pages feel like the same site? Do the staff page, price list, refurb list, and campaign page avoid rows of equal cards?
- **UX and information architecture, especially on a phone.** Can each of these people finish their task?
  - someone who needs a bike, or needs theirs fixed, on any budget
  - a donor giving now or to the Sun Valley campaign, or asking about major gifts
  - someone donating a bike (including someone with an e-bike)
  - a learner looking for classes, GEM Night, or a repair clinic, or buying a class gift voucher
  - a volunteer (applications closed), or a job seeker
  - someone finding the new shop, its phone, and when it reopens
- **Calls to action:** one solid button per block, clear labels in the org's words, contrast, and placement.
- **Accessibility:** contrast (spot-check against `scripts/contrast.mjs`); keyboard order and visible focus, including the menu; one h1 per page; alt text; links to outside services; zoom to 200%; `prefers-reduced-motion`; forced colors; and simulated color vision.
- **Legibility:** body text at least 18 px on phones, nothing under 17 px, tap targets at least 48 px, tabular tappable phone numbers, and no thin gray text. Heavy condensed caps never set long passages.
- **Layout:** one grid on every page, edges aligned at 1440, 1280, 1024, 768, and 390, no half-empty boxes, and no dead gaps. No harsh band transitions (Day 17). Big caps headings never break inside a word (Day 12).
- **Writing:** Oxford commas and no em dashes or spaced en dashes in anything the builder wrote, and any copy that isn't the org's own.
- **Legal text:** the EIN line, word for word.
- **SEO and sharing as they appear:** titles, headings, and the Open Graph images (look at each one).
- **AI-slop audit:** every banned pattern, on every page kind, plus the swap test on the brand rationale.
- **Science-led check:** start with "lead with people."
- **Haydn's standing checks** ("Checks every design review runs" in `BUILD_STANDARD.md`).

**Severity**
- **High:** anything that breaks a top task (especially getting or fixing a bike, or donating), fails accessibility for many people, breaks a dignity rule, or is a banned pattern that defines a page or the system.
- **Medium:** a problem in one section.
- **Low:** polish.

Each finding gets evidence (a screenshot, or a URL and selector) and a specific recommendation.

## Deliverable

`sites/bikestogether/docs/design-review.md`, in the template's shape:
- The header: reviewer thread `Elf Day 22: bikestogether design review`, the preview URL, the time in America/Denver, and status open.
- The scope.
- The findings table, with the Resolution column left for the builder.
- The AI-slop audit table and the science-led table.
- Your verdict on the builder's brand rationale. Copy the builder's rationale into the file's "Brand rationale" section as written, and add your swap-test verdict under it.

## House rules

- Review only. Don't edit anything outside `docs/design-review.md` and `docs/design-review-evidence/`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't call any phone number.
- Use Oxford commas and no em dashes in what you write.
- Commit on a new branch, `t3/day-22-bikestogether-design-review`, started from `origin/t3/day-22-bikestogether-build`, and push it to origin.

End your final message with:
- the branch
- the commit SHA
- the count of findings by severity
- the three findings you'd fix first
