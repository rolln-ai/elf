# Westside CARES art direction: Glad you're here

- Thread: `Elf Day: westsidecares art direction`, Day 2, on Claude Fable 5.2. No Grok or Codex touched this.
- Written: Wednesday, Dec 2, 2026 (America/Denver).
- Live site studied: https://www.westsidecares.org/ (WordPress, Neve theme, WPBakery). 22 pages, 33 posts, 343 media items read through the REST API and the rendered pages.
- References: Firecrawl scan of Dec 2, 2026. 26 first screens and the pattern notes are in [design-references/](design-references/README.md).
- Style board: entry 01 is used once. A proposed entry 02 is in [style-board-entry.md](style-board-entry.md).
- Sketches: [1440](art-direction/sketch-home-1440.jpg), [820](art-direction/sketch-home-820.jpg), [390](art-direction/sketch-home-390.jpg). They are static proofs of the first two sections, drawn with Westside CARES' own photos and words. They are not the build.
- Scope: direction only. The builder implements it. "Glad you're here" is Westside CARES' own phrase, so it may appear on the page.

---

## 1. Who this is for

Westside CARES is a collaboration of 20+ interfaith communities on the west side of Colorado Springs. It began in 1984, when the county Poor Farm closed and the west side churches came together to help the people it put out. They ended that work with a Thanksgiving service and a pie social at Bethany Lutheran, and decided to keep going. Today it runs from a stucco building at 2808 West Colorado Ave., open four mornings a week, with six church pantries, a nurse's office, a clothing closet, a mail desk, and rent and utility help.

Four kinds of people come to the site.

| Who | What they need in the first ten seconds | Where the live site puts it |
| --- | --- | --- |
| A neighbor in a hard week, on a phone | Are you open, where are you, do I live in your area, which pantry is today | Inside a closed accordion repeated on every page |
| A donor | A reason and one button | A paragraph, then PayPal |
| A volunteer or a congregation | What you need from me right now | Under a stock photo of raised hands |
| A member faith community | To see itself named | A logo grid deep in About |

What I found on the live site:

- **The best thing they own is on the home page and nobody can see it.** Their flyer for Neighbor Photo Shoot Day, Monday, August 18, said "You are beautiful. We know it." The home page now carries 21 portraits of neighbors, shot against a cedar fence and a block wall, that appear to come from that day. They are consistent, warm and full of real smiles, dogs, a guitar, a top hat. The live site shows them as 150 px thumbnails in a carousel that advances by itself every ten seconds.
- **Interior pages open with a tinted header image.** There are fourteen in the media library, each washed in a green-to-crimson gradient. The History one is their own building. The others I opened are stock: a piggy bank, a handshake, a model in a hoodie. An organization with these portraits does not need a single one.
- **The hours are the product, and they are hidden.** "Westside CARES is open Monday-Thursday, 9:30am-12:30pm. We prefer in-person inquiries." That sentence decides whether someone eats today.
- **Their voice is good.** "Whatever brought you to this page, we are glad you're here." "Our beloved community." "Neighbors", never clients. Their CEO's line from October 2025: "I'm inviting YOU into a beloved community in which no one is unworthy or disposable." The site only needs to get out of its way.
- **The logo already holds both audiences.** It is a heart whose top edge is a green mountain. The mountain is the Westside, where you come for help. The heart is what you give.

Brand facts, measured from their files:

| Asset | Value |
| --- | --- |
| Heart crimson | `#8F0024`, in the logo and their buttons |
| Mountain green | `#148A67` falling to `#93AB6E` in the logo, `#098666` on the service-area map, `#008568` on their quote tiles |
| Pale green | `#E0E3AD` on the live site, `#C4C58E` on the map |
| Slate | `#203746`, the live site's photo band and the map's highway shields |
| Type | Open Sans on the site, a humanist sans in the logo, a slab on the quote tiles |
| Logo files | `2021/12/cropped-WSC-Logo2021RGB.png` and `cropped-WSC-Icon2021RGB.png`, 897×598. Ask for vectors. |

---

## 2. The direction

**The people of the Westside, and the hours you can find the door.**

Three parts, and nothing else.

1. **Neighbors first.** The Neighbor Photo Shoot portraits lead the site, uncropped and untinted, standing side by side along the fence they were shot against.
2. **The door is the interface.** Open or closed, until when, where, and which pantry today. The site computes this from their published hours and closures and says it in a sentence on every page.
3. **Two doors, taken from the logo.** Get Help is the mountain's green. Give Help is the heart's crimson. Those are their words and their colors. A visitor learns the code on the first screen and it never breaks.

Why this and not a trend. Westside CARES is a room on Colorado Avenue that people walk into on four mornings a week. A site for it should behave like a good front desk: look up, smile, say when you're open, point to the right door. The portraits are the smile. The hours band is the desk. The two doors are the pointing.

What I am leaving out on purpose: illustration, icons for services, heart shapes outside the logo, mountain clip art outside one band, counters, and any second metaphor. Day 1 taught us that five motifs with a good story each still add up to a theme park.

