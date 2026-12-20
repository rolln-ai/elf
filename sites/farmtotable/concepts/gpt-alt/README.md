# The Harvest Print

Colorado Farm to Table’s own page title fills a corn-yellow poster, with the whole width of the Salida broccoli harvest between its two lines. Farther down, a halftone impression gives way to the color of the old red tractor and the crew’s trays of seedlings.

[Open the homepage](index.html) · [Desktop](screens/desktop-first.png) · [Desktop full page](screens/desktop-full.png) · [Phone](screens/mobile-first.png) · [Phone full page](screens/mobile-full.png)

## Type and composition

The seal squeezes a long name into a small space with heavy, blunt capitals. Anton takes that job at poster scale. Its narrow letters let “Growing Healthy Food” and “for Coloradans in Need” each run the width of the same photograph, without covering anyone or squeezing the field into a small column. Wix Madefor Display carries the name, navigation, questions, and actions. Wix Madefor Text carries the prose at 18 px on phones and 19 to 20 px on desktop. All three fonts are local, with licenses for [Anton](assets/OFL-anton.txt) and [Wix Madefor](assets/OFL-madefor.txt).

One twelve-column container sets every edge. It has a 1560 px maximum, outer margins of 4vw with an 18 px minimum, and 16 to 32 px gutters. The long photographs run to both edges of the grid. The other stories use six columns of photography and five of copy with one column of breathing room, then six and six on narrower screens. Paragraphs cap at 65ch. A phone gets the full height of the harvest first and three sizes of type below. The extra width given to “Growing” puts the work first. The closing line uses the farm’s own three-part tagline.

## Ink and contrast

The ratios below use sRGB relative luminance. The same pairs apply to text, arrows, link underlines, and the play control. Focus outlines sit outside controls against the surrounding color.

| Token | Role | Checked pairs |
| --- | --- | --- |
| `--corn` #E69805 | Poster stock and the volunteer title | Ink on corn and corn on ink, 7.06:1 |
| `--ink` #0D2120 | Dark type, buttons, and the reverse print | White on ink and ink on white, 16.73:1 |
| `--paper` #F0E4D8 | Light ground for the story and light title on the campaign | Ink on paper, 13.38:1. Paper on dirt, 5.89:1 |
| `--dirt` #923A22 | Tractor appeal and dark button hover | White on dirt, 7.37:1 |
| `--action` #FFB84D | Button fill on dark backgrounds | Ink on orange, 9.73:1 |

Dark button edges against corn and paper clear 7.05:1 and 13.37:1. Their Red Dirt hover fills clear 3.10:1 and 5.89:1. Orange edges against dirt and ink clear 4.28:1 and 9.72:1. On hover those controls switch to white, giving 7.37:1 and 16.73:1. Yellow and orange never carry white type. Keyboard focus uses ink on light surfaces and white on the dark ones. Forced colors use system outlines and button borders.

## Motion

Only the tractor and transplanting photos get a second printing pass. A five-pixel dot pattern over a monochrome copy of the same crop recedes from the bottom up as the shot comes into view. Both images stay registered, so the wheels, workers, and type stay still. The opening harvest is already in color. [The CSS](print.css) limits the effect to view timelines, standard colors, and no motion preference. All other readers get the finished color photographs. [The script](menu.js) handles only the compact navigation, including Escape and focus return.

## Choices and sources

