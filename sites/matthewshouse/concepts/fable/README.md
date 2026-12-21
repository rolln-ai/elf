# Shoulder to Shoulder

Day 21 homepage concept for The Matthews House. Key `fable`, by Claude Fable 5.2.

## The idea

The assigned headline ends "You don't have to figure it out alone," so the page shows who is standing with you. Ambassadors, six named staff, and volunteers appear in ranks: rows of photos set edge to edge with no gap, which step together as you scroll.

The photo set pushed me here. Almost every people photo is of staff, supporters, or volunteers, and none can be captioned as someone the org serves. A page about the people who answer the phone and show up can use those photos honestly. The org's own heading for them is "We're Here For You."

## Obvious moves I stayed off

No tree, no bus or route, no runway, no house outline, no path, no river, no countdown, no arch frames, no red banner, no reaching hands, no numbered steps, and no stat wall. The closest call is "walking alongside." A rank is different. It's a group standing still, facing you, made of real photos. Nothing here draws two lines or two figures on a road.

It also isn't Day 9 or Day 14's split frame. Those set two halves against each other. A rank is six photos doing one job.

## Type

**Besley** for display, self-hosted as a variable font, weights 500 to 800. The site sets its headings in Georgia, a sturdy screen serif with strong bracketed serifs. Besley is a revival of an 1845 Clarendon and pushes that same build further. Its letters have flat, heavy feet, which fits a page about people standing their ground beside you. At 98 px on yellow it looks like a poster for a neighborhood meeting, and that's the register I wanted for a crisis number. No earlier Elf Day has used it.

**Libre Franklin** for text, also self-hosted. The site uses Poppins, whose round geometric letters get wide and loose at 18 px. Franklin is narrower and plainer, so a phone number or an address reads faster on a small screen. Clarendon with a Franklin gothic is an old American pairing from job printing, which suits a community organization better than a tech sans.

Both fonts are open source under the SIL Open Font License. Self-hosting means a young person looking for a bed sends no request to Google.

Body text is 18 px on phones and 20 px on desktop at 1.55 line height. The smallest text on the page is 16 px, in the phone dock's label.

## Palette

All seven colors are the org's own. Each has one job.

| Token | Hex | Job |
| --- | --- | --- |
| `--hope` | `#FACA47` | The field people stand on: the first screen and the giving section. Also phone numbers on night. It matches the yellow of the Ambassador of Hope signs in the photos. |
| `--night` | `#152C3F` | The help channel: header, phone dock, help panel, and The Landing section. Also all text on light grounds. |
| `--paper` | `#F2EEDC` | The reading ground, and text on night. |
| `--slate` | `#324D62` | Quiet text on light grounds, and the footer ground. |
| `--give` | `#F25C05` | Donate, and nothing else. |
| `--ink` | `#121212` | Text on the Donate button. |
| `--leaf` | `#B4B500` | The logo green. Link underlines on night only. |

Wherever the page is deep navy, help is one tap away. Wherever a button is orange, it's Donate.

Text pairs used, with contrast:

| Text | Ground | Ratio | Where |
| --- | --- | --- | --- |
| night | hope | 9.29:1 | headline, giving section |
| slate | hope | 5.73:1 | first sentence of the headline |
| night | paper | 12.32:1 | body text |
| slate | paper | 7.60:1 | staff roles |
| paper | night | 12.32:1 | help panel, The Landing, dock |
| hope | night | 9.29:1 | phone numbers, the quote |
| night | hope | 9.29:1 | "Call 970-699-3886" button |
| white | night | 14.34:1 | "Refer or Sign Up" button |
| ink | give | 5.63:1 | Donate |
| white | slate | 8.85:1 | footer |

UI pairs: the Donate fill is 4.31:1 against the navy header. On the yellow field it would be about 2.2:1, so the button carries a 2 px night border there, 9.29:1. The outlined "Get help" control has a paper border on night, 12.32:1. Focus rings are night on light grounds and hope on dark ones. The leaf underline on night is 6.52:1.

The site's sage `#688773` isn't used. It fails under white text at 3.96:1 and under deep navy at 3.62:1, and I had no job for a fill that can't carry words.

## Layout and grid

One container, 1296 px wide at most, with twelve columns and a 24 px gutter. Side padding is 72 px at 1440 and 20 px at 390. Every section uses it.

- First screen: headline across all twelve columns, then the photo in columns 1 to 8 and the help panel in 9 to 12. The photo runs through the gutter so the two touch at column 9's line.
- We're Here For You: heading in 1 to 6, statement in 7 to 12, then six staff photos at two columns each.
- The Way We Help: four programs in a two by two block, each six columns.
- A safe place to land: words in 1 to 6, two rooms stacked in 7 to 12.
- Together We Are Stronger: heading in 1 to 7, statement in 8 to 12, a full-bleed rank, then giving in 1 to 6 and volunteering in 7 to 12.
- The story: photo in 1 to 6, words in 7 to 12.