---

## 3. Brand rationale and the swap test

The swap test asks whether a choice could move to a SaaS site or another nonprofit without anyone noticing.

| Choice | Why it belongs to Westside CARES | Swap test |
| --- | --- | --- |
| **"We are glad you're here." as the home statement** | Their own refrain. It ends the opening paragraph of both the Get Help and the Give Help pages, so it speaks to both audiences at once. The mission line sits right under it. | Passes. It is their sentence, and the people in the photos are the ones saying it. |
| **The fence line: five portraits in one row** | The portraits share one cedar fence, so set edge to edge they read as neighbors standing along a single fence behind the building. | Passes. Nobody else has these 21 photographs. |
| **A live "open" status on every page** | Four mornings, three hours each, in person preferred. Their own copy warns people to arrive early. | Passes. It runs on their hours and their closures list. A site with no door has no use for it. |
| **The mountain band** | The logo's mountain, enlarged. Its ridge is the band's top edge and its green gradient is the fill. | Passes. Remove the logo and the band has no reason to exist. |
| **Green for Get Help, crimson for Give Help** | The logo's two parts, used for the two paths the logo already stands for. | Passes. On another site these are just Christmas colors, which is why section 5 has rules for them. |
| **Newsreader for the voice** | A reading face for an organization that reads. They publish a book list ("Learn with us") and a quarterly newsletter, and their CEO gave a poetry reading at the Neighbors gallery show. Their Neighbors exhibition poster and their quote tiles both already use a serif for the human voice. | Partly. A news serif could sit on a magazine. It stays because of what it sets here: their sentences at reading size, with no italic accent word and no poster scale. |
| **Public Sans for times, addresses and forms** | The typeface of U.S. public services, for an organization that walks neighbors through SNAP, Medicaid and LEAP paperwork at its front desk. | Fails on looks alone, and that is fine. Its job is that a tired person reads "9:30" and "2808" correctly on a cracked phone. Identity is carried by the serif. |
| **Stucco as the page color** | Their building is tan stucco with green trim. The page ground is that stucco, lightened. The cedar in the photos supplies the rest of the warmth. | Passes weakly. Warm off-white is common. It stays because pure white makes the portraits look clinical. |
| **Hours as a timetable, pantries by weekday** | Six pantries rotate through the week. "Which one is today" is the real question. | Passes. The data is theirs. |
| **Member faith communities as a still, alphabetical roll** | 27 named congregations, from Academy Christian Church to Wilson Community Church, with Temple Shalom and Benet Hill Monastery between. The list itself is the interfaith story. | Passes. |
| **The name on the building** (Service Area and Hours page) | Their own street photo of 2808 West Colorado Ave. with the address across its base. | Passes. See [style-board-entry.md](style-board-entry.md). |

---

## 4. Typography

Two families. Both are SIL OFL, both self-host, and neither is on the hub or WeeCycle, which use Fraunces, Bricolage Grotesque and Atkinson Hyperlegible Next.

| Role | Face | Weight | Size at 390 / 1440 | Leading, tracking | Used for |
| --- | --- | --- | --- | --- | --- |
| Statement | Newsreader | 500 | 40 px / 84 px. `clamp(2.5rem, 5.4vw + 1rem, 5.25rem)` | 1.02, −0.018em | Home H1 only |
| Title | Newsreader | 500 | 32 px / 56 px. `clamp(2rem, 3vw + 1rem, 3.5rem)` | 1.06, −0.015em | Page H1, section H2, the status headline |
| Heading | Newsreader | 500 | 24 px / 30 px | 1.15, −0.01em | Door titles, row names, pantry names, H3 |
| Voice | Newsreader | 400 | 20 px / 26 px | 1.35 | Ledes, the mission, Kristy's remarks |
| Body | Public Sans | 400 | 17 px / 18 px | 1.6 | Running text |
| Label | Public Sans | 600 | 15 px / 16 px | 1.3, sentence case | Nav, buttons, day names, captions, form labels |
| Figures | Public Sans | 600 | inherits | `font-variant-numeric: tabular-nums` | Times, dates, phone numbers, dollar amounts |

Rules:

- **Moderate sizes.** The statement tops out at 84 px on desktop and 40 px on a phone. Day 1's 151 px headline left no room for anything else. Here the portraits need the room.
- **Weight 500, not bold.** Newsreader's optical-size axis (6 to 72) tightens the letters at display size, so 500 looks firm at 84 px. Leave `font-optical-sizing: auto` on.
- **Italic means someone is speaking.** Newsreader italic sets quoted remarks and nothing else. No italic accent word inside a headline. That is the generated-page tell.
- **Lining figures in display.** Set `font-variant-numeric: lining-nums` on any Newsreader line that holds a time, so "12:30" stands at cap height.
- **Sentence case everywhere.** Their buttons shout GET HELP in capitals today. Write "Get Help". No tracked uppercase eyebrows above sections.
- **`text-wrap: balance`** on every Statement and Title, so "Open today until 12:30 pm" never strands "pm".
- **Measure.** Body copy at 62 to 70 characters. Voice at 30 to 36.

