# Design review: WeeCycle, "Handed On" rebuild

- Reviewer thread: `Elf Day: weecycle design review`, a fresh critic pass on Claude Opus 5.5. It is not the build thread or the art-direction thread.
- Preview: https://elf-weecycle.vercel.app/ (deploy `dpl_EFEfQauVjJpKmCH2fKAyurupTTCv`, branch `t3/weecycle-custom-site`, commit `ddafff9`). The served HTML had `last-modified: Tue, 01 Dec 2026 02:32:29 GMT`.
- Reviewed: Monday, Nov 30, 2026, about 7:00 to 7:50 PM (America/Denver).
- Judged against: [art-direction.md](art-direction.md), the builder's [art-direction-build-notes.md](art-direction-build-notes.md), [brief.md](brief.md), and the review bar in `BUILD_STANDARD.md`.
- Status: **closed**, then amended by the Dec 1 type-and-balance pass (see [Update after the Dec 1 type-and-balance pass](#update-after-the-dec-1-type-and-balance-pass)). The must-fixes (D1, D2 cuts, D4) plus D3, D5, D6 and D11 shipped on deploy `dpl_5rkDXAcjiYoBfaHvk5jz2pUKHvZZ`. Haydn then decided the three open items: D2 is accepted as built at about 8,780px, D8 keeps orange for money only, and D13 sends `/donate/` to the year-end form during the campaign. Those shipped on deploy `dpl_GawgvT6BW25P7F4hCkyKT9bT19zZ` (Nov 30, 2026, evening, America/Denver). D7, D9, D10 and D12 are low and still open. See [Resolutions](#resolutions). The build thread made every change; the reviewer made none.
- The review of the previous design system, with its fixes, is kept in [design-review-pre-art-direction.md](design-review-pre-art-direction.md).

## Verdict

**Art direction: PASS.** The rebuild looks like the direction. It is paper and ink, with WeeCycle's own photos uncropped, Catamaran across its full weight range and real numbers set huge. Every ornament the direction banned is gone. I measured zero dashed borders, rotated elements, eyebrows, shadows, blurs, decorative gradients and off-palette colors on all 11 pages. It no longer reads as a template.

**Acceptance checks: FAIL, 2 of 12.** Both failures are on phones, and one of them matters on Giving Tuesday.

1. **First "Donate today" on a phone: 1,232px. Target: under 1,000px. This fails, and it must be fixed before Dec 1 traffic arrives (D1).** Until then a phone visitor has no visible way to give money: the header Donate is inside the Menu, and both orange targets above it go to Get Involved. The fix is cheap and keeps the direction intact. See D1.
2. **Phone home height: I measured 9,677px, not the 8,157px in the build notes. Target: 7,500px or less. This fails, at medium severity (D2).** The builder's number does not reproduce. Re-measure, make the cuts in D2, and then decide on the target. Don't delete WeeCycle content to hit a number.

The site ships after the must-fix list at the end is done.

## Method

- I walked every public page in the T3 preview browser at 1440×900 and at 390×844 (DPR 2): home, Get Help, Partners, Get Involved, Gear Donations, Volunteer, Donate, About, Programs, Contact and the 404 (`/nope/`). On home I scrolled through every section at both widths.
- On each page, a script counted elements with dashed borders (including `::before` and `::after`), rotation transforms, `.eyebrow`, gradients, box shadows and backdrop filters. It also collected every computed text and background color not in the six tokens, photo filenames and repeats, filled buttons with their page offset, every donate link, heading sizes, horizontal overflow and emoji.
- I used `curl` to check the `X-Robots-Tag` header and robots meta on six pages, the three Qgiv forms, and the ten share images.
- I ran mobile Lighthouse 12.8.2 on `/` and `/about-us/`.
- I focused the doors, the buttons and the ink-section link with `focus-visible` and read the outline styles. I also read the motion CSS in `src/pages/index.astro`, `src/components/Journey.astro` and `src/styles/global.css`.

## Acceptance checks (art-direction §2.6), re-measured

| Check | Builder | This review | Result |
| --- | --- | --- | --- |
| 0 dashed borders, including pseudo-elements | 0 | 0 on all 11 pages at both widths | Pass |
| No hearts outside the logo, favicon and share-image logo | Pass | None seen on any page or share card | Pass |
| 0 rotated elements | 0 | 0 | Pass |
| 0 `.eyebrow` | 0 | 0. "This holiday season" is a plain Label. | Pass |
| Six color tokens, no green | Pass | Only tokens. The one exception is browser-default black on Partners form controls. Link underlines use teal-deep, the documented darker step. | Pass |
| One filled button per viewport | Pass by design | Holds on desktop. On a phone, the first screen has two filled doors plus the two-button action bar for the same two places (D3). | Pass, see D3 |
| Home has 6 sections or fewer | 6 | 6 | Pass |
| Phone home height 7,500px or less | Miss, 8,157 | **9,677** (main 8,293, footer 1,118) | **Fail** (D2) |
| First Donate today on a phone under 1,000px | Miss, 1,232 | **1,232** | **Fail** (D1) |
| Statement 140px or more at 1440, 52px or more at 390 | 151 / 56 | 151.2 / 56. Figures are 230 / 62. | Pass |
| No photo repeats; no interior hero repeats a journey photo | Pass | Pass. Every page checked. | Pass |
| About and Programs have one primary action | Pass | About: orange Donate. Programs: teal Find Help & Support. | Pass |
| Mobile Lighthouse 90 or higher, CLS 0, LCP 2.5s or less | 100s | `/` and `/about-us/`: 100 / 100 / 100. LCP 1.4s, CLS 0. SEO is 69 only because of `is-crawlable`, which is the intended noindex. | Pass |

Kept items I checked: noindex is on every page I fetched, as both the meta tag and the `X-Robots-Tag` header. All three Qgiv forms return 200: `/for/weecycle/`, `/for/ourvillage/` and `/for/v5thab/`. Home "Donate today" and the journey "Donate" go to `/for/v5thab/`. "Join Our Village" and all four ledger rows go to `/for/ourvillage/`. Donate Today on `/donate/` goes to `/for/weecycle/`.

## Findings

Severity follows `BUILD_STANDARD.md`: open high-severity issues block shipping.

| ID | Severity | Page | Finding and evidence | Why it fails | Recommendation |
| --- | --- | --- | --- | --- | --- |
| D1 | **High** | [Home, phone](https://elf-weecycle.vercel.app/) | At 390×844 the first money action, "Donate today", sits at 1,232 to 1,288px. That is the second screen. Above it are the statement (142 to 335), the teal door (362), the orange door "Donate Gear & Get Involved" (493, which goes to `/get-involved/`), and the opening photo at 634 to 862. The photo is only 172×228, left-aligned, and the action bar half covers it. The header Donate is behind "Menu". The bar's orange button is "Get involved". | It fails §2.6, and Dec 1 is Giving Tuesday. A phone donor's shortest route to Qgiv takes three taps (door, Donate Funds, Donate Today) or Menu then Donate. The builder kept the doc's phone order, which is a defensible reading, but the photo isn't earning those 248px. At 172px wide it reads as a stray thumbnail, not "a photo set into the statement". | Keep the order: statement, doors, campaign. On phones, fold `baby-and-mom` *into* the statement, which is what the direction asked for. Lines 2 to 4 measure 220, 178 and 231px wide, which leaves 127 to 180px free on the right. Float the photo there at about 120×160px. This saves about 248px and puts Donate today at about 984px. If the result is still over 1,000px, reduce the campaign's 72px top padding. Do not move the button above the campaign title. Do not change the action bar, which the direction says to keep. Fallback: hide the opening photo below 900px using a `<picture>` media query, so phones don't download it. |
| D2 | Medium | [Home, phone](https://elf-weecycle.vercel.app/) | At 390 the document is 9,677px after every lazy image loaded. Section heights: opening 738, campaign 1,246, events 1,088, journey 3,274, impact 798, Our Village 1,076, footer 1,118. The builder's 8,157 (main 6,774) does not reproduce. My `main` is 8,293. Their Donate today figure of 1,232px matches mine exactly, so the difference is further down the page. | It fails §2.6. The target stands for something real: one idea per screen, and not 14 phone screens. The page is now about 11.5 screens, down from 14. | (a) Re-measure the same way, and record the viewport, DPR and whether lazy images had loaded. (b) Make these cuts. The D1 photo saves about 248px. Footer link lists in two columns below 600px save about 350px. Drop the 179×179 campaign thumbnail on phones (it sits at 1,929px and adds nothing), or make it full-width, saving about 210px. Tighten the gap between journey chapters (target in §2.1 is 3,000px), saving about 270px. Together that is about 1,080px, landing near 8,600px. (c) Then let the art director choose: show two event rows on phones instead of three (−285px), or move the target to 8,600px. Don't trim WeeCycle's pillar copy or the impact figures to make a number. |
| D3 | Medium | [Home, phone](https://elf-weecycle.vercel.app/) | The first phone screen holds four saturated blocks: the teal door, the orange door, then a teal "Get help" and an orange "Get involved" in the fixed action bar. Each pair goes to the same two URLs. | It duplicates the primary actions inside one viewport, and the statement drowns under color. This is the one place the page still looks like a template CTA stack. | Show the action bar only after the doors have scrolled out of view. That takes a small IntersectionObserver toggling a class, and the bar stays as built everywhere else. No new copy. |
| D4 | Medium | All pages, most visible on phones ([404 example](https://elf-weecycle.vercel.app/nope/)) | `.link` rests at `background-size: 35% 2px` and grows to 100% on hover or focus (`global.css`, around line 300). Touch screens have no hover, so every secondary action on a phone shows a short stub under the first few letters forever. Examples: "Get Involved", "Distribution Calendar", "More ways to give", "Find baby gear through our partners". | §2.4 says every other action is "a text link with a 2px underline". A 35% stub looks like a rendering bug, and it weakens link affordance for the parents who most need it. | Rest at 100%. Animate something else on hover, such as the arrow, which already moves 4px, or the underline color. Or apply the 35% starting state only inside `@media (hover: hover)`. |
| D5 | Medium | [Home, desktop](https://elf-weecycle.vercel.app/#journey) | The journey sticks text and photo *per chapter*. Each chapter is a separate 1,008px block, so about 300px of empty paper passes between chapters. The plates change size from chapter to chapter: chapter 1 is about 600px wide (native 600×600), chapter 2 about 530, chapter 3 about 690, so the right edge jumps. | §2.1's core idea is a single stage where the next object replaces the last. As built, it reads as five stacked text-and-photo rows, close to the "repeat the same row" rhythm the direction removed. The motion is good, but the hand-off doesn't land. | Give the stage a fixed frame, the same box in every chapter (for example 7 columns at 4:5), with each photo contained or cropped consistently and the caption on one baseline. Cut the dead space between chapters so one photo leaves as the next arrives. Without scroll-driven animation support, the stacked fallback can stay as it is. |
| D6 | Medium | [About, phone](https://elf-weecycle.vercel.app/about-us/#team) | The page is 12,527px at 390. The team list alone is 6,804px: 15 headshots at 358×358, one per row. | Over half of About is a scrolling column of portraits on a phone. That is the "template card stack" tell, and it buries the history and annual reports. Desktop is fine, at 6 columns and 872px. | Use two columns below 600px, which halves it to about 3,400px. The names and titles already fit at 165px. |
| D7 | Low | [Home, desktop](https://elf-weecycle.vercel.app/) | The campaign pillars ("A Little More Breathing Room / Comfort / Peace of Mind") are a three-column row of heading and paragraph under a hairline. | §2.2 asked for "a three-line typographic stack in Title weight, with bodies in Body underneath". Three equal columns with a heading and a blurb is the three-up feature grid without icons. It's the last faint template note on home. | Stack the three headings as one Title-size block, the way the direction describes, with the bodies below in Body. Or run them as three full-width rows on hairlines, the way Our Village is done. |
| D8 | Low | [Home](https://elf-weecycle.vercel.app/), [Get Involved](https://elf-weecycle.vercel.app/get-involved/), action bar | Orange fills "Donate Gear & Get Involved" and the action bar's "Get involved". Both go to `/get-involved/`, which covers gear, time and funds. | §2.3 says orange always means give money. The direction contradicts itself here, since §2.4 specifies the orange door. The builder followed the doc. The effect is D1's problem: on a phone, everything orange in the first screen leads somewhere other than money. | Art director's call. With D1 fixed I'd keep the door orange, since it does lead to Donate Funds, and leave the rule with one documented exception. |
| D9 | Low | [Partners](https://elf-weecycle.vercel.app/get-help/partners/) | 77 partners in one column, averaging 291px each. The page is 24,272px at 1440 and 24,867px at 390. The filter column is sticky (`top: 96px`) and works. | §2.4 pointed at "Black Dial's catalog density". It is an index now, which is the big win, but on desktop it isn't dense yet. | At 1200px and wider, run the index in two columns, or clamp descriptions to two lines. Phones are fine with the filters. |
| D10 | Low | [Home, desktop](https://elf-weecycle.vercel.app/#journey) | The leader lines in chapters 1 to 4 end on arbitrary spots, such as a duffel bag in chapter 1. The labels state warehouse hours, crib rules and partner counts, none of which are things in the photo. | Under the honesty rule the labels can't point at objects they don't describe, so the lines become decoration, the one thing the direction set out to remove. The builder already moved Taysia's name off the photo for this reason, and it was the right call. | Point each line at the object the label is about where one exists, such as car seats in chapter 2. Otherwise drop the line and set the labels as a short list beside the caption, as phones already do. |
| D11 | Low | [About, phone](https://elf-weecycle.vercel.app/about-us/) | The impact-by-year table is 407px inside a 358px `overflow-x: auto` wrapper that has no `tabindex`, role or label. Lighthouse passed because it emulates 412px. | Keyboard users at 390px can't scroll to the "Car Seats Recycled" column (axe rule `scrollable-region-focusable`). | Add `tabindex="0"`, `role="region"` and `aria-labelledby` pointing at the caption, or let the table reflow on phones. |
| D12 | Low | [Share images](https://elf-weecycle.vercel.app/og/home.png) | All ten cards are 1200×630 and on direction: the page H1 in Catamaran 900, the logo, one uncropped photo, no frame or mask. The titles sit at roughly half of Statement scale. Short titles ("About Us", "Gear Drop Off") leave the top-left 60% of the card empty. Landscape photos sit small in the bottom right. Files are 320 to 670 KB. [Partners](https://elf-weecycle.vercel.app/og/partners.png) shows the van lettering, so "WeeCycle" appears three times on that card. | These are fine but quiet. At feed size the type is the hook, and here it is smaller than it needs to be. | Scale titles to fill the left half, choose a non-van photo for Partners, and compress to 300 KB or less. Not blocking. |
| D13 | Low | [Donate](https://elf-weecycle.vercel.app/donate/), header | The header "Donate" goes to `/donate/`, not straight to Qgiv. During the campaign, `/donate/` sends Donate Today to the general form `/for/weecycle/`, while home sends campaign traffic to the year-end form `/for/v5thab/`. | §5.6 says every Donate goes straight to Qgiv. A nav item that opens WeeCycle's own Donate page is a reasonable reading of that rule, and Donate Today sits at 510px on a phone. The split between the two forms is the open question. | Ask WeeCycle whether Giving Tuesday visitors on `/donate/` should land on the year-end form while the campaign toggle is on. Keep the header link as it is. |

## Resolutions

Measured on https://elf-weecycle.vercel.app/ (deploy `dpl_5rkDXAcjiYoBfaHvk5jz2pUKHvZZ`) in the T3 preview browser (Chromium) at 390×844, DPR 2, viewport emulation. Method for every phone height below: set `loading="eager"` on every `<img>`, wait until each one reports `complete` with a natural width (9 of 9 on home), wait for `document.fonts.ready`, scroll the page top to bottom in 600px steps, return to the top, then read `document.documentElement.scrollHeight`. Positions are document offsets (`getBoundingClientRect().top + scrollY`). My earlier 8,157px was read before the lazy images had loaded, which is why it didn't reproduce.

| ID | Resolution | Measured after |
| --- | --- | --- |
| D1 | **Fixed.** On phones `baby-and-mom` now sits in the free space to the right of "wee ones / to baby / essentials", absolutely placed in the statement block at `min(120px, 100% − 4.45 × statement size)`, so it shrinks before it can touch the text on narrower phones. At 390 that is 109×144px, with an 18px gap to the longest line, and its bottom edge lines up with the H1's. Section order, the campaign layout and the action bar are unchanged. The campaign's top padding did not need to change. The image `sizes` now asks for 120px on phones. | Donate today starts at **984px** (was 1,232). Opening section 490px (was 738). |
| D2 | **Cuts made; target still missed, decision with the art director.** Footer: Get Involved and WeeCycle now sit side by side below 560px. Get Help keeps the full width because its three links are full sentences. The campaign thumbnail is hidden on phones. Journey on phones: 40px between chapters (was 56), photos capped at 32vh (was 36vh), 48px before Donate Gear (was 64). No WeeCycle copy, pillar text or figures were cut. | **8,780px** (was 9,677). Main 7,598, footer 917 (was 1,118). Sections: opening 490, campaign 1,043, events 1,091, journey 3,026, impact 798, Our Village 1,077. |
| D2 (c) | **Decided by Haydn: accepted as built.** The phone home stays at about 8,780px with all three event rows. No WeeCycle copy or event rows are cut to chase the old 7,500px target, which is retired for this site. | 8,780px, re-measured on `dpl_GawgvT6BW25P7F4hCkyKT9bT19zZ` with the same method. |
| D3 | **Fixed.** The doors carry `data-bar-after`. With JavaScript on, the bar stays down (`translateY(110%)`) until an IntersectionObserver sees the doors leave the top of the screen, and it still hides over the footer. If IntersectionObserver is missing, the bar shows as before. Pages without doors are unchanged. | At scroll 0 and 300 the bar is hidden; at 700 and 3,000 it shows; at the footer it hides again. |
| D4 | **Fixed.** `.link` rests at a full 2px underline everywhere. On hover and focus it thickens to 3px while the arrowhead moves 4px, as before. | Computed `background-size: 100% 2px` at rest. |
| D5 | **Fixed in browsers with scroll-driven animation and `timeline-scope`.** At 900px and wider, the journey list becomes one 12-column grid. Each chapter's text gets its own row (92vh) and its own named view timeline (`--ch-0` to `--ch-4`, scoped on the list). All five photos share one sticky frame, columns 6 to 12, 80vh tall with the photo bottom-aligned, so every photo sits on the same bottom edge and every caption on the same baseline. Each photo enters from the left and leaves to the right on its own chapter's timeline. One leaves as the next arrives, with no empty paper between chapters. Firefox, reduced motion and narrow screens keep the plain stacked chapters. Photos keep their own aspect ratios inside the frame (no cropping), so widths still differ, but the left edge, bottom edge and caption line no longer move. | At 1440×900: photo left edge 626px and bottom 781px, caption bottom 810px in every chapter. Journey section 4,439px (was five 1,008px chapter blocks plus the ending). |
| D6 | **Fixed.** Two columns below 600px. | About at 390: team 2,159px (was 6,804), page 7,687px (was 12,527). |
| D7 | Open, low. Not changed in this pass. | |
| D8 | **Decided by Haydn: orange stays money-only. Fixed.** The "Donate Gear & Get Involved" door is now ink with paper text (plum on hover). It is not teal, because teal stays the help color. The phone bar's "Get involved" button, which also went to `/get-involved/`, is now paper on the ink bar. The Partners search icon no longer defaults to an orange stroke. Every money action stays orange. | At 390 on `dpl_GawgvT6BW25P7F4hCkyKT9bT19zZ`, the only orange-filled links are header Donate (`/donate/`), Donate today and journey Donate (`/for/v5thab/`), and Join Our Village (`/for/ourvillage/`). Door: ink background, paper text. |
| D9 | Open, low. Not changed in this pass. | |
| D10 | **Fixed on Dec 1** by the type-and-balance pass: every leader line and on-photo label is gone; the facts are a hairline list under each chapter's sentence. | 0 `.leads` / `.labels` on every page. |
| D11 | **Fixed.** The table wrapper has `tabindex="0"`, `role="region"` and `aria-labelledby` pointing at the caption. | |
| D12 | **Partly addressed on Dec 1.** All share images were re-rendered in Bricolage 600 with the all-ink home line. Title scale, the Partners photo and file sizes (316 to 653 KB) are unchanged. | |
| D13 | **Decided by Haydn: year-end form on `/donate/`. Fixed.** While the CMS Holiday campaign toggle is on, `/donate/` sends both one-time actions, Donate Today and Be A Difference Maker, to the campaign's form (`campaign.primaryUrl`, now `/for/v5thab/`), the same form the home page uses. When the toggle is off they go back to the general form (`site.donateUrl`, `/for/weecycle/`). Monthly Our Village links stay on `/for/ourvillage/`. The header Donate still opens `/donate/`. | `/donate/` links: 2 × `/for/v5thab/`, 5 × `/for/ourvillage/`. All three Qgiv forms return 200. |

Kept on this deploy: the 708-path URL map (`pnpm check:redirects`: 1,400 requests, 0 failed, 0 platform 308s), noindex as both the robots meta tag and the `X-Robots-Tag` header, all three Qgiv forms returning 200, and the security fixes. Lighthouse 13.6.0 mobile, run locally: `/`, `/donate/`, `/get-help/partners/` and `/about-us/` all score 100 for performance, accessibility and best practices, with CLS 0, TBT 0ms and LCP 1.0 to 1.4s. SEO is 69 on each, from the intended noindex.

## Update after the Dec 1 type-and-balance pass

On Dec 1 Haydn reviewed the live site and asked for "a more balanced design, and more modern fonts". A fresh art-direction pass ([art-direction-type-balance.md](art-direction-type-balance.md)) amended the Handed On direction and the build thread implemented it on deploy `dpl_GPM31PPRMgRzMvcmVzTkgpRWht4U`. Measurements and every acceptance check are in [art-direction-type-balance-build-notes.md](art-direction-type-balance-build-notes.md). What it changes for this review, measured the same way at 390×844 with all images loaded:

- **D1.** The new direction puts a full-width 3:2 photo and the two doors on the phone's first screen, so the campaign's Donate today moved down to 1,153px. To keep a way to give on the first screen, the header's orange Donate now stays visible beside Menu on phones (y 66 to 106) instead of hiding inside the menu. Nothing above the campaign title was reordered.
- **D2.** The phone home is now 9,578px (was 8,780). The growth comes from the photo sizes the new direction specifies: the 3:2 hero photo and five full-width square journey frames. No copy or event rows were cut.
- **D5.** The journey keeps its single sticky stage, now a square frame that every photo fills, with a 4% hand-off instead of 10%.
- **D7.** The pillars stay three columns on hairlines; the new direction keeps that layout with `--h3` titles.
- **D8.** Holds: the involved door is a paper block with an ink rule and ink chip; orange fills only money actions.
- **The "Donate" strikethrough.** It was the sticky header's hairline and the 1440×900 fold slicing white 900-weight type on the ink door. Fixed by paper doors with ink type, doors that end above the fold, and a lighter, shift-free header line. A 10px-step scroll test (0 to 1,200px) finds 0 frames with light text crossing the header at 1440×900, 1440×780 and 390×844; the same test finds 10 on the previous deploy.

## AI-slop audit

| Tell | Present? | Evidence |
| --- | --- | --- |
| Generic gradients or glow blobs | No | The only `linear-gradient` is the solid-color underline technique on `.link` and on the Partners "Clear filters" button. There are no radial gradients. |
| Glassmorphism or frosted header | No | 0 elements with `backdrop-filter`. The header is solid paper, and a hairline appears once you scroll. |
| Soft drop shadows or card stacks | No, except About on phones | 0 box shadows on all pages. Lists are rows on hairlines. The About team list on phones is the exception (D6). |
| Three-icon feature grid | No icons. One three-up row remains. | The campaign pillars are three equal columns (D7). There are no icon badges anywhere. Home has 19 SVGs, all arrows and leader lines. |
| Emoji or checkmark bullets | No | 0 emoji in `main` on any page. List markers are hairlines or plain text. Journey labels on phones use a short dash, which is typographic and fine. |
| Inter-only or default type | No | Catamaran at weights 200, 300, 600, 800 and 900 for display, Atkinson Hyperlegible Next at 400 and 700 for reading. Both are self-hosted. The 300 against 900 contrast carries the hierarchy. |
| Sparkles or ambient looping motion | No | All animations are scroll-linked with `iterations: 1`: `weigh`, `handoff`, `draw`, `appear` and `heavier`. Nothing loops. The SMIL riders are gone. Everything is gated by `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. |
| Buzzword copy | No | All copy I sampled matches WeeCycle's own text. New text is limited to photo captions and UI labels, as the direction allows. |
| Eyebrows, pills, stickers, tilted photos | No | 0 `.eyebrow` and 0 rotated elements. Buttons are flat with a 6px radius and 56px tall. The filter chips on Partners are form controls, not decoration. |
| Template section order or color bands | Mostly gone | Home has 6 sections. Paper is the only background except the one ink section. Interior pages all share one template, which the direction prescribes, and it now reads as WeeCycle's house style rather than a theme. |
| Decorative motifs that don't belong to WeeCycle | Faint | Only the leader lines, where they point at nothing (D10). |

## Brand rationale check

The idea holds up. WeeCycle's logo is a loop with an arrowhead, and its name is a recycling pun. A site about an object passing from one family to the next follows from that. Nothing about it feels bolted on. Three things make it work:

- **Type does the branding.** The two-tone "Connecting **wee ones** to baby essentials" appears once, at 151px. It is WeeCycle's own hero treatment. "7,112,288" at 230px in peach on ink is the best moment on the site. Light Catamaran for ledes against black Catamaran for statements gives sections their identity without a single color band.
- **Photos are real and uncropped.** Each is used once per page, with a plain caption. Masks, tilts and frames are all gone. The 600×600 gear-drive photo is shown at native size, never upscaled, as the direction asked.
- **The color has rules.** Orange means money (with the D8 exception), teal means getting help, ink appears in one dark moment, and everything else is paper. A visitor can learn that from the first screen.

Two places don't live up to the idea yet. The journey's stage doesn't hold still long enough to show the hand-off (D5). And on a phone, the first screen is mostly four color blocks instead of the statement and a photo (D1, D3).

## Accessibility notes

- Contrast: ink on orange is 5.5:1, ink on teal 6.9:1 and peach on ink 8.4:1, all unchanged. The 18% hairlines are decorative.
- Focus: buttons, doors and links show a 3px solid teal-deep (`#0E6F78`) outline with a 3px offset on paper, and peach on the ink section. "Skip to content" is the first tab stop.
- Headings: one H1 per page. The home H1 reads "Connecting wee ones to baby essentials" with correct spacing in the accessibility tree. Event dates are `aria-hidden`, with the full date in a `<time>` element. The "Reserve a time" links carry visually hidden context, for example "for Denver, Dec 4".
- Reduced motion: the global rule sets durations to 0.001ms, and every scroll-driven effect also sits behind `no-preference`, so content is never hidden until scroll for those users.
- Open issues: D11 (the table on phones) and D4 (link affordance on touch).
- Not tested: physical devices, screen readers or 200% zoom. All phone results here are 390px viewport emulation in a desktop Chromium.

## Motion and aliveness

The motion is earned now. It runs left to right, only on scroll or hover. Chapter titles go from weight 300 to 900, photos slide in the direction of the logo's arrow, and the impact figures thicken as they enter without a count-up. It feels custom, and it costs nothing: Lighthouse performance is 100 and CLS is 0. The weak spot is D5. The motion is there, but the stage it is supposed to happen on isn't.

## Must-fix before Giving Tuesday traffic

1. **D1.** Get Donate today under 1,000px on phones by folding the opening photo into the statement, or hiding it below 900px. *Done: 984px.*
2. **D2.** Re-measure the phone home height and record the method. Make the footer, campaign-thumbnail and journey-gap cuts. Then the art director decides whether to cut an event row or move the target. *Cuts done: 8,780px. Target decision is with the art director.*
3. **D4.** Show the full 2px underline at rest on touch screens. *Done.*

Should fix this week: D3, D5 and D6. The rest can wait or needs WeeCycle's input (D8, D13). *D3, D5 and D6 are done. Haydn decided D8 and D13, and both are done.*

## Test links

- Home, phone at 390 wide: https://elf-weecycle.vercel.app/. Expected after D1: "Donate today" starts above 1,000px and the photo sits beside "wee ones / to baby / essentials".
- Journey, desktop at 1440 wide: https://elf-weecycle.vercel.app/#journey. Expected after D5: one fixed stage where each photo replaces the last.
- About, phone: https://elf-weecycle.vercel.app/about-us/. Expected after D6: the team in two columns.
- Link underline on touch: https://elf-weecycle.vercel.app/nope/. Expected after D4: "Get Involved" and "Home" are fully underlined.
- Share cards: https://elf-weecycle.vercel.app/og/home.png and the matching `/og/*.png` for each page.
- No login or account state is needed for any of these.
