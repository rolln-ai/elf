# Open on Curtis

The homepage starts at the Day Center awning, where a portrait and a street-number plaque put a person, a place, and today's hours on the same screen. The apartment key appears later, at the point where the page talks about permanent housing.

## Type and color

Libre Caslon Display has the fine strokes and open proportions of the Center's roman wordmark and Impact Report. The first line of the mission gets the largest type, with the rest still part of the same heading. Source Sans 3 gives hours, street names, and buttons distinct numerals and more substantial strokes. Both faces are local WOFF2 files with their licenses in `assets/fonts/`.

The green is sampled from the key fob. The orange makes the address read like a sign, and the campaign teal marks the services panel. The seal supplies the olive used at the edge of the hours board and footer. Warm paper keeps the seal's black linework legible.

| Foreground and background | Contrast |
| --- | ---: |
| Ink `#10291F` on paper `#F9F4E8` | 14.08:1 |
| Paper `#F9F4E8` on key-fob green `#014534` | 10.06:1 |
| Ink `#10291F` on campaign teal `#38A9A3` | 5.42:1 |
| Ink `#10291F` on housing orange `#E37E4A` | 5.41:1 |
| Ink `#10291F` on the hours board `#EEECDA` | 12.98:1 |

The two-tone focus ring uses paper and ink so it shows on both light and dark panels.

## Layout and motion

A 12-column grid in one fluid shell sets the outer edges, the seams between text and photography, and the width of each section. At 1440 and 1024, the hero portrait occupies seven columns. The Day Center and volunteer photos each use half the grid. The housing photo uses the whole width so the hand, lock, and key fob read together. At 768 and 390, the panels stack without a gap between a photo and its color block. The dark green and paper bands run to the viewport edge, while aligned content stays inside the shell.

The little door on the orange housing sign opens on its hinge as the photo and sign come into view. Only the drawing moves. The animation uses a CSS view timeline with a separate timeline declaration. With reduced motion or no timeline support, the door stays ajar rather than changing the layout or hiding anything.

Get help in the masthead and phone dock jumps to the address and hours on the same page. The orange plaque goes to the same section, and its Get help button goes to the official site. Donate stays solid and goes straight to the approved eTransfer page. Volunteer appears at the top and next to the laundry photo. Today's hours use Denver's date, including the third Wednesday's noon close. With JavaScript off, the street address and full weekly schedule remain available. The label says today's hours, not that the building is currently open.

## Inner pages if this is selected

| Page | First thing to make clear |
| --- | --- |
| [Need help](https://www.sfcdenver.org/need-help/) | Lead with the address, then separate today's Day Center hours from intake hours and core-service hours. Give the first-visit registration steps, what the Access Card is for, and the existing under-18 policy. |
| [Programs](https://www.sfcdenver.org/programs-services/) | Use an index organized by what people are trying to do. Keep the Day Center, housing, street outreach, employment, and current non-congregate shelter findable without forcing a program count. Put employment orientation beside the employment link. |
| [Housing](https://www.sfcdenver.org/programs-services/housing/) | Put OneHome coordinated entry and the eligibility process above the properties. Keep the apartment-door photo here and explain the case management that continues after move-in. |
| [Volunteer](https://www.sfcdenver.org/volunteer/) | Explain the 18+ requirement for roles with direct guest contact and the three-month commitment before linking to Volgistics. Show the actual steps rather than sending someone straight to an unexplained application. |
| [Donate](https://www.sfcdenver.org/donate/financial/) | Keep eTransfer as the primary action. Give phone and mail options alongside it. Keep in-kind giving distinct and have the Center verify tax-credit wording before republishing it. |
| [In-kind](https://www.sfcdenver.org/donate/in-kind/) | Put urgent items first, then give the back-alley Donation Station entrance and its own drop-off schedule. The hours and entrance differ from the guest visit. |
| [Tours](https://www.sfcdenver.org/events/sfc-tour/) | Show the next actual first-Friday slots and their 30-minute duration, then give one direct registration link per slot. |

## Photos and copy

- `portrait-under-awning.jpg` opens the page. The portrait and the org's actual awning establish the Day Center before housing enters the story.
- `day-center-computer-help.jpg` shows two people working side by side. `key-in-door.jpg` shows an apartment key in use. Both are by Marc Piscotty, © 2025.
- `volunteer-laundry.jpg` shows volunteering as actual work inside the Center. `brand/logo.jpg` supplies the seal.

I kept the mission clause verbatim from the [brief](../../docs/brief.md), shortened the proof-of-ID sentence, and took "Together in service" from the longer core value. Address and schedule details come from the [saved Need Help crawl](../../docs/crawl/need-help.md) and the brief's contact table. Confirm which published main phone number staff want to keep. I used the contact page's number. Replace the older footer Hours link with the current schedule, and confirm which Volgistics address should survive. No conflicting program counts, spending percentages, or guest quotes appear on this page.

## Run and verify

From the repository root:

```sh
python3 -m http.server 41831 --bind 127.0.0.1 --directory sites/stfrancis/concepts/gpt
```

- [Homepage](http://127.0.0.1:41831/) opens without an account. Expect the portrait, today's Day Center hours, and Donate on the initial screen at 1440 and 390.
- [Visit the Day Center](http://127.0.0.1:41831/#visit) should show 2323 Curtis Street and today's hours. Header and dock Get help links reach the same section in one tap.
- [Programs and services](http://127.0.0.1:41831/#programs) lands on the programs panel. Scroll into Housing with motion enabled to see the small door open. With reduced motion it stays ajar.

Run `node sites/stfrancis/concepts/gpt/screens/shoot.mjs` from the repository root after installing its pinned dependencies. It serves the concept at a nested path, verifies screenshot layouts at 1440 and 390, and checks edges at 1024, 768, and 320. It also checks local assets, links, keyboard skip and focus, one-tap help, the schedule with a different browser timezone, the no-JavaScript fallback, and reduced motion. The mobile first frame is 2×. Full frames use reduced motion and move the fixed phone dock to the bottom of the still so it does not cover page content. The browser viewport is emulated, not a physical phone.

A local axe-core 4.11.1 check found no WCAG 2.0 or 2.1 A/AA rule violations in Chromium at 1440 or 390. External links were checked against the supplied destinations without loading those sites.
