# SafeHouse Denver design review (independent red team)

- Reviewer: `Elf Day: safehousedenver design review`, Claude Fable 5.2. I did not build this site and changed no code.
- Date: Thursday, Dec 3, 2026 (America/Denver), about 3:00 to 3:45 AM.
- Reviewed: the running demo at https://safehousedenver.elf.rolln.ai/ (it answered partway through the run; https://elf-safehousedenver.vercel.app/ now 301s to it). Build branch `t3/day-03-safehousedenver` at `dd7ca9c`.
- Compared against: https://www.safehouse-denver.org/ (links, figures and tax-credit text fetched live).
- Method: Playwright 1.65 (Chromium), 19 pages × 320 / 390 / 768 / 1440 × light and dark = 152 page loads; axe-core 4.14 at 390 and 1440 in both schemes; separate runs for quick exit, keyboard, JavaScript off, reduced motion, 200% and 400% zoom, the donate panel, and every outbound link. Lighthouse 13.6 mobile on four pages.
- Evidence: [design-review-evidence/](design-review-evidence/) holds the screenshots, the raw JSON (`sweep.json`, `behave.json`, `extra.json`, `links.json`, `lighthouse.json`) and the scripts that produced them (`scripts/`).

## Verdict

The safety work is solid and the build keeps to the art direction: quick exit, crisis line, no third-party requests, no animation, AAA contrast in both schemes, Lighthouse 100. **Two high findings block ship:** the top of every page breaks when a phone is zoomed to 200%, and the donate button sits about two screens below the top of the donate page on both phone and desktop. Eleven medium and nine low findings follow.

## What passed