Loading:

- Self-host in `public/fonts/`. The CSP stays `font-src 'self'`.
- Subset to Latin plus the punctuation in their copy. Instance Newsreader to `wght` 400 to 600 and `opsz` 16 to 72. Instance Public Sans to `wght` 400 to 700.
- Preload Newsreader roman and Public Sans. Do not preload Newsreader italic. It appears below the first screen.
- `font-display: swap` with metric-matched fallbacks, Georgia for Newsreader and Arial for Public Sans, measured with fontaine or capsize. CLS stays 0.
- Share cards need static TTF instances for satori: Newsreader 500 at `opsz` 72 and Public Sans 600.

The specimen I chose from is [art-direction/type-candidates.jpg](art-direction/type-candidates.jpg). Besley, a Clarendon, was the runner-up. It matches the old storefronts of Old Colorado City, but at headline size it turns folksy, and this organization's word for itself is dignity.

---

## 5. Color

| Token | Hex | Job |
| --- | --- | --- |
| `--stucco` | `#F6F1E6` | Page ground |
| `--paper` | `#FFFDF8` | Raised panels: the two doors, the hours notice, forms |
| `--ink` | `#16241E` | Text. A green-black, so it sits with the logo |
| `--ink-2` | `#3F4F47` | Secondary text, captions |
| `--green` | `#0B6B52` | Get Help fills and green text |
| `--green-deep` | `#0D5C47` | Hover and pressed state for green |
| `--emerald` | `#098666` | The logo's green. Large shapes only: the mountain band, the map |
| `--sage` | `#93AB6E` | The far corner of the band gradient |
| `--meadow` | `#E0E3AD` | The "today" tint in timetables |
| `--crimson` | `#8F0024` | Give Help fills and crimson text |
| `--crimson-deep` | `#6E001C` | Hover and pressed state for crimson |
| `--line` | `rgba(22, 36, 30, 0.16)` | Hairlines |

Contrast, computed:

| Pair | Ratio | Use |
| --- | --- | --- |
| Ink on stucco | 14.3:1 | Body text |
| Ink on paper | 15.8:1 | Text in panels |
| Ink-2 on stucco | 7.7:1 | Captions |
| White on green `#0B6B52` | 6.5:1 | Green buttons |
| Green `#0B6B52` on stucco | 5.8:1 | Green titles, the open chip |
| White on crimson | 9.6:1 | Crimson buttons |
| Crimson on stucco | 8.5:1 | Crimson titles |
| Ink on meadow | 12.1:1 | Today's row |
| White on emerald `#098666` | 4.55:1 | Large type only, 24 px and up |
| Emerald `#098666` on stucco | 4.0:1 | Never for text |
| White on sage | 2.5:1 | Never. No text over the sage corner |

Rules:

- **Green always means help is here. Crimson always means give.** Green fills only Get Help actions, the open status and today's column. Crimson fills only giving actions. Every other action is ink, as an outline button or an underlined link.
- **Keep it from reading as Christmas.** Stucco, ink and photographs cover at least four fifths of every screen. Green and crimson never touch, never share a panel, and never appear as stripes or as red type on green. Outside the mountain band, the two together stay under about a sixth of any viewport.
- **One colored room.** The mountain band on the home page is the only full-bleed color on the site. Interior pages are stucco from top to footer.
- **Retire** the theme's coral (`#FF675B`, `#FF4B3C`), the slate band behind the carousel, and the green-to-crimson wash. Slate survives only inside their map graphic.
- **Focus.** A 3 px ink outline with a 2 px offset on light grounds. A 3 px white outline inside the mountain band.
- **Status is never color alone.** "Open" and "Closed" are always written out.

### The grainy gradient, style board entry 01

Used once, as the mountain band. The recipe and the reasons are in [style-board-entry.md](style-board-entry.md). In short: four of their own greens, the logo's ridgeline as the top edge through a CSS mask on the same element so it is one surface, one diagonal light sweep, visible SVG grain, no blur, no glass, white type only over the emerald zone, and everything smaller on a solid paper notice.

Trace the ridge from their logo. The peaks in my sketch are a stand-in.

---

## 6. Layout

- **Grid.** 12 columns, 1360 px maximum, 28 px gutters, side margins `clamp(16px, 4vw, 56px)`.
- **Vertical rhythm.** Sections are separated by `clamp(64px, 9vw, 128px)` of stucco, not by bands or rules.
- **Below the header.** At least 28 px on phones and 56 px on desktop between the header's bottom edge and the first heading, on every page.
- **Panels are rare.** Only the two doors, the hours notice and forms sit on paper with an 18 px radius and a hairline. Everything else is rows on hairlines. No shadows.
- **Radii.** Photos 14 px. Panels 18 px. Buttons 12 px. The open chip is the one pill.
- **Buttons.** 48 px tall, Public Sans 600, flat fill, an arrow that is part of the label. Hover darkens one step. No lift, no shadow, no gradient.
- **One filled button of each color per screen**, apart from the header.

