# Day 23 fix task: Western Museum of Mining & Industry, review fixes

This is the brief for the fix round (`Elf Day 23: wmmi fixes`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them.

## What's in scope

Both reviews of the build are merged into `t3/day-23-wmmi`:

- `sites/wmmi/docs/design-review.md` (Fable 5.2): 2 high (D1 and D2), 10 medium (D3 to D12), and 10 low (D13 to D22), with evidence in `docs/design-review-evidence/`.
- `sites/wmmi/docs/security-review.md` (GPT-6.3 Astra): 1 high (S1), 2 medium (S2 and S3), 5 low (S4 to S8), and 3 informational (S9 to S11).

Fix every finding, or decide it with a reason. Fill in each one's Resolution column in its review file:

- **fixed:** what changed and how it was checked.
- **decided:** why it stays.
- **accepted:** listed for WMMI in `HANDOFF.md`.

Set each review's status to closed when every row has a resolution. Don't rewrite the reviewers' findings.

The original brief, `docs/build-task.md`, still governs everything:
- Opus's "Post & Beam" frame kept whole, with Fable's Marcellus SC as the only display face, and nothing else from the other concepts;
- WMMI's own words only;
- one motion (the beam and braces) and nothing else;
- the dignity rules in `docs/photos.md`;
- Oxford commas, no em dashes, and the house rules.

Haydn's standing feedback: piling on motifs reads as "messy and ai sloppy," and stripping pages reads as "plain and boring." He asked for **big** Marcellus type. The fixes below tame where the big type gets in the way of a page's job; they don't shrink it back to an ordinary heading size. Every fix should make the site cleaner and closer to the blend, not add new parts.

## Calls already made

**D1 and D3, the type scale.** Take the reviewer's rule. The cap depends on how a head sets, not its word count:
- A head that sets in one or two lines at 1440 keeps the big cap (up to 13rem), fit to its longest word.
- A head that would take three or more lines steps down to the 7.5rem cap, as the campus page already does well.
- Heads over working content (the admission table, Special Considerations, Hours, event lists, forms, and the price and membership lists) take the 7.5rem cap.
- Every page of one kind opens at the same size: the four inquiry forms share one cap, and the Get Involved pages share one cap.
- On every inner page at 1440 by 900, the h1's bottom edge sits at y=560 or higher, and the lede and the page's first action (a button or the first working block) are inside the first screen. On Plan Your Visit, the hours and the admission table start within about two screens, and Purchase Tickets within about 2.5.
- Add both rules to `scripts/check-first-screen.mjs` and run it at 1440 by 900 and 1280 by 720.
- The home page's bay heads ("Indoor Exhibits at WMMI," "Education," "WMMI Campus," and "You can make a difference!") stay big; they are the blend.

**D2, the home first screen at laptop sizes.**
- Size the headline by height as well as width (for example `clamp(2rem, min(6.3vw, 8.4vh), 5.625rem)`), keeping it Marcellus SC and full width.
- Recrop or set the focal point of `docent-kids-machine-hall` so the guide and children's faces sit in the top third of the visible crop.
- Set `.hero-note { align-self: start }` so the paragraph and its two links start at the photo's top edge and are whole at 1440 by 900 and 1440 by 1110.
- Extend `check-first-screen.mjs` to 1366 by 768 and 1280 by 720. At each of 1440 by 900, 1366 by 768, and 1280 by 720, at least one child's face (from the face map) must be inside the first screen, and at 1440 by 1110 the hero note must be whole.

**D4 and D13, the headline and the braces.** Start the headline below the braces on every width (use the frame's `--brace` term in the hero's top padding) and drop the `text-indent`, so every line shares the column line. On phones, start the photo below the braces too. Test at 390, 720, 768, 880, 1100, 1240, and 1440.

**D5, admission age.** The Tickets page gets its own row in its own words ("Free - Children under 3 with paid adult," set with "to" or a colon instead of the spaced hyphen, and listed in `docs/copy-changes.md`). Plan Your Visit and Hours, Tours & Location keep their page's row. The conflict stays in HANDOFF's list.

**D6, Volunteer photos.** Treat this as high. Set the six areas as the museum has them, a list. Use at most one or two photos for the bay as a whole, only from the museum's own Volunteer page or ones `docs/photos.md` ties to volunteering (the guide with the school group, the grounds crew). No children's photos on Volunteer; they stay on the Education pages. No photo reads as a caption for an area the museum didn't pair it with.

**D7.** Set those three sentences as lede paragraphs in Archivo under a short head the museum already uses. Add a word limit (about 12 words) to the big-head check.

**D8.** Under 1100 px, the bay's h2 comes first, and each photo sits with its own words.

**D9, desktop navigation.** Show the same Menu disclosure at every width, beside the four desktop links, so Events & Venue Rentals, Research, Who We Are, Contact, and the phone are one tap away everywhere. Don't add more links to the desktop row. Same keyboard, Escape, and focus-return behavior.

**D10.** On Rentals, list the six spaces as ruled rows (name and its line of text), and show the strongest two or three photos larger. "Museum Theater" gets its row without a photo. Volunteer is covered by D6. No grid of equal tiles anywhere on the site.

**D11.** "Winter Break STEAM Camp" appears once, as the page's solid button near the top, and beside the December 2026 rows only, and it hides with them. Other rows get no booking link until the museum posts one. Booking links come from each event's own kind (see S2).

**D12.** Every event list uses the calendar's two columns at 1100 px and wider.

**D14 to D22.** Fix as the reviewer recommends. For D20, phones show the footer's seven group heads, as the home page does, and leave the full list to the menu.

**S1, the private calendar.** The kickoff fixed the crawl data and the crawl scripts in commit 90be9fd4 (both inventories now keep only a "Not kept" record, and both passes skip the page and anything under it). Verify it. Add a guard test with a synthetic fixture (made-up event paths and labels, not the real ones) that fails the build if any `docs/crawl/` inventory carries records for the private page or its descendants beyond the routing record. Don't rewrite git history: the branch will be squash-merged, and Haydn will decide what happens to the pushed branches. Record the history note in `HANDOFF.md`.

**S2 and S3, editor links.** Pin each action to its own reviewed destination: Museum Tickets to FareHarbor item 77485 with its allowed query options, the donation to item 169719, membership to 77488, each event kind to its own item (no event can pick a ticket or membership item), the newsletter to the one Emma list in one place, and each form link to its own page on wmmi.org. Validate every link before rendering, including nested settings: a known scheme or a valid site path, then the field's own destination rule. Parse all rendered anchors and reject anything unclassified. Add tests that swap destinations (including a different item on the same host) and that try missing and malformed values, and assert against the rendered pages.

**S4 and S5.** The kickoff stripped the saved widget and share parameters and the staff file path in 90be9fd4. Verify it, extend `scripts/lib/private-links.mjs` to flag share and widget parameters by name and local drive or profile paths inside any scheme, and change the guard fixture to a made-up profile path.

**S6, dependencies.** Move to a chain with domutils 4.1.0 or later if a compatible one exists (a newer pinned Astro, SVGO, or a `pnpm.overrides` entry), and prove it with a frozen audit and a full build. If none builds cleanly, mark it accepted with the reason and the exposure analysis.

**S7.** Make a cutover build (museum origin, indexing on) fail while any form link points to its own page or any archive link points to the departing host. List both volunteer placements and every form in HANDOFF's cutover steps.

**S8.** Fill the phone in ordinary copy and the event fallback from the validated setting. Keep the bequest language literal. Check each label, target, and required placement, and test removing a single inline call.

**S9.** Validate admission and membership prices as dollar amounts or the approved free label.

**S10 and S11.** Record both edge responses in HANDOFF's cutover notes. Make the release script report a missing `gitDirty` flag as unknown, and keep the local clean-tree result with the release record.

## How to finish

- Re-run every build and browser check, plus the new ones named above, and `scripts/check-escape.mjs --browser`.
- Look at every page kind at 390, 768, 1024 by 768, 1280 by 720, 1366 by 768, 1440 by 900, 1440 by 1110, and 1920 yourself, from screenshots in a scratch folder (not the repo).
- Keep the home page under about 450 words.
- Deploy to `elf-wmmi` from a clean, pushed tree with the release script (`vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`, in `sites/wmmi/`, linked to `elf-wmmi`; never from `gallery/`). Run `vercel deploy` once and wait.
- Re-run the redirect check over every map row against https://wmmi.elf.rolln.ai/, and commit `docs/redirect-check.md`.
- Confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`.
- Update `HANDOFF.md` (judgment calls, suggested edits, the beam list, the cutover steps, and the brand rationale) and `README.md`.

## House rules

- Work on a new branch `t3/day-23-wmmi-fixes`, started from `origin/t3/day-23-wmmi`. Commit as you go, and push. Don't push to `t3/day-23-wmmi`.
- No outreach of any kind, no form submissions, no sign-in, and no calling numbers.
- No merging, no PRs, and no hub changes (nothing under the repo root's `src/`, and no day file).
- Don't touch wmmi.org's domain or DNS. Fetch nothing except image files under the rule in `docs/build-task.md`.
- Never print, copy, or commit any token or credential.
- Run screenshots and browser checks in the foreground with a timeout. Use your own unusual port, and stop only the server you started. Keep scratch output small, and delete temporary builds when you're done.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live deployment id and URLs
- each finding's resolution, in one line each
- the `pnpm build` result, the browser check results, and the redirect check result
- the first-screen numbers at 1440 by 900, 1366 by 768, and 1280 by 720 (headline size, how much of the lead photo shows, and whether a child's face is in view)
- where each beam motion now runs
- anything you couldn't finish
- direct test links for the fixes Haydn would want to see first (D1, D2, D4, D5, D6, D9, and D11)
