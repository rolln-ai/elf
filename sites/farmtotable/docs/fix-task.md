# Day 20 fix task: Colorado Farm to Table, review fixes

This is the brief for the fix round (`Elf Day: farmtotable fixes`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them.

## What's in scope

Both reviews of the build are merged into `t3/day-20-farmtotable-build`:

- `sites/farmtotable/docs/design-review.md` (Fable 5.2): 2 high (D1 and D2), 9 medium (D3 to D11), and 12 low (D12 to D23), with evidence in `docs/design-review-evidence/`.
- `sites/farmtotable/docs/security-review.md` (GPT-6.3 Astra): 2 high (S1 and S2), 1 medium (S3), 5 low (S4 to S8), and 1 informational (S9).

Fix every finding, or decide it with a reason. Fill in each one's Resolution column in its review file:

- **fixed:** what changed and how it was checked.
- **decided:** why it stays.
- **accepted:** listed for CFTT in `HANDOFF.md`.

Set each review's status to closed when every row has a resolution. Don't rewrite the reviewers' findings.

The original brief, `docs/build-task.md`, still governs everything: GPT's "The Harvest Print" kept whole, CFTT's own words only, the one printing-pass motion, Oxford commas, no em dashes, and the house rules.

## What already happened (S1 and S2 containment)

The security review found that all five Form 990 packets the build served (2020 to 2024) contain completed e-file signature authorization pages, contributor names and addresses with gift amounts on Schedule B, or both. Before this round:

- **Vercel firewall.** A deny rule on project `elf-farmtotable` ("Block Form 990 PDFs (donor and e-file data)") now returns 403 for the five 990 paths on every host and deployment. Leave the rule in place.
- **Git history.** The five PDFs were removed from every commit on `t3/day-20-farmtotable-build`, `-design-review`, and `-security-review`, and those branches were force-pushed. The reviewed commits named in the reviews (`4098ceb9`, `cc7b7800`, `a051f458`, and `1913117f`) no longer exist on any branch. The rewritten build commit is `9816411e`, and this round starts from the merge of both reviews on top of it. In each review's Resolution column, note that the reviewed commit was rewritten and give its new SHA. Don't edit the reviewers' text.
- The five 990 files are no longer in the tree. Never fetch them again, from any source.

## Calls already made

- **S1 and S2, the 990s.**
  - Take every 990 link and listing off the site (About and anywhere else), and out of the CMS's reports collection.
  - Mark the five paths `410` in `docs/url-map.csv`, each with the note "withheld: the filing includes e-file authorization and contributor details; CFTT to supply public-inspection copies."
  - The firewall answers 403 first, so the redirect check expects 403 for exactly these five rows. Document that in `docs/redirect-check.md` and `HANDOFF.md`.
  - Add nothing in place of the list except, if About needs one, a sentence CFTT already wrote about its reports.
  - Add a build check that fails if any PDF in `public/` contains Form 990, Schedule B, or Form 8879-EO text, or isn't on an approved list of SHA-256 hashes that says who reviewed each document's contents.
  - In `HANDOFF.md`, under "Suggested edits" and again under a new "Privacy notice for CFTT" heading, say plainly that coloradofarmtotable.org/about links the same five unredacted packets. Recommend that CFTT replace them with public-inspection copies (no Schedule B names or addresses, and no Form 8879-EO), and that they ask their preparer whether the exposed PINs need action. Don't quote any value from the filings.
  - Check the three annual reports and the board application for the same problems (signature pages, donor addresses, or PINs), and record the result.
- **S3, the board application.**
  - Keep `/board-application` at its path with CFTT's words.
  - Withhold the instruction that sends completed applications to a personal mailbox, and stop serving the board-application PDF, which carries the same instruction (`410` with a reason, or link to CFTT's own board page instead).
  - List it under "Suggested edits" so CFTT can choose a role inbox.
  - Record the cut in `docs/copy-changes.md`.
- **S4, Volunteer in the header.** The header's Volunteer link goes to the site's own `/volunteer` page, which holds the season, hours, and Apply Here. That's the intended design. Pin the header to it on every page, fix `HANDOFF.md` to match, and test it.
- **S5 to S7:** add per-section placement checks against rendered pages, redact the nested Facebook click id in `docs/crawl/_links.json` and reject it in the crawl and build rules, and make the release script's environment pull safe, as recommended.
- **S8 and D10:** change the admin title to "Colorado Farm to Table content editor," and search for any other carried-over Greccio or Mt. Carmel names.
- **S9:** document the two edge exceptions.
- **D1, the print pass on page heads.** Take it off both heads (`/volunteer` and `/colorado-gives-day`). Head photos are in color when a page opens. If the Volunteer page keeps one pass, put it on a lower photo with the home page's `view()` timeline. Update `scripts/check-motion.mjs` so a head photo can never start in halftone.
- **D2, Our Impact.** Drop the 2024 ledger and the giant Red Dirt "2025." Tell the 2025 season in CFTT's sentences, with one pound count (98,999 for 2025). Leave the 2024 figures out, and list that under "Suggested edits" so CFTT can update /impact. Make the handoff's "no stat strip" true, and add a check that fails on any run of three or more big-number figures.
- **D3, the Volunteer head.** Break the title as "How to" and "volunteer with CFTT," or fit both lines to one size, whichever reads better at 1440, 1280, and 390. Give the photo enough height that no head is cut. Get Apply Here onto the first screen at 1440 by 900 and 1280 by 720.
- **D4, the Spanish page.**
  - Give it a short Anton title and set CFTT's slogan as a lede, with their separators kept.
  - Reuse the English page's photo rows, with Spanish alt text only where CFTT's Spanish page supplies the words. Otherwise use plain English alt text, and note it.
  - Link the English page.
  - Use Spanish labels only where CFTT's Spanish page has them, and list any English label left in place.
  - "Hamriento" is CFTT's spelling: keep it and list it.
- **D5 and D6, the plain inner pages.**
  - Add character only from the concept's own language and CFTT's own photos: the six-and-five story rows, top-aligned photos from `docs/photos/` that belong to the page's subject (following `docs/photos.md`, "Names and dignity"), the Anton section titles, and the corn, paper, dirt, and ink grounds.
  - No pull quotes as ornament, no new motif, icon, color, or label (Day 18: stacking motifs read as "messy and ai sloppy").
  - Where a page has no fitting photo, center the measure on the grid or set two columns at 1280 and up.
  - On T.J.'s letter, set `tj-crouching-in-broccoli` beside "From T.J. McDaniel," top-aligned. If the old red tractor photo is the letter's head photo, its driver stays unnamed and no caption says it's T.J. Fill the blog's lead row the same way.
- **D7:** show James Oberheide's upright portrait whole beside the title, not in the wide band, and add a focal-point field for covers.
- **D8:** rejoin the broken lines in the three Markdown files without changing a word, and add the check.
- **D9:**
  - Restore the Colorado Gives link on Donations Appreciated, through the general-giving pin.
  - On `/colorado-gives-update`, restore the SDCEA link if the crawl has its address; otherwise cut the dead sentence and record the cut. Note the missing photo.
  - On `/creative-corner`, cut "Submit your writing HERE" (it was a personal address) with a dated note in `docs/copy-changes.md`.
  - Style or remove the `hr`.
- **D11 to D23:** follow the reviewer's recommendations, with these notes:
  - **D13:** put the shift hours back in the home volunteer block, and keep the home page under about 450 words.
  - **D14:** never show a photo wider than its original.
  - **D21:** a corn band with the seal under each share photo is fine, as long as no words go over faces.
  - **D23:** `/colorado-gives-2025` may `301` to `/colorado-gives-day`; update the map.

## Checks and deploy

- `pnpm build` passes with every check, and the browser checks pass. Add checks for D1, D2, D8, and the 990 gate so none of them can come back.
- Deploy to `elf-farmtotable` from a clean, pushed tree with the release script. Then:
  - confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`;
  - confirm the five 990 paths return 403;
  - rerun the redirect check against `https://farmtotable.elf.rolln.ai/`, and commit the result to `docs/redirect-check.md`.
- **Branch handling.** Another finished worktree still has the local branch `t3/day-20-farmtotable-build` checked out, so don't check out that name.
  - Fetch, then work on a local branch `t3/day-20-farmtotable-fixes` started from `origin/t3/day-20-farmtotable-build`.
  - Push to the build branch with `git push origin HEAD:t3/day-20-farmtotable-build`, and push the fixes branch too.
  - Never force-push, and never push anything based on commits from before the history rewrite.

## House rules

- Same as `docs/build-task.md`: no outreach, no form submissions, no merging, no PRs, and no hub changes.
- Don't touch coloradofarmtotable.org.
- Run browser checks in the foreground with timeouts.
- Use your own unusual port, and put screenshots in a scratch folder.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live URLs and the deployment id
- each finding with its resolution, in one line each
- the `pnpm build` and redirect check results
- anything you couldn't finish
