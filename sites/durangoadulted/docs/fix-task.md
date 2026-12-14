# Day 14 fix task: Durango Adult Education Center, review fixes

This is the brief for the fix thread (`Elf Day: durangoadulted review fixes`). It is self-contained. Work alone, with no subagents and no questions. Write your decisions into the review files' Resolution columns.

## What to fix

Two reviews of the live site (https://durangoadulted.elf.rolln.ai/) are committed on branch `t3/day-14-durangoadulted-build`:

- `sites/durangoadulted/docs/design-review.md` (Opus 5.5): 2 high, 5 medium, and 9 low, with screenshots in `docs/design-review-evidence/`.
- `sites/durangoadulted/docs/security-review.md` (GPT-6.3 Astra): 2 medium, 3 low, and 1 informational.

Fix every high and medium finding, and every low finding unless there's a clear reason not to. For each finding, fill in its Resolution cell: **Fixed** with the commit, **Decided** with the reason, or **Deferred** with why and to when. Don't rewrite the reviewers' text. Add a short "Fixes made" section to each file that lists the commits and the closing deployment, and set each file's Status line.

## Rules for the fixes

- **Haydn's direction comes first.** The GED and English programs must read as two separate choices, never one path. **D1:** Pamela's home page caption must carry no order. Use her name and "Durango," or another label with no sequence, taken from her story. Search the whole site for any other "then," "first," "next," or "leads to" wording that joins the two programs, and fix it the same way.
- **D2 is the "compact and sloppy" failure, so fix it in the system, not page by page.** A heading must never sit alone over hundreds of pixels of empty space. Make the section heading sticky beside its text on wide screens, or move it above the text at full width for long sections, whichever reads better. Choose one rule and apply it on every page. Then check the longest pages (Privacy, the video pages, Sponsorship, Board, ESL, ECTS, and Pearson VUE) at 1440, 1280, 1024, 768, 390, and 320.
- **D3:** a phone visitor must reach both phone numbers in one tap from every page. Show the numbers in each inner page's title block, or make the phone action row stick, but don't add a third pattern. Keep the header to Register and Donate on phones (D15).
- **D4:** the Spanish page gets its own action in Spanish, taken from the org's Spanish page (for example its registration line and the phone numbers), and `lang="en"` on every English heading inside it.
- **D5:** remove the crime figures and the raw Markdown line from the sponsor data. Keep them listed under "Suggested edits" in HANDOFF.md, as it already says.
- **D7, and a heading case pass:** remove repeated and invented headings. Where an h2 only repeats the h1, drop it. Also set every heading on the site in sentence case without changing any words. The org's Title Case headings ("Building Classes Around Your Schedule," "Working With Local Businesses") become "Building classes around your schedule" and "Working with local businesses." Keep proper nouns, program names (GED, HSE, ESL, BOOST, Pearson VUE, Spellebration), and place names capitalized. Story titles keep the case the org gave them.
- **D8 and D9:** keep "Citizenship tutoring" on one line with its arrow beside the last word, at 390 and 320. At 768 it must end on the paper, not on the valley art.
- **D10:** the Citizenship section opens with the citizenship program line and the $725 line, not the repeated tutoring sentence. Its photo sits on the grid, with no floating box.
- **D12:** cut "Over the past 36 years," and keep it under "Suggested edits."
- **S1, before anything else:** replace the Apricot auto-login URL everywhere it appears in the repo (`docs/crawl/_links.json` and any other crawl file, notes, or source) with the text `[auto-login link removed]`. Add a build check that fails on auto-login or session-token URLs in `docs/` and `src/`. Don't rewrite Git history; Haydn will decide that. Add a line to HANDOFF.md asking the center to confirm what that link grants and to replace it if it signs into anything private.
- **S2:** the featured story must be a Decap relation to a published story, checked at build against the generated story paths.
- **S3:** pin the volunteer time sheet to its exact form, and keep a reviewed list of event and class forms.
- **S4:** correct the handoff wording. **S5** is the same accepted exception as Days 11 and 13 (the editor shell is public on the demo and can't publish), so mark it Decided. **S6:** record the edge exceptions in HANDOFF.md, and make the redirect checker require both `noindex` and `nofollow` on application responses.
- **Never invent copy, numbers, quotes, photos, or names.** Keep the org's own words as written, and list any correction under "Suggested edits" in HANDOFF.md.
- Writing rules: Oxford commas, no em dashes, and no spaced en dashes.

## When you're done

- `pnpm build` passes every check, plus the browser checks (overflow including 320 px, edges, focus, axe, motion, and dates), run in the foreground with a timeout.
- Release with the clean-tree release script to `elf-durangoadulted`. Confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`, rerun the redirect check against the live host, and update `docs/redirect-check.md`.
- Update HANDOFF.md wherever the fixes change what it says.

## House rules

- No outreach, no form submissions, no merging, no PRs, no hub changes, and don't touch durangoadulted.org.
- Work on a branch `t3/day-14-durangoadulted-fixes` started from `t3/day-14-durangoadulted-build`, commit as you go, and push it.

End your final message with: the branch and last commit SHA, the released commit and deployment URL, each finding ID with its resolution in one line, the `pnpm build` and redirect check results, and anything still open.
