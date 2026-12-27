# Design review: Poudre Wilderness Volunteers (Day 27)

Reviewed on the live preview, https://pwv.elf.rolln.ai/, in Chromium on 2026-12-27, against the build of `ca672383`. Reviewer: Claude Opus 5.6, working independently of the builder. The build standard names Opus 5.5 or Fable 5.2 for this pass, so the coordinator should confirm this reviewer is acceptable. Screenshots are in the session scratchpad on the build machine, not in the repo. Nothing was requested from PWV's own servers, and no form was submitted.

## Verdict

**Not ready to send yet. Fix D1, D2, and D3, then the seven Medium findings, and it is a strong site.** None of them needs a redesign.

The frame works. The heading, the opening sentence, and the first action fit on the first screen of every inner page except the contact forms, where the first fields show and the Send button can sit below. Someone looking for a trail has the Trail Finder one tap away in the header, a prospective member has Join, and a donor has Donate. The 62 trail pages carry PWV's full text, which is the hardest part of this build, and they are nearly all right.

It does not read as AI-made. The large poster type, flat gold, forest, and cream, and the ruled rows come straight from the approved Crosscut concept. What reads as unfinished is one garbled trail page, two lead photos that cut people's heads, and an Events page made of the same board meeting 11 times.

## Outcomes

Added by the builder on December 27, 2026. Fixes are live on the preview unless a row says otherwise.

| Finding | Outcome |
|---|---|
| D1, D11 | Fixed in the trail data, with the corrections recorded in `scripts/trail-fixes.json`. |
| D2 | Fixed. Checked at 1024 and 1440. |
| D3 | Fixed. The notice shows on the trail page, in its row, and above the finder. |
| D4 | Fixed. The browser check now measures the open menu at five widths. |
| D5 | Fixed. |
| D6 | Fixed. |
| D7 | Fixed. Public events come first, and board dates are a short list. Public Workdays now leads to the newsletter. |
| D8 | Fixed. |
| D9 | Fixed. The copy check fails if the leftover text returns. |
| D10, D22 | Recorded in `docs/suggested-edits.md`. |
| D12 | Fixed. |
| D13 | Numbers hidden for four trails until PWV confirms them. |
| D14, D15, D16 | Fixed. |
| D17 | Fixed. The heading stays in view beside a long section. |
| D18 | Kept. The photo leads to the page about the same thing. |
| D19 | Fixed. |
| D20 | Spacing fixed. Clean stills used for six of seven labeled posters. |
| D21 | Fixed. |
| D23 | Alt text corrected. |
| D24 | Links added, and the sentences listed for PWV. |
| D25 | Closed. The link returns 200 after the merge. |
| Science-led gaps | Listed as ideas for PWV. No figure was invented. |

## Brand rationale

- **Type.** Big Shoulders Display at its heaviest weight for headings, and Source Sans 3 for reading. The heavy, condensed face suits trail signs and saw work, and it matches the approved concept.
- **Color.** Gold for pages about acting, forest for proof and closing sections, and cream for reading. The forest and gold sit with PWV's own round badge in the header.
- **Layout.** One grid: heading on the left, detail on the right, separated by rules. Inner pages open the same way, so nobody learns a page twice. The weakness is that a long right column leaves the left one empty (D17).
- **The one idea.** The crosscut saw, drawn from PWV's own saw photo. It appears on pages about saw work, not as decoration everywhere, and its stroke is the only scroll motion I found. With reduced motion it is shown still.
- **Photos.** PWV's own people and trails throughout. The home page leads with two smiling patrollers.
- **Swap test.** Put another trail group's name in the header and the type and palette would survive. The saw, the photos, the Trail Finder, and the 62 trail pages would not. That passes.
- **Style board.** I found no `style-board/` directory in this checkout, so I could not credit a borrowed idea to one. The handoff should name the idea or say none fit.

## Findings

High means a visitor is misled or the first screen is visibly broken. Medium means one section or one width needs work. Low is polish. Unsure items are marked.

### High