### Header

Logo at left, 68 px tall on desktop so the wordmark inside the heart stays readable, 50 px on phones. Nav in Public Sans 600: Get Help, Give Help, About, Events, Shop WSC Gear. At right, the open chip and a crimson "Make a gift" button.

- **The open chip** is an outlined green pill with a dot. It reads "Open until 12:30 pm", "Opens at 9:30 am", or "Closed today", and links to Service Area and Hours. Under 700 px it shortens to "Open now" or "Closed now" and never wraps.
- **Shop WSC Gear** stays in the nav and links to their Bonfire store. Day 1 lost the shop link until late. Do not repeat that.
- **Closure alert.** Their copy promises closure alerts "in the top green banner". Build that banner as a CMS field: one sentence, green ground, white text, above the header, dismissible, hidden when empty.
- **Phones.** Logo, chip and "Make a gift" stay in the bar. The nav opens from a labelled Menu button. After the hero doors scroll away, a two-button bar docks at the bottom: the doors in miniature, paper buttons with "Get Help" in green and "Give Help" in crimson type, no fills. (Revised Dec 2, 2026, after design review B1: two equal filled buttons in green and crimson side by side broke the §13 rule against red and green as equal blocks.)

### Footer

Stucco, a top hairline, plain columns. The address, phone and service hours in Body. Their social links as words. "Need Help?" and "Keep in Touch!" keep their headings and links. Empty Stocking Fund, IndyGives and Colorado Gives Day keep their linked logos in a still row. The shop graphic links to Bonfire. The demo note sits last.

---

## 7. Page architecture

Every existing path stays. The builder's `url-map.csv` decides redirects. This section decides what each page is for.

### Home, six sections

1. **Statement, two doors, the fence line.**
   - H1: "We are glad you're here." Lede: "Providing care and compassion to our neighbors in need."
   - **Get Help** door, green title. Sentence: "Westside CARES is open Monday-Thursday, 9:30am-12:30pm. We prefer in-person inquiries." Button: "Services and hours", to `/get-help/`.
   - **Give Help** door, crimson title. Sentence: "Whether you have time, talent, or treasure to offer our beloved community, we are glad you're here." Button: "Ways to give", to `/give-help/`.
   - Five portraits in one row across the full grid. One caption line under the row.
   - At 1440×900 the H1, both doors and all five faces fit in the first screen. At 390×844 the H1, both doors and the first face fit.
2. **The mountain band: hours and place.** The live status as a Title in white. One line with the address and "We prefer in-person inquiries." The morning rail. A paper notice with the week, the address, the phone number, Directions and Closures.
3. **Get Help.** Their sentence: "Westside CARES is currently able to offer support in the following categories". Then six rows on hairlines, each a full-width link: Food. Clothing, Hygiene, Mail & More. Health. Rent & Utilities. Seasonal Programs. Referrals. Each row is the name in Heading and the first sentence of its page in Body. The Food row adds today's pantry when there is one. Beside the rows on desktop, and under them on phones: "Service Area", the four boundary lines, and their map.
4. **Neighbors.** Heading "Neighbors". Mission, vision and values in Voice, three sentences, theirs. Kristy Milligan's remark in Newsreader italic with its attribution, "Remarks by Kristy Milligan, October 23, 2025". A second fence line with more portraits, moved by the visitor's own scroll or drag. A link to About.
5. **Give Help.** Three rows: Volunteer, Donate, In-Kind Needs, each with their sentence. One crimson "Make a gift" button. Their fact, in their words: "more than $1 million each year in in-kind support". Colorado Gives Day is December 8, so the Colorado Gives link sits here as a plain row while the campaign runs, switched on in the CMS.
6. **The community behind it.** "Member Faith Communities" as an alphabetical roll in two or three columns. One sentence of history with a link. The next event by date, or nothing when none is upcoming. "Subscribe to Our Email List", linking to their Mailchimp page.

Target phone height: 7,500 px or less.

### Page types

| Type | Pages | Opens with | Primary action |
| --- | --- | --- | --- |
| Path hub | `/get-help/`, `/give-help/` | H1, their welcome sentence in Voice, the live status line | The six service rows, or the six giving rows |
| Service | `/get-help/food/`, `/rent-utilities/`, `/health/`, `/clothing-hygiene-mail/`, `/seasonal/` | H1, lede, then a "Before you come" strip: status, address, the service-area sentence | Call, Visit during service hours, Referrals. Theirs, in that order where they give them |
| Directory | `/get-help/referrals/` | H1, their note that this is the most frequently updated page | 211 first, then their categories as native `details` |
| Visit | `/about/service-area-hours/` | The building photo with the address across its base | Directions |
| Giving | `/donate/`, `/donate/financial/`, `/donate/in-kind/` | H1, lede | "Make a gift", crimson, to their PayPal link. Colorado Gives second |
| Volunteer | `/volunteer/`, `/volunteer/inquiry/` | H1, then the plain fact that there are no immediate openings | Volunteer Inquiry form, call Deb |
| Story | `/about/`, `/about/history/` | H1, mission in Voice | Get Help and Give Help as two text links |
| Roll | `/about/membership-leadership/`, `/about/annual-reports-990s/`, `/about/news-videos/` | H1, lede | The list itself |
| Events | `/about/events/`, `/about/events/saint-arnold/` | H1, the next dated event | Their ticket or details link |
| News post | 33 posts, 2013 to 2021 | Title, date | Back to Newsletters & Videos |
| 404 | | "We are glad you're here." and the two doors | The doors |

