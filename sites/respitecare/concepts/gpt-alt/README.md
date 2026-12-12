# Around the clock

Five full-width photographs follow a day at Respite Care as the page shifts from mint at first light to deep teal at bedtime. The building stays open while different children, families, and specialists come and go, giving the words “gift of time” a specific meaning.

## The opening

The bowling pins fit a wide frame, and the child’s smile holds the center of the phone crop. Two white drawings share the gym floor on larger screens. The strokes pick up the laugh, and the Front Range sunrise introduces the illustrated schedule. On phones the landscape falls outside the crop. A second drawing closes the page with the new building’s timber gable and two wings under a crescent moon. The original horizontal logo stays intact.

Donate has the only filled spot in the header. For families beside it goes straight to intake, since a parent may already know their child qualifies. The first paragraph gives the ages, region, and eligibility. A tour and a call are the next choices. Volunteer is in the desktop header and first in the phone menu.

## Type and color

Montserrat carries the heading, body, and controls. Its change of weight lets “gift of time” stand out in the original sentence. A medium weight keeps the short paragraphs and smaller navigation readable. Newsreader gives the times a classic roman voice related to the wordmark, with distinctive numerals at both index and chapter sizes. Both fonts are local with their licenses in [assets](assets/).

| CSS role | Color | Use |
| --- | --- | --- |
| `--ink` | #1D495B | Text, tour and care buttons, and the night ground |
| `--gift` | #AA384C | Donate button only |
| `--dawn` | #D1E6D5 | First light and the reverse buttons at night |
| `--day` | #FFFFFF | Daylight and reverse text |
| `--slate` | #7B92AC | Decorative rules, illustration, and image backing |
| `--haze` | #DBE3EB | Pale afternoon slate |
| `--dusk` | #396077 | Dark evening slate |

Calculated from sRGB relative luminance, with the same ratio for either foreground direction.

| Pair | Contrast | Application |
| --- | ---: | --- |
| Ink and white | 9.74:1 | Header, body, buttons, night copy, and focus outlines |
| Ink and dawn | 7.42:1 | Hero, index, links, reverse buttons, and focus |
| Ink and haze | 7.51:1 | Afternoon copy, controls, and focus |
| White and gift | 6.21:1 | Donate label and button against header |
| White and dusk | 6.74:1 | Evening copy, links, and focus |
| Dawn and dusk | 5.14:1 | Evening button boundary and illustration |
| Slate and ink | 3.04:1 | Footer landscape |
| Slate and dawn | 2.44:1 | Decorative rules beside the day index title only |

All text and interactive boundaries stay above 4.5:1 throughout the animated ranges. The day drawings repeat text labels. No meaning depends on a drawing or a color. Forced colors keep the menu strokes and add button borders.

## Layout and motion

Header, captions, and footer use one centered grid capped at 92rem, with twelve columns down to tablet and four on phones. The header becomes a single row on narrow screens. Photos and their adjoining backgrounds always reach the viewport edges. Each caption takes only as much space as its contents and padding need. The opening gives seven columns to the headline on desktop and five to eligibility and actions. The later captions divide evenly between time and story.

The only scroll animation changes the solid background of the intervening captions. Morning goes from mint to white, afternoon from white to pale slate, and evening from dark slate to teal. The photograph between afternoon and evening allows the type to change from navy to white without passing through an unreadable middle color. The first and last grounds hold steady. CSS uses a separate view timeline declaration after the shorthand, with support and motion-preference gates. Reduced motion and older browsers get a fixed sequence of mint, white, pale slate, dusk, and navy. The time links are ordinary anchors. JavaScript just dismisses the small-screen menu on Escape, focus departure, selection, outside clicks, or a change to desktop.

## Sources and choices

The headline is the Opportunity sentence from [Our mission](../../docs/crawl/our-mission.md). Eligibility, address, and phone are from [Contact us](../../docs/crawl/contact-us.md). Care, rates, holiday exceptions, and overnight staffing come from [Specialized care](../../docs/crawl/specialized-care.md). The camp and trust sentences come from the Enrichment and Peace of Mind paragraphs of Our mission.

The five links are selected block starts from [Scheduling](../../docs/crawl/scheduling.md). “Morning” shortens “Morning II” at 9:00 AM. Early Morning starts at 6:30 AM on weekdays. The other starts are 3:00 PM, 7:00 PM, and 9:00 PM. The full schedule link keeps day-specific alternatives within reach. The photos illustrate care and activities across the organization. The times describe available blocks, without dating the photos, promising an activity at a particular hour, or tracing a single child’s stay. “A day at Respite Care” labels the navigation.

The overnight wording is verbatim. Before publication, ask staff to verify weeknight availability against the weekday closing note on Scheduling and consider changing “week night” to “weeknight.” No event dates, older room counts, or conflicting building sizes appear here.

| Moment | Original in [the photo inventory](../../docs/photos.md) |
| --- | --- |
| Early Morning | `boy-bowling-pins.jpg` |
| Morning | `toddler-glasses-tunnel.jpg` |
| Afternoon + Dinner | `horse-camp-girl-on-horse.jpg` |
| Evening | `staff-hug-girl-tablet.jpg` |
| Overnight | `timnath-building-aerial.jpg` |

The five local WebPs retain their original dimensions, up to 2000 pixels on the long side. All drawings are inline SVG.

## How the system extends

| Page | Treatment |
| --- | --- |
| Specialized care | Use the same time links to reach detailed availability, training, and staffing notes. Put rates and the intake link together. |
| Age groups | Give each age range a full-width play photograph and its own short introduction with a family link. |
| Activities | Pair each camp photograph with its actual season, eligibility, and volunteer options. |
| Our home | Follow the aerial photograph with ground-level views and the accessibility details for each space. End with the illustrated building and a tour link. |
| For families | Lead with eligibility, the prospective family form, and the phone. Keep current-family scheduling in a separate section. |
| Volunteer | Lead with a shared activity and the interest form. Put the returning volunteer portal alongside the schedule. |
| Donate | Carry “gift of time” into the appeal. Keep crimson for the giving action and show the organization’s tax credit exceptions beside the form. |
| Tour | Start with the actual entrance, address, and booking link. Use the gable drawing to help visitors recognize the entrance. |

## Preview and checks

Open [index.html](index.html) locally or serve this folder at any static subpath. No account or build is needed. The prototype links out for real tasks and sends no form data.

From the repository root with Node 24 and the pinned pnpm version, run `pnpm install --frozen-lockfile` and `node sites/respitecare/concepts/gpt-alt/screens/shoot.mjs` with Playwright Chromium installed. The script fulfills requests from disk at a nested path and blocks outside traffic. It checks widths of 1440, 1280, 1024, 768, 390, and 320 pixels, grid and photo edges, overflow, alt text, headings, destinations, keyboard interaction, and three scroll positions per changing ground. Full captures use reduced motion after scrolling through every image and returning to the top.

- Desktop at 1440 × 900, [first view](screens/desktop-first.png) and [full page](screens/desktop-full.png).
- Emulated phone at 390 × 844, [first view at 2×](screens/mobile-first.png) and [full page at CSS width](screens/mobile-full.png).

The full desktop PNG uses an indexed palette to keep the entire concept under 8 MB. The other three captures use true color.
