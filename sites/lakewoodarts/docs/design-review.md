# Design review

## Opus review, round 1

The independent Opus slop review (thread `mcp:launch:29c34cff…`) looked at commit `bbc6735` on the live demo and returned **NOT CLEAN**: 1 blocker, 6 major, and 8 minor findings. All 15 are fixed in deploy `dpl_8MvPr3MYYNbJBKTchDEaspBAEKiJ` on https://lakewoodarts.elf.rolln.ai.

| # | Severity | Finding | Fix | How to check |
| --- | --- | --- | --- | --- |
| 1 | Blocker | The first pull blanked the hero photo for 400 to 600 ms. The clip sat on a `<picture>` that had collapsed to 0px tall, so any clip hid everything | `.press__sheet > picture` is now pinned to the sheet (`position: absolute; inset: 0`), like every later print, so its clip has a real box. A new test films the sheet through two pulls and counts bare-paper pixels in each frame. The old deploy fails it (98% bare paper in pull 1). This deploy passes: at most 2.5% in pull 1 and 4.9% in pull 2, against 2.4% for the still print | [Home](https://lakewoodarts.elf.rolln.ai/): press "Pull a print". `interactions.json`: "photo visible in every frame of pull 1" and "pull 2" |
| 2 | Major | Show posters were generic CSS shapes unrelated to the show | The shapes are gone. `scripts/posters.mjs` cuts each poster from the show's own material, in two inks: the dot and vase tiles from the Handmade Gift Market flyer, Aaron Edward Bradley's boardwalk beside Gene Barber's heron for the Community Walls, and the poured paint on the Artist's Choice banner. Search and Find has no published image, so it is a type-only poster, with the title set large in Dela Gothic | [Home, "On the walls now"](https://lakewoodarts.elf.rolln.ai/#h-shows), [Shows](https://lakewoodarts.elf.rolln.ai/shows) |
| 3 | Major | The "What happens at 6501 West Colfax" stat strip (1988, 30+, $3, Free) was a KPI pattern, and "1988" hit its cell rule | The strip is cut. 1988 stays in the slug line and the About text. $3 stays with Friday Open Studio in the class list. Free now sits with the Spotlight Wall: a line under the home posters and a door on Shows | [Home](https://lakewoodarts.elf.rolln.ai/), [Shows, "The walls"](https://lakewoodarts.elf.rolln.ai/shows#h-walls) |
| 4 | Major | The artist grid was ragged, and Kat Perdue and Jennifer Bennett got initials tiles | The tile wrapper was an inline `<span>`, so its aspect ratio never applied. Every tile is now a fixed 4:5 block, with `object-fit: cover` and a crop set high for faces. The initials tiles are gone. Artists without a portrait show one of their own works from their LAC page, set by a new `cover` field | [Artists](https://lakewoodarts.elf.rolln.ai/artists): Kat Perdue and Jennifer Bennett |
| 5 | Major | Four em dashes on /calls-for-art, from LAC's text, with all-caps shouting | All four are rephrased with a colon or a period, and the caps are dropped ("Not recommended: Christmas-themed items. Think gift items."). The two other em dashes on the site, on the Paint and Sip event and the Masks page, are fixed the same way. The built site now has 0 em dashes. Each edit is listed in HANDOFF | [Calls for art](https://lakewoodarts.elf.rolln.ai/calls-for-art) |
| 6 | Major | At 390 the first screen repeated Donate and Volunteer and pushed the four paths about 1,000px down | Below 760px, the hero copies of Donate and Volunteer are hidden, and the header keeps both. The four paths sit 2x2 between the lede and the press. At 390 the paths start at 439px and the press photo at 676px | [Home at 390](https://lakewoodarts.elf.rolln.ai/) on a phone |
| 7 | Major | Class dates and times, prices, and captions were in 11.5 to 12px Space Mono caps | Dates and times use a `.when` style: Familjen Grotesk, 16px, bold. Prices use Familjen bold, 15 to 16px (class tags, shop cards, show fees, and the date tiles on Shows). Captions are Familjen at 15px. Mono stays only on the slug lines, the trim lines, the breadcrumb, the edition number, the "Original" button, and the footer labels | [Classes](https://lakewoodarts.elf.rolln.ai/classes), [Shop](https://lakewoodarts.elf.rolln.ai/store), [Shows](https://lakewoodarts.elf.rolln.ai/shows) |
| 8 | Minor | Membership looked like a SaaS pricing table | It is now a printed rate card. Each level is one ruled row, with the price in a fixed left column, the benefits as running text, and a join link. Student and Family and Groups link to the mailed form, because LAC sells those only by mail. The others link to LAC's Square checkout | [Membership](https://lakewoodarts.elf.rolln.ai/membership#h-tiers) |
| 9 | Minor | The out-of-register shadow on every heading read as a filter | It is kept only on the home h1 and the 404 h1 (`.h1--reg`). Every other heading, including the home quote, is flat deep teal | [About](https://lakewoodarts.elf.rolln.ai/about), [404](https://lakewoodarts.elf.rolln.ai/nope) |
| 10 | Minor | Every inner page opened the same way | Shows opens with the posters under a one-row title. Artists opens with the grid. Shop opens with the masks. Donate opens with LAC's line "A little from you makes a world of difference for us." on a teal block, beside the Make a donation button. Its photo moves down beside the mail details | [Shows](https://lakewoodarts.elf.rolln.ai/shows), [Artists](https://lakewoodarts.elf.rolln.ai/artists), [Shop](https://lakewoodarts.elf.rolln.ai/store), [Donate](https://lakewoodarts.elf.rolln.ai/donate) |
| 11 | Minor | Spaced hyphens in event titles | All 32 affected event titles now use a colon, plus a comma for a second break and "to" in a date range. Seven shop titles put the price group in parentheses | [Crafts and Cocoa: Family Friendly Crafting](https://lakewoodarts.elf.rolln.ai/event/crafts-and-cocoa-family-friendly-crafting) |
| 12 | Minor | The gift market's name and end date disagreed between pages | It is "Handmade Gift Market", through Friday, January 22, 2027, everywhere: the poster, the home strip, the Shows calendar, and the event page. January 23 stays on the event page as artist pick-up | [Event](https://lakewoodarts.elf.rolln.ai/event/holiday-market) |
| 13 | Minor | Event pages repeated the date and title in the imported text and left empty cream at 1440 | `stripEventRepeats()` drops imported headings that restate the title and short lines that are only a date or the place. Labelled lines such as "Pick-Up:" stay. With a flyer, the page is two equal columns: the flyer on the left, and the text and the Questions box on the right | [Event](https://lakewoodarts.elf.rolln.ai/event/holiday-market) at 1440 |
| 14 | Minor | The hero caption was vague, though LAC names the person | The caption, alt text, and share image text name Robyn Cochran-Ragland. LAC's About page shows `_NIK0154.JPG` in the block titled "Robyn Cochran-Ragland". HANDOFF asks LAC to confirm. The home quote's credit now uses the same spelling | [Home](https://lakewoodarts.elf.rolln.ai/) |
| 15 | Minor | At 960 the headline split as "artists, and". At 1440 at 1x, the press used 456px plates, and faces looked soft | From 761px to 1360px, the headline is two phrases that each break as a unit: "A home for / Lakewood's artists, / and anyone who wants / to make something." The font is a little smaller from 761px to 1180px. 1440 and 390 keep the breaks that passed before. The press asks for the 912px plates whenever the sheet is at least 380 device pixels wide, and the first print's `sizes` asks for 912w above 760px | `interactions.json`: "headline breaks at 960". Measured at 15 widths from 320 to 1440 |

### Checks after the fixes

- Copy check: 489 pages, 0 findings, and 0 em dashes in the built site.
- Redirects: 533 checked against https://lakewoodarts.elf.rolln.ai, including the 482 sitemap URLs. 487 answer 200, 46 take one 301, 0 return 404, there are 0 chains, and 533 of 533 carry noindex.
- axe-core 4.14.1: 0 violations on 24 pages at 390 and 1440 (48 runs).
- Interactions: 41 of 41.
- Lighthouse 12.8.2, mobile, on 7 pages: 100 for performance, accessibility, and best practices everywhere. SEO is 69 only from `is-crawlable`, because the demo is noindexed on purpose.
- After captures were retaken from the live demo at 1440, 960, and 390, first screen and full page, for home, shows, classes, an artist page, artists, membership, donate, and about.

## Brief checks

| Ask | Where it stands |
| --- | --- |
| Lead with a real LAC artist photo, short copy, and CTAs in the first view at 1440 and 390, with no face covered | At 1440 the press print of Robyn Cochran-Ragland starts at 212px, beside the lede and the paths. At 390 the paths come first, and the print starts at 676px. Ink shapes sit behind the frame, never across it |
| Plain headline | "A home for Lakewood's artists, and anyone who wants to make something." |
| Emphasis is a mark, not recoloring | One vermilion stroke under "make something." The words stay teal |
| Volunteer and Donate in the header at 390, not only in the menu, and in the hero | Both are in the header row at every width. On wider screens they repeat under the lede. At 390 the review asked to drop the repeat, so the header carries them |
| Real donate destination, unchanged | `https://square.link/u/3ncaRKSH` everywhere |
| Membership "from $25" only if LAC's page says so | It does: Student $25 |
| CTA cards on one grid, whole card clickable, visible arrow, hover and focus states | The four paths, the doors, and the closing actions are each a single link. Each lifts onto a flat offset, and the path and door arrows slide 4px |
| Every media row has an image or a brand tile | Event rows show a date tile in one of four inks. Shop items without photos show a price |
| Impact, with real figures only | No KPI band. LAC's figures sit where they mean something: 1988 in the slug and About, $3 with Open Studio, and Free with the Spotlight Wall |
| Headline breaks at 1440, 960, and 390, with no orphan "to" | Checked in `interactions.json` |
| Press: real button, keyboard, touch never traps scroll, reduced motion, photo always visible | All pass in `interactions.json`, including the frame-by-frame check |
| Duotones keep faces warm, with the color original on request | Vermilion and teal duotones, plus hover and the "Original" button |
| Clearly different from Days 1 to 5 | Paper and flat ink, a wide wood-type face, an operable hero, and posters in place of cards |

## Slop audit

| Pattern | Here |
| --- | --- |
| Purple-blue gradients, glassmorphism, glows, blobs, or sparkles | None. There are no gradients at all. The only soft texture is paper grain |
| Centered hero with three cards | No. The hero is a two-column sheet with four paths and the press |
| KPI or stat strip | Removed in round 1 |
| "Empower" or "Unlock" copy | None. Copy is LAC's own or plain description |
| Inter-only, or one weight doing everything | Dela Gothic One for display, Familjen Grotesk for text, and Space Mono only for sheet lines |
| Icon rows from Lucide or Heroicons, or emoji bullets | None. Emoji in LAC's calls page headings were removed |
| Initials avatars | None. Artists without a portrait show their own work |
| Radius on everything | No radius, except the round "Pull a print" sticker |
| Decorative arrows on every row | Arrows appear only on the path and door cards, where the brief asks for them |
| A filter on every heading | The out-of-register shadow is on two headlines only: home and 404 |
| Small colored kicker over a bold heading | None. Posters carry the venue in plain bold text, and inner pages carry a mono breadcrumb |
| Tone-on-tone cards | None. Cards are a flat ink or paper, with a teal trim rule |
| Pricing-table tiers | None. Membership is a ruled rate card |
| shadcn look | No component-kit shadows or rings. Raised things sit on a flat second-ink offset |
| Literal illustration of the concept | The press is real: four plates separated from LAC's photo, not a drawn press. Posters are printed from each show's own art |

## Science-led check

- **1. Real people, real smiles.** The hero and every section photo are LAC's own pictures of its artists, members, and visitors. There is no stock and no generated person.
- **3. "Gift" not "Donate".** Not applied. The brief and Haydn's standing rule ask for a "Donate" button. LAC also uses that word.
- **5. Precise numbers.** Only LAC's published figures are used, with no rounding added.
- **6. Specific social proof.** Robyn Cochran-Ragland's quote, word for word, with her name and role.
- **9. Round buttons and frames.** Deliberately not applied. A press sheet is square-cut, and the slop list and brief rule out radius on everything.
- **13. Statement headlines.** Every section head is a statement.
- **14. Recommend a mid-level gift.** Not applied. LAC publishes no gift ladder, and inventing one would break the "real figures only" rule.
- **15. Who it is for.** The headline says it: "Lakewood's artists, and anyone who wants to make something."
- **17. Words and picture agree.** Each section photo matches its section: the class photo sits by classes, Barb by Open Studio, and the gallery entrance by Visit. Each poster is printed from its own show.

## Earlier self-review fixes (first build)

- **Poster type over ink shapes.** Replaced in round 1 by posters printed from each show's own art.
- **Redirects without noindex.** `vercel build` put redirects ahead of the header rules, so a 301 went out without `X-Robots-Tag`. `scripts/finalize-output.mjs` fixes the route order.
- **Captions that claimed too much.** Three captions were rewritten to describe only what the photo or source shows.

## Open for round 2

- **Two-ink section photos.** Each one is warm, but several on one page may be too many. Some pages could use the full-color original by default.
- **Membership opening.** The rate card is now distinct, but the page still opens with a title and a two-ink photo, like About, Classes, and Get involved.

## Opus review, round 2

The same Opus review thread (`mcp:launch:29c34cff…`, run 4) checked commit `e028985` on the live demo, deploy `dpl_8MvPr3MYYNbJBKTchDEaspBAEKiJ`, and returned **CLEAN**. All 15 round-1 findings were verified fixed. It found no blockers, no majors, and no regressions. The two items above, the number of two-ink photos and the Membership opening, were not raised as findings. No site code changed after this verdict.