| Check | Result | Evidence |
| --- | --- | --- |
| Quick exit visible, top right, on every page | Pass, 152 of 152 loads. 8px from the top, one gutter from the right, 44px tall, at the top and at three scroll positions | `sweep.json` |
| Quick exit never covered | Pass. Nothing sits over it: preview note, safety strip, call bar, open menu drawer | `sweep.json`, [menu-open-390.png](design-review-evidence/menu-open-390.png) |
| Overlay is instant | Pass. Overlay shown, title set to "Weather" and `location.replace` called in 0.8 ms, no transition or animation | `behave.json` `exit_click_*` |
| Esc×2 and Shift×3 | Pass, including with the menu open. Two Escapes 1.2 s apart do not fire. Shift+Tab three times does not fire | `behave.json` |
| JavaScript off | Pass. The button is a plain link to weather.gov with `rel="nofollow noreferrer"`. The menu still opens | [nojs-menu-390.png](design-review-evidence/nojs-menu-390.png) |
| Skip link | Pass. First Tab stop is "Quick exit: leave this site now", second is "Skip to content" | [focus-first-390_.png](design-review-evidence/focus-first-390_.png) |
| Crisis line on every page | Pass. `tel:+13033189989` is in view at the top and at every scroll position on all 152 loads: the fixed chip from 860px, the call bar below it | `sweep.json` |
| Three doors, help first | Pass. Order and labels follow the art direction | [home-1440-light.png](design-review-evidence/home-1440-light.png) |
| One filled button per view | Pass. Never more than one plum fill in any viewport, at any scroll position | `sweep.json` |
| No scroll-driven or decorative animation | Pass. No `@keyframes`, `animation`, scroll or view timelines, `IntersectionObserver`, scroll listeners or `requestAnimationFrame` in any CSS or JS served. `getAnimations()` was empty on every load. The only transitions are 80 to 120 ms colour and press states | `extra.json` `scan` |
| Reduced motion | Pass. Every transition is 0 s | `behave.json` `reduced` |
| Third-party requests and cookies | Pass. None on any page, including help pages. No local or session storage. CSP is `default-src 'self'` | `sweep.json` |
| No victim imagery, nothing that locates a shelter | Pass. The only images served are the logo, one campaign card on `/eoy-appeal/` and news-post photos. No maps, no iframes, no address | `sweep.json` `imgs` |
| Different from Day 1 and Day 2 | Pass. No mountain, no green band, no gradient, no photo first screen. Literata and Hanken Grotesk, a 58px statement, hairline rules | screenshots |
| Figures match the source | Pass. 6,202, 7,761 and 807 with their 2023 sentences are on the live home page. The seven impact amounts and the tax-credit paragraph match the live donate page word for word | live fetch, Dec 3 |
| Donate, in-kind and event links | Pass. Every link on the live donate, in-kind, events and appeal pages is on the rebuild and answers 200 (DonorPerfect one-time and monthly, Colorado Gives, both Amazon lists, King Soopers, Givebutter, four workplace campaigns, the HCTC document). Facebook returns 400 to scripts only | `links.json` |
| axe | Pass. Zero serious or critical in light and dark. One moderate (`region`, the two skip links) | `sweep.json` |
| Contrast | Pass in light and dark (axe `color-contrast` clean, and the art direction's ratios hold) | `sweep.json` |
| Headings, landmarks, `lang` | One `h1` per page, `main` and `nav` present, `lang="es"` on `/es/`. One order problem on donate (finding 14) | `sweep.json` `struct` |
| No horizontal scroll | Pass at 320, 390, 768 and 1440 | `sweep.json` |

### Lighthouse, mobile, against safehousedenver.elf.rolln.ai

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 100 | 69 | 0.8 s | 0.001 | 0 ms |
| `/im-experiencing-abuse/` | 100 | 100 | 100 | 69 | 0.9 s | 0 | 0 ms |
| `/donate/` | 100 | 100 | 100 | 69 | 1.0 s | 0 | 20 ms |
| `/es/` | 100 | 100 | 100 | 69 | 0.9 s | 0 | 0 ms |

SEO is 69 only because the demo is `noindex` (the single failed audit is `is-crawlable`). Pages weigh 103 to 159 KB.

## Findings

### High

**1. Zoomed to 200% on a phone, the top of every page collapses.**
At a 195px viewport (a 390px phone at 200%), the preview note is 1,352px tall with one letter per line, the safety strip adds 331px, and the `h1` starts 1,821px down. The page also scrolls sideways by 95px. Cause: `.demo-note` and `.safety-strip__inner` reserve `9.5rem` on the right for the exit button, which leaves 3px of text width at 195px. Setting the root font to 200% at 390px gives the same result. The exit button and the call bar still work.
Evidence: [phone-zoom200-195px_.png](design-review-evidence/phone-zoom200-195px_.png), [text200-390-home.png](design-review-evidence/text200-390-home.png), `extra.json` `phone200/`.
Fix: below about 300px of available width, stop reserving space beside the button. Give the note and the strip `padding-top: 60px` and no right padding so the text runs full width under the button. Keep the reserve in `px`, not `rem`, where it stays.

**2. The donate button is about two screens down on the donate page.**
The panel is 1,514px tall at 1440, so "Donate $100" sits at y=1,584 on a 900px screen and the sticky panel never fits in view. At 390 the button is at y=2,061 and the page is 9,131px long. The first screen of the donate page has no filled button at any width. Each of the four open amounts carries a full sentence, which is what makes the panel tall, and the same sentences are repeated in the table beside it.
Evidence: [donate-1440-light.png](design-review-evidence/donate-1440-light.png), [donate-390-light-full.png](design-review-evidence/donate-390-light-full.png), `extra.json` `donate1440`.
Fix: in the panel show the amount and its bold line only (the sentences stay in "What Your Gift Supports"), and put amounts in two columns on phones. Target: the Donate button in view at 1440×900 and within one scroll at 390×844.

### Medium

**3. The chosen amount is not passed on, and the panel says so in its first sentence.**
The button reads "Donate $250" but links to the plain DonorPerfect form with no amount. The panel opens with "You choose your amount there", which makes the picker feel like a dead step.
Fix: test whether the DonorPerfect form accepts an amount in the URL and pass it. If it doesn't, label the button "Continue to give $250" and drop "You choose your amount there" from the top.

**4. No wallet slot; the panel opens with what is not available.**
The art direction and the brief put a wallet slot first. The builder found that SafeHouse's forms take cards only and wrote "Apple Pay and Google Pay aren't available on it yet" as the panel's second sentence. That is honest, and it is also a negative as the lead of a donate panel.
Fix: move the sentence to the fine print under the button. Keep the HANDOFF item asking SafeHouse to switch wallets on. Do not add fake wallet buttons.

**5. The tax-credit line computes claims SafeHouse does not make, and has a money bug.**
- "$62.5 back on $250" (should be $62.50). `toLocaleString` is called with only `maximumFractionDigits`.
- Monthly shows "$25 back on $100 each month", and "Other amount" computes a credit for any figure ("$308.64 back on $1,234.57"). SafeHouse publishes the 25% rule and three worked rows, not a calculator.
- The claim is sourced to SafeHouse's own page and Word document only. There is no link to the state programme page (https://doh.colorado.gov/hctc), which `research-notes.md` already cites.
- Their news post says "Donate $500 or more" for the same credit while the donate page says $100. Both are their words; the rebuild shows both.
Fix: format with two decimals when the value is not whole. Keep "if your gift qualifies". Add the state link beside "How it works". Ask SafeHouse which threshold is current and list it in HANDOFF.

**6. Keyboard focus is hidden under the call bar on phones.**
Tabbing through the home page at 390, eleven stops land fully behind the fixed call bar (911, Ways to give, All news, and eight footer links). This fails WCAG 2.2 2.4.11.
Evidence: `extra.json` `focusObscured390`.
Fix: `html { scroll-padding-bottom: calc(var(--callbar-height) + 16px) }` below 860px.

**7. The Back button after a quick exit returns to the site.**
`location.replace` only replaces the current entry. After home → "I'm experiencing abuse" → exit, Back shows the SafeHouse home page. With JavaScript off, Back returns to the help page itself. "What the button can't do" on `/browse-safely/` quotes NNEDV on browser history but does not say this plainly.
Evidence: `behave.json` `exit_click_390` (`afterBack`), `nojs`.
Fix: add one sentence there: the Back button can still show pages opened before the last one, so close the tab too. Optional: on help pages, follow internal links with `location.replace` so only one entry exists. That costs the Back button inside the site, so it is SafeHouse's call.

**8. The preview note and safety strip take a quarter to nearly half of a phone's first screen.**
They take 209px at 390 (25% of 844) and 278px at 320 (43% of 640). The strip runs five to seven lines where the art direction asked for two, because it now carries the Hotline's longer sentence in a column narrowed by the exit button. At 320×640 the statement is the only content on the first screen.
Evidence: [home-320-light.png](design-review-evidence/home-320-light.png), `extra.json` `geo320`, `geo390`.
Fix: on phones shorten the strip to the link alone ("Safety alert: how to browse more safely") and cut the preview note to one line. Part of this goes away at cutover when the note is removed.

**9. Several targets are under 44px, including the crisis number.**
The large crisis-number links are 31px tall (home panel, help aside, footer). Footer links are 36px. The language switch and the One time / Monthly toggle are 40px. "How it works" in the tax note is 20px. The art direction sets a 48px minimum.
Evidence: `sweep.json` `small`.
Fix: `min-height: var(--tap)` with `display: inline-flex` on the number links, footer links, `.lang-switch a` and `.freq label`.

**10. `/es/` opens with an English note, and the draft labels do not cover everything.**
A Spanish reader's first screen is an English paragraph about drafts, and the Spanish statement starts about 700px down at 390. The art direction said not to machine-translate and to ship "needs translation" markers. The builder shipped machine-assisted drafts marked "Borrador", which is labelled honestly. Unmarked strings that are also not SafeHouse's translation: "Llamar 24/7", "Línea de crisis las 24 horas", "Salir del sitio", "Menú", the service list and the paragraph under it, and the skip links. The route does reach help and the hotline: the call bar, the number, 911 and the national line are all there.
Evidence: [es-390-light.png](design-review-evidence/es-390-light.png).
Fix: move the note below the crisis panel and write it in Spanish first, English second. Mark the service list and its paragraph "Borrador". Keep interface strings unmarked but list them in HANDOFF's strings-to-approve.

**11. At desktop zoom the fixed elements take 26% to 46% of the screen.**
At 1440 zoomed 200% (720×450) the exit row and call bar cover 26% of the viewport. At 1280 zoomed 400% (320×256) they cover 46%.
Evidence: [zoom400_of_1280_.png](design-review-evidence/zoom400_of_1280_.png), `behave.json` `zoom*`.
Fix: `@media (max-height: 480px) { .callbar { position: static } }`. The exit button stays fixed.

**12. With the menu open, the crisis line is not on screen.**
The drawer covers the call bar and has no number of its own. It also has no focus trap and does not lock page scroll.
Evidence: [menu-open-390.png](design-review-evidence/menu-open-390.png), `behave.json` `menu390`.
Fix: put "24-Hour Crisis Line (303) 318-9989" as a `tel:` link in the drawer's top row, left of the exit button.

**13. The home first screen at 1440 leaves the right column half empty.**
The call panel is bottom-aligned as specified, which leaves about 180px of blank paper above it beside the roofline, and "What we do" and "From the News/Blog" each leave a four-column gap under a short heading. This is the art direction's "too plain" risk. It reads as unfinished to me, more than quiet.
Evidence: [home-1440-light-full.png](design-review-evidence/home-1440-light-full.png).
Fix: top-align the call panel with the statement's first line, or raise the number to the 44px Phone size in the spec (it renders smaller than the statement's weight suggests). No ornament is needed.

