# Design review v3: "The light is on"

December 3, 2026. Independent review by Fable 5.2 (I did not build this). Reviewed the deployed demo at https://safehousedenver.elf.rolln.ai/ against branch `t3/day-03-safehousedenver-v3` at `a2e088f`. No code was changed.

Compared with: the live site (https://www.safehouse-denver.org/, [capture](../v2/compare/original-1440-first.png)), Day 1 (https://weecycle.elf.rolln.ai/), Day 2 (https://westsidecares.elf.rolln.ai/), v1 and v2 ([v2 capture](compare/v2-safehousedenver-1440-first.png)).

Method: Playwright (Chromium) on 26 URLs at 390×844 and 1440×900, plus 320×640, 195×422 (a 390 phone at 200%), 720×450 (1440 at 200%), 260×563 (150%), 844×390 (landscape), keyboard only, dark scheme, reduced motion, JavaScript off. axe-core 4 on every page in both schemes. Lighthouse mobile on home and donate. Scripts and raw output are in [design-review-evidence/](design-review-evidence/) (`audit.mjs`, `interact.mjs`, `extra.mjs`, `audit-summary.txt`, `interact-results.txt`).

## Verdict

**The home page and the four help paths are a clear leap.** They look like nothing else in the series and nothing like a nonprofit homepage: a question, five rows, one amber action, on a dim plum screen that has a reason to be dim. Against the live site's first screen (a stock-style photo under "I'M A SURVIVOR." with the crisis number in small type in the top bar), v3 gets a frightened reader to the right call in one tap, and it is calmer. This part meets the owner's brief.

**The leap stops about one scroll down and on roughly 15 of 25 pages.** Services, About, What is DV?, Resources, News, Contact, Careers, In-kind, Events and the old "I'm experiencing abuse" page are a tidy text template (heading, lead, hairline, prose, side panel) with a 56px roof tick above the heading. They are clean and consistent, and they are not slop, but they could belong to any careful site. The concept does not collapse; it thins out.

**The house is the weakest drawn thing in a concept named after it.** At 390 it reads as a roof. At 1440 it is a 620×75 wedge, and at 200% zoom it is about 660×57, or 11:1 ([shot](design-review-evidence/zoom200-desktop-720-home.png)), closer to an awning or a caret than a house. And the "lit window" is literal only in the art direction: on phones the amber bar sits at the bottom of the screen outside the house, and on desktop the Call button sits beside the house.

**One high finding blocks shipping:** at 200% zoom on a phone the crisis line leaves the screen (finding 1).

Scores, bluntly: home and help paths 8/10 for creativity, 9/10 for calm. Community pages 6/10. Clearly better than the live site and than v2 on every help page.

## The three changes that would raise it most

1. **Put the light inside the house.** Make the amber call the last row of the house on the home page at every width ("Call 24/7 (303) 318-9989" as the lit window), so the name is true on the first screen. On desktop this removes the detached right column and the empty upper-right quadrant: move "You will be heard, believed and supported" up beside the question. Redraw the roof with the logo's pitch (height about a quarter of the width) and cap the house near 480px so it stays a house at 1440 and at zoom.
2. **Halve the phone chrome so the house starts in the top third.** Today the preview note, safety line and header take 220px of 844 before the question, 302px before a path heading and 353px on `/es/` paths. One-line preview note, one-line safety line, and the "Borrador" badge moved out of the heading stack would put every path heading near y=200 and every Call button well clear of the bar. Do this together with finding 1.
3. **Carry the house onto the community side.** Services is the obvious page: its four services (Crisis Line, Counseling & Advocacy, Emergency Shelter, Extended Stay) as rows in a house on the day ground, in place of the "On this page" link list. Put the roof on the donate panel so the panel is the house and "Continue to give" is its door. Then the walk from the dim hallway into the lit room is something the reader sees, and the inner pages stop being a template.

## Findings

Severity: high blocks shipping, medium should be fixed in this round, low is polish.

### High

**1. At 200% zoom on a phone, no page shows the crisis line or any content on the first screen.**
Evidence: [sheet-zoom200-and-320.jpg](design-review-evidence/sheet-zoom200-and-320.jpg), `interact-results.txt` ("zoom200-phone-195: problems on 25/25 pages"). At 195×422 the first screen is Leave this site, the preview note, the safety alert, the logo, the language switch and the top edge of Menu; the header ends at y=430, below the fold. `global.css:1827` sets `.callbar { position: static }` under 480px of height, and the fixed chip only shows from 560px wide, so nothing calls. The first working phone link on the home page is at y=1322 (three screens down) and the first choice is at y=573. iOS Safari page zoom and Android text scaling both produce this layout. At 150% (260×563) the bar is still fixed, and at 720×450 the chip is present, so only the narrow-and-short case fails.
Fix: keep a compact call bar fixed at every size (one line, number only, 44px), or show the chip as a number-only button beside Quick exit below 560px. Under 300px move the preview note to the footer and cut the safety alert to "Safety alert: How to browse more safely". Put logo, language and Menu on one row. Acceptance: at 195×422 a `tel:+13033189989` link and the page's h1 are both inside the first screen on all 25 pages. Add that to `check-v3-layout.mjs`.

### Medium

**2. Top chrome takes 26 to 42% of the phone's first screen.**
Evidence: [home-390-first.png](design-review-evidence/home-390-first.png), [sheet-390-help-paths.jpg](design-review-evidence/sheet-390-help-paths.jpg). At 390×844: preview note 60px, safety alert 87px, header 73px. h1 top: 219 (home), 302 (paths), 353 (`/es/` paths). On `/es/lugar-seguro/` the number in the house is at y=713 against a limit of 763. Nothing is cut off today, but one more line of Spanish copy pushes the number under the bar, and a reader in a hurry sees mostly notices.
Fix: as in change 2 above. Without the preview note (after cutover) it is still 160px, so shorten the safety alert on phones regardless.

**3. The concept thins out on the community side and on three night pages.**
Evidence: [services-1440-first.png](design-review-evidence/services-1440-first.png), [sheet-390-day-and-dark.jpg](design-review-evidence/sheet-390-day-and-dark.jpg), [sheet-390-other-night.jpg](design-review-evidence/sheet-390-other-night.jpg). The day pages, `/im-experiencing-abuse/`, `/browse-safely/` and the 404 share one text template with a small roof mark. Below the first screen the home page is also plain lists ([sheet-home-390-full.jpg](design-review-evidence/sheet-home-390-full.jpg)).
Fix: change 3 above. At minimum, Services and Donate get a real house.

**4. The house does not hold its shape on wide screens, and the light is outside it.**
Evidence: [home-1440-first.png](design-review-evidence/home-1440-first.png), [zoom200-desktop-720-home.png](design-review-evidence/zoom200-desktop-720-home.png), [help-safe-place-1440-first.png](design-review-evidence/help-safe-place-1440-first.png). The roof is 8:1 at 1440 and wider at zoom. On desktop paths the body is 576px wide for one number and a 135px button. On the home page at 1440 the right column starts at y=458 while the question starts at 221, which leaves about 700×230px of empty plum at the top right.
Fix: change 1 above.

**5. "Call 911" is followed by a promise SafeHouse made about its own line.**
Evidence: [help-safe-place-1440-first.png](design-review-evidence/help-safe-place-1440-first.png), [sheet-safe-place-390-full.jpg](design-review-evidence/sheet-safe-place-390-full.jpg). The side block on `/help/safe-place/` (and every path using `CrisisSide show="911"`) reads: "Immediate danger / Call 911 / You will be heard, believed and supported. / When someone calls our Crisis Line, they speak to a SafeHouse Domestic Violence Advocate." Read top to bottom, it says 911 will hear, believe and support you. SafeHouse said that about the Crisis Line only.
Fix: in the 911 variant show only "Immediate danger", "Call 911" and their sentence "If you are in immediate danger, please seek help right away. Call 911 or your local emergency services." Keep the "heard, believed and supported" line beside the crisis number.

**6. Two generations of naming sit side by side in "Get help".**
Evidence: [menu-390-open.png](design-review-evidence/menu-390-open.png), [sheet-home-390-full.jpg](design-review-evidence/sheet-home-390-full.jpg) (footer), 404 in [sheet-390-other-night.jpg](design-review-evidence/sheet-390-other-night.jpg). The menu lists three new paths in sentence case, then "I'm Experiencing Abuse" and "Someone I Know Is Experiencing Abuse" in title case. The fourth home choice says "I'm helping someone else" and opens a page the menu, footer and 404 call "Someone I Know Is Experiencing Abuse". `/im-experiencing-abuse/` (443 words, 5.9 phone screens) repeats the three paths and is not one of the choices. The footer and 404 list only the two old pages.
Fix: one name per page everywhere. Menu, footer and 404 "Get help" show the five choices in the same words and order as the home page. Keep `/im-experiencing-abuse/` as "Everything on one page", linked from the foot of each path.

**7. After Quick exit, Back returns to the site.**
Evidence: `interact-results.txt` ("EXIT click … back=https://safehousedenver.elf.rolln.ai/"). `location.replace()` swaps only the current entry, so Back lands on the home page ("What do you need right now?") for anyone who came through it, and with JavaScript off Back returns to the help page itself. Playbook F asks that Back does not return to the site. The builder's `safety-test-v3.txt` prints this as "ok … Back goes to /". `/browse-safely/` does say so honestly, which is why this is not high.
Fix: on the help side, open a choice and "All options" with `location.replace()` so the tab holds one entry for the site (each path already has its own back link). Reword the safety test so it reports the remaining case as a known limit. Keep the sentence on `/browse-safely/`.

### Low

**8. Amber outline on the day ground is faint.** The "Call 24/7" outline button in the Services side panel has a `#FFC759` border on white, about 1.5:1 ([services-1440-first.png](design-review-evidence/services-1440-first.png)). Text contrast passes. Fix: on day pages fill it amber with plum text, or use a deep-purple border.

**9. Fixed tools and the call bar sit outside landmarks.** axe `region` (moderate), three nodes on all 26 pages: `.fixed-call`, `#quick-exit`, `.callbar`. Fix: wrap `.fixed-tools` and `.callbar` in an `aside` with a label ("Crisis line and quick exit").

**10. On phones the call bar is the last Tab stop.** It is stop 55 on the home page (`interact-results.txt`). The number is also stop 16, so this is low. Fix: add "Call the crisis line" as a third skip link, or place the bar before `main` in the source.

**11. The focused skip-exit link wraps to one word per line at 390.** It becomes a 100×280 column over the heading ([sheet-390-focus-jsoff.jpg](design-review-evidence/sheet-390-focus-jsoff.jpg), first panel). Fix: give it the width left of Quick exit, or place it under the top bar at full width.

**12. Six menu h2s come before the h1 below 860px.** They are inside the closed `details`, so they only reach assistive tech when the menu is open. Fix: make the menu group labels `p` elements or h3s under a visually hidden h2.

**13. "Borrador" is inside headings on `/es/`.** h2 text reads "Borrador Hablar con una Defensora" and the badge sits above the h1 on crisis pages ([sheet-390-help-paths.jpg](design-review-evidence/sheet-390-help-paths.jpg)). Marking the draft is right; keep the badge out of the heading element and below the Call button. The open menu on `/es/` is in English with `lang="en"`, which is correct markup but worth one Spanish line ("Menú en inglés").

**14. The cross-fade runs on every navigation.** `@view-transition { navigation: auto }` is global, so it also fades night to day when someone opens Donate. The art direction says only choice to path. It is 160ms, not decorative, and off under reduced motion, so this is a wording mismatch. Fix: update the art direction, or scope it.

**15. Landscape phones show no choice on the first screen.** At 844×390 the crisis chip is at the top right, but the first choice starts at y=389 ([landscape-844x390-home.png](design-review-evidence/landscape-844x390-home.png)). Fixing finding 2 fixes most of this.

**16. Lighthouse SEO is 69 on both pages** only because the demo is `noindex`, which is required for demos. No action.

## What passed

### Calm and safety

| Check | Result |
| --- | --- |
| Call in one tap from the first screen | Yes at 320, 390, 1440, 720 and landscape: amber bar or chip on every page, tappable, not covered. Fails only at 195×422 (finding 1) |
| Help paths short, plain, honest | In danger 102 words, talk 191, safe place 241, helping someone 331. One heading, one sentence, the number, then "what happens next" in SafeHouse's words. Safe place says "first-call, first-serve" and promises no bed |
| Only real numbers | Crisis (303) 318-9989, information (303) 318-9959, 911, National Hotline 1-800-799-7233 and text START to 88788, StrongHearts 844-762-8483, Deaf Hotline 855-812-1001. All match the live site or the Hotline's own page. No chat or text line invented for SafeHouse |
| Quick exit top right, never covered | 26 pages × 390 and 1440, at top, middle and bottom of the page, plus 320, 195, 720: visible, on top, 167×44. Also on top of the open menu |
| Esc×2, Shift×3 | Leave in 19 to 64ms, also with the menu open. One Esc closes the menu and does not leave |
| JavaScript off | Quick exit is a plain link and works; the menu opens; Donate works with $100 selected ([sheet-390-focus-jsoff.jpg](design-review-evidence/sheet-390-focus-jsoff.jpg)) |
| First Tab stop | "Quick exit: leave this site now (press Escape twice)" |
| Safety line | In the page flow on every page, credited to the Hotline, links to Browse more safely |
| DemoNote | In the flow, not sticky. Its text keeps clear of Quick exit at every width tested |
| Cookies, storage, third parties | No cookies, empty localStorage and sessionStorage, zero third-party requests across 26 pages at both widths. CSP is strict enough that it blocked my axe injection until I bypassed it in the test browser |
| Imagery | No photographs on any help page. Three images in total, all SafeHouse's own published graphics on a news post and the appeal |

### Donor and community path

| Check | Result |
| --- | --- |
| Separate from help | "I want to give" is the fifth, quieter row; "For donors and the community" starts below the first screen; Donate is an outline in the header so amber stays for calling |
| Donate one-pager | Intact: frequency toggle, four amounts with impact lines, More amounts, tax-credit note, "Continue to give $X" |
| Donate in the first screen | 1440×900: button at y=574 to 630. 390×844: 634 to 690, above the bar at 763. Monthly with $250: 696 to 752, still clear ([donate-1440-first.png](design-review-evidence/donate-1440-first.png), [donate-390-first.png](design-review-evidence/donate-390-first.png)) |
| Amount and frequency | $250 changes the label; Monthly switches the link to the monthly DonorPerfect form |
| `/es/` mirrors the paths | `/es/`, `/es/peligro/`, `/es/lugar-seguro/`, `/es/hablar/`, `/es/ayudar/` each have `lang="es"`, an `hreflang` pair to the English path, Spanish Quick exit and call bar. Giving is marked "Página en inglés" |

### Motion

No animation on any page: `document.getAnimations()` is empty at load, mid-scroll and end, 30 wheel steps on the home page caused zero animations and zero DOM changes, and the 2.8KB of script has no scroll listener, IntersectionObserver or `requestAnimationFrame`. Transitions are colour changes of 120ms and a press of 80ms. With reduced motion, zero elements have a transition or animation and the cross-fade is off.

### Accessibility and performance

| Check | Result |
| --- | --- |
| axe, light scheme, 26 pages × 2 widths | 0 critical, 0 serious. One moderate rule (finding 9) |
| axe, dark scheme with reduced motion, 25 pages × 2 widths | 0 violations at WCAG A and AA |
| Focus | 3px solid ring with a contrasting gap on every stop, on night and day grounds ([focus-1440-donate-crisis-chip.png](design-review-evidence/focus-1440-donate-crisis-chip.png)). No focused element is hidden under the bar |
| Targets | Choices 56px tall, menu items 48px, buttons 44 to 56px, list rows tappable across the full row |
| Headings and landmarks | One h1 per page; header, main, footer, labelled navs |
| Reflow | No horizontal scroll at 195, 320, 390, 720 or 1440 on 25 pages |
| Dark scheme | Day pages switch to the night colours; contrast holds ([sheet-390-day-and-dark.jpg](design-review-evidence/sheet-390-day-and-dark.jpg)) |
| Lighthouse mobile, home | Performance 100, accessibility 100, best practices 100, SEO 69. LCP 0.9s, CLS 0.009, TBT 0ms, 60KB ([report](design-review-evidence/lighthouse-home.report.html)) |
| Lighthouse mobile, donate | 100, 100, 100, 69. LCP 1.1s, CLS 0.012, TBT 0ms, 63KB ([report](design-review-evidence/lighthouse-donate.report.html)) |

## AI-slop audit

| Banned pattern | Found? |
| --- | --- |
| Purple or indigo gradients, glowing blobs | No. Flat plum and their flat purple. No gradient, shadow, blur or glow in the CSS |
| Glassmorphism | No |
| Centered hero, three icon cards, CTA band | No. No hero; the first screen is the navigation |
| Emoji or checkmark bullets | No |
| Inter or system fonts with no point of view | No. Lexend, self-hosted, with a stated reason |
| Sparkles, orbs | No |
| Stock marketing copy | No invented copy. "Empower" on Services is SafeHouse's own sentence |
| Uniform rounded cards with soft shadows | No shadows. The donate amount tiles are four matching rounded tiles, which is right for a chooser |
| Fake testimonials or stats | No. 2023 figures carry a source line |
| Generic animation | No animation at all |

Swap test: the dim ground, the amber kept for calling and the question would not survive a move to another organisation, so the help side passes. The community pages would survive the move with a logo change, which is finding 3. The rationale in `art-direction-v3.md` is specific and honest, except that "the lit window" and "the house holds the choices, then the crisis line" describe a drawing that is weaker on screen than on paper (finding 4).

## Science-led check

| Rule | Status |
| --- | --- |
| Lead with people | Overridden on the help side by playbook DV section E, correctly. Not applied on donor pages either, because SafeHouse has published no consented photographs beyond event graphics. Deferred to SafeHouse |
| Concrete impact of one gift | Met: each amount carries their impact line; the home row says what $100 covers |
| Precise numbers | Met: 6,202, 7,761 and 807 with a source. They are 2023 figures, shown in December 2026; ask SafeHouse for newer ones at handoff |
| Honest eligibility | Met: "Adults who need emergency housing must first call", "first-call, first-serve" |
| Never invent | Met. New strings are limited to the question, the choice labels and "What happens next", and Spanish is flagged as a draft |

## Summary list

1. **High.** 200% zoom on a phone: crisis line and content leave the first screen on all 25 pages.
2. **Medium.** Top chrome takes 26 to 42% of the phone's first screen.
3. **Medium.** The concept thins to a text template on about 15 pages.
4. **Medium.** The house stretches into a wedge on wide screens and the amber light sits outside it.
5. **Medium.** "Call 911" followed by "You will be heard, believed and supported".
6. **Medium.** Old and new page names mixed in the menu, footer and 404.
7. **Medium.** Back returns to the site after Quick exit; the safety test reports it as ok.
8. **Low.** Amber outline button faint on the day ground.
9. **Low.** Fixed tools and call bar outside landmarks (axe moderate).
10. **Low.** Call bar is the last Tab stop on phones.
11. **Low.** Focused skip-exit link wraps one word per line at 390.
12. **Low.** Menu h2s precede the h1 below 860px.
13. **Low.** "Borrador" inside Spanish headings.
14. **Low.** Cross-fade is global; the art direction says choice to path only.
15. **Low.** Landscape phones show no choice on the first screen.
16. **Low.** Lighthouse SEO 69 from the required `noindex`; no action.
