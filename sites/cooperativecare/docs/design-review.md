# Design review: builder self-review (first pass)

Dec 4, 2026, by the builder thread (Claude Opus 5.5) against https://cooperativecare.elf.rolln.ai/ at 1440×900 and 390×844. This self-review comes **before** the separate design-review thread that BUILD_STANDARD requires; that thread still has to run. The art direction is concept A, "The sign on the door" ([art-direction.md](art-direction.md)). Haydn hasn't reviewed it yet, so it's provisional. Colour, type and spacing all live in `src/styles/tokens.css` so the design is easy to change.

## Brand rationale

- **Type.** Besley, a Clarendon slab, set against Figtree. The heavy slab is the letterform of post offices, union halls and church noticeboards. That fits a center started in 1982 by five churches and Colorado Fuel & Iron. Neither face appeared on Days 1 to 3.
- **Colour.** All three colours are PCCC's own: navy `#155475`, teal `#2E95A6` and aqua `#02D3C9`. One rule runs through the whole site: navy means help and aqua means giving. The aqua, which is barely visible on PCCC's current site, fills the whole give section.
- **Layout.** The idea is a white sign hung on PCCC's own photo of children with their groceries, giving the days, hours, address and phone. A person in need gets their two answers (are you open, and where are you) on the first screen. On a phone the sign sits under the photo.
- **Motion.** On first paint the hero photo eases from 1.04 to 1 and the sign drops 8px. When the impact figures scroll into view, the rule above each one draws once. Nothing is tied to scroll position and nothing counts up. Under reduced motion, all of it is off.
- **Style board.** Entry 02, "the name on the building" (Day 2), is adapted: PCCC has no building photo, so the hours become the sign. See [style-board-entry.md](style-board-entry.md).

## Haydn's standing checks

| Check | Result |
| --- | --- |
| Lead with people | Hero: PCCC's photo of laughing children with their grocery bags. Doors: a girl with a grocery sack, a donor at a car trunk, volunteers in matching shirts. Story block: the large group photo. Video: a Nutrition On Wheels client at home. |
| CTA in the header and the hero | Desktop: Get help (navy) and Give a gift (aqua) in the header and the hero. Phone: both buttons sit in a second header row. The hero pair comes after the lede, so the same pair doesn't appear twice in one screen. |
| No duplicate nav and button | The nav (What we do, Volunteer, Stories, About, Contact) no longer repeats Get help or Give. The phone menu puts them first. (Fixes manager note d.) |
| Every card is clickable, with a button and a hover state | Each door and story row has a visible button. Hover lifts the button 2px and changes its fill (checked by script: steel to steel-deep). |
| Consistent grid alignment | Everything sits on the 12-column, 1200px grid. The logo, h1, doors, figures and footer share the same left edge. Door buttons line up across the three cards. |
| Every media row has an image or brand tile | Services use 8 PCCC photos. 6 of the 29 stories have photos and 23 have dated kraft or ice tiles. Give goods uses three photos and one "Toilet paper" tile. Checked by script on /stories/. |
| Big, confident impact section | Home: "In 2025, Cooperative Care provided 53,975 services to our community." Then 6,609 households, 13,838 individuals and 1,403 individuals experiencing homelessness at 88px, with 25,382 food services, 10,988 children and youth services, 6,339 clothing and 4,364 hygiene and shower services beneath. The give field repeats 6,609 / 25,382 / 10,988. |
| Purposeful motion | Covered above. No carousels, no marquees, no scroll-jacking. |
| PCCC's video given real prominence | "NOW Client Testimonial" from PCCC's YouTube channel, given half the width on Home and on Get help, click to load. |
| Colorado Gives Day without gimmicks | The give card has two plain sentences: the confirmed match ("New monthly gifts are matched up to $100 on Colorado Gives.") and "Colorado Gives Day is Tuesday, December 8." Both hide themselves after Dec 8. There is no countdown, banner or modal. |
| Hero photo crop (manager note b) | Changed to `object-position: 50% 0`, which shows every head the file contains. The girls on the left and right are cut at the top edge of PCCC's own file (`Home-Header.jpg`, 1056×927), so a crop can't bring them back. Ask PCCC for the original. |
| Sign in the first screen at 1440 (manager note c) | It sits at 522 to 720px and is always opaque: the drop-in animation no longer fades from 0, so a capture taken mid-animation still shows it. At 390 its bottom edge is at 621px. |
| Generous spacing under the header | At least 72px from the header to the h1 on desktop. |
| Phone first screen not jammed | Header, then the photo (390×330), the sign, then the h1. |

## AI-slop audit (BUILD_STANDARD and the 16-point SafeHouse list)

There are no gradients, glass, blobs, sparkles or emoji, and no centred hero over three icon cards: the doors have photos and the hero is a left-set split. There is no Inter. The page doesn't use a uniform soft-shadow card grid; white cards with a 2px ink edge appear only on the sign, the doors, the give card and the hours card. Services and stories are lists. There are no eyebrows, arrows or icon glyphs, and no pills (one 6px radius throughout). Nothing is a dark plum ground. One h1 per page. No figure or quote is invented.

**Swap test.** The sign carries PCCC's hours. The aqua is PCCC's brand colour. Every heading is a sentence PCCC wrote. Moved to another site, none of it would make sense.

## Science-led check

| Rule | Where |
| --- | --- |
| Real people, genuine smiles | Hero, doors, story block, video |
| "Gift", not "donate", on buttons | Every button says "Give a gift" or "Give $50 monthly" |
| Precise numbers | 53,975; 6,609; 13,838; 1,403. None are rounded |
| Three related claims | Three lead figures, three doors |
| Recommend the middle gift | $50 of $25 / $50 / $100 is pre-chosen and named as suggested; monthly is the default |
| Concrete impact of a gift | **Deferred.** PCCC publishes no per-dollar outcome, so the card shows real arithmetic ($50 a month is $600 a year) and 2025 figures, never "$50 feeds a family" |
| Statement headlines | Each heading is a full sentence ending in a full stop |

## Copy that PCCC did not write (for PCCC to approve)

All page text is PCCC's, from cooperativecare.org, its Colorado Gives profile, or the old site. These pieces of interface text are new:

- "It is the amount we suggest." in the give card, carried over from the art direction.
- "You finish your gift on ColoradoGives.org: choose the same amount and how often there."
- "Call 719-543-7484 with questions about a donation." on /give/goods/.
- Get help, "Other help" section: "Ask our staff about other programs in Pueblo County when you visit, or call 719-543-7484."
- Volunteer: "Call 719-543-7484 to ask which roles are open now." and the heading "Churches, businesses and groups can host a drive."
- The Stories intro, the /privacy/ page, the 404 page, and the notes in the URL map.

## Open items for the design-review thread

1. The hero photo is low resolution (726px wide) and cuts two heads at its top edge. Ask PCCC for the original.
2. On the give card, Colorado Gives doesn't take the amount or frequency in the link (tested Dec 4). The button repeats the visitor's choice, and the fine print tells them to choose it again on Colorado Gives.
3. The staff and board lists (2020) are not shown. Should an About section with current names come back?
4. Twenty-three stories have no photo, because the Wayback image downloads were throttled. The tiles are honest placeholders. A later pass can recover more photos.