### Low

**14.** Donate page heading order: the panel's `h2` "Make a gift" comes before the `h1` in the DOM, and on phones the `h1` "Ways to Give" is 2,334px down. Fix: put the page head first in the DOM and order the panel visually.

**15.** On desktop the fixed crisis chip and exit button straddle the dark preview note and the linen strip, and the note's text starts at x=52 while everything else starts at x=144. Fix: put the note's content in `.wrap`, and make the note at least 60px tall or the strip's top padding match.

**16.** In the body of "I'm experiencing abuse", "Call 911" in the danger note and "303-318-9989" in the first paragraph are plain text. Fix: make both `tel:` links.

**17.** Clearing "Other amount" leaves no amount selected and the button reads "Donate". Fix: fall back to the last chosen amount.

**18.** `src/assets/photos/` holds about 25 unused files, most of them Unsplash stock, including `mother-and-daughter.jpeg`, `kiss-goodnight.jpg` and `mom-and-two-girls.jpg`. None is served. Fix: delete them so an editor cannot publish one.

**19.** News-post images have empty `alt` (cover and inline on `/news/word-of-thanks/`). Fix: add alt text in the CMS field, or keep empty only for covers that repeat the title.

**20.** axe `region` (moderate): the two skip links sit outside a landmark. Acceptable. Wrapping them in the header would clear it.

