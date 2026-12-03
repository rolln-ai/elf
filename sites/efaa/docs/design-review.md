# EFAA design review (independent red team)

Reviewer: Fable 5.2, separate thread, did not build the site. Date: December 3, 2026.

Reviewed: the deployed demo <https://efaa.elf.rolln.ai/> (served build dated Dec 3, 2026 16:52 GMT), with source read from `origin/t3/day-03-efaa` at `8ac94b0`. Compared with the live <https://www.efaa.org/>.

Method: Playwright (Chromium) on 13 pages at 320, 390, 768 and 1440 wide, in light and dark colour schemes, with reduced motion, at 200% zoom (1440 and 1280 windows), keyboard only, and with JavaScript off. axe-core at 390 and 1440 in both schemes. Mobile Lighthouse on home, food bank and donate. Every form and embed page was opened on both the demo and the live site. Nothing was submitted.

Pages: `/`, `/get-help/`, `/get-help/food-bank/`, `/hours-location/`, `/donate/`, `/donate/give-monthly/`, `/donate/funds/hctc/`, `/volunteer/`, `/blog/damage-cant-dampen-resolve-for-a-better-life/`, `/blog/`, `/es/`, `/es/recibir-ayuda/`, `/es/recibir-ayuda/banco-de-comida/`.

Evidence is in [`design-review-evidence/`](design-review-evidence/): screenshots in `screens/`, raw audit data in the three `audit-*.json` files, `interaction.json`, `forms.json`, `links-diff.json`, and Lighthouse reports in `lighthouse/`.

## Verdict

Do not ship yet. There are 8 high findings.

The home page and `/donate/` honour direction A and do not read as generated. Telma's photo and her words lead at 390 and 1440, the type and colour are specific to EFAA, and there is no animation anywhere. This is clearly a different site from WeeCycle, Westside CARES and SafeHouse v1 to v4.

Everything one click below those two pages is a different story. Most inside pages are the migrated WordPress body poured into a 43% column under the new header. They have dead right halves, photos detached from their headings, stock family photos, flyers cropped as photographs, and hours printed three times. Those pages are where this build reads as generated, and a family looking for help lands on them first.

Three money and help paths are also broken or misleading: the event ticket forms render empty, the tax credit amounts on the gift rows are wrong for a monthly gift started now, and the header collides at 320.

## Findings

Severity follows `BUILD_STANDARD.md`: high if it defines a page, breaks a path, or states something untrue; medium if it is one section; low if it is polish.

### High

**1. Stock family photos are on the giving pages.**
`/donate/give-monthly/` leads with `monthly-giving-family-resize.webp`, the unnamed stock family that `art-direction.md` section 7 bans by name. `/donate/funds/hctc/` leads with `2021/09/endowment.webp`, a stock-style family walking in a park, followed by a stock tax-form graphic. Neither has a caption or alt text. No file is named `iStock-*`, but these are the same kind of image.
Evidence: `screens/give-monthly-1440-full.jpg`, `screens/hctc-1440-full.jpg`.
Fix: remove all three images. Use the Johanna and Ricardo story block on give-monthly, and run HCTC with no photo. Then grep `src/content/pages` for every `/media/` image and check each against the real-photo list.

**2. Inside pages are unstyled content dumps, with dead right columns.**
On `/get-help/`, `/donate/give-monthly/`, `/donate/funds/hctc/`, `/volunteer/` and the lower half of `/get-help/food-bank/`, the migrated body sits in the left 43% and the right half of a 1440 screen is empty for thousands of pixels. On get-help and volunteer the tile photos have separated from their headings: two photos stack with no text between them, and "Economic Empowerment" has no photo. The get-help hero is a headline and 400px of nothing. This fails slop item 11 and the art direction's own wireframes.
Evidence: `screens/get-help-1440-full-after-scroll.jpg`, `screens/volunteer-1440-full.jpg`, `screens/give-monthly-1440-full.jpg`, `screens/get-help-1440-light-first.jpg`.
Fix: build get-help as rows (heading in League Gothic, one sentence, link), one row per service, photo optional. Put EFAA's eligibility sentence and the phone number beside the get-help headline. Give long text pages a single centred measure (the blog post layout already does this well) instead of a left column.