- **Giving.** The header goes directly to [general giving](https://www.coloradogives.org/donate/ColoradoFarmtoTable). Colorado Gives Day has passed, and an unqualified Donate should leave the donor free to give to the whole farm. The opening [tractor link](index.html#tractor) leads to the specific need and the [tractor campaign](https://www.coloradogives.org/story/0w7lze). The engine rebuild after 50+ years comes from [T.J.’s letter](../../docs/crawl/post__t-j-needs-a-new-tractor.md). The possible uses and $50,000 goal come from [Your Gift Gets Us Moving](../../docs/crawl/post__your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table.md). I shortened the repair sentence, omitted the model name, and left out expired matching language.
- **Opening and impact.** The headline, video, and tagline come from the [home page](../../docs/crawl/index.md). The introduction combines the Salida and statewide food bank wording from [Harvest Circle](../../docs/crawl/members-and-partners.md) with “donates all its produce” from the [planting story](../../docs/crawl/post__recent-planting-at-colorado-farm-to-table-promises-a-bountiful-harvest-for-families-in-need.md). [The 30th anniversary story](../../docs/crawl/post__cftt-celebrates-30-years-of-service.md) gives nearly 100 volunteers, the 2025 total of 98,999 pounds, and 24 partners in nine counties. I combined summer and winter squash as squash and kept the numbers in sentences. The partner link goes to [the directory](https://www.coloradofarmtotable.org/partners).
- **Volunteers.** [Volunteer](index.html#volunteer) lands at the signup and the Spanish option. [Current openings](../../docs/crawl/current-openings.md) supplies the age guidance and [Chaffee Volunteers destination](https://www.chaffeevolunteers.org/agency/detail/?agency_id=121250). [Volunteer instructions](../../docs/crawl/volunteer.md) supply April through October, the weekday and greenhouse hours, what to bring, and the farm location. Suggested edits are to add the serial comma before sunscreen and use the accented short label “En español” for the [Spanish page](https://www.coloradofarmtotable.org/volunteer-spanish-language). Both appear here. The shift punctuation follows CFTT. The [shared brief](../../docs/brief.md) supplies the current contact block and social links.
- **Photos.** All came from the [farm inventory](../../docs/photos.md). [Broccoli harvest](../../docs/photos/broccoli-harvest-snowy-peak.jpg) is the 2000 px panorama and its 960 px phone source. I chose a crew working together over a posed portrait. [The old tractor](../../docs/photos/farmer-on-old-red-tractor.jpg) is the cover of the letter. Its driver is unnamed. [The smiling volunteer](../../docs/photos/volunteer-driving-red-tractor.jpg) illustrates the people behind the harvest. [The transplanter](../../docs/photos/transplanter-crew-3.jpg) shows the work ahead of signup. The [seal](../../docs/photos/brand/logo-seal.png) retains its original proportions. No one pictured is identified as a food recipient.

## Extending the design

| Page | Treatment |
| --- | --- |
| About and Our History | Start with the field, then tell the story of Tony Madone Jr.’s garden in a single reading column. Keep reports and 990s together. |
| Our Team | Use named portraits at their native scale, with the name, role, and biography beside each photograph. |
| Our Impact | Give one harvest year the lead. Follow its crop breakdown with distribution partners and the annual report. |
| Volunteer and Spanish | Use the same crew photo, signup position, directions, and shift questions in each language. Allow Spanish titles to wrap naturally. |
| Donate and the tractor campaign | Keep general giving separate from T.J.’s letter and equipment appeal. Reserve the print effect for the tractor. Include the mailing address. |
| Harvest Circle | Pair the membership mark with the monthly commitment, the work it supports, and the giving link. |
| Partners | Group text links by distribution and support role so visitors can find an organization by name. |
| Blog and newsletter | Set a lead story around one wide photo. Use a dated archive and a direct subscription link. |
| Contact and finding the farm | Show the farm, parking instructions, and map link together. Give the greenhouse and mailing address distinct headings. |

## Verification

Open [index.html](index.html) directly or serve this directory at any path. No build, sign-in, or form submission is needed. The live destinations are outbound links only.

From the repository root, after the pinned dependencies are installed, run the capture in the foreground.

```sh
eval "$(fnm env)" && fnm use
timeout 90s node sites/farmtotable/concepts/gpt-alt/screens/shoot.mjs
```

[The capture script](screens/shoot.mjs) serves only this concept at a nested path on a temporary loopback port and blocks external requests. Chromium checked 320, 390, 768, 1024, 1280, and 1440 px. The grid edges were 18 to 372 at 390, 31 to 737 at 768, 41 to 983 at 1024, and 58 to 1382 at 1440. The script checks overflow, loaded fonts, heading count, image alts, 48 px targets, menu behavior, action visibility after keyboard navigation, print progress, and the static fallback. Main content is 229 words. I also checked widths from 320 to 2560 in local WebKit and Chromium. These are emulated viewports.

First screens use ordinary motion settings. Full pages use reduced motion, scroll through all pictures, await image decoding, and return to the top. Phone PNGs use a 390 × 844 CSS viewport at 2×. The full-page PNGs use indexed color to keep the review folder small.
