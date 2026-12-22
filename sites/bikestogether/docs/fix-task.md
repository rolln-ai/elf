# Day 22 fix task: Bikes Together, review fixes

This is the brief for the fix round (`Elf Day 22: bikestogether fixes`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them.

## What's in scope

Both reviews of the build are merged into `t3/day-22-bikestogether-build`:

- `sites/bikestogether/docs/design-review.md` (Fable 5.2): 1 high (D1), 5 medium (D2 to D6), and 12 low (D7 to D18), with evidence in `docs/design-review-evidence/`.
- `sites/bikestogether/docs/security-review.md` (GPT-6.3 Astra): 2 medium (S1 and S2), 4 low (S3 to S6), and 2 informational (S7 and S8).

Fix every finding, or decide it with a reason. Fill in each one's Resolution column in its review file:

- **fixed:** what changed and how it was checked.
- **decided:** why it stays.
- **accepted:** listed for Bikes Together in `HANDOFF.md`.

Set each review's status to closed when every row has a resolution. Don't rewrite the reviewers' findings.

The original brief, `docs/build-task.md`, still governs everything:
- Opus's "Plus" kept whole, with nothing from the other concepts and none of the brand's extra motifs;
- Bikes Together's own words only;
- one motion (the drawn plus) and nothing else;
- the dignity rules in `docs/photos.md`;
- Oxford commas, no em dashes, and the house rules.

Haydn's standing feedback: piling on motifs reads as "messy and ai sloppy," and stripping pages reads as "plain and boring." Every fix here should make the site cleaner and more like the concept, not add new parts.

## Calls already made

**D1, gendered alt text.** Rewrite all five. Use the org's own alt where it has a neutral one ("Person repairing a bike," "Happy bike shop customer"); otherwise describe the action and the scene, never gender, age, or program. Add a build check that fails on gendered words (woman, women, man, men, girl, boy, lady, guy, female, male, and similar) in any alt text or share-card alt outside `/staff-board`, where the staff page's own names and pronouns stand.

**D2, the day after reopening.** Test every page with `?date=2027-01-21`.
- `/contact` and the footer: show the Hours heading and the word "hours" in a label only when the CMS has hours. Keep the org's label "Location, contact, and hours" when hours exist; when they don't, drop "and hours" from it and record that in `docs/copy-changes.md`.
- `/move`: retire the closure logistics and the fallback sentence together after the reopening date. Keep the campaign on the page. Don't invent a "we've reopened" line.
- `/donate-a-bike`: after the reopening, show the drop-off details the org's own page gives for an open shop (check the crawl). If the crawl has none, show the new shop's address and phone as /contact gives them, under the org's own heading. The page must always say where to bring a bike.
- `check-dates` covers these three pages at Jan 21, 2027.

**D3 and D4, the first screen from 768 to 1366.** Start the two-column layouts at 1024, where the desktop navigation starts, so a sideways tablet gets the concept's split first screen. Check that headings still fit their column at 1024 without breaking inside a word (Day 12). Below 860 px of height, move the home page's move line above the headline, as the inner pages do. Also size the h1 by height as well as width so the headline, lede, and move line fit at 1280 by 720 and 1366 by 768. Add those sizes, plus 1024 by 768 and 768 by 1024, to the first-screen check: the h1 starts on screen and the reopening line is fully above the fold.

**D5, the lead photo.** Put `class-mac-teaching.jpg` back at column 7 to the window edge, as the concept has it. Bring back the concept's `two-women-thumbs-up` (Get a bike) and `mechanic-through-spokes` (Donate Bikes + Bike Items) on the home page, at the concept's sizes, so it leads with people the way the concept did. The home page stays under about 450 words. Faces stay clear at every width; update the face map.

**D6, Staff + Board.** Lead with the three directors at portrait size on the grid. Set everyone else as one list where every name starts on the same line, with photos at one fixed size in their own column and a plain gap (not a placeholder graphic) where there's no photo. Use the portraits at a size that shows faces, not stamps. Give the head a photo of the staff if the archive has one the page's own text supports; otherwise shorten it (D13).

**D7, sky's job.** Sky blue belongs to getting a bike: the home page's Get a bike band and the bike shop pages (`/shop-service`, `/shop`, `/services`, `/bike-parts`). Set every other sky band on paper or black. Update the brand rationale.

**D8 and D9, the plus.**
- Keep the leading plus glyph only on the home page's three Classes + Events rows. Drop it from every hub list.
- Drop the drawn plus on `/community-events`. On `/bike-parts` and `/donate-a-bike`, keep a drawn plus only if it sits between the two things the page adds (for example between the bikes block and the parts block); otherwise drop it. Fix the near-repeat of "Donate Bikes + Parts" and "Donate Bikes + Bike Items" by using the page's own single heading where the crawl allows.
- Update `check-motion.mjs` to the new list, and record where each drawn plus runs in `HANDOFF.md`.

**D10, notices.** Remove the left-rule callout and the boxed yellow card. Set notices as type in the grid: a short heading in the condensed face and the org's words below, on the band's own ground. Sun yellow appears only for the move and the new shop.

**D11.** "Purchase a voucher" becomes the solid ink (or light, on black) button. On `/services`, the two in-page jumps become text links; the solid button is the call.

**D12.** Set only the first sentence of a statement in the display caps and the rest in Barlow at the lede size. The Shop Visitor quote on `/about` goes to Barlow at 22 to 24 px, with the attribution in the condensed face.

**D13.** Shorten type-only heads so the black band ends just under the lede. Fix the voucher page's dark crop: use a photo whose subject is the class, or none.

**D14.** Add a 640 and a 720 px size to head photos' `srcset` so nothing is drawn larger than its file. Show `sun-valley-shop` at its own wide shape everywhere. Stop repeating `customer-laughing-parts-bins` and `sun-valley-shop` where another fitting photo exists.

**D15.** Rewrite the two alts from the pictures as the reviewer suggests. Re-crop `og-default.jpg` so the teacher's whole head shows. Give the repair clinics and the voucher their own share images if the archive has a fitting photo.

**D16.** In forced colors, keep the header's own black ground and white logo (`forced-color-adjust: none` on the header with its colors restated), and check the focus ring still shows.

**D17.** Give inline `tel:` links `display: inline-block; padding-block` for a 48 px target, without changing line spacing visibly. Same for inline `mailto:` links.

**D18.** Fix all four as recommended. For (4), put the move line directly under the header on every page on phones, as the home page does.

**Refurbished bike prices.** `docs/brief.md` section 8 says "show no prices," and the shop is closed, so a December 22 price list would read as current stock. Keep the price field in the CMS, but don't render prices on the demo. List the bikes with name and size, keep the org's "Inventory changes daily" line, and note in `HANDOFF.md` how to turn prices on.

**S1, escaping CMS text.** Give plain text its own formatter that escapes before adding number spans. Keep the HTML-accepting helper private to code-owned strings. Test literal markup and entities through the date, campaign, and notice templates, and assert only template-owned elements render.

**S2, publishing.** Keep the editorial workflow. Document in `HANDOFF.md`: the GitHub App's Pull requests write permission, two-factor sign-in, required review on main, who merges, and who releases on a Git-disconnected project (or how to connect Git at cutover). Note that a public repository exposes draft branches, and recommend a private repository for their own copy.

**S3.** Keep the PDF redirects on demo hosts only. Make the cutover build reject a redirect to its own absolute URL, and list the document decision in HANDOFF's cutover steps with the newsletter and store decisions.

**S4.** Insert the validated phone setting into both sentences, check each rendered label and destination against it, and test removing each individual call, including the standalone Services call.

**S5.** Extend the upload check to `src/assets/bikes`, decode each file, check format and size, reject unexpected metadata, and test an unreferenced file in each folder. Explain both folders in HANDOFF.

**S6.** Derive the move line's date, its expiry, and the hours fallback from one validated Denver date (`move.reopens`). Reject impossible dates. Test moving the date and advancing past it on every affected page.

**S7.** In `docs/crawl/_links.json`, keep only the video id in YouTube links, and mark the closed volunteer form as withheld (keep the host and a note). Guard tests use made-up addresses only. Don't rewrite git history; the branch will be squash-merged.

**S8.** Record both edge exceptions in `HANDOFF.md`, as Day 21 did.

## How to finish

- Re-run every build and browser check, plus the new ones named above.
- Look at every page kind at 390, 768, 1024 by 768, 1280 by 720, 1440, and 1920 yourself, from screenshots in a scratch folder (not the repo). Also look at `?date=2027-01-21` on `/contact`, `/move`, and `/donate-a-bike`.
- Keep the home page under about 450 words.
- Deploy to `elf-bikestogether` from a clean, pushed tree with the release script (`vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`, in `sites/bikestogether/`, linked to `elf-bikestogether`; never from `gallery/`). Run `vercel deploy` once and wait.
- Re-run the redirect check over every map row against https://bikestogether.elf.rolln.ai/, and commit `docs/redirect-check.md`.
- Confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`.
- Update `HANDOFF.md` (judgment calls, suggested edits, the plus list, and the brand rationale) and `README.md`.

## House rules

- Work on a new branch `t3/day-22-bikestogether-fixes`, started from `origin/t3/day-22-bikestogether-build`. Commit as you go, and push. Don't push to the build branch.
- No outreach of any kind, no form submissions, no sign-in, and no calling numbers.
- No merging, no PRs, and no hub changes (nothing under the repo root's `src/`, and no day file).
- Don't touch bikestogether.org's domain or DNS. Fetch nothing except image files under the rule in `docs/build-task.md`.
- Never print, copy, or commit any token or credential.
- Run screenshots and browser checks in the foreground with a timeout. Use your own unusual port, and stop only the server you started. Keep scratch output small, and delete temporary builds when you're done.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live deployment id and URLs
- each finding's resolution, in one line each
- the `pnpm build` result, the browser check results, and the redirect check result
- where each drawn plus now runs
- anything you couldn't finish
- direct test links for the fixes Haydn would want to see first (D1, D2, D3, D5, D6, and D7)
