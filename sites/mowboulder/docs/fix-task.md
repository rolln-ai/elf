# Day 13 fix task: Meals on Wheels Boulder, review fixes

This is the brief for the fix thread (`Elf Day: mowboulder review fixes`). It is self-contained. Work alone, with no subagents and no questions; write your decisions into the review files' Resolution columns.

## What to fix

Two reviews of the live site (https://mowboulder.elf.rolln.ai/) are committed on branch `t3/day-13-mowboulder`:

- `sites/mowboulder/docs/design-review.md` (Fable 5.2): 2 high, 11 medium, 12 low, with screenshots in `docs/design-review-evidence/`.
- `sites/mowboulder/docs/security-review.md` (GPT-6.3 Astra): 1 medium, 5 low, 1 informational.

Fix every high and medium finding, and every low finding unless there's a clear reason not to. For each finding, fill in its Resolution cell: **Fixed** with the commit, **Decided** with the reason, or **Deferred** with why and to when. Don't rewrite the reviewers' text. Add a short "Fixes made" section to each file that lists the commits and the closing deployment, and set each file's Status line.

## Rules for the fixes

- **Haydn's direction comes first.** He approved the header and hero of the "opus" concept and asked that nothing below it be "compact and sloppy." D1 (the narrow text column beside photos, on about 20 pages) and D2 (title photos cut at the face) are exactly that failure, so fix them across the system, not page by page. Check the result at 1440, 1280, 1024, 768, 390, and 320.
- **Keep the approved hero's look** (D19). You may adjust the hero photo's height so the headline and its button are visible on a 1440 by 900 screen, and fix where the clock's sweep finishes, but don't change the hero's design.
- **Never invent copy, numbers, quotes, photos, or names.** For D6 (stat strips), keep the org's own numbers but set them in prose or a plain list, not a four-across strip. For D10 and D11 (posts and pages that promise pictures or numbers that aren't there), use the org's own photos from `docs/photos/` where `docs/photos.md` ties them to that post or page; otherwise say plainly where to find the material (for example, a link to the org's own page or PDF) and record it in HANDOFF.md. Keep the org's own words as written; list any correction under "Suggested edits" in HANDOFF.md.
- **D7 and the brand rationale:** make the code and the rationale agree on what orange does. Either giving buttons become orange (with a contrast pair declared in `scripts/contrast.mjs`) or the rationale changes; pick the one that serves donors and the older audience better, and say why.
- **D18:** settle on one name for the enroll action and use it everywhere it means the same thing.
- **S1:** blog post bodies must not publish raw HTML or links outside the approved hosts. Sanitize the rendered body and make `scripts/check-links.mjs` enforce `link-hosts.json` for post links, keeping the posts' existing legitimate links working (add their hosts on purpose, or pin them).
- **S3:** the `?date=` test override must not work on the org's own domain, and a no-delivery day must never be marked as Today.
- **S5** is the same accepted exception as Day 11 (the editor shell is public on the demo and can't publish); mark it Decided unless you find a cheap way to gate it.
- Writing rules: Oxford commas, no em dashes, no spaced en dashes.

## When you're done

- `pnpm build` passes every check, plus the browser checks (overflow including 320 px, edges, focus, axe, motion, dates).
- Release with the clean-tree release script to `elf-mowboulder`, confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`, rerun the redirect check against the live host, and update `docs/redirect-check.md`.
- Update HANDOFF.md where the fixes change what it says (including the S4 account warning and the S7 edge exceptions).

## House rules

- No outreach, no form submissions, no merging, no PRs, no hub changes, and don't touch mowboulder.org.
- Work on a branch `t3/day-13-mowboulder-fixes` started from `t3/day-13-mowboulder`, commit as you go, and push it.

End your final message with: the branch and last commit SHA, the released commit and deployment URL, each finding ID with its resolution in one line, the `pnpm build` and redirect check results, and anything still open.
