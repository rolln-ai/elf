# Manna design review, Day 25

**Open · December 25, 2026 · 09:50 to 09:56 MST · 4 high, 10 medium, and 4 low.** On the [public preview](https://manna.elf.rolln.ai/), a neighbor sees the meal handoff, welcome, hours, address, and phone at 390×844. At 320×640 the address disappears below the fold. Direct arrivals on Take-Out Meals have to scroll several screens for directions. Five working Culinary PDFs return 404, the Christmas delivery offer has no next step, and keyboard focus nearly vanishes on Donate.

This is a supporting Codex review. The [build standard](../../../BUILD_STANDARD.md#design-and-art-direction-process-required) reserves visual approval for Fable 5.2 or Opus 5.5. Findings describe the deployment captured at review time. The build thread has separate local changes for D7 and D16 to retest.

## Brand rationale

Drafted here from the [approved blend](../concepts/blend/README.md), [brief](brief.md), and [CSS](../src/styles/manna.css). There was no separate full-site rationale. No shared style board was present in this checkout, so I attribute no choices to it.

- **Type and color.** Manna already uses Baskervville. The broad, bold type reads like a printed menu next to the serif wordmark. Nunito keeps the rounded quality of Tondo and gives times and phone numbers a calmer voice. The logo’s orange leaf and olive bowl carry into the welcome and garden. Deep crimson keeps large type readable against orange.
- **Layout and photography.** The [original phone screen](/private/tmp/claude-501/manna-design/before-mobile.jpg) put a logo and event promotion over an empty market. The [new screen](/private/tmp/claude-501/manna-design/home-390.jpg) shows the actual exchange at the window and gives the words their own solid field. The food, help, and giving sections share a grid. No illustration has to explain the work.
- **Motion and swap test.** The strongest choice is the reversal of the price column. A meal ends in “no cost,” the center in “barrier-free,” and the course in “free.” A dollar figure appears on Home only when the reader sees what it buys for someone else. Dots lead the eye from one half to the other. Swapping in another nonprofit would break that relationship. The plain drawer, directory, and disclosures can travel because their job is finding information. Repeated “available” labels and unrelated page photos weaken the idea (D9 and D14).

## Findings

All links open signed out. Local screenshots and logs are under [the review folder](/private/tmp/claude-501/manna-design/). Each recommendation describes the intended retest.

### D1 · High · Put meal hours and directions together on entry

[Home](https://manna.elf.rolln.ai/) at [320×640](/private/tmp/claude-501/manna-design/home-320.jpg) shows the window hours, then only the tops of the address letters. Address text runs from y=631 to 684 and the phone ends at 721. The other four sizes pass on Home. [Take-Out Meals](https://manna.elf.rolln.ai/take-out-meals/) shows hours [at 390](/private/tmp/claude-501/manna-design/take-out-meals-390.jpg), but the address starts at y=2,160 and Directions at 2,218. At 320, [Directions](/private/tmp/claude-501/manna-design/find-320.jpg) starts at 2,455. At 1440 it starts at 1,990. [Resource Center](https://manna.elf.rolln.ai/resource-center/) puts Directions at y=1,767 on the larger phone. [Food Market](https://manna.elf.rolln.ai/resource-center/#food-market) jumps past the timetable and [refers back to it](/private/tmp/claude-501/manna-design/market-390.jpg). Other inner pages depend on Menu or the footer for meal details.

Use a compact, shared window-hours line with linked address and phone on inner pages, as the brief requires. On short phones, reduce photo height and vertical padding, keep faces in view, and let the address fit a line. Put market hours or a direct hours link at the anchor. Verify the complete address and call link before scrolling at 320.

### D2 · High · Restore five missing Culinary resources

[Culinary Program](https://manna.elf.rolln.ai/culinary-program/), all widths. On the [original](https://www.mannasoupkitchen.org/culinary-program), five image links lead to working PDFs. The [student](/private/tmp/claude-501/manna-design/culinary-contact-390.jpg) and [guest-chef](/private/tmp/claude-501/manna-design/culinary-chef-390.jpg) sections omit them. All five return HTML 404 on the preview ([response checks](/private/tmp/claude-501/manna-design/extras.log), [kitchen rental at 390](/private/tmp/claude-501/manna-design/pdf-missing-390.jpg)). None is in the [URL map](url-map.csv).

| Original, HTTP 200 | Preview, HTTP 404 |
| --- | --- |
| [Student overview](https://www.mannasoupkitchen.org/s/Cul-Website-Version-One-Pager.pdf) | [Student overview](https://manna.elf.rolln.ai/s/Cul-Website-Version-One-Pager.pdf) |
| [Guest chef](https://www.mannasoupkitchen.org/s/guest-chef-blurb.pdf) | [Guest chef](https://manna.elf.rolln.ai/s/guest-chef-blurb.pdf) |
| [Kitchen rental](https://www.mannasoupkitchen.org/s/DO-YOU-NEED-A-KITCHEN.pdf) | [Kitchen rental](https://manna.elf.rolln.ai/s/DO-YOU-NEED-A-KITCHEN.pdf) |
| [2026 events](https://www.mannasoupkitchen.org/s/2026-Events-7eb8.pdf) | [2026 events](https://manna.elf.rolln.ai/s/2026-Events-7eb8.pdf) |
| [FAQ](https://www.mannasoupkitchen.org/s/culinary-faqs.pdf) | [FAQ](https://manna.elf.rolln.ai/s/culinary-faqs.pdf) |

Preserve the five paths, add descriptive links near the matching content, label the dated file as an archive, and include them in the redirect test. The original also has a native video and an inquiry form. Inventory the video and give it a verified link. Keep the manager’s email as the documented inquiry alternative.

### D3 · High · Resolve Christmas delivery and start time before promoting brunch

[Events](https://manna.elf.rolln.ai/events/) and [Home](https://manna.elf.rolln.ai/), all widths. The [390px listing](/private/tmp/claude-501/manna-design/crop-events-390.jpg) offers home delivery, followed by the menu and an unrelated pavilion section. There is no sign-up, delivery contact, or deadline. The [original event prose](crawl/body/events.md) mentions a sign-up but the original button led back to Events. The [live calendar](https://www.mannasoupkitchen.org/events) showed 11am to 1pm while the [home pickup announcement](crawl/body/home.md) says 9am to 1pm. The preview applies 9am to the entire event.

Keep the supported pickup time attached to pickup. Omit the delivery offer until a verified route and cutoff are available, or supply that route. Verify the on-campus time separately. Hide the expired promotion when service ends. The existing [December 26 simulation](/private/tmp/claude-501/manna-design/follow.log) correctly hid both dated rows.

### D4 · High · Give primary actions a visible keyboard focus ring

All pages and widths. On [Home](https://manna.elf.rolln.ai/), Tab to [header Donate](/private/tmp/claude-501/manna-design/focus-donate-1440.jpg). The white ring on cream measures **1.08:1**. On [Donate](https://manna.elf.rolln.ai/donate/), activate Skip, then Tab to the [Donorbox button](/private/tmp/claude-501/manna-design/focus-give-390.jpg). Ink against deep crimson measures **1.27:1**. The offset outline inherits the button text color and sits on the surrounding field. The orange current-page line on cream is also only 1.97:1.

Use a contrasting outline chosen for the field, or a two-color ring with one light and one dark edge. Darken the current-page underline. Check at least 3:1 against the adjacent surface on every band, including the header.

### D5 · Medium · Make the visible destination tappable

[Contact](https://manna.elf.rolln.ai/contact/), [Home](https://manna.elf.rolln.ai/), [Resource Center](https://manna.elf.rolln.ai/resource-center/), [Garden](https://manna.elf.rolln.ai/garden/), and [404](https://manna.elf.rolln.ai/404/), especially 320 and 390. Tapping [970-828-0155](/private/tmp/claude-501/manna-design/phone-390.jpg) hit a plain span. The unmarked label above it initiates the call. [VOMO](/private/tmp/claude-501/manna-design/days-390.jpg) has the same problem. On [Home](/private/tmp/claude-501/manna-design/service-390.jpg), service links look like static rows. Only Housing links out among six visually identical [assistance rows](/private/tmp/claude-501/manna-design/housing-link-390.jpg). The [404](/private/tmp/claude-501/manna-design/manna-review-missing-390.jpg) explicitly invites a call using plain text.

Make each linked label, leader, and value a single anchor. Keep any separate email outside it. Underline actionable labels at rest, keep static rows plain, and use telephone links for the recovery number and the [Events contact](https://manna.elf.rolln.ai/events/). Verify by tapping the value itself.

### D6 · Medium · Retire stale registration prompts

[Culinary Program](https://manna.elf.rolln.ai/culinary-program/) and [Garden](https://manna.elf.rolln.ai/garden/), all widths. All three [2026 sessions](/private/tmp/claude-501/manna-design/crop-culinary-program-390.jpg) end by October 2, yet each prominently says “open enrollment.” The [crawl](crawl/body/culinary-program.md) describes a type of session. On December 25 those labels read as current availability. The manager email starts at y=2,739 at 390. [Garden registration](/private/tmp/claude-501/manna-design/days-390.jpg) promotes May starts with no year and a Thursday “morning” ending at 11 PM, exactly as [published](crawl/body/garden.md).

Hide expired sessions and seasonal registration blocks by date, put the existing contact option near the title, and confirm the next dates and Thursday end time before restoring them. Do not silently change PM to AM.

### D7 · Medium · Return from the first drawer link to Menu

[Home header](https://manna.elf.rolln.ai/), 320×640 and 390×844. Enter on Menu focuses [Take-Out Meals](/private/tmp/claude-501/manna-design/drawer-320.jpg). Shift+Tab goes to [Donate](/private/tmp/claude-501/manna-design/backtab-320.jpg), skipping the trigger. Escape restores Menu. At 768 and above both return paths work. See the [phone key sequence](/private/tmp/claude-501/manna-design/keys-320.json).

Keep the trigger adjacent to the drawer in focus order. Retest forward and reverse navigation through both action links and the drawer after the local header change. Preserve visible focus and Escape.

### D8 · Medium · Keep event times inside the home grid

[Home](https://manna.elf.rolln.ai/#news-title), 1440×900, 1280×720, and an extra 1024×768 check. [At 1280](/private/tmp/claude-501/manna-design/crop-home-1280.jpg) “Weekly All-Recovery Meeting” wraps over four lines while Christmas time exceeds the column by 44px. At 1440 the overrun is 35px. [At 1024](/private/tmp/claude-501/manna-design/events-overflow-1024.jpg) the page becomes 1,062px wide and both times clip. The recurring meeting alone still overruns.

Use the stacked menu treatment based on the event column’s width. Let the title take the first line and align the time with the dots below. Check with and without the seasonal event.

### D9 · Medium · Avoid implying a housing need from a front-desk photo

[Housing](https://manna.elf.rolln.ai/housing/), all sizes. The [390px opening](/private/tmp/claude-501/manna-design/housing-390.jpg) puts a recognizable woman filling in a form immediately above text about eviction and homelessness. The [photo inventory](photos.md) supports a Resource Center interaction only. Meanwhile [Resource Center](https://manna.elf.rolln.ai/resource-center/) opens on [empty seating](/private/tmp/claude-501/manna-design/resource-center-390.jpg).

Move the interaction to Resource Center. Use a verified housing image or a neutral exterior for Housing. Avoid associating a person with a sensitive service without source support.

### D10 · Medium · Keep faces in the laptop crops

[Volunteer](https://manna.elf.rolln.ai/volunteer/), [Culinary](https://manna.elf.rolln.ai/culinary-program/), and [Careers](https://manna.elf.rolln.ai/careers/), 1280×720 and 1440×900. The top edge cuts through the [standing volunteer’s eyes](/private/tmp/claude-501/manna-design/volunteer-1280.jpg), leaves [half the center student’s face](/private/tmp/claude-501/manna-design/culinary-program-1280.jpg), and clips [several staff heads](/private/tmp/claude-501/manna-design/careers-1280.jpg). The phone frames show more of the scene.

Raise the focal point per image or use a wider source crop at desktop ratios. Verify both desktop heights with eyes and smiles intact and keep the existing phone crops.

### D11 · Medium · Restore the bulk wishlist and the giving video

[Donate](https://manna.elf.rolln.ai/donate/), all sizes. Expand What to Donate. The [bulk-items link](/private/tmp/claude-501/manna-design/wishlist-390.jpg) goes to the [general list](https://www.amazon.com/hz/wishlist/ls/3CTU08L8HQD31). In the [original](https://www.mannasoupkitchen.org/donate), this exact sentence links to the [business list](https://www.amazon.com/hz/wishlist/ls/2C2ED5Z2NSRFG/ref=hz_ls_biz_ex). Both lists still appear farther down. The original also has a [YouTube video](https://www.youtube.com/watch?v=jgk1edDZi-4) missing from the [preview](/private/tmp/claude-501/manna-design/donate-390-full.jpg).

Bind the bulk link to the business list and test both links in context. Add a plain video link using Manna’s “Colorado Gives / Marissa Hunt / 92.9” caption. Update the handoff’s missing-URL note.

### D12 · Medium · Resolve conflicting pavilion hours

[Community Kitchen](https://manna.elf.rolln.ai/community-kitchen/#take-out) and [Take-Out Meals](https://manna.elf.rolln.ai/take-out-meals/), all sizes. Expand [“Where can I eat my take-out meal?”](/private/tmp/claude-501/manna-design/pavilion-faq-390.jpg). It gives the pavilion the window’s 9am opening. The [meal timetable](/private/tmp/claude-501/manna-design/pavilion-hours-390.jpg) gives 8am. Both versions occur in Manna’s crawl.

Use the explicit [pavilion schedule](crawl/body/take-out-meals.md) in one shared place, link to it from the FAQ, and record the discrepancy for Manna. Keep the accurate dining guidance without repeating the disputed comparison.

### D13 · Medium · Keep guest-chef instructions with their heading

[Culinary Program](https://manna.elf.rolln.ai/culinary-program/#history-title), 768, 390, and 320. In the [phone screenshot](/private/tmp/claude-501/manna-design/culinary-chef-390.jpg), the dessert photo is followed by the guest-chef H3 and email, then the History H2. Heading navigation and document order put History first. A reader sees a subsection before its parent.

Remove the positive order on the history copy at the stacking breakpoint, or make the guest-chef invitation its own section. Check that the photo, H2, history, and H3 appear in reading order.

### D14 · Medium · Keep newly written headings and availability claims out of Manna’s voice

[Contact](https://manna.elf.rolln.ai/contact/#who-title), [Home](https://manna.elf.rolln.ai/), [Resource Center](https://manna.elf.rolln.ai/resource-center/), and [Donate](https://manna.elf.rolln.ai/donate/#financial-title), all widths. [“Who to contact”](/private/tmp/claude-501/manna-design/phone-390.jpg) and [“Follow Manna”](/private/tmp/claude-501/manna-design/follow-390.jpg) are new section headings. The [source](crawl/body/contact.md) has “Contact” and “Connect With Us.” [“Same hours as the Food Market”](/private/tmp/claude-501/manna-design/service-390.jpg) reverses the source wording. Six [“available” tags](/private/tmp/claude-501/manna-design/housing-link-390.jpg) turn service descriptions into apparent status reports, including Housing while Rapid Rehousing is full. “Credit card fees and the HCTC” is a composed disclosure label.

Reuse the published headings, list the actual hours, and let the assistance descriptions stand without a repeated availability verdict. Use existing fee wording for the summary or document it as navigation text. Keep functional UI distinct from program copy.

### D15 · Low · Respect reduced motion on controls

[All headers](https://manna.elf.rolln.ai/), all widths. With reduced motion enabled, [Menu still rotates and fades](/private/tmp/claude-501/manna-design/transition-390.jpg) over 200ms. Buttons retain a 150ms hover lift. The leaders correctly stop. See the [transition log](/private/tmp/claude-501/manna-design/follow.log).

Gate these transitions and the lift on no motion preference. Keep the instantaneous open and closed icons.

### D16 · Low · Wrap long contact addresses cleanly

[Legacy Circle](https://manna.elf.rolln.ai/legacy-giving/#next-title) at 320 and [Contact](https://manna.elf.rolln.ai/contact/#who-title) at 390. The [director address](/private/tmp/claude-501/manna-design/estate-320.jpg) runs into the right edge, obscuring the final letter. [Two contacts](/private/tmp/claude-501/manna-design/phone-390.jpg) leave “om” and “m” alone. Axe could not resolve the former background. Ink on orange passes at 8.13:1.

Add a preferred break near the @ sign and a fallback wrap for long addresses. Retest the local wrapping change with the full domain and focus outline visible inside the gutter.

### D17 · Low · Tighten the home description and complete the share alternative

[Home](https://manna.elf.rolln.ai/) and all shared cards, all sizes. The [home metadata](/private/tmp/claude-501/manna-design/home-390.json) uses 190 characters against the brief’s 120 to 160 target. The [1200×630 image](https://manna.elf.rolln.ai/og.jpg) gives cost, hours, address, and phone, while the shared alt describes the photo and welcome only. Inner-page descriptions cannot supply those details consistently.

Keep the meal, time, and address in the first sentence and shorten the service list. Include the written access details in both image alternatives. Keep the welcome and clear faces in the artwork.

### D18 · Low · Restore the visual connection between gifts and outcomes on narrow screens

[Home](https://manna.elf.rolln.ai/#give-title) and [Donate](https://manna.elf.rolln.ai/donate/#gifts-title), 768, 390, and 320. The [desktop gift rows](/private/tmp/claude-501/manna-design/gift-mid-1440.jpg) complete the menu idea. At 860px and below the [gift leaders disappear](/private/tmp/claude-501/manna-design/gift-stack-390.jpg), while service leaders remain. The amounts are still legible.

Try a short run of dots after each amount with the outcome below, retaining the full text width. Keep the stack if a readable connection cannot be made without adding height or implying a missing price.

## Verification and copy

Reviewed the [noindexed demo](https://manna.elf.rolln.ai/) signed out in Chromium with Playwright. Responses were cached locally after first use to limit traffic. Phone and tablet sizes are emulated. No payments, form submissions, calls, or emails were made. The original site comparison used [desktop](/private/tmp/claude-501/manna-design/before-desktop.jpg) and [phone](/private/tmp/claude-501/manna-design/before-mobile.jpg) captures plus the live Culinary, Donate, and Events pages.

The [drawer](/private/tmp/claude-501/manna-design/drawer-768.jpg) contains 19 inner routes and Home. [Thank You](https://manna.elf.rolln.ai/thank-you/) completes the 21 content pages. All 21 returned 200. Both [/404](https://manna.elf.rolln.ai/404) and an [unknown route](https://manna.elf.rolln.ai/manna-review-missing/) ended on the branded HTTP 404 with four recovery links. The test set included all 22 layouts at each size.

| Viewport | First screens | Full pages in [route order](/private/tmp/claude-501/manna-design/paths.json) |
| --- | --- | --- |
| 1440×900 | [Desktop](/private/tmp/claude-501/manna-design/sheet-1440.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-1440-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-1440-11.jpg) |
| 1280×720 | [Laptop](/private/tmp/claude-501/manna-design/sheet-1280.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-1280-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-1280-11.jpg) |
| 768×1024 | [Tablet](/private/tmp/claude-501/manna-design/sheet-768.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-768-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-768-11.jpg) |
| 390×844 | [Phone](/private/tmp/claude-501/manna-design/sheet-390.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-390-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-390-11.jpg) |
| 320×640 | [Small phone](/private/tmp/claude-501/manna-design/sheet-320.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-320-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-320-11.jpg) |

- **Accessibility.** Axe-core 4.14.1 reported zero violations in [110 default-state runs](/private/tmp/claude-501/manna-design/final.json), [44 expanded runs at 390 and 1440](/private/tmp/claude-501/manna-design/check.log), and the [open drawer at 320](/private/tmp/claude-501/manna-design/draweraxe.json). One incomplete contrast check is covered in D16. Sampled text pairs range from 6.40:1 for deep crimson on orange to 12.59:1 for cream on deep crimson. The manual focus exceptions are in D4. Skip moves past the header. Space opens [FAQs](/private/tmp/claude-501/manna-design/faq-390.jpg), [board bios](/private/tmp/claude-501/manna-design/board-390.jpg), and [staff bios](/private/tmp/claude-501/manna-design/staff-390.jpg). The preview has no local forms. Donate points to Manna’s campaign and Volunteer shows the pause with an email path for 2027.
- **Zoom and reflow.** [Actual Chromium tab zoom at 200%](/private/tmp/claude-501/manna-design/zoom.log) reduced 1280×720 to 640×360 CSS pixels. All 22 routes fit horizontally with disclosures closed and open. [Home at 200%](/private/tmp/claude-501/manna-design/home-zoom.jpg) needs vertical scrolling for the headline. D8 occurs at an intermediate width.
- **Motion.** First screens used normal motion. Full captures used reduced motion after scrolling and loading photos. The first [service leader](/private/tmp/claude-501/manna-design/motion-390-1.jpg) drew [six of 16 dots](/private/tmp/claude-501/manna-design/motion-390-2.jpg), then [all 16](/private/tmp/claude-501/manna-design/motion-390-3.jpg). Labels and values remained readable throughout. [Reduced motion](/private/tmp/claude-501/manna-design/reduced-390.jpg) shows complete leaders. Desktop gift clipping advanced from 100% through 61.1% to 0% on scroll. The [1440×1110 card window](/private/tmp/claude-501/manna-design/x-card-window.jpg) opens on the completed static hero line.
- **Search and sharing.** Each content page has a unique title and description, a matching canonical, one H1, and no skipped heading levels. OG and X titles, descriptions, images, and image alternatives agree. The custom [share image](/private/tmp/claude-501/manna-design/og.jpg) returned 200 at the declared dimensions. Every tested response for a page had both robots meta and header noindex and nofollow. All images decoded and carried alt text. Sponsor alternatives identify organizations. D9 and D10 concern context and crop.
- **Copy.** Compared rendered headings, rows, lists, body text, and expanded disclosures with all 21 [crawl bodies](crawl/body/) after normalizing punctuation and case. I checked [differences](/private/tmp/claude-501/manna-design/words.log) against the originals. The approved welcome is a shortened sentence from [Take-Out Meals](crawl/body/take-out-meals.md). The history, gift amounts, testimonials, and volunteer pause trace to Manna. I found no invented participant stories or new narrative claims beyond the status and wording issues above. The 404 explanation, the hidden Events empty state, footer demo disclosure, navigation labels, contact groupings, image descriptions, and several metadata summaries are authored text. For example, “No upcoming events are listed right now” is interface copy absent from the crawl. Keep such exceptions explicit.
- **Writing.** No em dashes or spaced en dashes surfaced in the reviewed site copy. No missing serial comma stood out in authored lists. Preserve Manna’s own exceptions, including “love, hope and compassion” in [Our Story](https://manna.elf.rolln.ai/our-story/) and the food list in [Community Kitchen](https://manna.elf.rolln.ai/community-kitchen/). The [suggested edits](suggested-edits.md) contradict one another about Board attributions. The rendered quotes use parentheses. Record that choice and the original punctuation for Manna.

## AI-slop audit

| Banned pattern | Result and evidence |
| --- | --- |
| Generic gradients or glowing blobs | Pass. Flat brand fields. The radial gradient draws individual dots only. |
| Frosted panels and default glass | Pass. Opaque bands replace the old glass. |
| Centered hero, icon trio, and CTA strip | Pass. Handoff, timetable, and real service sections. |
| Emoji or checkmark bullets | Pass. Lists and native disclosures. |
| Inter or system-only type | Pass. Baskervville and Nunito. |
| Sparkles, stars, and floating orbs | Pass. No decorative layer. |
| Stock marketing, invented copy, or dash-heavy prose | Local hit, D14. New headings and status labels. “Empower” in Culinary and the $1,000 line belongs to Manna. |
| Generic rounded cards, shadow grids, or starter chrome | Pass. Plain directories and a static sponsor grid serve lookup tasks. |
| Fake proof or abstract 3D art | Pass. Sourced figures and attributed quotes. |
| Unrelated animation | Pass for the menu. Control transitions are addressed in D15. |
| Tracked uppercase eyebrows | Pass. Sentence and title case. |
| Numbered circles or rings | Pass. Ordinary ordered steps in Legacy. |
| Equal text cards or recurring paired pills | Pass. Each main action has at most one solid treatment per block. |
| Quoted ledes | Pass. Quotations remain attributed within sections. |
| Wordy or unclear home | Pass for primary content. 323 words in main, 333 with desktop header, and 326 with phone header. The repeated 142-word footer brings all visible text to 475 and 468 respectively. The welcome and meal hours are clear immediately. |

Other required checks found consistent header clearance, visible titles for all five [garden history entries](https://manna.elf.rolln.ai/garden/#history-title), and no marquees, competing captions, crossfades, or accent marks that recolor text. Phone photos precede copy. The compressed event column, misleading image pairing, and mobile section order are covered above.

## Science-led check

| Rule | Assessment |
| --- | --- |
| 1. Lead with people | Met on [Home](https://manna.elf.rolln.ai/) and the share card. The smiling neighbor, server, and meal are visible together. Partial on inner pages. [Board](https://manna.elf.rolln.ai/board/) opens on an empty market, Resource Center on chairs, and both [Legacy](https://manna.elf.rolln.ai/legacy-giving/) and [Resilience](https://manna.elf.rolln.ai/resilience-housing-initiatives/) on campus aerials. Prefer relevant people where supported, with D9 taking priority. |
| 2. Concrete gift impact | Met. The $100 garden bed and $250 year of meals are Manna’s examples. |
| 3. Gift framing | Partial by brief. The required Donate label stays. Legacy uses gift language. |
| 4. Public sharing | Partial. Events invites sharing. [Thank You](https://manna.elf.rolln.ai/thank-you/) offers volunteering. No sourced post-gift share invitation. |
| 5. Precise figures | Met. The garden harvest keeps the year and “over 2,147 pounds.” |
| 6. Specific social proof | Met. [Supporters](https://manna.elf.rolln.ai/our-supporters/) names partners. The donor and anonymous Legacy quotes retain their attribution. |
| 7. Names | Not applicable to personalized confirmations. No personal data collected. |
| 8. Three related claims | Met. Welcome, when to come, and no cost address one need. |
| 9. Rounded controls and frames | Partial by concept. Rounded buttons and full-bleed photo edges. |
| 10. Handwritten thanks | Outside the preview. Functional type stays readable. |
| 11. Individual voice | Met in the first-person help offer. Organizational prose stays in Manna’s voice. |
| 12. Friction | Partial. 404 offers recovery and [Volunteer](https://manna.elf.rolln.ai/volunteer/) gives a contact during the pause. D5 covers calling. |
| 13. Statement headlines | Met on the lead. Questions are mainly sourced FAQs and section headings. |
| 14. Middle gift | Not applicable. No amount selector or recommendation on the preview. |
| 15. Eligibility and inclusion | Mostly met. [WAGEES](https://manna.elf.rolln.ai/wagees/) states referral limits, Housing marks Rapid Rehousing full, and Resource Center states proof requirements. See D9 and D14. |
| 16. Honest cost and renewal | Met for service pricing. Renewal choices belong to the external donor flow and were not tested. |
| 17. Words and pictures agree | Strong on Home and the card. Partial on Housing and cropped laptop headers, D9 and D10. |
| 18. State the gap | Met. “No one should have to face recovery alone” sits with the [weekly meeting](https://manna.elf.rolln.ai/events/#calendar-title). |

## Fixes

Fixed on December 25, 2026, by the build thread (Claude Opus 5.5) and a fix thread for page copy (Claude Opus 5.5), then rebuilt, checked, and redeployed. `pnpm check:browser` passes on all 22 routes at 1440, 1280, 768, 390, and 320 wide: no horizontal overflow, zero axe violations, the keyboard menu (including Shift+Tab from the first drawer link back to Menu), and date hiding.

| Finding | Status | What changed |
| --- | --- | --- |
| D1 (high) | Fixed | On short phones (640 px tall or less) the home photo drops to 2:1 and the band tightens, so the full address and the tappable phone sit on the first screen at 320×640. Take-Out Meals, Resource Center, the 404, and the retired-page notice now show the linked address and phone in the page head. The Food Market anchor states the market's hours. |
| D2 (high) | Fixed | All five culinary PDFs are re-hosted at their old `/s/` paths after a content check (public flyers; the only name is the Culinary Manager, whom Manna lists), linked beside their sections with Manna's headings, and added to `url-map.csv` as kept. The inquiry questionnaire stays an "Email the Culinary Manager" link (Squarespace forms can't move). |
| D3 (high) | Fixed | The Christmas Brunch is no longer listed: its delivery sign-up had no destination and its start time differed between Manna's pages. Next year's goes in through the CMS with its sign-up link. The date-hiding test now injects its own past event. |
| D4 (high) | Fixed | A two-tone focus ring on every element (dark line with a light halo on light grounds, the reverse on dark grounds), so it shows on cream, orange, deep crimson, and olive. The current-page underline is crimson. |
| D5 (medium) | Fixed | A menu row with a link is one anchor (label, dots, and word), with the label underlined at rest. Contact rows, VOMO rows, and the Housing Assistance row are whole-row links. Phone numbers in event text and on the 404 are `tel:` links. |
| D6 (medium) | Fixed | Past 2026 culinary sessions and the May garden registration block hide by date. The Culinary Manager email sits under the page title. "9 AM - 11 PM" stays verbatim and is in suggested edits. |
| D7 (medium) | Fixed | The Menu button now follows the phone Volunteer and Donate buttons in the DOM, so focus order runs from Menu straight into the drawer (checked by `check-browser`). |
| D8 (medium) | Fixed | The home events list stacks: title on its own line, dots and time below. No overrun at 1024, 1280, or 1440. |
| D9 (medium) | Fixed | Resource Center leads with the front-desk photo; Housing leads with the empty lounge and its "it takes a community" mural. |
| D10 (medium) | Fixed | New focal points on Culinary, Volunteer, and Careers keep faces whole at 1280×720 and 1440×900 (the seated volunteer's chin is slightly cropped at 1280). |
| D11 (medium) | Fixed | The bulk-items sentence links the business wishlist; the "Colorado Gives / Marissa Hunt / 92.9" video is a plain YouTube link. |
| D12 (medium) | Fixed | The pavilion FAQ links to the pavilion's hours on Take-Out Meals instead of restating them; the 8am vs 9am conflict is in suggested edits. |
| D13 (medium) | Fixed | Culinary's photo, History heading, and guest-chef subsection follow document order when stacked. |
| D14 (medium) | Fixed | Contact uses Manna's "Connect With Us"; the "available" tags are gone; the Resource Center row lists real hours; the HCTC disclosure uses Manna's own sentence and heading. |
| D15 (low) | Fixed | Button lift and Menu icon transitions are off under `prefers-reduced-motion: reduce`. |
| D16 (low) | Fixed | Emails break at the @ (`<wbr>`) with `overflow-wrap: anywhere` as a fallback; Legacy Circle no longer overflows at 320. |
| D17 (low) | Fixed | The home description is 150 characters and leads with the meal, time, and address. Both share-image alt texts now include the hours, cost, address, and phone shown on the card. |
| D18 (low) | Fixed | On narrow screens each gift keeps a run of dots after its amount, with the outcome below at full width. |

Deferred: none. The Christmas Brunch omission (D3) is a content decision for Manna, noted in `HANDOFF.md`.