Notes per page:

- **Get Help hub.** The repeated accordion (Service Area, Service Hours, Closures, Westside CARES Flyer) becomes one visible block near the top, four headings with their text, open by default. The flyer stays a PDF link.
- **Food.** The pantry schedule is a timetable grouped by weekday, and every weekday group has its own H3. Today's group comes first with a "Today" label and the meadow tint. Each row holds the pantry's name, its time in Figures, their note such as "Market Style Shopping" or "Seniors (60+): 12:00 – 12:30pm", and Directions. Their pantry building photos sit at 72 px beside each name on desktop, so people recognise the church from the street. "SNAP Assistance" and "Weekly Hot Meal" follow, each under its own heading with its own action.
- **Rent & Utilities.** Their program pauses from the 1st to the 7th of each month. Show that as one status line computed from the date, in their terms: paused until the 8th, or open in person. Then their eligibility conditions as a plain list: lives in the service area, has a valid government-issued ID, has not received rental help from Westside CARES before. Their preference notes follow as a paragraph. Say who it is not for as plainly as who it is for.
- **Health.** Lead with the people. Carla, Loretta, Ruby and Vivian, the volunteer RNs, and the Fountain Valley Healthcare practitioners, each with their own headshot, first name and role as published. Then a small availability table by weekday.
- **Clothing, Hygiene, Mail & More.** Six headings, theirs, as rows. Two have a sentence. Leave the other four without one. Do not write filler.
- **Financial donations.** Six sections, each with its own heading and action: one-time or recurring gift, Homeless Contribution Tax Credit, IRA, will, vehicle, shopping. On desktop a short in-page list at left jumps between them. The tax credit section leads with their precise terms: a minimum of $250, a 25% credit.
- **In-kind.** The two needs lists as two columns of plain text. No tags, no icons, no checkmarks.
- **Volunteer.** Their honest sentence goes first, in sentence case: Westside CARES does not have immediate volunteer openings. Then "Our Greatest Need", "Group & Short Term Volunteer Opportunities", "Learn More or Host a Supply Drive", "Learn with us" with the six book links.
- **Membership & Leadership.** The 27 communities as index rows with their links. The board as a plain list. Staff as a grid of their own headshots with names and titles.
- **History.** Their three paragraphs, set in Body at a 66-character measure. The years they name (1899, 1984, 1993, 2013) pulled into the margin as Labels on desktop. No invented chapter titles.
- **Events.** Events past their date drop out of "upcoming" by themselves. The Feast of Saint Arnold sponsor list is a still index.

### Call-to-action map

| Path | Label | Color | Goes to |
| --- | --- | --- | --- |
| I need help | Get Help, Services and hours, Directions, Call 719.389.0759 | Green for Get Help. Ink outline for Directions and Call | `/get-help/`, the map link, `tel:` |
| I want to help | Give Help, Ways to give, Make a gift | Crimson | `/give-help/`, `/donate/financial/`, their PayPal link |
| Volunteer | Volunteer Inquiry | Ink outline | `/volunteer/inquiry/` |
| Drives and in-kind | Our In-Kind Needs, Shop our Amazon wish list | Ink outline | `/donate/in-kind/`, Amazon |
| Stay in touch | Subscribe to Our Email List | Text link | Mailchimp |

"Make a gift" is the primary giving label. It follows science-led rule 3, and it is their own phrase, from the heading "Make a One-time or Recurring Gift". Page titles and URLs keep "Donate".

---

## 8. Components that carry the idea

**The status sentence.** One function, used by the header chip, the Get Help door, the mountain band and every service page.

- Inputs: service hours (Monday to Thursday, 9:30am to 12:30pm), the closures list, an optional alert, and the clock in `America/Denver`.
- Outputs, as plain sentences: "Open today until 12:30 pm". "Opens today at 9:30 am". "Closed today. Open Monday at 9:30 am". "Closed Thursday, December 24: Christmas Day (observed)".
- The HTML ships the static sentence, "Open Monday-Thursday, 9:30am-12:30pm". Script replaces it after load. With script off, the static sentence stays and is still true.
- Reserve the width so nothing shifts. Hours and closures are CMS content.

