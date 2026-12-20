# Day 19 fix task: Greccio Housing, review fixes

This is the brief for the fix round (`Elf Day: greccio fixes`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them.

## What's in scope

Both reviews of the build are merged into `t3/day-19-greccio-build`:

- `sites/greccio/docs/design-review.md`: 0 high, 9 medium (D1 to D9), and 10 low (D10 to D19), with evidence in `docs/design-review-evidence/`.
- `sites/greccio/docs/security-review.md`: 0 high, 4 medium (S1 to S4), 5 low (S5 to S9), and 1 informational (S10).

Fix every finding, or decide it with a reason. Fill each one's Resolution column in its review file: **fixed** (what changed and how it was checked), **decided** (why it stays), or **accepted** (listed for Greccio in `HANDOFF.md`). Set each review's status to closed when every row has a resolution. Don't rewrite the reviewers' findings.

The original brief, `docs/build-task.md`, still governs everything: GPT's "Rain, Sun, or Snow" kept whole, Greccio's own words only, exactly two motions, Oxford commas, no em dashes, and the house rules.

## Calls already made

- **D3, the habitability list.** You may make one plain GET of `https://www.greccio.org/habitabilityrequest` to recover the full Warranty of Habitability list, word for word through item (XVI), and remove the "continue on Greccio Housing's own page" note. Save the fetched text beside the crawl as `docs/crawl/habitabilityrequest-full.md` with a source comment, and update the copy check so it covers the new items. No other page fetches.
- **D4, where Greccio works.** Fix it with Greccio's own words that name the place (for example from About: "...for low-income individuals and families who work and live in El Paso and Teller Counties," or What We Do's "across the Pikes Peak region"). Keep the headline and the call line. Stay under about 450 home-page words.
- **D9, plain long pages.** Add character only from the concept's own language and Greccio's own photos: the paper cut edge on a photo, the sky or frost field, and the existing row system. No new motif, illustration, icon, color, or label (Day 18: stacking motifs read as "messy and ai sloppy"). Use photos from `docs/photos/` that belong to the page's subject, following `docs/photos.md`, "Names and dignity."
- **D14 and D13, labels and builder's lines.** Replace concept-only labels with Greccio's own words or a page's own title, and remove lines Greccio didn't write (the event-list claim, the transcript process note in Greccio's voice). A short note that a transcript is ours is fine if it is plainly labeled as the preview's, not Greccio's.
- **D10, older newsletters.** Link each slice to its full-size image so people can zoom. Don't transcribe the older issues in this round.
- **D17, capitals.** Sentence case without changing a word is allowed (Day 14). List each in `docs/copy-changes.md`.
- **S1 to S4, editor-set links.** Pin the resident portal to its exact URL, add the missing Donate labels and printed addresses to the pin rules, pin the three outside forms to their exact saved addresses, and reject any mail header beyond `subject` (and `body`, if one is already used) in `mailto:` links, with the built-page check covering all of them.
- **S5.** Bring Day 18's guards and offline OAuth and release tests into the build, or record why one doesn't apply.
- **S7, S8, and S9** are Greccio's own files and words: don't retouch the images or PDFs. List each under "Suggested edits" in `HANDOFF.md`.

## Checks and deploy

- `pnpm build` passes with every check, and the browser checks pass (add a check for D1's donor levels and D6's line breaks so they can't come back).
- Deploy to `elf-greccio` from a clean, pushed tree with the release script, then confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow` and rerun the redirect check against `https://greccio.elf.rolln.ai/`, committing the result to `docs/redirect-check.md`.
- Work on `t3/day-19-greccio-build` itself (fetch it first; your checkout starts at its head). Commit as you go and push.

## House rules

Same as `docs/build-task.md`: no outreach, no form submissions, no merging, no PRs, no hub changes, don't touch greccio.org except the one GET above, browser checks in the foreground with timeouts, your own unusual port, and screenshots in a scratch folder.

## Finish

End your final message with the branch and last commit SHA, the live URLs, the deployment id, each finding with its resolution in one line, the `pnpm build` and redirect check results, and anything you couldn't finish.