**3. Event ticket forms render empty.**
`/donate/farm-to-table-tickets-2026/`, `/donate/friendfest-tickets/` and `/donate/farm-to-table-tickets/` mount a Blackbaud registration form that reports `ready` with height 0 and no iframe. The live Farm to Table 2026 page renders the form ("Individual Fee: $195", "Table of 8: $1,500"). The demo shows a 333px gap and only the fallback link.
Evidence: `forms.json` (`demo/donate/farm-to-table-tickets-2026/` against `live/…`), `screens/tickets-2026-1440-full-after-scroll.jpg`, `screens/form-live_donate_farm-to-table-tickets-2026_1440.jpg`.
Fix: the registration loader scans the page when its script runs. Insert the `data-blackbaud-registration-form` element before the script loads, or call the loader's init after insert, and confirm the page's CSP allows the registration frame. Treat a zero-height mount as `blocked` so the fallback message shows.

**4. The tax credit amounts on the gift rows are wrong for a monthly gift started today.**
Each monthly row says, for example, "$25 /mo. $300 a year. Your Colorado tax credit: $75." The credit depends on the total given inside one tax year. A $25 monthly gift started in December 2026 totals $25 in 2026, under the $100 minimum. In 2027 it totals $300, and the page itself says the minimum rises to $500 in 2027. So the $25 row promises a credit the donor will not get in either year, and the $50 and $100 rows are right only for 2027. These are computed figures presented as fact, which the brief treats as invented numbers.
Evidence: `interaction.json` (`donate-ledger-1440.rows`), `src/components/DonateLedger.astro` lines 28–32.
Fix: drop the per-row credit amounts on monthly rows. Keep one sentence in the facts block: gifts totalling $100 or more in a tax year earn a 25% credit, and the 2027 minimum is $500. One-time rows can keep the credit for 2026 gifts only.