Ranks are the one place with no gutter, on purpose. Their outer edges sit on the container.

Below 1000 px everything stacks, and ranks go to three across. Below 600 px they go to two across. I checked 1440, 1280, 1024, 768, and 390. None scrolls sideways, and `screens/shoot.mjs` prints the overflow for each shot.

## Top actions

Desktop header, sticky: The Landing's number as a `tel:` link, "Get help" as an outlined control, Volunteer as a text link, and Donate.

Phones and tablets get a fixed dock at the bottom with the same three: the number, "Get help," and Donate. The number is one tap away at every scroll position. The header there holds only the name and the Volunteer link.

**Donate is the one solid button** in the header and the dock. A donor should find it in a second, and orange appears nowhere else on the page. The crisis number isn't a button. It's the largest type in its panel, yellow, underlined, with a tap target over 48 px. A phone number that looks like a phone number is calmer than a red button, and someone can read it aloud to a friend.

"Get help" jumps to The Way We Help, where each program has its own number and "Refer or Sign Up" opens the referral form.

Each section below has one solid button of its own: "Refer or Sign Up," "Call 970-699-3886," then Donate.

## Motion

One motion, in CSS only. As a rank scrolls in, its photos start one step apart and close the gaps until they touch. It runs on the staff rank and the supporters rank. Photos move sideways by up to 70 px. Names, captions, and the phone number never move.

It uses `animation-timeline: view()`, set in its own rule after the `animation` shorthand, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Sections that hold a rank use `overflow-x: clip`. The motion finishes when a rank is about a third of the way up the screen, so people read it closed.

With reduced motion, or in a browser without scroll timelines, the ranks stand closed. That is the state in the two full-page screenshots.

The page has no JavaScript.

## Inner pages

- **Get help and The Landing.** Night ground throughout. The number sits at the top in the hero panel's style. "What you'll find" becomes a rank of rooms from the eleven interior photos: bunk room, dining, showers and laundry, the clothing closet, and the quiet room. "Call or walk in," "We'll listen and learn about your situation," and "We make a plan together" are three plain headings in a column, without numerals. The FAQ follows as text.
- **Youth & Young Adult Programs.** Paper ground. Connect Up and Experiential Education each open with a rank of their small program photos: band, climbing, fishing, clay, and movie night. Those photos are 500 px wide and hold up at rank size. The program number, 970-472-0609, sits in the dock.
- **Parent & Caregiver Programs.** The same pattern. Each Parent Café location is a heading with its language and place. SafeCare's state referral form is a text link. The dock number is 970-449-5191.
- **Housing.** A type-led page, because the site has no real housing photos, only stock. Three programs as large headings with their lists, and "Refer or Sign Up."
- **About Us and the story.** The full founding story at the story block's size, then the whole team as ranks of six, then the board as a list of names.
- **Our Work and the annual report.** The 2025 numbers go in sentences, one per paragraph at the statement size, each linked to the report. The S.M. and JJ stories run as text with no photo beside them.
- **Volunteer.** Yellow ground, a volunteers rank, the open positions link as the solid button, and the board application and internship contact as text links.
- **Ways to give and the tax credit.** Yellow ground. Gift levels as four sentences, without the ticket names. The tax credit gets its own page with "may qualify" wording, the tables as real HTML tables, and the form link.
- **Business Membership.** A rank from the business-member photos, then the tiers as a plain table.
- **Events.** A date-sorted text list that hides past events. When there are none, it says so and links the Parent Café page.
- **Blog.** A text index by date. Posts whose images are gone from the live site run without images.
- **Contact and locations.** The footer's Locations block at full size. Each place gets its photo, address, phone, and only the hours the site states without conflict.

## Photos used

All from `sites/matthewshouse/docs/photos/`, cropped and saved as WebP. The assets folder is about 1.1 MB.

| File in `assets/` | Source | Use |
| --- | --- | --- |
| `hero-1800.webp`, `hero-900.webp` | `ambassadors-group-four.jpg` | Lead photo, cropped to faces and the sign |
| `staff-*.webp`, six files | `staff-<name>.jpg` | Staff rank, cropped so the eye lines match |
| `rank-couple.webp`, `rank-young-pair.webp`, `rank-two-men.webp` | three `ambassadors-*.jpg` | Supporters rank |
| `rank-hardhats.webp` | `business-members-hardhats.jpg` | Supporters rank |
| `rank-thanksgiving.webp` | `thanksgiving-volunteers-serving.jpg` | Supporters rank |
| `rank-volunteers-steps.webp` | `noco-style-volunteers-steps.jpg` | Supporters rank |
| `landing-bunk-room.webp` | `landing-interior-038_square.jpg` | Beside the quote |
| `landing-front-door.webp` | `landing-exterior-front-door-square.jpg` | The Landing |
| `the-house.webp` | `the-house-front.jpg` | Story |
| `logo-tree-icon.png`, `logo-white.png` | `brand/` | Header mark, footer logo |