**The morning rail.** A thin line from 9:30 to 12:30 with a marker at the current time. It appears only while they are open, and it tells a neighbor how much of the morning is left. Outside hours the rail is replaced by the next opening.

**The week.** Five cells, Monday to Friday. Today is filled green. Friday reads "Closed". On service pages the same strip shows that service's days.

**The fence line.** Five portraits, 5:7, with 10 px gaps. The second and fourth are slightly shorter so the tops step like pickets and the bottoms align. Under 700 px it becomes a scroll-snap row the visitor swipes, with one and a third portraits showing.

**Rows.** A row is a name in Heading, one sentence in Body and an arrow. The whole row is the link. Rows replace cards for services, giving options, events, newsletters and reports.

---

## 9. Motion

The idea is the morning. Things on this site move when the clock moves or when the visitor moves. Nothing loops and nothing drifts.

| Motion | Trigger | What happens | Reduced motion |
| --- | --- | --- | --- |
| The sign turns | Page load, once | The header chip and the status headline turn over on their horizontal axis, from the static hours to the live sentence, the way a shop-door sign flips. 400 ms. | The text swaps with no turn |
| The marker walks the rail | The clock, once a minute, only while open | The marker steps along the 9:30 to 12:30 line | Same position, no transition |
| The light sits where the clock is | Page load | The band's light sweep rests at the left third at 9:30 and reaches the right third at 12:30. Outside hours it rests at the right and dims. It is placed, never animated. | Fixed at centre |
| The pickets settle | Scroll, desktop only | As the fence line enters, the shorter portraits rise the last 16 px so the tops step into place. Transform only, no opacity change. | Already in place |
| Today comes first | Page load | The timetable puts today's rows on top. No animation. | Same |
| Arrows | Hover or focus | The arrow moves 4 px right | No movement |
| Buttons and rows | Hover or focus | Fill darkens one step. Row gets a meadow tint | Same, no transition |

Budget: CSS and about 2 KB of script for the status. No animation library. Animate `transform` only. Put scroll-linked motion inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. No fade-ups on sections, no parallax, no carousel that moves by itself, no page transitions.

The live site's hero uses a "content-moving-fade" parallax, and its carousel has `autoplay="yes"` with the controls hidden. Both go.

---

## 10. Photographs

**Use theirs. Use them straight.**

- **No treatment.** No tint, duotone, gradient wash, black-and-white conversion, mask or tilt. The portraits are in color, in even daylight, and already match each other. Their gallery poster printed one in black and white. The site keeps the color so the series stays one series.
- **No type on a face.** Captions go under photos. Headlines never overlap a portrait.
- **Uncropped.** Portraits are 1024×1434. Show them at 5:7. A crop may trim sky or pavement. It never cuts a head, a hand or a dog.
- **One caption per group.** The fence line has a single caption line. The sketch uses "Neighbors, photographed at Westside CARES' Neighbor Photo Shoot Day." I inferred that link from the flyer and the setting, so confirm it and the photographer credit with Westside CARES. Until they do, the caption is "Our neighbors".
- **No names, no needs.** They published these portraits without names. Alt text describes what is visible, for example "A neighbor in a green cap sits with his black dog in front of a cedar fence." Never place a neighbor's portrait beside a specific service as if that person used it. Portraits live in the home hero, the Neighbors section and About. Service pages use staff, volunteers, pantry buildings and the map.
- **Retire every tinted header.** All fourteen `Website-Header*.jpg` files. The building in the History header returns untinted on the Visit page. Zero stock photos in the build.
- **Formats.** AVIF with WebP fallback through the framework's image pipeline. The first portrait is the LCP candidate on phones: `fetchpriority="high"`, eager, about 600 px wide, under 60 KB. The other four in the first row load eagerly on desktop and lazily on phones.

Photo map. Paths are under `https://www.westsidecares.org/wp-content/uploads/`.

| Use | File | Note |
| --- | --- | --- |
| Hero fence line, left to right | `2026/10/22A.jpg`, `12.jpg`, `9B.jpg`, `21C.jpg`, `8.jpg` | A man and his dog, two women, three more warm smiles. All on the cedar fence |
| Second fence line | `2026/10/20.jpg`, `10.jpg`, `4.jpg`, `6.jpg`, `17.jpg`, `14.jpg`, `15B.jpg`, `5.jpg`, `11.jpg` | The family with three dogs, the guitar, the top hat |
| Share card | `2026/10/22A.jpg` | With the statement and the logo on stucco. No gradient |
| Use with care | `2026/10/13.jpg` | A novelty hand making a rude gesture is mounted on the handlebars. Crop above the handlebars or leave it in the gallery only |
| Ask Westside CARES | `2026/10/19.jpg` | The shirt names a gang. They published it and it is their call. Keep it out of the hero and the share card until they say |
| Visit page | `2025/03/WSC-FrontBldg-Mar2025-scaled.jpg` | 2560×2511. The address goes across the street at the bottom of the frame. Two people are small in the frame. Keep the type off them |
| About, Give Help | `2023/05/WSC-Front-TeamMay2023-scaled.jpg`, `2025/04/WSC-TeamPic-4.1.25-WebsiteHome-2.png` | Staff under the sign. The PNG is 4.2 MB and must be re-encoded |
| Health | `2025/12/Nurses-WSC-*.jpg`, `2026/04/Nurses-WSC-Lori.jpg`, `2024/06/WSC-NurseTeam-2024.jpg` | 1250 px headshots, already circular. Show them as they are |
| Food | `2022/03/SacredHeart.jpg`, `2022/04/ChurchInWildwood.jpg`, `2022/04/WestsideCommunityCenter-Pantry.jpg`, `2025/11/StAndrewsCommunityPantry.png` | 500 px building photos. Use at 72 to 96 px |
| Events | `2025/03/group-FOSA-sized-scaled.jpg` | The Feast of Saint Arnold check presentation |
| Leadership | `2025/12/Kristy-CathyORobbinsAward-scaled.jpg` | With its published caption |
| Text, not image | `2025/10/KristyQuote4.jpg` and `KristyQuoteSet.jpg` | These are pictures of words. Set the words as type and cite them |

