# Day 18 fix task: Mt. Carmel Wellness & Community Center, review fixes

This is the brief for the fix thread (`Elf Day: mtcarmel review fixes`). It's self-contained. Work alone, with no subagents and no questions. Write your decisions into the review files' Resolution columns.

## What to fix

Two reviews of the live site (https://mtcarmel.elf.rolln.ai/) are committed on branch `t3/day-18-mtcarmel-build`:

- `sites/mtcarmel/docs/design-review.md` (Opus 5.5): 1 high, 10 medium, and 10 low, with screenshots in `docs/design-review-evidence/`.
- `sites/mtcarmel/docs/security-review.md` (GPT-6.3 Astra): 0 high, 1 medium, 5 low, and 1 informational.

Fix the high finding, every medium finding, and every low finding unless this brief or a clear reason says otherwise. Follow each reviewer's recommendation unless this brief says otherwise.

Fill in each finding's Resolution cell with one of:

- **Fixed**, with the commit.
- **Decided**, with the reason.
- **Deferred**, with why and until when.

Don't rewrite the reviewers' text. Add a short "Fixes made" section to each file that lists the commits and the closing deployment, and set each file's Status line.

## Rules for the fixes

### Haydn's direction comes first

He approved `concepts/blend/` ("The Ribbon Hem, completed": GPT's concept, plus content in GPT's own styles) and asked to "build the full site from this one." He turned down a version that layered motifs ("messy and ai sloppy") and one that stripped them out ("plain and boring"). So:

- Don't redesign. Fix within the blend's system: Jost, the palette tokens with one job each, the twelve-column grid, the navy calendar band with gold dates, the gold call line, the hem, and the ribbon.
- Add no new motif, ornament, eyebrow label, icon, or color band. Where a page went plain (D6), give it the furniture the system already has, never something new.
- The only motions stay the hem sweep (home, Event Calendar, Wellness Programs) and the ribbon wrap (home, Ways to Support, Emily's Garden). Keep `check-motion` proving it.

### Design findings

- **D1, the health pages (high).** Do what the reviewer recommends:
  - Label the dock's and header's number with its job, in the footer's own word: "Classes (719) 845-4838."
  - On Physical Health and Dental Health, put Salud's number in the gold call style right under the opening paragraph, in the words Mt. Carmel's own pages use.
  - Extend `check-call` so the two health pages must show a Salud `tel:` link in the first phone screen.
- **D20.** Drop the header's Donate below 52rem only if the dock shows Donate at every scroll position on every page (it does today; keep `check-call` proving it).
- **D2 and D4, full classes and the holiday escape room.**
  - Store "full" with the event, in Mt. Carmel's own words from its page. Show it in the event page, the calendar row, and Wellness Programs. Replace the register button with the waiting-list line, where Mt. Carmel gives one.
  - Take the 2026 Christmas Escape off Wellness Programs. It stays on the calendar until it ends.
- **D3.** Time ranges never break mid-range or change color mid-line. Set Mt. Carmel's hyphenated ranges as "to" (and list each in `docs/copy-changes.md`), or keep each range on one line.
- **D5, the calendar.**
  - Collapse a run of same-titled, same-time entries into one row with its date range, with no link to an empty page and no invented words. Keep that run off the home page's rows.
  - Put Mat Pilates in the weekly strip with its days, times, and date range from its own page. Dated rows are for one-off events.
- **D6 and D10, the room and health pages.** Follow the reviewer's recommendation:
  - Show the room photos at a useful scale.
  - Set capacity and seating like the calendar facts.
  - Put the room lists in a navy band like Event Spaces.
  - Give Noreen Perri's number the gold call line.
  - For the health pages, use the Salud lockup or `entrance-awning.jpg` beside the title.
  - Check the Chapel's list headings at 1440 and 1280.
- **D7 and D8.** One solid button per block, everywhere. On Weddings and Memorial Services, Noreen's number is the gold call line, and the other actions become text links. Apply the same rule to About Us, Sponsorship, and the 404 and 410 pages, as recommended.
- **D9.** Fix the "About this preview" note so inline links sit in the sentence with no stray gaps or lone punctuation, at 390 and 1440. Check every page.
- **D11, long pages.** Use one pattern for long pages: heading above, text in columns 1 to 8, and the aside (photo, contact, or button) in 9 to 12, as Sponsorship already does. Apply it to Ways to Support, About Us, the Convent grant page, and the venue lists. Check the measure at 1440.
- **D12 and D13.** Phone numbers people need are 48 px tap targets on phones, even in running text. Every number shown is a `tel:` link.
- **D14 to D16, D21.** Fix as recommended. For the twin Ziccardi Strings listings in D16, list January 20 once.
- **D17, share images.** Make new Open Graph images as recommended:
  - Home and Wellness Programs: the dancers.
  - Catering: `catering-staff-red-aprons.jpg`.
  - Event Calendar: the kids' cooking class or the young saxophonist.
  - No text over faces, and the children stay unnamed.
- **D18.** Use Mt. Carmel's own heading words where the reviewer found a source ("Event venues" under "Campus Services"). Update `labels-ok.txt` so each remaining entry has a reason that holds.
- **D19.** Put Mt. Carmel's words back as written ("mt. Carmel," "The Event Calendar," "ADMINSTRATIVE" in its own case or as written). List every one under HANDOFF's "Suggested edits." The house rule is that their words stay as they wrote them.

### Security findings

- **S1 (medium).** Pin the full Legacy Brick address, `https://www.thatsmybrick.com/mtchwcc/`, the way Donate is pinned. Remove the broad host approval. Make all four placements use it, including the one hardcoded in Ways to Support's Markdown. Add the reviewer's tests for a changed path, query, swap, and omission to the build.
- **S2.** Redact the 2022 GoTo meeting address and access code from `docs/crawl/epa-grant-application.md` and `docs/crawl/_links.json`.
  - Extend the crawl filter and `check-secrets` to catch meeting URLs and labeled dial-in codes.
  - Earlier commits on this branch still hold them. The site will squash-merge (Day 14), so `main` stays clean. Say that in the Resolution, and list "retire the 2022 meeting code if it's still in use" under Suggested edits.
- **S3.** Drop the December 2025 Beacon link that points into a personal OneDrive path. List that issue as available from Mt. Carmel's live Newsletter page instead, and redact the address from the crawl.
  - Reject personal OneDrive and SharePoint paths at build.
  - List the other shared issues under Suggested edits so Mt. Carmel can confirm they're meant to be public.
- **S4 and S5, PDF metadata and archived email links: Decided, not changed.**
  - These 21 PDFs are Mt. Carmel's own documents. They're byte-for-byte the files mtcarmelcenter.org serves today at the same paths.
  - Editing them is Mt. Carmel's call, not ours.
  - List both under Suggested edits:
    - re-export the PDFs without local profile paths
    - remove the Constant Contact editor links and the `rs6.net` redirect
  - Note that `docs/pdf-fetch-log.txt` records their hashes.
- **S6.** Keep Mt. Carmel's Enterprise Zone instructions as written (Decided), and list the Social Security number memo line under Suggested edits so they can choose a private way.
- **S7.** Document the blocked source-map response in HANDOFF beside the HTTP upgrade note.

## Checks and deploy

- `pnpm build` passes with every check.
- Every browser check passes against the final local build: axe, edges, headings, overflow, focus, call, type, overlap, motion, dates, and the drawings-over-content check.
- Deploy to `elf-mtcarmel` with the release script from a clean, pushed tree. Then:
  - Confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`.
  - Rerun the redirect check over every row against the live host, gently, and commit `docs/redirect-check.md`.
- Delete any pulled `.env*` file after the build.
- Update `HANDOFF.md` and `README.md` for anything that changed, including the Suggested edits listed above.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch mtcarmelcenter.org's domain or DNS.
- Copy comes only from Mt. Carmel's site. Use Oxford commas, and no em dashes or spaced en dashes.
- Run screenshots and browser checks in the foreground with a timeout. Use your own unusual port for a local server, and stop only the server you started.
- Work on a new branch `t3/day-18-mtcarmel-fixes`, started from `origin/t3/day-18-mtcarmel-build` (fetch it first; it now includes both reviews and this brief). Commit as you go, and push. The release script's clean-tree check applies to this branch.

## Finish

End your final message with:

- the branch and last commit SHA, and the deployment id
- each finding's resolution, one line each
- the `pnpm build`, browser check, and redirect check results
- test URLs for the high finding and each medium finding, with what to look for
- anything deferred, and why
