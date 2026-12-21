# Day 21 fix task: The Matthews House, review fixes

This is the brief for the fix round (`Elf Day: matthewshouse fixes`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them.

## What's in scope

Both reviews of the build are merged into `t3/day-21-matthewshouse-build`:

- `sites/matthewshouse/docs/design-review.md` (Fable 5.2): 2 high (D1 and D2), 6 medium (D3 to D8), and 11 low (D9 to D19), with evidence in `docs/design-review-evidence/`. Read its section on "The builder's three rewritten checks" too.
- `sites/matthewshouse/docs/security-review.md` (GPT-6.3 Astra): 1 medium (S1), 4 low (S2 to S5), and 1 informational (S6).

Fix every finding, or decide it with a reason. Fill in each one's Resolution column in its review file:

- **fixed:** what changed and how it was checked.
- **decided:** why it stays.
- **accepted:** listed for The Matthews House in `HANDOFF.md`.

Set each review's status to closed when every row has a resolution. Don't rewrite the reviewers' findings.

The original brief, `docs/build-task.md`, still governs everything:
- GPT's "Keep in Touch" kept whole, with nothing from the other concepts;
- The Matthews House's own words only;
- the two motions (the cord and the dial) and nothing else;
- the dignity rules in `docs/photos.md`;
- Oxford commas, no em dashes, and the house rules.

## Calls already made

**D1, the dock at desktop widths.** Do both of these:
- Show the yellow dock only below 62rem, where the header loses Get help, as the concept drew it.
- From 62rem up, make the header sticky. Put the shelter line in it beside Get help: a short label and 970-699-3886 as a `tel:` link, in navy on paper.

That keeps The Landing's number in reach at every scroll position at every width, with nothing fixed over the hero.

`check:call` adds 1280 by 720, 1440 by 900, and 1920 by 1080, plus 200% zoom at 1280. It asserts that the number and Get help are reachable at every scroll stop, and that nothing fixed overlaps the hero's number, the headline, or the schedule note. Put the dock and the sticky header back into the overlap check: what they cover is tested, not exempted.

**D2, the plain inner pages.**
- **Use only the concept's parts:**
  - the six-and-five story row (photo in six columns, copy in five);
  - the heading beside its text (heading in columns 1 to 4, text in 6 to 11), as the annual report already does;
  - one cream band per long page.
- **Use photos from `src/assets/photos/` and `docs/photos/`** whose subject matches the page, following "Names and dignity" (The Landing only in empty rooms and its front door, nobody captioned as a client or resident, nobody named who the site doesn't name). Start from the reviewer's list:
  - the Landing interiors on Youth shelter;
  - the house front on Housing;
  - the Community Life Center buildings beside Parent Café's locations and on Contact;
  - the small program photos at their native size on Youth & Young Adult Programs;
  - the ambassadors on Ways to Give and the campaign;
  - the photo of the program each audience page points to.
- **Stop repeating the gym photo.**
- **Don't add** a motif, icon, color, label, pull quote, or drawing to fill space (Day 18: stacking motifs read as "messy and ai sloppy").
- **Check pages with no fitting photo.** Graduation Support and Program Referral may have none. A heading-beside-text layout and a cream band are enough there. Don't use the uncertain graduate photo unless the page's own text explains it.

**D3, line length.** Cap prose at about 34em (about 70 characters in Atkinson). Put the count back in `check:headings`: fail any rendered line over 80 characters on any page, at 1440, 1024, and 390.

**D4 and D8, reaching The Landing.**
- Add the text line under the voice number on `/shelter/` and in the Get help band. Use the org's own form from Contact ("970.292.6887 (text)"), with an `sms:` link.
- In the Get help band, keep each sentence, and give each number a 48 px target. Either set it on its own line under the sentence, or pad the link.
- The footer can stay as it is.

**D5, About Us.** Top-align the rotary phone beside "The Story Behind The Matthews House" so the first view at 1440 by 900, 1280 by 720, and 1024 by 768 shows the phone beside the heading. The page title stays the org's own words. If "Our team & board of directors" over the founding story reads wrong, use the page's own other heading, or put the story under its own heading first. Record the choice.

**D6.** Drop `inline-flex` on any link whose label can wrap. Use `inline-block` with vertical padding for the 48 px target, and keep the last word and arrow together. Check every "alone" link on every page at 390 and 1440.

**D7 and D9, equal columns and rings.**
- **The campaign page:**
  - Set the four gift levels as ruled rows: the amount and the level's name on the left, the org's sentence beside it, verbatim.
  - Set the weekly stops as a plain dated list. Take the ring line out; it's a banned pattern and the concept never had it.
  - Open with a six-and-five row using an ambassador photo.
  - Keep one Donate button in the head and one at the foot.
- **Business Membership:** set the tiers as a table at body size, with benefits down the side and tiers across, collapsing on phones to one readable list per tier.
- **Youth shelter:** set the services as a two-column list and the steps as ruled rows.
- **`check:lines`:** keep the post-list exemption, and put back a guard that fails on three or more equal columns that each hold a heading and text.

**D10, the dock and header label.** Use "Youth shelter line, 24/7", tying 24/7 to the phone line as /contact/ does ("available 24/7"). Fix its reason in `docs/labels-ok.txt` to cite Contact. In the shelter page's meta description, use the sentence with the schedule note.

**D11 to D19:** fix as the reviewer recommends, with these calls:
- **D12:** the home page goes back to the common room (`landing-interior-018.jpg`), with alt text written from that photo. Youth shelter gets a different interior.
- **D14:** keep a label over a title only where it says something the title doesn't.
- **D15:** under the empty state, link Parent & Caregiver Programs, the blog, and the mailing list, with labels the site already uses.
- **D17:** add `(forced-colors: none)` to the motion query, and have `check:motion` assert no animations under forced colors.
- **D18:** start posts on the site's left line.
- **D19:**
  - Program Referral's button becomes the dark button. Yellow stays with Donate, the dock, the receiver, and the founder's story.
  - The home page's "$50 Ticket To Ride" line hides by the campaign's end date.

**S1, the crisis numbers.**
- Give each role one validated field in the CMS settings: shelter voice, shelter text, youth programs, and parents and caregivers. 911 is fixed in code.
- Derive every label, `tel:` and `sms:` link, and repeated sentence from those fields: the dock, the header, the hero, the Get help band, `/shelter/`, Contact, and the footer.
- The org's sentences stay word for word. Build them from a template that inserts the field, and have `copy-check` confirm the output still matches the crawl.
- Fail the build if a role is missing, duplicated, or out of the live order. Prove it with a test that changing one number changes every occurrence.

**S2 and S4, the crawl inventories.**
- **Redact the Google file addresses:** the Giving Guide and the resource spreadsheet in `docs/crawl/_links.json`, and any others the private-link check finds. Keep the host and a note.
- **Redact the Form 990 addresses** in `_links.json` and `_media.json`. Keep the year, the media id, and a note "withheld: tax filing, not linked or served."
- **Run the private-link check** over `docs/` in the build.
- **Don't rewrite git history.** These were public links on the org's own pages. The branch will be squash-merged so `main` gets only the cleaned snapshot.
- **Correct `HANDOFF.md`.** Remove "Nothing to do." Add a "Privacy notice for The Matthews House" heading saying that thematthewshouse.org links its Form 990 filings (the footer's Google Drive link, and the 2023 and 2025 public-inspection PDFs in its media library). Recommend they check those files for e-file authorization pages, PINs, signatures, and contributor names and addresses before linking them again. Note that nobody on this project opened them. Don't fetch them.

**S3.** Make the CMS start URL, the callback helper, the GitHub App instructions in `HANDOFF.md`, and the tests all use the handlers' real paths, with the trailing slash. The demo URLs must answer 503 directly, with no redirect first.

**S5.** Declare the required actions by page and section in `link-hosts.json`, including both tax credit placements, the home volunteer link, and both Our Work gift links. Extend the removal test so removing any one rendered anchor fails the build.

**S6.** Record both edge exceptions in `HANDOFF.md`, as Day 20 did.

## How to finish

- Re-run every build and browser check. Add the new ones named above.
- Look at every page kind at 390, 1024, 1280 by 720, 1440, and 1920 yourself, from screenshots in a scratch folder (not the repo). Cover:
  - the home page and the campaign;
  - Youth shelter and Get help, every program page, and the audience pages;
  - About Us, Our Work, and the annual report;
  - Volunteer, Ways to Give, Business Membership, and the tax credit;
  - Events, the blog, two posts, Contact, the 404, and a 410.
- Keep the home page under about 450 words.
- Deploy to `elf-matthewshouse` from a clean, pushed tree with the release script (`vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`, in `sites/matthewshouse/`, linked to `elf-matthewshouse`; never from `gallery/`).
- Re-run the redirect check over every map row against https://matthewshouse.elf.rolln.ai/, and commit `docs/redirect-check.md`.
- Confirm both hosts return 200 with `X-Robots-Tag: noindex, nofollow`.
- Update `HANDOFF.md` (judgment calls, suggested edits, and the privacy notice) and `README.md`.

## House rules

- Work on `t3/day-21-matthewshouse-build`. Commit as you go, and push.
- No outreach of any kind, no form submissions, no sign-in, and no calling or texting numbers.
- No merging, no PRs, and no hub changes (nothing under the repo root's `src/`, and no day file).
- Don't touch thematthewshouse.org's domain or DNS. Fetch nothing except image files under the rule in `docs/build-task.md`.
- Run screenshots and browser checks in the foreground with a timeout. Use your own unusual port, and stop only the server you started.
- The machine's disk filled earlier today. Keep scratch output small, and delete temporary builds when you're done.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live deployment id and URLs
- each finding's resolution, in one line each
- the `pnpm build` result, the browser check results, and the redirect check result
- anything you couldn't finish
- direct test links for the fixes Haydn would want to see first (D1, D2, D4, D5, and D7)