**21.** The live in-kind page publishes a staff email (`droberts@…`) that the rebuild drops in favour of the General Information Line. That follows the playbook (no staff emails without consent), but `inventory.md` does not record the decision. Fix: add one row.

**22.** The 2023 figures have no source or date line beside them, and they are three years old in December 2026. They are SafeHouse's own. Fix: ask SafeHouse for current figures, and list it in HANDOFF.

## Art direction: does the build honour it?

Yes, with these departures:

| Art direction | Build | Finding |
| --- | --- | --- |
| Wallet slot on top of the donate panel | Omitted, with a sentence saying wallets are not available | 4 |
| Safety strip: "Websites leave a trail.", two lines at 390 | The Hotline's sentence with credit, five to seven lines | 8 |
| No call bar on donate | Call bar shown as an outline button. This fits the brief's "every page" better, and still one fill | none |
| Spanish: placeholders only, no machine translation | Machine-assisted drafts marked "Borrador" | 10 |
| Minimum target 48px | Several at 31 to 40px | 9 |
| Panel stays in view at 1440 | Panel is taller than the screen | 2 |
| Drawer never covers the quick exit | Holds | none |
| Roofline once per page | Holds: home and `/es/` only | none |

Tokens hold: 4px spacing ladder, radius 4 / 8 / 12 / 16 / pill, tabular figures on phone numbers, money and dates, sentence-case headings, no shadows other than the exit ring and focus ring.

## Brand rationale (swap test)

The rationale in `art-direction.md` section 2 stands, and the build matches it. The statement is their sentence. The roofline is the gable from their logo and appears once. Plum is the only fill, and only on the most useful action. Night colours exist for a safety reason that belongs to this audience. Literata sets their words at reading size. Hanken Grotesk fails the swap test alone, as the art direction admits, and earns its place on the phone number. Nothing from the style board is used, for the reasons given in `style-board-entry.md`. I agree.

## AI-slop audit (BUILD_STANDARD, run in full)

| Banned pattern | Result |
| --- | --- |
| Purple, blue or indigo gradients, glowing blobs | Pass. No gradient in any stylesheet |
| Glassmorphism | Pass. No blur, no translucency |
| Centred hero, three icon cards, CTA band | Pass. Left-aligned split, three text doors with rules, no band |
| Emoji or checkmark bullets | Pass |
| Inter or system fonts only | Pass |
| Sparkles, stars, orbs | Pass |
| Stock marketing copy, em-dash prose | Pass. Copy is theirs. New strings are listed in HANDOFF for approval |
| Uniform rounded cards with soft shadows | Pass. One boxed panel on the site |
| Fake testimonials or stats, abstract 3D | Pass. Figures verified against the live site |
| Generic animation | Pass. None exists |

Standing checks:

| Check | Result |
| --- | --- |
| Nothing generic or "AI future" | Pass |
| Balance, no dead gaps | Partly. Finding 13 |
| Every step has a heading | Pass |
| No marquees | Pass |
| Generous spacing under the header | Pass: 80px at 1440, 40px at 390 |
| Phone first screen not jammed | Partly. The content is calm, but the note and strip crowd it. Finding 8 |
| Doors stack below 1100px | Pass |
| Captions and crossfades never overlap | Not applicable. None exist |
| Accents do not recolour type | Pass |

## Science-led check

| Rule | Status |
| --- | --- |
| Lead with people | Overridden on help pages by the DV playbook. Correct |
| Concrete impact of one gift | Met: their seven-amount ladder |
| Gift framing | Button says "Donate", copy says "gift". As agreed |
| Precise numbers | Met: 6,202, 7,761, 807. Dated 2023 (finding 22) |
| Three related claims | Met in their statement |
| Recommended mid amount | Met: $100 preselected |
| Explicit renewal | Met: "$100 every month until you cancel" |
| Public sharing, names | Not applied. Correct |

## Playbook DV checklist (section F)

| Item | Result |
| --- | --- |
| Exit visible at 390 and 1440 on all pages, never overlapped | Pass |
| Esc×2 and Shift×3 with a drawer open; skip link first | Pass |
| Back button after exit does not return to the site | **Partly.** It does not return to the exited page, but it returns to the site's earlier page. Finding 7 |
| Only first-party requests on help pages; no cookies | Pass |
| No staff emails or names without consent; no shelter location | Pass. One role address (community education) is kept from their site. EXIF was not checked |
| Spanish switch present; items listed in HANDOFF | Pass, with finding 10 |
| Crisis number tappable on every page; 911 on help pages | Pass, with finding 16 |

