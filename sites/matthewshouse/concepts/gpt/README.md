# Keep in Touch

When Jerri Schmitz met a young man in Old Town, she gave him $10 to put minutes on his phone so they could keep in touch. A yellow receiver draws attention to the number someone can call today, and a rotary phone beside Jerri’s words tells visitors why it’s there.

[Open the homepage](./index.html) · [Desktop](./screens/desktop-first.png) · [Full desktop](./screens/desktop-full.png) · [Phone](./screens/mobile-first.png) · [Full phone](./screens/mobile-full.png)

## First call

The staff photo introduces the people behind the number. On small screens the same photo comes in closer, with the headline on solid deep navy below it. The yellow dock keeps the youth shelter label, 24/7 voice line, and Get help link together while you scroll. The same phone link sits beside the headline on desktop. The schedule caveat appears in the introduction at both sizes. The shelter section follows immediately, with the address, call, text, and program links. Get help opens the existing referral form directly.

**Donate is the one solid button.** Its shape and heart make the Qgiv destination easy to recognize in the header and again at the gift example. Get help and the number have permanent underlines. Volunteer is a text link. The phone has more visual weight than any button. The rest of the page can use ordinary links without making every task compete.

## Type and color

Fraunces carries the weight and open forms of the original Georgia headings into a softer, slightly uneven display cut. Its ball terminals and curved shoulders echo the receiver and its coiled cord. The heavier serif holds up next to a full-width group portrait. Atkinson Hyperlegible Next keeps digits and similar letters distinct in phone numbers, addresses, and program names. Both Latin variable fonts and their OFL licenses come from the repo’s Fontsource packages. Body copy runs from 18 to 20 CSS pixels.

| Role token | Hex | Use |
| --- | --- | --- |
| `--navy` | #152C3F | Main ink, outlines, and reversed backgrounds |
| `--body` | #324D62 | Reading text on light surfaces |
| `--paper` | #FBF8F0 | Page ground and reversed type |
| `--cream` | #F2EEDC | Program directory ground and phone enamel |
| `--yellow` | #FACA47 | Calls to action and the founder’s phone story |

WCAG sRGB contrast ratios, including the reverse direction where used.

| Pair | Ratio | Examples |
| --- | ---: | --- |
| Navy and paper | 13.52:1 | Headings, navigation, links, button boundary, menu strokes, focus rings, hero, and footer |
| Navy and cream | 12.32:1 | Directory headings, disclosure symbols, links, footer divider, and focus rings |
| Navy and yellow | 9.29:1 | Donate text, border, heart, telephone link, dock, story, and focus rings |
| Body and paper | 8.34:1 | Shelter and giving paragraphs |
| Body and cream | 7.60:1 | Program descriptions |

The original olive tree stays in the logo. Yellow buttons have a navy border on paper. Links keep visible focus outlines, and icon-only controls have accessible names. The illustrations are decorative, and no information depends on them or on color.

## Layout and motion

Every section uses the same twelve-column, 90rem maximum grid. At 1440 pixels the outside lines sit at 80 and 1360. The hero uses eight columns for the headline and four for the phone. In the body, six columns of photo face five of copy with a column of space between. At 1024 the adjacent groups each take six columns. At 768 and 390 the body runs in one column, with outer lines at 43 and 725, and 24 and 366, respectively. Body paragraphs share a 63ch maximum. The picture above the headline bleeds to the viewport up to 1900 pixels.

The program directory uses native disclosures. On desktop one photo slot follows the open program. With all topics closed, the gym scene stays in place. On smaller screens photos move into the corresponding disclosure and several can stay open so the next heading stays under the reader’s finger. Without JavaScript the menu links are already visible and the native disclosures still work.

The receiver’s cord loosens as the introduction moves past. Further down, the finger wheel turns and winds back as the founder’s story comes into view. Both drawings are original inline SVG. The rotary phone is a visual reference to keeping in touch. The account does not identify a handset model. Only the two decorative SVG parts use CSS view timelines. Readers who prefer reduced motion and browsers without support get the complete static illustrations. No headline, photograph, or phone number is animated.

## How it extends