**5. The header breaks at 320.**
At 320 wide the Donate button sits on top of the organisation name; "Emergency Family Assistance Association" is half covered. The phone link in the strip also wraps mid-number.
Evidence: `screens/home-320-light-first.jpg` (every page has the same header).
Fix: below 360px hide the name text beside the roundel (keep it as the link's accessible name), or shrink the button padding. Set `white-space: nowrap` on the phone number.

**6. The phone's main help action is an 18px-tall target.**
Under 860px the strip link "Get help 303-442-3042" is the only call action in the first view. It is 171×18px. The art direction asks for 48px targets and WCAG 2.2 asks for 24px.
Evidence: `audit-*.json`, `smallTargets` on every page at 390.
Fix: give the strip links `min-height: 48px` with flex centring. Do the same for the footer "X" link (10px wide) and the "Older posts" and "All blog posts" links (26px tall).

**7. Blog rows use flyers cropped as photographs.**
`/blog/` and the home page's "From the blog" show posters and clip art cropped to 3:2: "te YES on LL an", a tax-help illustration, a QR-code flyer, two food drive posters. One is a 500×167 banner stretched to 477×318. The art direction says flyers are never used and posts with no real photograph run as text rows. Excerpts also carry the raw line "VER INFORMACION EN ESPANOL MAS ABAJO". On the home page the three newest posts are ballot measures and a food drive from 2025, so the section under two family stories reads as a noticeboard.
Evidence: `screens/blog-index-1440-full.jpg`, `screens/home-1440-full-after-scroll.jpg`, `screens/home-390-blog-rows.jpg`.
Fix: only show a row image when the post has a real photo of people (add a `photo: true` flag in front matter, default off). Strip the "VER INFORMACION…" line from excerpts. On home, list the three newest posts in the Participants category instead.

**8. Help pages have no primary action in view, and get-help has none at all.**
`/get-help/`, `/hours-location/` and `/es/recibir-ayuda/` contain no filled button. The art direction gives these pages "Make an appointment". On `/get-help/food-bank/` the filled "Make a reservation" sits at y=1006 at 1440, just under the first view, and the first view is a headline with half a screen of white beside the photo.
Evidence: `audit-*.json` (`filledAll` is empty for those pages), `screens/food-bank-1440-light-first.jpg`.
Fix: put the hours block and the filled button in the right column beside the lead photo on food bank and get-help. On get-help the button is EFAA's "Online Financial Help Request Form" link, which is already on the page as plain text.

### Medium

**9. The match line sits beside a button that is not matched.**
The match is real: ColoradoGives.org showed "$250K Match, $112,400 left, 5d left, new recurring donations only, up to $100" when checked (`screens/source-coloradogives.jpg`). But it applies only to gifts started on ColoradoGives.org, and the filled "Give $50 monthly" next to it opens Blackbaud. A donor can fairly assume their gift is doubled.
Fix: add one plain sentence under the match line: "Gifts made with the button on this page are not part of this match." Or make the matched gift the filled action until December 8.

**10. A Jotform and the employer match search did not come across.**
`/donate/food-goods/` on the live site embeds Jotform `262445662383058`; the demo has no trace of it. `/donate/employer-matching/` and `/donate/funds/` embed the Double the Donation search on the live site. The demo keeps EFAA's sentence "Please use the below search tool" with no tool below it. `/adopt-shelf-form/` is a page with a title and nothing else (the live URL is a 404, and the missing Jotform is probably that form; I could not confirm).
Evidence: `forms.json`, `screens/form-demo_donate_food-goods_1440.jpg`, `screens/form-live_donate_food-goods_1440.jpg`.
Fix: link the Jotform as a button, as the appointments page does for the financial help form. Link Double the Donation's public search page or remove the sentence. Redirect `/adopt-shelf-form/` to `/donate/food-goods/`.

**11. Hours appear three times on the food bank page, once as a broken list.**
The designed table, the "Call EFAA" sidebar, and then the migrated block: five day names in a column followed by five times in a separate column. The phone number appears five times on the page. The body also still says "Starting April 1st, 2024".
Evidence: `screens/food-bank-1440-full-after-scroll.jpg`.
Fix: delete the migrated address and hours block from the page body, since the component above it replaces it. Keep the number in the strip and once in the hours block.

**12. Photos in migrated content have empty alt text, no caption and no dimensions.**
Every `/media/` image inside page bodies has `alt=""`, no `figcaption`, and no `width` or `height`. That includes people photos on get-help, volunteer and the Telma blog post (her caption is an italic paragraph, not a caption). The art direction requires a caption under every photograph of people. Lighthouse flags `unsized-images` on food bank.
Fix: have the migration write `width`, `height` and alt text, and wrap people photos in `figure` with a caption that says only what EFAA published.

**13. Spanish pages mix in English and builder-written Spanish.**
The switcher works both ways with correct `lang` and `hreflang`, and `<html lang="es">` is set. But `/es/` shows "noon – 4:30pm", "Blog", "News & Reports" and "About this preview" in English, and subpage meta descriptions are English. Several strings are not in EFAA's published Spanish: "Abierto hoy", "Horario de citas", "Reciba noticias de EFAA", "Suscribirse", "EFAA está cerrada el primer miércoles de cada mes", the Telma caption and the alt text. The art direction says nothing is machine translated. Headings on `/es/recibir-ayuda/banco-de-comida/` switch between all caps and title case.
Evidence: `screens/es-1440-full.jpg`, `audit-blog-post_…es-banco-de-comida.json`.
Fix: translate the remaining English, list every builder-written Spanish string in `HANDOFF.md` for EFAA to approve, and normalise the caps.

**14. Headings are in Title Case and several glue to what follows.**
"Get Help", "Food Bank", "Give Monthly", "Hours & Location" carry over WordPress title case; the art direction says sentence case everywhere. "Food Bank" touches its deck with no gap, and "Volunteer" touches its button. "Give Now Paypal" is a page with only that title and a form.
Fix: sentence-case page titles in the template and add 16–20px under every h1.

**15. Heading order and landmarks.**
axe found no serious or critical issues in the site's own markup. It reports moderate ones: h1 to h3 jumps on get-help, hours-location, volunteer and `/es/recibir-ayuda/`; the top strip sits outside any landmark; two hours blocks share a landmark name.
Fix: demote migrated h3s to h2, put the strip inside `header`, and label each hours block.

**16. Nothing to act on in the first phone screen of `/donate/`.**
At 390 the first screen is the headline, the intro and the match paragraph. The frequency switch starts near y=1050 and the button is at y=1633.
Evidence: `screens/donate-390-light-first.jpg`, `screens/donate-390-full.jpg`.
Fix: on phones put the ledger directly under the headline and move the intro and facts below the button.

**17. The doors are cut off in the 1440×900 first view.**
The art direction says all three doors sit inside the first view. With the preview bar and strip, the door headings start at y≈805 and their sentences are clipped at the fold.
Evidence: `screens/home-1440-light-first.jpg`.
Fix: reduce the lead photo to about 440px tall at 1440, or tighten the header.

**18. Videos were dropped without a link.**
The YouTube videos on the live home page, `/about/why-it-matters/` and `/inicio/` are absent, and so is the Google Drive preview on the 2026 Farm to Table page. Maps became links, which is the stated design.
Fix: add a text link to each video where it stood.

### Low

19. Escape does not close the phone menu (`details` element); focus and tab order are otherwise correct.
20. Meta descriptions fall back to the same generic sentence on most inside pages.
21. `/donate/double-your-impact/` still carries the h1 "Your Gift Doubled Through December 31st!" over text saying last year's match was met. It is EFAA's page, kept at its URL, but the headline is no longer true. Flag it for EFAA.
22. No dark theme: dark and light renders are byte-identical. That matches the art direction's white ground. Set `color-scheme: light` so form controls never invert.
23. `/es/recibir-ayuda/programa-de-ninos/` and `/donate/give-monthly/` switch language to the other home page because no counterpart exists. Acceptable; note it in the handoff.
24. `docs/inventory.md` and `HANDOFF.md` are cited in the settings files but are not on the branch.
25. Lighthouse suggests 68–119 KB of image savings per page.

## People first

| Check | Result |
| --- | --- |
| Real named person and their words lead at 390 and 1440 | Pass. Telma's photo, caption and quote fill the first view at both widths. The quote and summary are verbatim from EFAA's 2019 post |
| Second and third stories | Pass. Johanna and Ricardo in the donate block; Andrew "Que" Jones lower on home. Both quotes match EFAA's posts |
| No stock images anywhere | **Fail.** Finding 1 |
| Captions honest | Pass on designed pages (children are not named, ACP photos carry no story). Fail on migrated pages, which have none (finding 12) |
| Consent | Telma's story is from 2019. Reconfirming consent is noted in the story file but there is no `HANDOFF.md` yet |

## Science-led check

| Rule | Result |
| --- | --- |
| Identifiable story above statistics | Pass on home. The 2025 figures run as one sentence below the stories, with a source link |
| Monthly pre-selected, honest renewal | Pass. Monthly and $50 are selected by default, the button states "Give $50 monthly", and the renewal line is under it. One time is one tap away and selects $100 |
| Impact rows only with verified numbers | Partly. "$50 can help feed a family for a week" and "$100 will supplement a family for a month" are EFAA's own, from `/donate/healthy-food/` (`screens/source-live-healthy-food.jpg`). The credit amounts fail (finding 4) |
| Match line only if verified live | Verified live, but placed misleadingly (finding 9) |
| HCTC 25% claim sourced | Pass. EFAA's HCTC page and doh.colorado.gov both state 25% and the $100 minimum. The 2027 change is on EFAA's `/donate/funds/` |
| True social proof | Pass. Charity Navigator "95% Four-Star Charity" and "89% to programs ($8,941,291 of $10,096,051)" both check out against source |
| One filled CTA per view | Pass where a filled button exists. Help pages have none in view (finding 8) |
| Help-first doors | Pass. "I need help" is first; hours and phone are in the strip |
| Statement headlines, precise numbers | Pass on home and donate. Inside page titles are labels (finding 14) |
| Figures match source | Pass. 7,921, 2,778, 95, 589 and 24,615 match the 2025 Annual Report. They differ from the undated counters on the live home page (7,581 and so on), which is explained in `home.json` |
| Hours and phone | Pass. Hours match `/hours-location/` and the food bank page. 303-442-3042 everywhere, including the Spanish food bank page where the live site has a typo |

## Carry-over of forms, embeds and outside links

| Target | Demo | Result |
| --- | --- | --- |
| Blackbaud donation forms | `/donate/` ledger, give-monthly, give-now, healthy-food, double-your-impact all load the real form in a frame. The ledger passes the amount in the form URL. All 11 live form ids are present | Pass |
| PayPal and Venmo | `/donate/give-now-paypal/` loads EFAA's "Digital Wallet Form" | Pass |
| Blackbaud event tickets | Three registration forms render empty | **Fail** (finding 3) |
| Colorado Gives | Linked from the match line and "Other ways to give" | Pass |
| Funraise | `/fundraise/` goes to the same external page as live, which says "Campaign Ended". The test page redirects to `/donate/` | Pass |
| Jotform, financial help request | Linked from appointments and get-help | Pass |
| Jotform on food and goods | Missing | **Fail** (finding 10) |
| Volunteer application and login | Volgistics application and VicNet login links present | Pass |
| Adopt a shelf | Empty page | **Fail** (finding 10) |
| Wishlist | `/wishlist/` goes to the Amazon list; Amazon and Target links on food and goods | Pass |
| Double the Donation search | Missing | **Fail** (finding 10) |
| Mailchimp | Footer form posts to `efaa.us6.list-manage.com` with a visible label. Left off help pages as designed. Not submitted | Pass |
| Without JavaScript | The ledger posts straight to Blackbaud with the monthly form id | Pass |

I did not request every outside link on the site for a status code. The links above were opened in a browser.

## Motion, accessibility and speed

- **Motion:** no animations, no carousel, no sticky or fixed elements on any page. The only transitions are 120ms colour changes on links and buttons, and they drop to 0 with reduced motion. Pass.
- **axe:** zero serious or critical violations in the site's markup on all 13 pages at 390 and 1440, light and dark. The only serious hits are inside Blackbaud's own form (white on teal at 2.27:1), which EFAA would have to change in Blackbaud.
- **Keyboard:** skip link first, a 3px blue focus ring on every stop, logical order, radios work with arrow keys and the button label follows. Pass, apart from finding 19.
- **Zoom and reflow:** no horizontal scroll at 320 or at 200% zoom on any page. The 320 header overlaps (finding 5).
- **Targets:** findings 6.
- **Lighthouse, mobile:**

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 69 | 1.6s | 0 | 0ms |
| Food bank | 100 | 100 | 100 | 61 | 1.3s | 0 | 0ms |
| Donate | 100 | 100 | 100 | 69 | 0.8s | 0 | 0ms |

The SEO scores are low because the demo is noindexed on purpose. Food bank also loses points for two "Learn More" links and unsized images.

## AI-slop audit (BUILD_STANDARD banned patterns)

| Pattern | Result |
| --- | --- |
| Purple, blue or indigo gradients, glowing blobs | Pass. No gradients or shadows in computed styles on any page |
| Glassmorphism | Pass |
| Centred hero, three icon cards, CTA band | Pass. The doors are text columns with rules |
| Emoji or checkmark bullets | Pass |
| Inter or system fonts only | Pass. League Gothic and Libre Franklin, self-hosted |
| Sparkles, stars, orbs | Pass |
| Stock marketing copy | Pass. Copy is EFAA's |
| Uniform rounded cards with soft shadows | Pass. Radius is 6px on controls only |
| Fake testimonials or stats | Quotes and site figures pass. The credit amounts fail (finding 4). Stock photos fail (finding 1) |
| Generic animation | Pass. There is none |

Standing checks from the WeeCycle rounds:

| Check | Result |
| --- | --- |
| Nothing generic left over | **Fail** on inside pages (finding 2) |
| Balance, no dead gaps | **Fail** (finding 2) |
| Every step has its own heading | Not applicable |
| No marquees | Pass |
| Generous spacing under the header | Pass at the header; fail under several h1s (finding 14) |
| Phone first screen not jammed | Pass at 390. **Fail** at 320 (finding 5) |
| Captions never overlap | Pass |
| Accents do not recolour type | Pass |

Swap test: the home page fails to swap, which is the point. Without Telma's photo and words it is an empty grid. The inside pages would swap onto any migrated nonprofit site unnoticed.

## v3 slop list, all 16 items

| # | Item | Result |
| --- | --- | --- |
| 1 | House as a container | Pass |
| 2 | Flat purple triangle | Pass |
| 3 | Amber call row | Pass. Gold is used only as rules |
| 4 | Amber outline pill repeating the number | Pass |
| 5 | Number repeated on one screen | **Fail** on help pages: five times on food bank (finding 11). Pass on home |
| 6 | Lexend | Pass |
| 7 | Pills and rounded cards everywhere | Pass |
| 8 | Arrow on every row | Pass. No arrows or icon glyphs |
| 9 | Dark plum ground | Pass |
| 10 | Two headings competing | Pass |
| 11 | Dead right column | **Fail** (finding 2) |
| 12 | Coloured eyebrow over a bold heading | Pass. "Recommended" is a label inside one row |
| 13 | Tone-on-tone bordered list | Pass |
| 14 | One weight doing everything | Pass |
| 15 | Logo shrunk to a silhouette | Pass. The gold roundel is 72px in colour |
| 16 | Sticky bar with a nested pill | Pass. Nothing is sticky |

## Does the build honour direction A?

Home and `/donate/`: yes, closely. The lead story, doors, ledger, facts block, hours table, footer, colour tokens, type scale and the one-filled-button rule all match `art-direction.md` and `concept-a.html`.

Departures: the doors are clipped at 1440×900 (finding 17); the HCTC checkbox became a note, which is reasonable because the gift finishes in Blackbaud; inside pages other than the food bank's top block were not built to the wireframes (findings 2, 8); the blog list ignores the "no flyers" rule (finding 7); titles are not in sentence case (finding 14).

## Brand rationale check

The written rationale in `art-direction.md` section 2 holds on the pages that follow it: 1918 headline faces, logo gold as rules, one blue for action, white so outdoor photos stay honest. It names its style-board borrowings in `style-board-entry.md`. The rationale does not yet describe the inside pages, because they were not designed.

## What to fix before Haydn sees it

In order: findings 1, 2, 7 and 8 (the pages that read as generated), then 3, 4 and 9 (money paths that are broken or untrue), then 5 and 6 (phone header and call target).

## Fixes made (build thread, Dec 3, 2026)

| # | Finding | Fix | Where |
| --- | --- | --- | --- |
| 1 | Stock photos on giving pages | Page bodies no longer render migrated images. Only EFAA's informational graphics stay: wish lists, shopping and donation lists, the scorecard and the dashboard. Give-monthly carries Johanna and Ricardo's story block, and HCTC runs with no photo. Every `/media/` image in `src/content/pages` is therefore dropped unless it is on that list. Blog posts keep their images, and stock is excluded at migration. | `src/lib/md.ts` (`images: 'info'`), `[...path].astro` |
| 2 | Dead right columns, detached photos | Inside pages now have a lead block (an EFAA photo of people when there is one, with the title and one sentence). The body follows in one centred 44rem measure, like a blog post. `/get-help/` is rebuilt as one row per service, each with a heading, EFAA's own sentence, a link and its photo. The eligibility line sits beside the headline. | `src/pages/[...path].astro`, `src/pages/get-help/index.astro`, `global.css` |
| 3 | Ticket forms at 0 height | The registration loader only scans on `window.load`, so it now gets `BBEventRegistrationFormLoader.newEventRegistrationForm(window)` after a lazy load. A missing or under-40px frame after 12s switches to the fallback link. Verified locally: Farm to Table 2026 shows "Individual $195" and "Table of 8 $1,500", with 0 CSP violations. | `public/js/blackbaud.js` |
| 4 | Wrong credit amounts on monthly rows | Monthly rows show only the yearly total. The facts block carries one sentence: "Gifts totalling $100 or more in a tax year earn a 25% Colorado income tax credit. EFAA says the minimum rises to $500 for the 2027 tax year." One-time rows say "Colorado tax credit for a 2026 gift". | `DonateLedger.astro`, `donate.json` |
| 5 | Header at 320 | Below 360px the name text moves to the link's accessible name, and the button padding shrinks. Phone numbers are `nowrap`. | `global.css`, `Header.astro` |
| 6 | 18px call target | The strip, language, footer and pager links are all at least 48px tall, and the footer "X" link is 48px wide. | `global.css` |
| 7 | Flyers as blog photos | Posts get a `photo: true` flag (37 posts whose lead image is a real photo of people), and rows show an image only for those. "VER INFORMACION EN ESPANOL MAS ABAJO" is stripped from excerpts. The home page lists the three newest Participants stories that have photos. | `content.config.ts`, `PostRows.astro`, `src/lib/text.ts`, `index.astro` |
| 8 | No primary action on help pages | Every help page now has `HelpAction` beside the lead photo, in this order: the filled action (food bank: "Make a reservation"; others: "Online Financial Help Request Form"), then the hours, then the phone and address once. At 1440 it sits in the first view on food bank and get-help. | `HelpAction.astro` |
| 9 | Match line beside an unmatched button | The line now states that the match applies to new monthly gifts started on ColoradoGives.org through Dec 8. It adds: "Gifts made with the button on this page go through EFAA’s own Blackbaud form and are not part of this match." The filled button stays EFAA's own form. That is EFAA's primary processor for monthly gifts (and the art direction's one filled action), and the match is capped and pooled across Colorado, so the ColoradoGives.org link stays a text link beside it. | `donate.json`, `DonateLedger.astro` |
| 10 | Food-goods Jotform, employer search, adopt-shelf | The food drive Jotform is now a filled "Register a food drive" button. Double the Donation's search is embedded on /donate/employer-matching/ and /donate/funds/ under its own route CSP. `/adopt-shelf-form/` 301s to /donate/food-goods/. | `page-extras.ts`, `public/js/dtd.js`, `vercel.json`, URL map |
| 11 | Hours three times, phone five times | The migrated address and hours blocks are removed from food bank, hours & location and their Spanish pages. A body paragraph that repeats the deck is dropped. The phone appears in the strip and once in the help block. | content, `[...path].astro` |
| 12 | Migrated photos: alt, caption, dimensions | `width` and `height` come from `src/lib/media-dims.json` for every `/media/` image. An image followed by EFAA's italic caption becomes a `figure`/`figcaption` with that caption as alt text, for example Telma's post. | `md.ts`, `scripts/media-dims.mjs` |
| 13 | Spanish mixed with English | Spanish hours use EFAA's "12:00pm" format, and the footer, preview note and video link are in Spanish. Spanish subpages describe themselves with their own first Spanish sentence. All-caps headings on the Spanish food bank page are in sentence case. Every builder-written Spanish string is listed in HANDOFF.md for EFAA to approve, and the Spanish preview note says so. | `HoursTable.astro`, `Footer.astro`, `DemoNote.astro`, content |
| 14 | Title case, h1 spacing | Page titles are sentence-cased in the template, keeping names such as EFAA, Boulder, Farm to Table and HCTC. There is 20px under every lead h1. | `src/lib/text.ts`, `global.css` |
| 15 | Heading order, landmarks | Body headings are shifted so the body starts at h2. The strip sits inside `<header>`. Each hours block has its own label. | `md.ts`, `Header.astro`, `HelpAction.astro` |
| 16 | /donate/ on phones | Under 860px the ledger follows the headline. The intro, facts and photo come after the button. | `global.css` |
| 17 | Doors cut off at 1440×900 | The lead photo is 440px tall and the lead padding is tighter. | `global.css` |
| 18 | Dropped videos | There are YouTube text links on home (`5PvZd7_nGlE`), /about/why-it-matters/ and /es/ (`QfYiINdlBvc`), and a Google Drive link on the 2026 Know Before You Go page. | `index.astro`, `es/index.astro`, `page-extras.ts` |
| 19 | Escape and the menu | Escape closes the phone menu and returns focus to "Menu". | `public/js/site.js` |
| 20 | Generic meta descriptions | Each page uses its Yoast description or the first real sentence of its body. Housekeeping sentences ("please click here") are skipped. Giving pages use EFAA's own headings. | `[...path].astro`, content |
| 21 | double-your-impact title | The title is now "Our end-of-year match has been met", EFAA's own heading on that page. summer-match is retitled and unlisted. Both are flagged for EFAA. | content, HANDOFF.md |
| 22 | color-scheme | `color-scheme: light`. | `global.css` |
| 23 | Language switch fallback | Noted in HANDOFF.md. | HANDOFF.md |
| 24 | inventory/HANDOFF missing | Both are on the branch. | `docs/inventory.md`, `HANDOFF.md` |
| 25 | Image savings | Inside-page lead images max out at 1200px, and tile photos are gone from page bodies. Measured below. | `[...path].astro` |