I chose `ambassadors-group-four.jpg` for the lead because it has four people standing close and one of them wears a Matthews House shirt. It carries the headline without a caption.

## Numbers, with sources

- "121 young people" in The Landing's first year: /about-us/.
- "A $50 gift could provide 10 meals at The Landing...": /end-of-the-year-2026/.
- "ages 15 to 20": /shelter/.
- "In 2005": /about-us/.
- Staff names and titles: /about-us/.

No stat strip, no counter, no campaign total, and no dated event.

## Word count

435 visible words: 15 in the header and 420 in the main content, counted in the browser at 1440. The footer's contact block isn't counted.

## Judgment calls

- **Named staff on the home page.** The crisis path should feel like a person picking up, so the page shows six people the site already names, with their titles from /about-us/. The page doesn't say these six answer The Landing's phone. Lauren Warner is named on the site but has no photo in the set, so she isn't shown.
- **The man in the lead photo** looks like one of the six staff pictured below. The lead photo names nobody, as the site does. The build should confirm with the org before saying more.
- **`ambassadors-two-children.jpg` is left out.** It shows two young people in front of The Landing's banner. In a section near a shelter number that could be misread, so I skipped it.
- **`rank-volunteers-steps.webp` includes children** sitting with volunteers on the steps of The House. The caption calls the whole rank "Ambassadors of Hope, business members, and volunteers." Swap it if the org prefers.
- **The headline is one h1 in two sizes.** The first sentence is small and the second is large. That is hierarchy between two whole sentences. No word inside either is styled.
- **The header lockup** is the org's tree mark beside its name set in Besley, because the official logo is unreadable at 36 px tall. The official logo is in the footer. A build should ask the org for a horizontal lockup.
- **The quote** stands beside the bunk room, with the site's own attribution and no face.
- **The house photo** is captioned in its alt text as "The House at The Matthews House," the site's own words. The page doesn't claim it is the 2006 house.
- **Hours.** The footer gives hours only where the site doesn't contradict itself. The Landing and The House get a phone number and "Please call for an updated shelter schedule."
- **Yellow, not navy, for the first screen.** The live site leads with navy and sage. Yellow is the org's campaign color and the color of the signs in five of its photos. On a phone the words still sit on solid color under the photo.
- **The other four lead photos** aren't used anywhere, so the five concepts stay distinct.

## Their words, and how I cut them

- Headline: brief option 4, cut from the home page intro. "You" is capitalized after the cut.
- "A $50 gift could provide..." is their "$50 Ticket To Ride: Your gift could provide..." with the ticket name dropped and "Your gift" changed to "A $50 gift." It's the one sentence I reworded. The build can restore theirs.
- "For young people ages 15 to 20" is cut from "The Landing is open *24 hours a day, 7 days a week for young people ages 15 to 20."
- The story stops at "system-involved youth." Their sentence continues.
- The quote's attribution keeps their dash.
- Section headings are theirs, in their own capitalization: "We're Here For You," "The Way We Help," "A safe place to land," "Together We Are Stronger," "Ways to give," "Volunteer With The Matthews House," and "The Story Behind The Matthews House." "Locations" is a plain label.

## Suggested edits for the org

None of these typos appear on this page. They are listed for the build.

- /contact/ gives The House's hours as "Monday – Wednesday | 12 am – 6 pm." /shelter/ says "Mondays and Wednesdays, 12–5pm." One is wrong, and "12 am" is midnight.
- /contact/ gives The Landing's drop-in hours as "Sunday – Saturday | 12 – 5pm" while /shelter/ says it is open 24 hours a day. Say which is which.
- The four crisis numbers sit in a dropdown with no tap-to-call links.
- /my-family/ is in the menu and returns 404.
- "The Matthew House" on /child-care-contribution-tax-credit/, "THM" in a board bio, "Is the shelter be open 24/7?" in the /shelter/ FAQ, and a stray "**" in the home page's "Our Impact is Transforming" list.
- The home page says "1,600 youth and young adults are reported homeless" and /about-us/ says "over 1,800."

## Checks run

- No horizontal scroll at 1440, 1280, 1024, 768, and 390.
- Every visible link is at least 48 px tall.
- No text under 16 px.
- One h1, then h2 and h3 in order. Every image has alt text.
- The rank animation's transform was sampled while scrolling. It runs from 70 px to 0 at 1440, and from 14 px to 0 at 390.
- Served from a sub-path with relative URLs only, with no failed requests.

Not run: axe, a screen reader pass, color-vision simulation, and a forced-colors pass beyond one rule that gives buttons a border.

## Files

- `index.html`, `styles.css`
- `fonts/`: three WOFF2 files
- `assets/`: nineteen images
- `concept.json`
- `screens/shoot.mjs` and four PNGs. Run it from the repo root: `timeout 180 node sites/matthewshouse/concepts/fable/screens/shoot.mjs`
