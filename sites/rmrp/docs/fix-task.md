# Day 16 fix task: Rocky Mountain Raptor Program, review fixes

This is the brief for the fix thread (`Elf Day: rmrp review fixes`). It's self-contained. Work alone, with no subagents and no questions. Write your decisions into the review files' Resolution columns.

## What to fix

Two reviews of the live site (https://rmrp.elf.rolln.ai/) are committed on branch `t3/day-16-rmrp`:

- `sites/rmrp/docs/design-review.md` (Opus 5.5): 2 high, 5 medium, and 6 low, with screenshots in `docs/design-review-evidence/`.
- `sites/rmrp/docs/security-review.md` (GPT-6.3 Astra): 1 medium, 8 low, and 1 informational.

Fix every high and medium finding, and every low finding unless there's a clear reason not to.

For each finding, fill in its Resolution cell with one of:

- **Fixed**, with the commit.
- **Decided**, with the reason.
- **Deferred**, with why and until when.

Don't rewrite the reviewers' text. Add a short "Fixes made" section to each file that lists the commits and the closing deployment, and set each file's Status line.

## Rules for the fixes

### Haydn's direction comes first

He asked to "build out the gpt one fully and get it ready for release." Keep the "Under the Cottonwood" concept as it is: the first screen, the header, Source Serif 4 and Open Sans, the role palette, the twelve-track grid, the Tycho pair, and the cottonwood branches as the only motion. Don't redesign. Fix within it.

### D1: put RMRP's words back exactly as they wrote them

Revert every correction listed in `docs/copy-changes.md` and in the review. That includes:

- lisa@rmrp.org, where RMRP published it
- "his/her"
- the dropped board line
- the merged bullets on When to take action
- Handling's all-caps sentences

Keep only the changes the brief requires: spaced en dashes and em dashes set as a colon, a period, or two lines. List every typo and inconsistency under "Suggested edits" in HANDOFF.md, so RMRP can decide.

Make `copy-changes.md` show only the dash changes and their reason. Add a build check that compares page text against the crawl wherever practical, so a silent correction can't come back.

### D2: one tap to the advice, on every page

On phones, "When to take action" stays in reach at every scroll position, on every page. Put it in the sticky hotline and Donate bar, or directly under it as a slim line, at least 48 px tall. At 1024 and up, put it beside the hotline in the header.

Check every page at 390 by 844, scrolled to the middle and the bottom. Extend `check-call` (or the equivalent check) to require the advice link as well as the hotline.

### D3: fix it in the system, not page by page

Use one rule for inner pages, so the right five columns are never empty from the title band to the footer. Use RMRP's own content in that space:

- the page's photo, held sticky beside the text, or a second photo from the same page
- or the page's contacts and key facts
- or the next steps (related links) the page already carries

A page with nothing to put there gets a centered, wider measure instead. Follow the reviewer's recommendation. Check the longest inner pages at 1440 and 1280.

### D4 and D8: photos that match their words

These follow `docs/photos.md` and its "Names and dignity" rules.

- **D4:** the Volunteer page opens on a volunteer's face or hands at work, not a back view.
- **D8:** "Become a Volunteer" shows a volunteer, not staff. If no volunteer photo works, use a photo that doesn't claim to be one.

### D5 to D7

- **D5:** no number or year ever breaks across lines. Fix it globally, for example with `white-space: nowrap` on dates and years, or with a layout that fits.
- **D6:** the SOAR tiers stop being four equal columns of small text. Use a readable list or table (tier, price, and what's included), with shared items stated once where RMRP's wording allows. Keep RMRP's words.
- **D7:** keep only the motion that means something. If the spray by Volunteer can't be tied to release or recovery and kept off the photo, cut it and keep the twigs by the 1987 Club and the bandaged owl. Update the brand rationale to match, and keep `check-motion` honest.

### D9 to D13

Follow the reviewer's recommendations:

- **D9:** 18 px at least on phones, captions included.
- **D10:** Donate leads with ways to give, and the privacy policy goes last.
- **D11:** a news index that reads well, grouped by year with photos where posts have them.
- **D12:**
  - Each page kind gets its own share image.
  - Each biography uses its own bird.
  - Staff pages use the person's photo, or a neutral RMRP card.
  - No text over faces.
- **D13:** name a style-board idea that fits (read `style-board/README.md`), or say plainly why none does, and correct the motion line.

### S1 to S10

- **S1, S2, and S3:**
  - Each editable donate, 1987 Club, donor login, wish-list store, and ticket button gets a named destination checked for its own purpose: exact URLs or exact path prefixes per slot, drawn from one source in `link-hosts.json`.
  - The build rejects a destination swapped in from another purpose.
  - Add a guard test for each.
- **S4:** take the child's name out of every tracked file under `docs/` (photo inventory, crawl, image list, and links), and use a neutral description. Note that git history still has it, and that a squash merge keeps it off main.
- **S5:** use one exact callback URL, matched in the authorize request, the token exchange, and HANDOFF.
- **S6:** the same accepted exception as Days 11, 13, 14, and 15: the editor shell is public on the demo and can't publish. Mark it Decided, and make sure HANDOFF says to protect all of `/admin/` before real editing.
- **S7 and S8:** follow the reviewer's HANDOFF recommendations for draft previews and the OAuth scope.
- **S9:** make the owner's documented build command produce the same output as the release script, and test it from a clean checkout.
- **S10:** record the edge exceptions in HANDOFF.md, as Days 14 and 15 did.

### Always

- **Never invent copy, numbers, quotes, photos, or names.**
- **Writing rules:** Oxford commas, no em dashes, and no spaced en dashes.

## When you're done

- `pnpm build` passes every check.
- The browser checks pass too: overflow (including 320 px), edges, headings, focus, axe, motion, overlap, call, and dates. Run each in the foreground with a timeout.
- Release with the clean-tree release script to `elf-rmrp`.
- Confirm both https://rmrp.elf.rolln.ai/ and https://elf-rmrp.vercel.app/ return 200 with `X-Robots-Tag: noindex, nofollow`.
- Rerun the redirect check (all 478 rows) against the live host, and update `docs/redirect-check.md`.
- Update HANDOFF.md wherever the fixes change what it says, including the brand rationale.

## House rules

- No outreach, no form submissions, no merging, no PRs, and no hub changes. Don't touch rmrp.org.
- Never deploy from `sites/rmrp/gallery/`, which is linked to `elf-rmrp-concepts`.
- In `sites/rmrp/`, run `vercel link --yes --project elf-rmrp --scope rolln` before any `vercel pull`.
- Work on a branch `t3/day-16-rmrp-fixes`, started from your checkout. Commit as you go, and push it.

End your final message with:

- the branch and last commit SHA
- the released commit and deployment URL
- each finding ID with its resolution, one line each
- the `pnpm build` and redirect check results
- anything still open
