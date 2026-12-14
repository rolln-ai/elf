# Day 12 fix task: Respite Care, review fixes

This is the brief for the fix thread (`Elf Day: respitecare review fixes`). It is self-contained. Work alone, with no subagents and no questions. Write your decisions into the review files' Resolution columns.

## What to fix

Two reviews of the live site (https://respitecare.elf.rolln.ai/) are committed on branch `t3/day-12-respitecare`:

- `sites/respitecare/docs/design-review.md` (Fable 5.2): 2 high, 7 medium, and 8 low findings, with screenshots in `docs/design-review-evidence/`.
- `sites/respitecare/docs/security-review.md` (GPT-6.3 Astra): 1 medium, 5 low, and 1 informational finding.

Fix every high and medium finding. Fix every low finding unless there's a clear reason not to.

For each finding, fill in its Resolution cell with one of:

- **Fixed**, with the commit
- **Decided**, with the reason
- **Deferred**, with why and until when

Don't rewrite the reviewers' text. Add a short "Fixes made" section to each file that lists the commits and the closing deployment, and set each file's Status line.

## Rules for the fixes

- **Haydn's direction comes first.** He picked opus-alt for its full-bleed photos of kids, the painted edges, and "THE GIFT OF TIME." The rule that paint and text never cover a face is non-negotiable. D1 breaks it on desktop and laptop inner pages, so fix it across the system, not page by page:
  - Give title photos a fixed aspect ratio (with a sensible minimum height) instead of a height tied to the viewport.
  - Give each title photo its own focal point, so every face sits fully above the zone the painted edge can reach.
  - Swap tight close-up portraits for wider photos from `docs/photos/` where a crop can't keep the face clear. Respect the photo rules in `docs/photos.md`.
  - Add a build or browser check that fails when the edge's reach overlaps a face. A small committed JSON of face boxes per photo, checked at every width, is enough.
  - Check at 1440x900, 1366x768, 1280x720, 1024, 768, 390, and 320.
  - The share images in D16 follow the same rule.
- **D2:** no heading may break inside a word, at any width. Set `overflow-wrap: normal` and `hyphens: manual` on headings. Make the longest words fit with a fluid heading size, a wider heading column, or stacking sooner. Add a check that fails when a word spans two lines.
- **D5 and D4:** no short heading alone beside a tall column (Day 10's lesson). Stack long sections, or let the heading stay in view while its column scrolls. Give the `/scheduling` blocks one row each at the body measure.
- **D6:** on phones, keep the phone number and Donate reachable after scrolling, with a slim bottom bar or a sticky header. It must never cover content or the "About this preview" note, and it needs 48px targets and a safe-area inset.
- **D7:** give enrolled families a direct way in. The family portal and scheduling should be one tap from the header or the For families page.
- **D8 and D12:** use the org's own unused photos from the inventory for pages with no photo, especially the donor pages, and cut down the repeats. Never use stock, never name a child, and keep name badges out of frame (D3).
- **D9 and D11:** no Montserrat Light below about 28px. Use a heavier weight for small lead-ins on phones. Content text is at least 18px.
- **D10:** if a laptop-height fix for the title band's button conflicts with keeping faces clear, faces win. Say so in the Resolution.
- **D13:** headings you wrote are statements in the org's voice, not questions. List the labels you wrote in HANDOFF.md.
- **S1 and S2:** pin all eight signup and family-form addresses to one exact URL each in `link-hosts.json`, enforced by both the editor config and the build. Derive the shown Venmo handle from the pinned Venmo URL, so the two can't differ.
- **S3:** keep `/boardofdirectors` (it's a kept page on the org's site), but take it out of the sitemaps and give it its own noindex even after cutover. In HANDOFF.md, note that the board documents behind its links are the org's to protect.
- **S4** is the same exception accepted on Days 11 and 13: the editor shell is public on the demo and can't publish. Mark it Decided unless there's a cheap way to gate it.
- **S5 and S6:** make the OAuth callback path the handler's exact path, so it doesn't redirect first. Fix the documented build order in HANDOFF.md and test it as written.
- **S7:** document the edge exceptions in HANDOFF.md.
- Never invent copy, numbers, quotes, photos, or names. Keep the org's words as written, and list corrections under "Suggested edits."
- Writing rules: Oxford commas, no em dashes, and no spaced en dashes.

## When you're done

- `pnpm build` passes every check, plus the browser checks: overflow (including 320px), edges, focus, axe, motion, dates, and the new face and word-break checks.
- Release with the clean-tree release script to `elf-respitecare`.
- Confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`.
- Rerun the redirect check against the live host and update `docs/redirect-check.md`.
- Update HANDOFF.md wherever the fixes change what it says.

## House rules

- No outreach, no form submissions, no merging, no PRs, and no hub changes. Don't touch respitecareinc.org.
- Work on a branch `t3/day-12-respitecare-fixes` started from `t3/day-12-respitecare`. Commit as you go, and push it.

End your final message with:

- the branch and last commit SHA
- the released commit and deployment URL
- each finding ID with its resolution, one line each
- the `pnpm build` and redirect check results
- anything still open