## Not checked

- Physical devices and real screen readers. Widths were emulated in Chromium only.
- EXIF on the served images.
- Whether DonorPerfect accepts an amount in the URL (finding 3).
- The CMS admin and the forms' server side, which belong to the security review.

## Fixes applied

Builder thread, Dec 3, 2026, about 3:22–3:33 AM MT, after merging this review (`3ce7dd5`). Verified locally with `scripts/serve-local.mjs`, then on https://safehousedenver.elf.rolln.ai after redeploy (see the PR for the run results).

| # | Finding | Status | What changed |
| --- | --- | --- | --- |
| 1 | 200% phone zoom collapses the top | Fixed | Note and strip reserve the tools' width in px (152 / 400), not rem. Below 300px the reserve is dropped and the note gets 60px top padding so text runs full width under the button. The header wraps, grids use `minmax(0, 1fr)`, and long words break only below 300px. 0 of 18 pages scroll sideways at 195px. The home `h1` starts at y=416 (was 1,821) |
| 2 | Donate button two screens down | Fixed | The panel shows amount + bold line only, in two columns. "Other amount" sits inside "More amounts", and the tax note and fine print are under the button. "Choose an amount" is visually hidden on phones. Button bottom is at y=699 of 900 at 1440 and y=756 at 390 (call bar starts at 779) |
| 3 | Amount not passed on | Fixed (relabelled) | Tested DonorPerfect with `?amount=`, `?amt=`, `?donationAmount=` and `?a=`: no documented parameter and no visible preselection. Button reads "Continue to give $250" (and "a month" for monthly). "You choose your amount there" is gone; the fine print says the amount is confirmed on the next form |
| 4 | Panel leads with "no wallets" | Fixed | Moved to the fine print under the button. No wallet buttons. HANDOFF still asks SafeHouse to switch wallets on |
| 5 | Tax-credit line | Fixed | Two-decimal money when not whole ($62.50). The credit is computed only for one-time ladder amounts of $100+ (SafeHouse's worked case). Monthly and Other show "Most monetary donations of $100 or more qualify." Added a link to https://doh.colorado.gov/hctc. The $100 vs $500 conflict stays flagged in HANDOFF |
| 6 | Focus under the call bar | Fixed | `scroll-padding-bottom` below 860px. Tabbing the home page at 390: 0 of 68 stops under the bar |
| 7 | Back after quick exit | Fixed | /browse-safely/ now says in bold that Back can still return to earlier pages of the site, and to close the tab too. Replacing internal navigation with `location.replace` is left to SafeHouse (it would break Back inside the site) |
| 8 | Note + strip take 25–43% of a phone | Fixed | On phones the note is "Preview of safehouse-denver.org" and the strip is "Safety alert: How to browse more safely." (sentence and credit stay on wider screens and on /browse-safely/). The header now starts at 125px of 844 at 390 (was 209) and at 172px of 640 at 320 (was 278) |
| 9 | Targets under 44px | Fixed | Crisis-number links, footer links, the language switch, the frequency toggle and "More amounts" get `min-height: var(--tap)`. "How it works" gets a 12px padded hit area. A sweep of home, donate and the abuse page finds none under 44px |
| 10 | /es/ English first, unmarked drafts | Fixed | The Spanish statement and crisis panel come first. The draft note moved below them, Spanish first, English second. The service list and paragraph are marked "Borrador". Interface strings are listed in HANDOFF's strings table |
| 11 | Fixed elements at desktop zoom | Fixed | `@media (max-height: 480px)`: the call bar scrolls with the page (the exit button stays fixed) |
| 12 | Crisis line hidden with menu open | Fixed | The drawer's top row is "24-Hour Crisis Line (303) 318-9989" as a `tel:` link. A focus trap and scroll lock were not added: the drawer is a native `<details>`, and Esc×2 / Shift×3 still exit from it |
| 13 | Blank paper above the call panel | Fixed | Hero grid is top-aligned; the panel starts level with the statement's first line |
| 14 | Donate `h2` before `h1` | Fixed | Page head first in the DOM; the panel's heading was removed (`aria-label="Make a gift"`) and CSS grid places the panel right at desktop |
| 15 | Fixed tools straddle the note; note off grid | Fixed | The note's text sits in `.wrap` (x=144) and the note is 60px tall at desktop, so the 44px tools sit inside it |
| 16 | 911 and number as plain text | Fixed | A `telify()` helper links 911 and both SafeHouse numbers in the danger notes (help pages, contact, form results, footer). The body's "303-318-9989" is a `tel:` link |
| 17 | Clearing Other leaves nothing selected | Fixed | Falls back to the last chosen ladder amount, which is marked pressed again |
| 18 | Unused stock photos | Fixed | Deleted 26 unused files from `src/assets/photos/` (only the appeal card is used) |
| 19 | Empty news image alt | Fixed | Every cover and inline news image has factual alt text (graphics transcribe their words) |
| 20 | axe `region` on skip links | Fixed | Skip links are in `<nav aria-label="Skip links">` |
| 21 | Dropped staff email not recorded | Fixed | inventory.md, "Staff names and emails", now has a table: page, what it published, what the rebuild shows |
| 22 | Figures have no source line | Fixed | "Source: SafeHouse Denver, 2023 figures, as published on safehouse-denver.org." on Home and About. HANDOFF asks for current figures and notes a 2025 sign in their gala post ("6,781 nights of shelter") |

## v2 redesign (Dec 3, 2026)

The site was redesigned after the review above (direction: [v2/art-direction-v2.md](v2/art-direction-v2.md)). A second independent review, by Fable 5.2 in a separate thread, is in [v2/design-review-v2.md](v2/design-review-v2.md) with its evidence in [v2/design-review-evidence/](v2/design-review-evidence/): **no high findings, 5 medium, 9 low**. It records the brand rationale check, the AI-slop audit and the safety checks for v2.

### Brand rationale for v2

Type, colour, layout and motion all come from SafeHouse Denver's own home page. The typeface is Open Sans because that is the lettering in their hero photograph. The colour is their purple, used the way they use it, as flat bands. The layout keeps their order (photo, statement, three ways in) and their highlighted-word headings. There is no decorative motion. Swap test: the photograph, the purple, the capitals and the corner ticks would all be wrong on any other organization's site.

### v2 fixes applied

All 14 findings are fixed. Evidence is from the live preview after the fixes, in [v2/fix-evidence/](v2/fix-evidence/).

| # | Severity | Finding | Fix | Evidence |
|---|---|---|---|---|
| 1 | Medium | Hero crop at 1440 cut her head at the brow | Hero is 34vw tall (490px at 1440) with `object-position: 50% 14%`, so her whole head and all the lettering show. The height came back from the header (92 to 80px), a one-line safety strip and the band's top padding. Call 24/7 ends at y 863 of 900. | [fix01-home-1440-first.png](v2/fix-evidence/fix01-home-1440-first.png) |
| 2 | Medium | More than one filled purple control per first screen | Header Donate is an outline button on every page that has its own filled action (help pages, donate, appeal, about, /es/). It stays filled on home, news, contact and careers, which have none in the first screen. The active language is a lilac segment with ink text. | [fix02-help-1440-first.png](v2/fix-evidence/fix02-help-1440-first.png) |
| 3 | Medium | Dark 390: Menu ran off the right edge; 11px right gutter in light | The logo no longer gets a white pad at night, the header row can shrink, and the language switch is tighter below 1100px. Measured gutters are 20px left and right at 320, 360, 375, 390 and 412px in both schemes. | [fix03-home-390-dark-first.png](v2/fix-evidence/fix03-home-390-dark-first.png) |
| 4 | Medium | Quick exit focus hard to see | Quick exit has its own focus state: fill and text swap, a 3px dark outline and a 3px light outer ring. It shows on the dark strip and over white. | [fix04-quick-exit-focus-top.png](v2/fix-evidence/fix04-quick-exit-focus-top.png) |
| 5 | Medium | Home below the hero was three card grids | "What we do" is a list of five link rows beside one purple crisis card that carries the hero's corner ticks. News is three typographic rows. Only the three doors are still a row of blocks. | [fix05-home-1440-full.jpg](v2/fix-evidence/fix05-home-1440-full.jpg) |
| 6 | Low | Call bar number wrapped at 320 | The number never wraps; below 360px the label sits above it. | [fix06-home-320-first.png](v2/fix-evidence/fix06-home-320-first.png) |
| 7 | Low | Dark mode logo in a white rectangle | The logo file is transparent, so at night it is drawn white with a CSS filter. No rectangle. | [fix07-home-1440-dark-first.png](v2/fix-evidence/fix07-home-1440-dark-first.png) |
| 8 | Low | News post titles sentence case | Kept, and written into the type table in art-direction-v2.md: post titles are long and are their authors' wording. | [news-post-no-cover-1440-first.png](v2/fix-evidence/news-post-no-cover-1440-first.png) |
| 9 | Low | /es/ English nav and two "Borrador" chips | The five header labels are Spanish on /es/. One chip in the band (on the h1); the draft note under the band explains the rest. | [fix09-es-1440-first.png](v2/fix-evidence/fix09-es-1440-first.png) |
| 10 | Low | Contact lead about 1,150px wide | Every band lead is capped at 44rem. Contact and the year-end appeal are two columns from 1000px, so the right side is used. | [fix10-contact-1440-full.jpg](v2/fix-evidence/fix10-contact-1440-full.jpg) |
| 11 | Low | No sticky crisis line at 200% zoom; note touched quick exit | At short, wide windows (720×450) the crisis number stays fixed beside Quick exit. The reserved space beside the fixed tools is 12px wider. | [fix11-home-zoom200-first.png](v2/fix-evidence/fix11-home-zoom200-first.png) |
| 12 | Low | Footer information line target 104×20 | It is 48px tall. | [fix05-home-1440-full.jpg](v2/fix-evidence/fix05-home-1440-full.jpg) |
| 13 | Low | Menu changed form by width | Menu is the same bordered button at every phone width. | [fix13-home-360-first.png](v2/fix-evidence/fix13-home-360-first.png) |
| 14 | Low | Doc said "2025 figures"; crisis card on careers | The art direction now says the yearly figures ("In 2023"). Careers has no crisis card. | [fix14-careers-1440-first.png](v2/fix-evidence/fix14-careers-1440-first.png) |

Manager decisions carried out with the fixes:

| Decision | What changed | Evidence |
|---|---|---|
| No cover photographs on news cards | Home shows three text rows; the news index shows text cards. Post-page covers are off for the three posts whose covers are stock photographs of people (`showCover: false`). | [news-index-1440-full.jpg](v2/fix-evidence/news-index-1440-full.jpg), [news-post-no-cover-1440-first.png](v2/fix-evidence/news-post-no-cover-1440-first.png) |
| Share image in the v2 style | `public/og/home.png` is their photograph over a purple band with the statement and the crisis line. | `public/og/home.png` |
| Contact and appeal right column | Two columns from 1000px: the form, and the gift block, sit on the right. | [fix10-contact-1440-full.jpg](v2/fix-evidence/fix10-contact-1440-full.jpg), [fix10-appeal-1440-full.jpg](v2/fix-evidence/fix10-appeal-1440-full.jpg) |

### v2 verification on https://safehousedenver.elf.rolln.ai (Dec 3, 2026, about 7:16 AM America/Denver)

- Redirects: 44 old paths, 78 requests, 78 passed, 0 failed, 0 chains, 0 platform 308s, 0 404s ([redirect-check.md](redirect-check.md)).
- Safety and quick-exit script: 16 of 16 pass ([v2/safety-test-v2.txt](v2/safety-test-v2.txt)).
- Layout script: 8 of 8 pass ([v2/layout-check-v2.txt](v2/layout-check-v2.txt)); header gutters 10 of 10 ([v2/fix-evidence-gutters.txt](v2/fix-evidence-gutters.txt)).
- Mobile Lighthouse: 100 / 100 / 100 on home, help, donate and /es/ ([lighthouse.md](lighthouse.md)).

Not tested for v2: physical phones, Safari and Firefox, screen readers, form submission, the DonorPerfect hand-off.

## v3 concept (Dec 3, 2026): "The light is on"

The owner asked for a much more creative concept than v2. Direction: [v3/art-direction-v3.md](v3/art-direction-v3.md). Independent review by a separate Fable 5.2 thread: [v3/design-review-v3.md](v3/design-review-v3.md), with evidence in [v3/design-review-evidence/](v3/design-review-evidence/). It found 1 high, 6 medium and 9 low. All 16 are closed below (15 fixed, 1 needing no action).

### Brand rationale for v3

- **Colour.** Help pages are plum at all times because a survivor may read them at night near the person hurting them, and a dim screen shows less across a room. Purple is SafeHouse Denver's own. Amber means one thing: call.
- **Type.** Lexend was designed for easier reading under strain. Sentence case, because capitals read as shouting.
- **Layout.** The house is the mark in their logo (a triangle roof floating over a square body). It holds the choices on the home page, the call on a help path, a section's pages on community pages, the giving panel on Donate and the form on Contact.
- **Motion.** One 160ms cross-fade between help pages, so a tap is seen to have done something. Off with reduced motion.
- **Swap test.** The dim ground, the house and amber-for-calling only make sense for an organisation whose mark is a house and whose main job is one phone call taken at any hour.
- **Style board.** Nothing on the shared board fits a dark help site; v3 takes "one filled action per view" and the 4px spacing ladder from the taste pack.

### v3 fixes applied

| # | Severity | Finding | Fix |
| --- | --- | --- | --- |
| 1 | High | At 200% zoom on a phone (195×422) no page showed the crisis line or any content on the first screen | The call bar stays fixed at every size (one 44px line with the number at short heights). The preview strip and safety strip are one line. Under 300px the header is one 48px row (logo, EN/ES, Menu) and gutters shrink. `check-v3-layout.mjs` now fails unless a `tel:+13033189989` link and the h1 are inside the first screen at 195×422 on all 24 pages |
| 2 | Medium | Top chrome took 26 to 42% of a phone's first screen | Preview note and safety line merged into one 52px disclosure line (`Notice.astro`); header 56px. Chrome is 108px of 844 (13%). h1 top: home 124, help paths about 168, `/es/` paths the same (the "Borrador" badge no longer sits above the heading) |
| 3 | Medium | The concept thinned to a text template on about 15 pages | The house is on every page. Page heads continue the plum header; a house stands across the edge with the section's pages as rows and the amber call as its last row. Services lists its four services and safety planning as rooms (straight under the page head on phones). The donate panel is a house and "Continue to give" its door. Contact's form and the appeal's gift box are houses. News is a list beside the About house. The home page's community list is a second house |
| 4 | Medium | The house stretched to 8:1 at 1440; the amber light sat outside it; empty upper right at 1440 | Roof at the logo's pitch (4:1), house capped at 480px. The amber call is the house's last row at every width. At 1440 SafeHouse's promise sits beside the question and the cost-and-language line sits level with the lit row. `check-v3-layout.mjs` checks the ratio, the width and that the call is inside the house at 1440, 720 and 390 |
| 5 | Medium | "Call 911" was followed by "You will be heard, believed and supported" | The 911 block shows only "Immediate danger", "Call 911" and their emergency sentence. The promise appears only with the crisis line |
| 6 | Medium | Old and new page names mixed in the menu, footer and 404; `/im-experiencing-abuse/` duplicated the paths | One list (`nav` in `src/lib/data.ts`) feeds the menu, the footer and the houses, using the home page's five choices in the same words and order. `/im-experiencing-abuse/` is now the "I want to talk to someone" path itself (same URL, their words, with their safety planning lists), and `/help/talk/` is gone, so nothing is duplicated. No redirect changed: all 44 old URLs still land in one hop |
| 7 | Medium | Back returned to the site after Quick exit, and the safety test printed it as ok | Home choices and "All options" replace the current history entry, so a reader who came in through the home page has one entry for the site and Back after Quick exit does not return to it. `test-safety.mjs` now fails if it does, and reports the remaining case (a reader who moved between pages by ordinary links) as "limit". `/browse-safely/` keeps its sentence about Back |
| 8 | Low | Amber outline button faint on the day ground | No amber outline remains on a day ground: the call in each house is filled amber with plum text (11.6:1) |
| 9 | Low | Fixed tools and call bar outside landmarks | Both are `aside` elements with labels ("Crisis line and quick exit", "Crisis line") |
| 10 | Low | Call bar was the last Tab stop on phones | "Call the crisis line (303) 318-9989" is the second skip link, after Quick exit |
| 11 | Low | Focused skip-exit link wrapped one word per line at 390 | The skip links' container spans the page; a focused link sits under the top line at up to full width |
| 12 | Low | Menu h2s came before the h1 below 860px | Menu group labels are paragraphs |
| 13 | Low | "Borrador" inside Spanish headings | Removed from every heading. Each Spanish page carries one draft note below the content, and `/es/` keeps its explanation block. The menu on `/es/` says "Menú en inglés" |
| 14 | Low | Cross-fade ran on every navigation | Only night-ground (help) pages opt in, so it runs between help pages and never into or out of the community side. The art direction says the same |
| 15 | Low | Landscape phones showed no choice on the first screen | At short heights the house is smaller and the fixed chip replaces the bottom bar. At 844×390 the first choice is inside the first screen (checked) |
| 16 | Low | Lighthouse SEO 69 from `noindex` | No action: the preview must stay noindexed |

### v3 verification on https://safehousedenver.elf.rolln.ai (Dec 3, 2026, about 8:20 AM America/Denver)

| Check | Result |
| --- | --- |
| `pnpm check`, `pnpm build` | 0 errors; clean |
| Redirects (`check-redirects.mjs`) | 44 old paths, 78 requests, 78 passed, 0 failed, 0 chains, 0 platform 308s ([redirect-check.md](redirect-check.md)) |
| Safety (`test-safety.mjs`) | 22 ok, 0 fail, 1 "limit" (Back after ordinary-link browsing), on 24 pages at 195×422, 320, 390, 844×390 and 1440 ([v3/safety-test-v3.txt](v3/safety-test-v3.txt)) |
| Layout (`check-v3-layout.mjs`) | 37 of 37 ([v3/layout-check-v3.txt](v3/layout-check-v3.txt)) |
| Noindex | `x-robots-tag: noindex, nofollow` on the demo host |

| Lighthouse mobile (12.8.2) | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Weight |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms | 60 KiB |
| `/help/in-danger/` | 100 | 100 | 100 | 69 | 1.0 s | 0.013 | 0 ms | 61 KiB |
| `/donate/` | 100 | 100 | 100 | 69 | 1.4 s | 0 | 0 ms | 64 KiB |
| `/es/` | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms | 61 KiB |

SEO is 69 only because the preview is noindexed. Reports: [v3/lighthouse/](v3/lighthouse/).

### Not re-checked in v3

axe-core was run by the reviewer on the checkpoint build, not re-run by the builder after the fixes; Lighthouse accessibility is 100 on the four pages above. No physical phone was used: all phone results are viewport emulation in Chromium.