| Page | Treatment |
| --- | --- |
| Get help and The Landing | Start with voice, text, age range, and self-referral. Put the schedule caveat beside the voice line. Show the empty common room and bunk room, the address, and the map link. Keep the labeled call dock. |
| Youth & Young Adult Programs | Give Connect Up and Experiential Education their own age ranges, activities, and referral links. Keep small fishing, art, and band photos at their native scale. Include graduation support separately. |
| Parent & Caregiver Programs | Start with the caregiver line. Put language, location, childcare, and meals with each Parent Café. Preserve SafeCare’s separate state referral. |
| Housing | Separate immediate shelter from Rapid Rehousing, vouchers, and family housing navigation. Put the correct referral beside each. |
| About Us and the story | Use the full Old Town account with the turning dial here. Follow with named staff photos and functions. |
| Our Work and the annual report | Lead with the published mission and report year. Pair each outcome with its program and source in ordinary sentences. |
| Volunteer | Put the positions link beside a supporter photo. Keep internships, board applications, and the coordinator distinct. |
| Ways to give and the tax credit | Keep the local impact example beside Qgiv. Link planned giving, the credit explanation, and its form separately. Use “may qualify” pending confirmation. |
| Business Membership | Use the site-tour photograph, a readable benefits comparison, and the development contact. |
| Events | List upcoming events in date order, using text for language, place, and registration. Show an honest empty state when none are scheduled. |
| Blog | Use a simple story index and a single reading column. Separate direct quotations from any unrelated photographs. |
| Contact and locations | Group call, text, directions, and verified hours by location. Show the two Community Life Centers separately. |

## Photography

All sources are in the [local inventory](../../docs/photos.md). The photo files are WebP renditions. No one pictured is identified as a client.

| Original | Use |
| --- | --- |
| `team-2025-under-cottonwoods.jpg` | Desktop panorama and a tighter mobile crop at the right end of the same staff group |
| `landing-interior-018.jpg` | Unoccupied common room at The Landing |
| `summer-program-team-game.jpg` | Youth program and directory fallback |
| `parent-cafe-table.jpg` | Parent and caregiver disclosure |
| `the-house-old-town.jpg` | Housing disclosure, identified as The House day shelter and resource center |
| `ambassadors-couple.jpg` | Two supporters at The Landing, beside the giving example |
| `brand/logo-color.png` | Original name and tree together in the header |

## Copy sources and decisions

- The [homepage](../../docs/crawl/page--home.md) supplies the headline, program introduction, giving section heading, and youth and caregiver phone numbers. The [shelter page](../../docs/crawl/page--shelter.md) supplies the age range of 15 to 20, welcome, and schedule note. [Contact](../../docs/crawl/page--contact.md) supplies the 24/7 **voice** availability, separate text line, addresses, and office phone. Contact links use the [brief](../../docs/brief.md) destinations. No form or third-party script runs here.
- The [youth page](../../docs/crawl/page--youth-young-adult-programs.md) gives the 5 to 14 and 14 to 20 ranges and activities. The [caregiver](../../docs/crawl/page--parent-caregiver-programs.md) and [housing](../../docs/crawl/page--housing.md) entries condense those program pages.
- The [About Us account](../../docs/crawl/page--about-us.md) dates the conversation to 2005. [From Day One](../../docs/crawl/post--from-day-one.md) says 2004. I used 2005 as directed and retained the published $10 passage, including its bracketed clarification. Confirm the year before publication. The phone illustration keeps unrelated faces away from this story.
- The [end-of-year campaign](../../docs/crawl/page--end-of-the-year-2026.md) supplies the local gift sentence and the $50 example. I moved the amount into the sentence and retained “could,” 10 meals, 2 lessons, five passes, and the application fee alternative. The [2025 report](../../docs/crawl/page--annual-report-2025.md) is linked directly. No counter values were inferred.
- Suggested edits for staff review include reconciling The House’s “12 am” and Monday through Wednesday listing with the shelter page’s noon opening on Mondays and Wednesdays. Distinguish The Landing’s drop-in hours from overnight availability and 24/7 phone coverage. Change “Is the shelter be open 24/7?” to “Is the shelter open 24/7?” Confirm “over $250” versus “$250 or more” for the tax credit before quoting a threshold. The homepage omits those disputed details.

## Run and verify

Open [index.html](./index.html) directly or serve this folder at any static subpath. No build, credentials, or outside requests are needed to view it. The links to official services are live destinations. No forms were submitted or calls placed.

From the repository root with the pinned Node version and frozen dependencies installed, run:

```sh
eval "$(fnm env)" && fnm use
timeout 180 node sites/matthewshouse/concepts/gpt/screens/shoot.mjs
```

[The capture script](./screens/shoot.mjs) serves a local subpath, blocks outside requests, and checks overflow, edges, top controls, tap sizes, keyboard disclosure operation, and the phone target during scrolling. It samples both scroll animations, switches to reduced motion for the full pages, scrolls through the images, returns to the top, and saves indexed PNGs. The first views use 1440 × 900 at 1× and 390 × 844 at 2×. The mobile checks use Chromium viewport emulation. The extra checks include a 320 × 568 phone, an 844 × 390 landscape viewport, tablets, and desktops up to 1920 pixels wide.
