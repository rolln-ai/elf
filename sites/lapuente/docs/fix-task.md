# Day 15 fix task: La Puente, review fixes

This is the brief for the fix thread (`Elf Day: lapuente review fixes`). It's self-contained. Work alone, with no subagents and no questions. Write your decisions into the review files' Resolution columns.

## What to fix

Two reviews of the live site (https://lapuente.elf.rolln.ai/) are committed on branch `t3/day-15-lapuente`:

- `sites/lapuente/docs/design-review.md` (Opus 5.5): 2 high, 6 medium, and 6 low, with screenshots in `docs/design-review-evidence/`.
- `sites/lapuente/docs/security-review.md` (GPT-6.3 Astra): 1 medium, 4 low, and 1 informational.

Fix every high and medium finding, and every low finding unless there's a clear reason not to.

For each finding, fill in its Resolution cell:
- **Fixed**, with the commit
- **Decided**, with the reason
- **Deferred**, with why and until when

Don't rewrite the reviewers' text. Add a short "Fixes made" section to each file that lists the commits and the closing deployment, and set each file's Status line.

## Rules for the fixes

- **Haydn's direction comes first.** He asked for Neon's (Gemini's) concept with GPT's animations and illustrations. Keep that blend: Gemini's layout, signboard, seals, type, and palette, plus GPT's valley drawing, sun, wreath and stems, harvest crew, and the two scroll motions. Don't redesign. Fix within it.
- **D1: use La Puente's own words for headings and labels**, following the reviewer's replacements. Every replacement must be a heading or label found in `docs/crawl/`.
  - Each help row's heading becomes the program's name.
  - "Get help" stays as a plain label only where it names the Get help page or matches the header's nav item.
  - Apply the same check to Get help's row headings, and to any other heading on any page that isn't in the crawl.
  - Record each change in HANDOFF.md, and remove the "not your sentences" list once it's empty.
- **D2: fix it in the system, so no page can repeat it.** Give `.ground-strip` its own positioning context (or share `Page.astro`'s markup). Add the 404 page to the overlap or screenshot checks, so a drawing over content fails a check.
- **D3:** the first screen shows a whole sun, clear of the signboard, at 1440, 1280, 1024, 768, and 390. Then the sun sinks on scroll. With reduced motion, the sun is a whole disc above the ridge. Extend `check-motion.mjs` to test that the sun's top sits below the board's bottom edge at scroll 0.
- **D4: on phones, a call link is one tap away at every scroll position, on every page.** Prefer a sticky header below 48rem holding Get help, Donate, and a short Shelter call link, all at least 48 px. Check every page at 390 by 844, scrolled 3,000 px.
- **D5:** addresses, hours, phone notes, and the event list are at body size. Get help sets each program's hours one per line, as the signboards do.
- **D6: one rule, not page by page.** A single-photo board sizes to its words, and a title-only board becomes a slim title band or carries the page's one action in the org's words. On program pages, the seal goes small inside the board, and the freed slot shows the program's people. Check every inner page's first screen at 1440 and 390.
- **D7: people on key first screens.** Use the org's own photos, as the reviewer suggests, chosen from `docs/photos.md` and following its "Names and dignity" rules. No text over faces, and no names.
- **D8 through D14:** follow the reviewer's recommendations. For D10, keep share cards free of text over faces, and give the four help programs their own photos. For D11, use the red action style for Donate so the rationale stays true.
- **S1, then S2 and S3:**
  - Newsletter links take only Drive file views.
  - Google Forms need exact approval for each named purpose.
  - Each application, event fund, and wish list has a named destination drawn from one source, and the build rejects cross-purpose swaps.
  - Add guard tests for each.
- **S4:** the same accepted exception as Days 11, 13, and 14: the editor shell is public on the demo and can't publish. Mark it Decided, and make sure HANDOFF.md says to protect all of `/admin/` before real editing.
- **S5:** the release script checks the linked team and project IDs against `elf-lapuente` before pulling, and checks the deployment's project afterward.
- **S6:** record the edge exceptions in HANDOFF.md, as Day 14 did.
- **Never invent copy, numbers, quotes, photos, or names.** Keep La Puente's words as written, and list any correction under "Suggested edits" in HANDOFF.md.
- **Writing rules:** Oxford commas, no em dashes, and no spaced en dashes.

## When you're done

- `pnpm build` passes every check, along with the browser checks (overflow including 320 px, edges, headings, focus, axe, motion, and dates), each run in the foreground with a timeout.
- Release with the clean-tree release script to `elf-lapuente`.
- Confirm that both hosts return 200 with `X-Robots-Tag: noindex, nofollow`.
- Rerun the redirect check against the live host, and update `docs/redirect-check.md`.
- Update HANDOFF.md wherever the fixes change what it says, including the brand rationale.

## House rules

- No outreach, no form submissions, no merging, no PRs, and no hub changes. Don't touch lapuentehome.org.
- Never deploy from `sites/lapuente/gallery/`, which is linked to `elf-lapuente-concepts`.
- Work on a branch `t3/day-15-lapuente-fixes` started from your checkout. Commit as you go, and push it.

End your final message with:
- the branch and last commit SHA
- the released commit and deployment URL
- each finding ID with its resolution in one line
- the `pnpm build` and redirect check results
- anything still open