---

## 11. Responsive notes

**Phones, 390 wide.**

- The first screen holds the header, the H1 at 40 px on two lines, the lede, both doors and the first portrait's face. Nothing else.
- Under 1100 px the doors stack and shrink to rows 64 to 72 px tall: the title, a short line and an arrow, with the whole row as the link. The Get Help row shows the live status. The Give Help row shows "Time, talent, or treasure".
- The fence line is a swipe row. No dots, no arrows over faces, no auto-advance.
- In the mountain band the status, the line, the rail and the notice stack in that order. The week's five cells stay on one line.
- Timetables become stacked rows: day, pantry, time, Directions. No sideways scrolling tables.
- Tap targets are 44 px or taller. Phone numbers are `tel:` links.
- Check at 320 wide and at 200% text. The chip must not wrap and the nav must stay reachable.

**Tablets, 700 to 1099.**

- The doors are still stacked rows, now with their full sentences on one line.
- The fence line is five across again.
- The band is a single column with the notice under the status.
- Service rows and the service-area block stack.

**Desktop, 1100 and up.**

- The statement and lede take columns 1 to 6. The two doors sit side by side in columns 7 to 12, aligned to the lede's baseline, so both columns end on one line.
- The fence line spans all 12 columns directly below.
- In the band the status takes columns 1 to 6 and the notice 8 to 12.
- Interior pages keep text in columns 1 to 8 with a quiet column at right for the status strip or margin years.

**Standing rules from Day 1, applied here.**

- The hero breathes on phones. See the 390 sketch.
- Path cards stack below 1100 px.
- Generous space under the header on every page.
- Every step or section in any process has its own visible heading: each weekday in the pantry timetable, each giving method, each volunteer section, each staff group.
- Captions never overlap. The fence line has one caption line, outside the photos.
- No drifting rows. The member roll, the sponsors and the campaign logos stand still.
- Accents never recolor type. The only colored type is the two door titles, and that color is the code.

---

## 12. Science-led check, as designed

| Rule | Plan |
| --- | --- |
| 1. Real people, real smiles | The first screen is five neighbors. Health leads with named nurses. About leads with staff under the sign |
| 2. Concrete impact of one gift | Westside CARES has published no per-gift figure. Left unapplied. Ask them. The tax credit's $250 and 25% are theirs and lead that section |
| 3. "Gift", not "Donate" | "Make a gift" on every giving button, from their own heading |
| 5. Precise numbers | Only theirs: 20+ interfaith communities, six pantries, over 400 volunteers, more than $1 million in in-kind support, $45,000 from the 2024 Feast of Saint Arnold. No counters |
| 8. Three related claims | Their values: Welcoming, Honoring, Serving |
| 9. Rounded buttons and frames | 12 px buttons, 14 px photos |
| 11. "I", not "we" | Their copy already names people: "call Deb", "Call Kristy during service hours". Keep those |
| 12. Thank, don't apologise | Form errors and the closed state thank the visitor. Their inquiry page already says "please be patient with our small team" |
| 13. Statement headlines | Every heading is a statement. No questions outside the footer's own "Need Help?" |
| 15. Who it is and isn't for | The service area's four boundaries on every help page. Rent eligibility as a list. "No immediate volunteer openings" stated first |
| 16. $0, honest recurrence | Their pantries are "free of charge". Use their phrase. Recurring gifts are their PayPal's own choice, never pre-ticked by us |
| 17. Words match the picture | "We are glad you're here" over people who are smiling at you. No headline on a face |
| 7. Names | No neighbor is named. Staff and nurses are named as published |

---

## 13. AI-slop patterns to avoid on this build

