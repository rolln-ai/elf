# The Kitchen Garden

At Manna, people grow food on the same campus where they prepare meals, so the first line of the story starts at the kitchen counter. Two vegetable prints frame the mission and come up out of the soil farther down, beside Manna’s own example of what a $100 gift can grow.

## Run and review

Open [index.html](index.html) directly. The page uses relative assets, has no build, and contacts no other host until a visitor follows a link. From the repo root with Node 24, run `pnpm install --frozen-lockfile` and `timeout 180 node sites/manna/concepts/gpt/screens/shoot.mjs` with Playwright Chromium installed. View the [desktop](screens/desktop-first.png) and [phone](screens/mobile-first.png) openings or the [desktop](screens/desktop-full.png) and [phone](screens/mobile-full.png) full pages. Phone images are 390 × 844 CSS pixels at 2×, using browser emulation. Long shots load the entire page in reduced motion and use indexed PNG color.

## Type and color

Baskervville at 550 gives Manna’s familiar type a stronger silhouette at large sizes. Its italic makes the last phrase of the mission sound a little softer. DM Sans has the open counters and round shapes of Manna’s Tondo, with easily distinguished figures for the hours. Both are local Latin variable fonts from Google Fonts, with their licenses in assets.

| Role | Value | Measured contrast against ground |
| --- | --- | --- |
| White headings and navigation | #FFFFFF | 8.55 on crimson, 8.25 on olive, 13.56 on deep |
| Cream ground and reversed copy | #FBF6EC | 7.94 on crimson, 7.65 on olive, 12.59 on deep |
| Ink copy | #1F1A17 | 16.00 on cream, 8.13 on orange |
| Crimson opening and links | #970F3F | 7.94 on cream |
| Deep crimson utility bar, hours, and footer | #5E0A27 | 12.59 on cream |
| Dark olive garden | #4F5210 | 7.65 on cream |
| Orange buttons, illustrations, and contact symbols | #FA9D1C | 4.03 on crimson, 3.89 on olive, 6.40 on deep |

Ratios use WCAG relative luminance. Orange against crimson or olive is reserved for shapes. The two-tone focus outline uses ink and white.

## Layout and motion

One twelve-column container sets the left and right edges of the contact details, navigation, mission, services, garden, volunteers, and footer. The kitchen photo alone reaches both edges of the screen. The mission responds to both width and height. A single small menu discloses program links, with the meal hours, phone, address, Volunteer, and Donate always outside it. The first scroll pairs hours with eligibility. The market uses the Resource Center schedule.

The tomato and carrot prints are original SVGs with cuts that show the ground through them. At the base of the garden, the pair tips up out of the bed as the visitor scrolls. The printed shapes alone move. CSS uses view timelines where supported and motion is welcome. Otherwise the vegetables sit at their final angle. The wordmark, type, and photographs stay still.

## Inner pages

| Page | What carries over |
| --- | --- |
| Take-Out Meals | Put the window and fridge hours above the handoff photograph. Follow with pavilion access. |
| Resource Center and Food Market | Share one schedule. Lead with eligibility, then show the desk, shower booking, mail, and current market limits. |
| Community Kitchen and Backpack Program | Go from the chopping counter to packing the weekend meals and explaining school eligibility. |
| Culinary Program | Lead with the free five-week course, the next application path, and the students in the kitchen. |
| Garden | Put the raised beds and prints beside the harvest story. Separate garden registration from kitchen volunteering. |
| Housing and WAGEES | Show availability and referral requirements above contact details. Keep the current Rapid Rehousing closure explicit. |
| Volunteer | Put the enrollment pause before roles, age rules, and tour details. |
| Donate | Pair the garden bed with one gift amount, then the donation form, check address, material gifts, and tax credit information. |
| Our Story | Use the mission in full, followed by Manna’s own account of its founding in quiet body type. |
| Events | List upcoming events in date order with time, location, and access details as text. |
| Contact | Keep the main phone first and distinguish the physical address from the PO box. |

## Sources and decisions

The [brief](../../docs/brief.md), [photo inventory](../../docs/photos.md), and [local crawl](../../docs/crawl/body/) supply the facts, copy, and photographs. The original horizontal Manna logo is reversed in white with its orange accent. The four WebPs use the source names kitchen-volunteers-chopping, resource-desk-help, garden-volunteers-raised-bed, and garden-volunteers-group. The vegetable prints are decorative and make no claim about the menu.

I used the assigned shortened mission verbatim. The Take-Out Meals copy brings together sentences from Community Kitchen. Hours are grouped by shared opening times. Food Market and Backpack Program use their parent pages. I used the main published phone and omitted the conflicting appointment number. The volunteer page’s pause takes precedence over the older Community Kitchen invitation. The header says Donate as requested. The $100 line is Manna’s own wording. No suggested copy edits to the excerpts shown.

## Checks

The capture script checks 13 viewport sizes from 320 to 1440 CSS pixels, including 1280 × 720 and 1440 × 1110. It verifies the open and closed menu widths, first-screen access, target sizes, grid alignment, keyboard return with Shift+Tab and Escape, three scroll positions, and the reduced-motion fallback. Set `AXE_PATH` to a local copy of axe.min.js to repeat the automated accessibility pass. It found no violations of the selected WCAG A and AA rules on the 1440 × 900 and 390 × 844 pages. These browser checks do not cover a physical device or a screen reader. No live destinations were fetched.
