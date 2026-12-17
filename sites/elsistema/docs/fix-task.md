# Day 17 fix task: El Sistema Colorado, review fixes

This is the brief for the fix thread (`Elf Day: elsistema review fixes`). It's self-contained. Work alone, with no subagents and no questions. Write your decisions into the review files' Resolution columns.

## What to fix

Two reviews of the live site (https://elsistema.elf.rolln.ai/) are committed on branch `t3/day-17-elsistema-build`:

- `sites/elsistema/docs/design-review.md` (Opus 5.5): 0 high, 5 medium, and 6 low, with screenshots in `docs/design-review-evidence/`.
- `sites/elsistema/docs/security-review.md` (GPT-6.3 Astra): 0 high, 2 medium, 2 low, and 1 informational.

Fix every medium finding, and every low finding unless there's a clear reason not to. Follow each reviewer's recommendation unless this brief says otherwise.

For each finding, fill in its Resolution cell with one of:

- **Fixed**, with the commit.
- **Decided**, with the reason.
- **Deferred**, with why and until when.

Don't rewrite the reviewers' text. Add a short "Fixes made" section to each file that lists the commits and the closing deployment, and set each file's Status line.

## Rules for the fixes

### Haydn's direction comes first

He asked to "build Fable's concept with Opus's instrument stage." Keep the blend exactly as `docs/build-task.md` describes it: Fable's black-shirt page, first screen, header and dock, 300 strokes, Poppins, palette, grid, and section order, plus Opus's instrument stage on the home page, After School Music, and Instrument Donation. The only motions are the strokes lighting and the instruments standing. Don't redesign. Fix within it.

### Design findings

- **D1, the home stage.** Move the home block's paragraph and its two interest links onto the stage, above the violin and viola, as After School Music already does. Keep the heading and the facts list on white above it. Check the gap above the small instruments at 1440, 1280, and 1024. Keep the instruments' motion and the check that proves it.
- **D2, the hero line.** Beside "Interest form," use ESC's own after-school line, "Available to students from Kindergarten to Grade 12," with "No prior music experience necessary," so the words match the form. Take the assembled "For children ages 3-18." out of `words-ok.txt`. The headline stays as it is.
- **D3, ESC's words.**
  - Volunteering: use ESC's own lead from `/volunteer`, or the three items as ESC wrote them, as a short list. Don't recase or join them.
  - Upcoming Events: drop the festival sentence.
  - Take both lines out of `words-ok.txt`.
- **D4, Faculty.** Give Faculty the floor line that Staff and Board use, with bios open under each name, as the reviewer describes. No rows of equal blocks.
- **D5, the phone menu.** Add "Instrument Donation" and "Work With Us" (ESC's labels) after Giving Circles. Leave the desktop header and the dock as they are.
- **D6, the ring.** Round the photo's corners and draw the ring so its inner edge clears them. Keep the whole photo: no one removed, and no circular crop.
- **D7, staff bios.** Add the four bios from `docs/crawl/staff-bios.md` (now on this branch), open under each name, in the CMS. ESC's words stay as written, and `copy-check` should cover them. Remove "Staff bios" from HANDOFF's "Missing."
- **D8, spaced hyphens.**
  - Set "Teaching Artist: Substitute, Strings."
  - In Anthony's quote, replace the spaced hyphen with a comma.
  - List both changes in `copy-changes.md`.
  - Make `copy-check` flag a spaced hyphen between words.
- **D9, the empty Calendar.** Set the line under the heading and add ESC's "Sign Up For Our Newsletter" link beside it.
- **D10, the share image.** Use a child with an instrument for the Instrument Donation share image.
- **D11, ESC's slips.** Put "postions" and "D'Adarrio" back as ESC wrote them, and list both under "Spelling and typing, left as you wrote it." Dropping the crawl debris "es here" is fine.
- **Word count.** The home page is about 468 visible words. Bring it to about 450 or fewer, using only cuts to whole sentences or links, not rewording. If D1 and D2 add words, cut elsewhere: for example, a footer link that's also in the menu, or a second link to the same page.

### Security findings

- **S1, board finance links in the crawl.** Redact all six occurrences in `docs/crawl/` (the Markdown and `_links.json`), and the matching entries in any other crawl file. Exclude board-resource and portal URLs in `scripts/crawl.mjs`, and add a regression check to the build's secrets or crawl scan.
  - Don't rewrite git history or force-push. In HANDOFF, note that the links stay in earlier branch commits and that the merge to main will be squashed.
  - Also note that ESC should check the documents' sharing settings, because the live page `/esc-board-portal-copy` still links them.
- **S2, editable form destinations.** Follow the recommendation:
  - Render those seven actions from stable identifiers, with each page required to carry the right link.
  - Keep their destinations out of the generic editor link field.
  - Add swap and omission cases to `check-guards`.
- **S3, the Embedly key.** Redact it in the crawl Markdown and JSON, remove the blanket widget exception from `check-secrets`, and check query parameters on widget URLs too. Keep synthetic tests for both cases.
- **S4 and S5.** Record the demo exceptions in HANDOFF as the reviewer asks: the public admin shell with sign-in off, the HTTP upgrade response, and the source-map response.

## Checks

- `pnpm build` passes with every check, including the new ones.
- Run the browser checks on the built site, then again on the live host after deploying: axe, edges, headings, overflow, focus, call, right, type, overlap, motion, and dates.
- The redirect check passes on all rows against the live host. Commit its result as `docs/redirect-check.md`.
- Look at the home page, After School Music, Faculty, Staff, Early Childhood Music, and the empty Calendar at 1440 and 390 yourself. Put screenshots in a scratch folder, not the repo.

## Deploy

The Vercel project is `elf-elsistema` (team rolln, Git-disconnected), at https://elsistema.elf.rolln.ai/ and https://elf-elsistema.vercel.app/.

- In `sites/elsistema/`, `vercel link --yes --project elf-elsistema --scope rolln` if `.vercel/` is missing, before any `vercel pull`.
- Deploy with `pnpm release` from a clean, pushed tree.
- Never deploy from `gallery/`.
- After deploying, check that both hosts return 200 with `X-Robots-Tag: noindex, nofollow`.

## House rules

- No outreach: no email, no posts, and no form submissions to the live site.
- No PRs, no merging into main, and no hub changes (nothing under the repo root `src/`, and no day file).
- Don't touch elsistemacolorado.org's domain.
- Oxford commas, and no em dashes or spaced en dashes, in everything you write.
- Run screenshots and browser checks in the foreground with a timeout.
- Work on branch `t3/day-17-elsistema-fixes`, started from `origin/t3/day-17-elsistema-build` at commit `04479e0f` or later. Commit as you go, and push.

## Finish

End your final message with:

- the branch and last commit SHA
- the deployment URL and its commit
- each finding and its resolution, one line each
- the `pnpm build` result, the browser check results, and the redirect check result
- the home page's visible word count
- anything deferred, and why