1. Stock photos of any kind, and above all the tinted headers already on the site.
2. A gradient or color wash over a photograph.
3. Red and green side by side as equal blocks. That is a holiday card.
4. Six icon cards for the six services. Use rows of words.
5. Heart icons, hand-holding-heart icons, or any heart outside the logo.
6. Mountain line art, topographic lines or a Pikes Peak silhouette anywhere except the one band.
7. A second gradient, a glow, a blob, or the grain texture on any other surface.
8. Glass: `backdrop-filter`, translucent cards, anything laid over the mountain band but solid paper.
9. A centered hero over a dark photo with white capitals. That is the live site.
10. An auto-advancing portrait carousel, a logo marquee for the congregations, or a drifting sponsor strip.
11. Count-up statistics, an "impact" band of big numbers, or any number they did not publish.
12. A testimonial slider, or any quote not on their site with its source.
13. An italic serif accent word in a headline.
14. Tracked uppercase eyebrows above sections, and buttons in capitals.
15. Uniform rounded cards with soft shadows in a grid. Staff headshots are the only grid.
16. Fade-up on scroll, parallax, floating shapes, a cursor effect.
17. Emoji or checkmark bullets in the needs lists and eligibility lists.
18. New copy. No taglines, no section intros, no "Empower". Rearrange and trim their sentences. UI labels only.
19. A popup, a cookie banner or a newsletter modal. The demo sets no cookies.
20. A chat bubble, a fake search box, or a form that goes nowhere.
21. Pity. No photo chosen to look desperate, no neighbor paired with a need, no before-and-after of a person.
22. Dark mode. One light theme, tested hard.

---

## 14. Acceptance checks

The design review can pass or fail each of these.

- At 1440×900 the first screen contains the H1, both doors and five faces. At 390×844 it contains the H1, both doors and one face.
- The H1 computes to 44 px or less at 390 wide and 84 px or less at 1440.
- The doors are side by side at 1100 px and stacked at 1099 px.
- The gap between the header and the first heading is at least 28 px on phones and 56 px on desktop, on every page.
- Exactly one element uses the grain gradient. Zero elements use `backdrop-filter`. Zero `infinite` animations. Zero carousels that move without input.
- Zero stock images. No file named `Website-Header*` ships.
- No text node overlaps a portrait. One caption per photo group.
- Green fills appear only on help actions and status. Crimson fills only on giving actions.
- The status sentence is right for Tuesday 10:00, Tuesday 13:00, Friday 10:00, Sunday, and Thursday Dec 24, 2026, all in Denver time. With script off it shows the static hours.
- Every weekday group in the pantry timetable, every giving method and every volunteer section has its own heading.
- Every text pair meets 4.5:1. The band's white type is 24 px or larger and sits over emerald, not sage.
- Shop WSC Gear is in the header. The PayPal, Colorado Gives, Mailchimp, Amazon, Bonfire, Eventbrite and vehicle-donation links all work.
- Mobile Lighthouse is 90 or higher on `/`, `/get-help/`, `/get-help/food/` and `/donate/financial/`. LCP is 2.5 s or less and CLS is 0.
- Phone home height is 7,500 px or less.

---

## 15. Notes for the builder

Inventory I saw while studying the site. The builder's own crawl is the record.

- **Form.** One, WPForms `2294` on `/volunteer/inquiry/`: name, email, phone, best way to reach me, a seven-option interest checklist, and more below it.
- **Embeds.** A Google Maps iframe on Service Area and Hours. A YouTube embed (`JwDZoU5c4vc`) on Membership & Leadership, and videos on Newsletters & Videos.
- **Outside links.** PayPal donate, Colorado Gives, Give Pikes Peak (IndyGives), Empty Stocking Fund, Bonfire shop, Mailchimp signup, Amazon wish list, Vehicles for Charity, King Soopers community rewards, Eventbrite and feastofsaintarnold.com, Facebook photo albums, Google Maps directions for each pantry, LEAP, the D11 closures page, Benefits in Action, Fountain Valley Healthcare, six book links, 27 congregation sites.
- **PDFs.** The rack card flyer, the quarterly newsletters, annual reports 2020 to 2025, Forms 990, the IRA and vehicle FAQs, the "fun, easy ways to make a difference" sheet.
- **CMS must cover** service hours, the closures list, the alert banner, the pantry schedule, the referrals directory, events, newsletters, the in-kind needs lists, member faith communities, board and staff.

Questions for Westside CARES. None of these block the build.

- The Food page says Benefits in Action helps with Medicaid on Wednesday and Thursday. The Health page says Medicaid support is Monday and Tuesday and not Wednesday or Thursday. Which is current?
- Bear Creek Christian Church links to All Souls' site. First United Methodist, Temple Beit Torah and Temple Shalom all link to Wilson's site. Carry the names, and leave those four unlinked until they confirm the addresses.
- The Volunteer page has a typo, "food panties". Fix it in the rebuild and tell them.
- The footer says ©2025.
- The Events page still lists June 13, 2026 as upcoming. Date-based hiding fixes that.
- May the site name the photographer of the neighbor portraits?
- Is there a vector logo?
- Has any neighbor asked for a portrait to come down since October?
