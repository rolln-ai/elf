# Rain, Sun, or Snow

Greccio’s maintenance team answers the call “in rain, sun, or snow,” so I drew a Colorado neighborhood around the woman smiling on the front walk. A shower crosses the blue siding at Uintah Park and the brick at Woodbine, then the same spruces reappear in the snow beside the link to request a repair.

## Try it

Open [index.html](index.html) directly, or serve this directory or any parent directory with a static server. The [properties](index.html#homes), [resident resources](index.html#resources), [maintenance](index.html#maintenance), [giving](index.html#help), and [accommodation notice](index.html#communication) sections need no account. Scroll from the top with motion enabled to see both weather changes. No build, external runtime, analytics, form submission, or credential is involved.

The solid header action calls Greccio. Someone trying to find a home gets the office number and the reason to call in the first screen, and can still call after scrolling. On phones the header says “See if you qualify” and the full number is on the main button. Through 352 px, the small header button uses the phone symbol with the same accessible name. The adjacent text link goes straight to Colorado Gives. Rent, maintenance, and the habitability notice are visible before opening a menu. AppFolio requires a resident sign-in.

## Art and type

The [maintenance description](../../docs/crawl/what-we-do.md) supplied the seasons. I drew the apartment facades in perspective from [Uintah Park](../../docs/photos/uintah-park-blue-building.jpg) and [Woodbine](../../docs/photos/woodbine-brick-building.jpg). The broad divided windows, blue siding, and brick end wall distinguish them. The paper edge of the portrait, cut spruce branches, ink hatching, and warm sun take their cues from Greccio’s seasonal resident newsletters. The composite is an illustration. It makes no claim about where the woman lives.

Barlow Condensed 700 stands in for Myriad Pro Bold Condensed. Its narrow forms let “affordable housing” stay together even at 320 px. Source Sans 3 brings open counters and a readable humanist lowercase to the directions, numbers, and contacts. Both Latin WOFF2s are local, with their SIL licenses in [assets/fonts](assets/fonts/). Barlow comes from Fontsource and Source Sans 3 uses the Google Fonts file already in the Greccio workspace.

## Color and contrast

| Token | Value | Job |
| --- | --- | --- |
| `--ink` | #003A50 | Deep ocean foreground, focus ring, and high-contrast call fill |
| `--action` | #305F7E | Deep blue solid actions |
| `--paper` | #FFFFFF | White ground, cut edges, and reversed button type |
| `--sky` | #AFD3E9 | Weather scenes and decorative dividers |
| `--frost` | #EAF5FB | A pale sky tint for resident information |
| `--print` | #58A8D8 | Illustrated details and the quotation rule |

The orange in Greccio’s theme (#E28636) and seasonal gold from the newsletters warm the sun and autumn trees. The mural also uses shaded inks for the brick and trees. No lettering, control, or information relies on these decorative colors.

| Pair | Contrast | Use |
| --- | --- | --- |
| Ink on white, or white on ink | 12.20:1 | Text, focus, call, and hover |
| Ink on frost | 11.01:1 | Navigation, resources, footer, and focus |
| Ink on sky | 7.74:1 | Hero and maintenance text, links, focus, and call boundary |
| White on action | 6.85:1 | Solid labels and symbols |
| Action against white, frost, and sky | 6.85:1, 6.19:1, and 4.35:1 | Button boundaries only |

The sky has a fine paper texture. A second capture with the scene text hidden lets the script sample the actual pixels beneath solid glyphs and icons. The lowest measured contrast was 6.66:1 for dark ink and 6.85:1 for white across the four review widths. Outlines have a white separator, and forced colors retain a button border.

## Layout and motion

One wrapper, a ten-column grid, and a maximum content width of 1,264 px set all content edges. Property rows and notices inherit the tracks with subgrid. At 1,440, 1,024, 768, and 390 px, the outside margins are 90, 41, 38, and 21 px respectively, rounded. Photos follow the text height or their own aspect ratio. At 880 px the sections become one reading column. At 720 px the portrait moves above the copy and the sky becomes a solid reading surface. Body text is 18 to 20 px with a 62ch measure. The only JavaScript toggles navigation, handles Escape, and closes the menu when focus leaves.

Two CSS print layers move. A root scroll timeline puts diagonal rain across the illustrated apartment fronts as the sunny scene leaves. A view timeline carries snow across the Teller County photograph as the maintenance links come into view. The face, type, links, and photographs stay still. With reduced motion or no timeline support the neighborhood stays sunny, snow is stationary, and everything remains available. The two full-page captures show this static state.

## Content and imagery

- The headline cuts the [home page](../../docs/crawl/index.md) description. The next line joins its language about resources and the service area. The office, call, legal notice, and contact information come from the same page.
- [What We Do](../../docs/crawl/what-we-do.md) supplies “25+ communities,” the two senior communities, the programs, and the weather line. The source pages disagree about totals, so this is the only portfolio count. The [properties page](../../docs/crawl/properties.md) supplies the waitlist email and [Jet Wing Flats](../../docs/crawl/jet-wing-flats.md) supplies the spring 2027 opening and interest-list email. Check the opening status with leasing before publication. There is no event listing.
- The Wednesday pantry description and Gordon’s exact words come from [Volunteer](../../docs/crawl/volunteer-opportunities.md). His name links to [his and Thea’s story](../../docs/crawl/post__colorado-springs-affordable-housing-gordon-and-thea.md). The gift text comes from [Ways to Give](../../docs/crawl/ways-to-give.md), What We Do, and the home page. Colorado Gives takes the general donation. There is no claim that a gift goes to a particular program.
- Suggested edits for Greccio to review include “REQUEST MAINTAINANCE” in the old footer and the missing opening quotation mark and “Name, Title” placeholder on Volunteer. This page uses the brief’s short maintenance labels and a semantic blockquote without surrounding punctuation. Gordon’s “Grab-N-Go” remains different from the program heading. Confirm the habitability page’s RentCafe reference before changing it. Its link goes to the full original page.
- The photographic sources are the [unnamed woman](../../docs/photos/woman-smiling-outside-apartments.jpg), [Bentley Commons](../../docs/photos/bentley-commons-panorama-mountains.jpg), [Gordon at the pantry](../../docs/photos/gordon-sorting-eggs-at-pantry.jpg), [winter in Teller County](../../docs/photos/valley-view-teller-county-snow.jpg), and [Adopt-A-Family gifts](../../docs/photos/adopt-a-family-wrapped-gifts.jpg). The [full-color mark](../../docs/photos/brand/greccio-logo-fullcolor.png) sits on white. The portrait is a rectangular WebP crop with a hand-traced SVG clipping path. All site images and artwork are local.

## Extending the design

| Destination | Treatment |
| --- | --- |
| Properties and individual properties | Extend the aligned directory with town, unit sizes, and an office link. Each page starts with its actual photograph, followed by a household-size table of qualifying incomes and a call to that office. Confirm missing amounts with leasing. |
| Apply and waitlist | Keep the main number first, explain eligibility in Greccio’s words, and keep a waitlist email separate from an application. |
| Jet Wing Flats | Mark the rendering explicitly. Place the opening status, qualifying incomes, dedicated number, and working interest email together. |
| Senior communities | State 62+ up front. Use separate destination links, photos, and office contacts for the Atrium and Sunrise at Shiloh Mesa. |
| Resident resources | Lead with the no-cost pantry and eviction prevention. Publish practical details as text alongside the relevant activity photo. |
| Residents | Keep rent and maintenance in AppFolio, the complete bilingual habitability notice on its own page, and monthly newsletters as accessible HTML with original artwork. |
| Ways to give and Enterprise Zone | Pair the December gifts with Colorado Gives. Give the Enterprise Zone a separate page for verified instructions, eligibility, and the Community Impact contact. |
| Volunteer | Lead with Gordon, list individual and group roles, and link to Greccio’s own application from the preview. |
| Our story and our founder | Use the small archival opening photo at its natural scale and Claudia Deats Rodgers’ question about what benefits residents. |
| Financial information | A year-by-year list pairs reports and audits with readable download labels. |
| Greccio Commercial | Keep the partner route in the footer. Use property photography, management and brokerage information, and a direct inquiry link. |
| Contact | Put the office phone, address, and email first, followed by property offices, the full Section 504 notice, and the habitability link. |

## Verification

From the repo root with the pinned Node and pnpm versions, run `pnpm install --frozen-lockfile`, then `node sites/greccio/concepts/gpt-alt/screens/shoot.mjs`. The script opens the file locally with Playwright, blocks remote requests, checks overflow, shared edges, target sizes, menu keys, motion, and contrast, and writes the four PNGs. It loads all images by scrolling before returning to the top for full-page captures.

Checked Chromium at 1,440, 1,280, 1,024, 768, 390, 375, 360, and 320 px. The [desktop first screen](screens/desktop-first.png) is 1,440 × 900. The [mobile first screen](screens/mobile-first.png) is an emulated 390 × 844 at 2×. The [desktop full page](screens/desktop-full.png) and [mobile full page](screens/mobile-full.png) use CSS pixels. A separate axe-core 4.14.1 run reported no violations at 1,440, 1,024, 768, 390, and 320 px. The pixel checks cover artwork that axe could not assess. No physical device, remote form, live destination, or authenticated flow was tested.