| # | Page and width | What's wrong and the evidence | Fix |
|---|---|---|---|
| D1 | [Joe Wright](https://pwv.elf.rolln.ai/trails/upper-poudre-canyon/joe-wright/), all widths | Hidden leftover text in PWV's PDF was mixed into the facts. Gain reads "129 / • 129 Camping / 0 and Fires – Prohibited within 200 feet of trailhead." The Trails Illustrated map reads "#112 Poudre Recommend River Cameron at least Pass 100 feet". The Mountain Jay map reads "Rawah • Dogs – Must be under voice control at all times," which contradicts the page's leash rule. The USGS and COTREX lines are scrambled, and a stray "More" section starts mid-sentence at "pellets or certified weed-free hay". The rendered PDF shows none of this. | In `src/content/trail-pages/JoeWright.json`, set Gain to "129 / 129 / 0"; Trails Illustrated to "#112 Poudre River Cameron Pass"; Mountain Jay to "Rawah"; USGS to "Comanche Peak/Pingree Park, Chambers Lake, Clark Peak"; and COTREX to "COTREX is a reliable, free app that is managed by the State of Colorado (trails.colorado.gov)". Delete the section with the blank heading. Add the same override to the fix map in `scripts/import-trail-pdfs.py` so a new import does not bring it back. |
| D2 | [Mounted Patrols](https://pwv.elf.rolln.ai/what-we-do/mounted-patrols/) and [Kids in Nature](https://pwv.elf.rolln.ai/what-we-do/kids-in-nature/), 768 to 1440 | The lead photo cuts the main rider off at the neck on Mounted Patrols. On Kids in Nature it slices the tops off the leader's and a child's heads. Both are the first thing seen. The 390 crops are fine. | In `src/pages/what-we-do/mounted-patrols.astro`, change `position="50% 30%"` to `position="50% 0%"`. In `src/pages/what-we-do/kids-in-nature.astro`, change `position="50% 55%"` to `position="50% 15%"`. I tried both values on the live page at 1440x900 and every head is whole. Check the other widths after the change. |
| D3 | [North Fork](https://pwv.elf.rolln.ai/trails/big-thompson-estes-park/north-fork/), [Big Thompson/Estes Park](https://pwv.elf.rolln.ai/trails/big-thompson-estes-park/), and [Trails](https://pwv.elf.rolln.ai/trails/), all widths | PWV puts a safety notice in the trail's own row: "Trail open but re-routed due to large animal carcass. Be cautious of predators." Here it appears only under "Current trail news", below all 62 rows of the Trail Finder. It is missing from the North Fork page, its area page, and its row. A hiker who opens the trail never sees it. (Unsure whether you would call this High or Medium. I chose High because it is a safety notice.) | Add a `notice` field with its date to North Fork in `src/content/trail-index.json`. Show it in `src/components/TrailTable.astro` and at the top of `src/pages/trails/[area]/[trail].astro`. Move "Current trail news" above the table in `src/pages/trails/index.astro`. |

### Medium

| # | Page and width | What's wrong and the evidence | Fix |
|---|---|---|---|
| D4 | [Any page, Menu open](https://pwv.elf.rolln.ai/), 320 | The panel is 335 px wide in a 320 px window. "Boards & Committees" and "Documents & Minutes" are clipped at the right. It fits from 344 px up. | In `src/styles/pwv.css`, use `repeat(2, minmax(0, 1fr))` for `.panel__groups` in the phone rule (near line 328), and one column inside the existing `max-width: 370px` rule. |
| D5 | [Videos](https://pwv.elf.rolln.ai/about-us/videos/), 1440 and 390 | Pressing play swaps the link for the video, and the title jumps from body size to very large display type jammed against the player. The heading leaves the element that styled it. Playback and focus both work. | In `public/js/site.js`, put the video and heading in a `<div class="video">` before replacing the link, so the existing `.video h2, .video h3` rule still applies. Check the gap above the title. |
| D6 | [History](https://pwv.elf.rolln.ai/about-us/organization/history/), all widths | The page opens "Here, in Chuck Bell's own words, is the story of how we started." The next paragraph, "No organization magically springs, full-blown, into the world," speaks about Chuck Bell in the third person. On PWV's page that paragraph comes before the line, so the rebuild credits it to the wrong writer. | In the history page source, put PWV's introduction first, then the "own words" line, then the account from "I started volunteering". Keep "The Continuing History" outside the first-person account. |
| D7 | [Events](https://pwv.elf.rolln.ai/events/), all widths, worst at 1440 | Eleven near-identical board meetings run for about 1,700 px beside an empty left column. Home and Public Workdays send people here for workdays, but the page never says that none are listed. | In `src/pages/events.astro`, split `events` into board meetings and everything else. List public events first and show the existing "No public events are listed right now." when only board meetings remain. Put the meeting dates in one `details` list inside the board meetings section. On `src/pages/public-workdays.astro`, lead to the workday request or the newsletter while no workday is listed. |
| D8 | [Pawnee Buttes](https://pwv.elf.rolln.ai/trails/pawnee-buttes/), [Red Feather Lakes](https://pwv.elf.rolln.ai/trails/redfeather-lakes/), and the other area pages | PWV marks each trail as Wilderness, Travel Zone, National Park, stock parking, or winter, with notes. The data is in `src/content/trails.json` but the area pages do not show it. Every area page instead prints the same line, "For wilderness areas, camping is prohibited within 200 feet from any water or trail," even where no listed trail is in wilderness. | In `src/pages/trails/[area]/index.astro`, print each trail's designations in words, and show the wilderness, Travel Zone, and National Park notes only where a listed trail carries that mark. |
| D9 | [Free stock clinic](https://pwv.elf.rolln.ai/news-and-information/news/477-free-stock-clinic-on-march-14/) and [GoFundMe launch](https://pwv.elf.rolln.ai/news-and-information/news/508-poudre-wilderness-volunteers-launches-roosevelt-national-forest-trail-restoration-gofundme-campaign/), all widths | Both posts print "This email address is being protected from spambots. You need JavaScript enabled to view it." as body text. It is a leftover from the old site's email script. "CALL [personal contact removed]" beside it is a dead end. | Remove the leftover sentence and the bracketed placeholder in the two files in `src/content/news/`, and link to [Contact us](https://pwv.elf.rolln.ai/contact-us/) instead. |
| D10 | [About](https://pwv.elf.rolln.ai/about-us/), [Kids in Nature](https://pwv.elf.rolln.ai/what-we-do/kids-in-nature/), and others | PWV's wording was changed with no record. Examples: "over 250" became "over 300" on About; "Reading the Skys" became "Skies"; "Privilegded," "princlples," and "opportunties" were corrected; em dashes were replaced; and trail titles such as "Grey Rock" were adjusted. The corrections are sensible, but there is no `HANDOFF.md` or suggested edits list in the folder yet. | List each change with PWV's original, the new text, and the page. Ask PWV to confirm the "over 300" figure, because that is a fact rather than a typo. |

### Low

| # | Page and width | What's wrong and the evidence | Fix |
|---|---|---|---|
| D11 | Several trail pages, all widths | Smaller PDF defects. [Mt. McConnel](https://pwv.elf.rolln.ai/trails/lower-poudre-canyon/mt-mcconnel-and-kreutzer-nature/): mile 1.9 reads "end of Kreutzer Nature Mt. Trail McConnel (near bridge) trails". [Sandbar Lakes](https://pwv.elf.rolln.ai/trails/rawah-wilderness-trails/sandbar-lakes/): "Trail Trail #972-2 #972". [Stormy Peaks](https://pwv.elf.rolln.ai/trails/pingree-park/stormy-peaks/) and [Hewlett Gulch](https://pwv.elf.rolln.ai/trails/lower-poudre-canyon/hewlett-gulch/): a paragraph splits mid-sentence. [Zimmerman Lake](https://pwv.elf.rolln.ai/trails/upper-poudre-canyon/zimmerman-lake/): Seasonal starts with ". ". [Lady Moon](https://pwv.elf.rolln.ai/trails/redfeather-lakes/lady-moon-and-disappointment-falls/): "Stock riders - Easy No bikes Nov.1-Jun. 30 E-Bikes are always / prohibited." runs together. [Columbine](https://pwv.elf.rolln.ai/trails/redfeather-lakes/columbine-complex/): "Bicycles on trail Cattle may graze". [Lion Gulch](https://pwv.elf.rolln.ai/trails/big-thompson-estes-park/lion-gulch/): the Google Books address is broken by a space. [Frog Pond](https://pwv.elf.rolln.ai/trails/redfeather-lakes/frog-pond-and-east-dowdy-lake/) and [Corral Creek](https://pwv.elf.rolln.ai/trails/upper-poudre-canyon/corral-creek-and-upper-big-south/): hard line breaks mid-sentence. [Rawah North](https://pwv.elf.rolln.ai/trails/rawah-wilderness-trails/rawah-north/) and [Elkhorn Creek](https://pwv.elf.rolln.ai/trails/redfeather-lakes/elkhorn-creek/): stray "More" headings. | Correct these in the matching files in `src/content/trail-pages/` and add them to the importer's fix map. The Mt. McConnel line should read "end of Kreutzer Nature Trail (near bridge)". Where the fault is in PWV's PDF, list it as a suggested edit. |
| D12 | [Trails, filter Difficult](https://pwv.elf.rolln.ai/trails/), all widths | [Killpecker](https://pwv.elf.rolln.ai/trails/redfeather-lakes/killpecker/) is rated "Moderate/Difficult" and is left out of Difficult, because only the first rating is kept. | In `src/components/TrailTable.astro`, store every rating in `data-hiker`. In `public/js/site.js`, match any of them. |
| D13 | [Elkhorn Creek](https://pwv.elf.rolln.ai/trails/redfeather-lakes/elkhorn-creek/), [Joe Wright](https://pwv.elf.rolln.ai/trails/upper-poudre-canyon/joe-wright/), and [Shipman Park](https://pwv.elf.rolln.ai/trails/rawah-wilderness-trails/shipman-park/) | All three show "No. 57". PWV's own pages disagree: one list gives Joe Wright 59, Cameron Connection 60, and Shipman Park 58, while the area tables give 57, 58, and 57. (Unsure which PWV intends.) | Drop the number until PWV confirms it, and add it to the questions. |
| D14 | [Camp Lake](https://pwv.elf.rolln.ai/trails/rawah-wilderness-trails/camp-lake/) | PWV calls it "Camp Lake & Upper Camp Lake". A search for "Upper Camp" finds nothing. | Restore the full name in `src/content/trail-index.json`. |
| D15 | [Flowers](https://pwv.elf.rolln.ai/trails/pingree-park/flowers/) and trails that allow bikes | The summary says bicycles are prohibited and dogs must be on leash. PWV's regulations lower down allow bikes between the first two trailheads and voice control to the second. Bike summaries elsewhere say "Allowed" without the e-bike ban, and "Bicycles: July 1 through October 31" lacks a verb. | Add "with exceptions, see Regulations" where a rule varies by section, add "e-bikes prohibited" where PWV says so, and write "Allowed July 1 through October 31". |
| D16 | [Kids in Nature](https://pwv.elf.rolln.ai/what-we-do/kids-in-nature/) | The quotes sit under “So many flowers!” with nothing to say who is speaking. "And more!" was dropped from the benefits list. | Add a plain line saying these are words from Kids in Nature outings, if PWV's page supports it. Restore "And more!" |
| D17 | [Board and committees](https://pwv.elf.rolln.ai/about-us/board-committees/), [Sponsors](https://pwv.elf.rolln.ai/about-us/our-sponsors/), [Fact sheets](https://pwv.elf.rolln.ai/news-and-information/fact-sheets/), [Documents](https://pwv.elf.rolln.ai/about-us/documents-minutes/), and [History](https://pwv.elf.rolln.ai/about-us/organization/history/), 1024 and wider | A single heading sits above a long empty left column. | Make the left heading sticky inside its section, or set the long lists in two columns from 1024 px. |
| D18 | [Home](https://pwv.elf.rolln.ai/), [Donate](https://pwv.elf.rolln.ai/donate/), and [What we do](https://pwv.elf.rolln.ai/what-we-do/) | The footbridge photo is on Home and again as the lead on Donate. The pack horse and stream photos on What we do repeat as the leads of the pages they link to. | Use other photos from `docs/photos/` on Donate and in the What we do rows. |
| D19 | [Trails with no match](https://pwv.elf.rolln.ai/trails/), 1024 and wider | "No trails match. Try fewer filters." is clear, but an empty table header stays above it. | Hide the table when no row matches, in the filter function in `public/js/site.js`. |
| D20 | [Restoration 2018](https://pwv.elf.rolln.ai/news-and-information/news/418-restoration-2018/), [Committee reports](https://pwv.elf.rolln.ai/news-and-information/news/406-pwv-select-committee-reports-2017/), and [Media recognition](https://pwv.elf.rolln.ai/news-and-information/news/543-pwv-media-recognition/) | Small pictures sit flush against the text, and one splits a sentence. Some [video posters](https://pwv.elf.rolln.ai/about-us/videos/) carry baked-in labels or old play icons. (Unsure about the posters. They are PWV's own and may be the only ones.) | Give images in `.prose` a block display with space above and below. Replace posters with a clean frame where one exists. |
| D21 | [Forest Service](https://pwv.elf.rolln.ai/us-forest-service-clrd/), 1440 | Two photos are enlarged past their size: 318 px shown at 442 px, and 413 px shown at 442 px. They look soft. | Cap each at its own width. |
| D22 | [Home](https://pwv.elf.rolln.ai/) and [Fact sheets](https://pwv.elf.rolln.ai/news-and-information/fact-sheets/) | The 2025 figures are correct and dated. A newer 2025-2026 set (22,872 hours, 1,078 patrols, and 5,673 trees) exists in PWV's latest post. | No change required. Ask PWV which year to lead with. |
| D23 | [Join](https://pwv.elf.rolln.ai/join/) | The photo's alt text says a patroller "talks with two hikers". `docs/photos.md` describes two uniformed patrollers with one hiker. (Unsure. One of them is wrong.) | Compare with the photo and correct whichever is wrong. |
| D24 | [Resources](https://pwv.elf.rolln.ai/news-and-information/resources/) and [Contact](https://pwv.elf.rolln.ai/contact-us/) | Two items on PWV's list are missing from Resources, though their posts exist: [the Photo/Video Team's videos](https://pwv.elf.rolln.ai/news-and-information/news/461-videos/) and the [Songscape video](https://pwv.elf.rolln.ai/news-and-information/news/435-restoration-2019/). The Resources opening line and "Choose what your message is about, and it goes to the right people." were written by the builder. | Add the two links in `src/content/topics.json`. List the two sentences as suggested edits. |
| D25 | [Footer, every page](https://pwv.elf.rolln.ai/) | The "open source on GitHub" link returned 404 without a sign-in: https://github.com/rolln-ai/elf/tree/main/sites/pwv. The repo itself is public and earlier sites resolve, so this should clear once the branch is merged to main. | Recheck signed out after the merge and before the handoff email. |

## Copy against PWV's own words

- **Trail pages.** All 62 JSON files were compared with text extracted from PWV's PDFs by script, and summaries were compared with regulations and the trail table. No text is missing. I read 14 closely: Rawah South, Columbine, Joe Wright, Elkhorn Creek, Killpecker, Rawah North, Pawnee Buttes, Montgomery Pass, Young Gulch, Zimmerman Lake, Hewlett Gulch, Mt. McConnel, Sandbar Lakes, and Stormy Peaks. They match apart from D1, D11, D13, and D15. Where a PDF and PWV's older area table disagree, the site follows the PDF consistently.
- **News.** The 72 posts with saved source text keep PWV's words. [Post 661](https://pwv.elf.rolln.ai/news-and-information/news/661-a-year-of-purpose-2025-2026/) is a picture with no saved body text, so I could not compare it.
- **Facts.** Board names, committees, donors, addresses, meeting dates, and the 2025 numbers match PWV's text.
- **Copy rules.** No em dashes outside PWV's posts. The only missing Oxford commas are inside PWV's own sentences. No uppercase eyebrow labels. One solid button per block.

## AI-slop audit

| Pattern | Found? | Note |
|---|---|---|
| Gradient or glass panels, glows | No | Flat color throughout. |
| Rounded cards in a grid of three | No | Ruled rows. |
| Eyebrow labels above headings | No | None on any built page. |
| Large stat counters | No | Numbers sit in sentences and rows, with their year. |
| Scrolling strips, fade-in on everything | No | One motion, the saw stroke. |
| Stock or generated photos | No | All appear to be PWV's or its partners'. |
| Generic slogans | Mostly no | Two builder-written sentences (D24). |
| Repeated template sections | Yes | Eleven identical event rows (D7), and the same wilderness line on every area page (D8). |
| Same photo reused as filler | Slightly | D18. |
| Machine leftovers in the text | Yes | D1, D9, and D11. This is the most visible sign of automation on the site. |

## Science-led check

| Practice | Result |
|---|---|
| Lead with real people and genuine smiles | Pass on Home. Fails on Mounted Patrols and Kids in Nature until D2 is fixed. |
| Show the concrete effect of one gift | Not met. I found no published figure from PWV for what one gift does, so none should be invented. Ask PWV for one. |
| "Gift" rather than "Donate" | Not applied. PWV says "Donate", and the site keeps it. Offer it as a suggested edit. |
| Say what share of support comes from the public | Not met. I found no figure in PWV's text. |
| Precise numbers | Pass, with years. |
| Honest, specific proof | Pass. "100% volunteer organization with no paid staff" sits at the top of [Donate](https://pwv.elf.rolln.ai/donate/). |
| Name people once, where it matters | Pass. |
| No more than three related claims together | Pass. |
| Rounded buttons and frames | Partly. Buttons are slightly rounded and photos are square. This follows the approved concept. |
| Handwritten thanks | Not present. Only worth adding if PWV supplies one. |
| First-person note offering help | The footer note offers it. |

## What I checked

- **Sizes.** 1440x900, 1366x768, 1280x720, 1024x768, 768x1024, 390x844, and 320x640. Core page types were captured at all seven. Trail and news pages were captured at 1440, 768, 390, and 320. That is 187 addresses and 904 captures.
- **Looked at by eye.** Home at every size. About 27 core pages in full at 1440, including Documents, History, Resources, message sent, and page not found. Trails and Join at 390, and Events at 320. Mounted Patrols and Kids in Nature at 1440, 1280, 1024, and 768. Trail pages: Joe Wright, Mt. McConnel, Columbine, Pawnee Buttes, and Lion Gulch at 1440; Joe Wright, Columbine, Frog Pond, Greyrock, Blue Lake, and North Fork at 390; and the first screens of Lady Moon and Corral Creek. News posts: 12 at 1440 and 4 at 390.
- **Measured by script on every capture.** Sideways scroll, first-screen fit, image enlargement, and console errors. No page scrolls sideways with the menu closed. The only console error was the expected one on the missing page.
- **States.** Menu open at every size, with Escape and focus return. Trail Finder with no rows and with one row. A video playing at 1440 and 390. Open details on Sponsors and Documents. Keyboard focus on the first nine stops, where the ring is clear, and the skip link works.

## What I did not check

- Safari, Firefox, a physical phone, a screen reader, or 200 percent text size.
- Color contrast with a tool. axe was not available in this checkout, so I am relying on the concept's own figure of 6.00:1 or better.
- Form delivery. I submitted nothing.
- PWV's live site. It was off limits, so every comparison uses the saved crawl and PDFs, and a change since then would not show here.
- By eye, most inner pages at 1366, 1024, and 768, the remaining trail and news pages, the news index, the privacy page, and the bottom of the Trail Finder at 390. Those were captured and measured only.
- Links to other sites, apart from the footer's GitHub link.
