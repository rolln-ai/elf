# Comida es vida

The food truck sits between two people reaching toward each other, framed by the steps on its mural. The full photograph by Donate shows them sharing supplies.

## The poster

Dela Gothic One gives the two lines of the headline the weight of the truck lettering. Rubik carries the Spanish line, directions, hours, and links. Both fonts are local WOFF2 files with their SIL Open Font Licenses in [assets](assets/).

The layout uses a shared twelve-column grid. A single stepped frame holds the truck and the two portraits. On phones, the truck gets the whole frame above the headline, and the full handoff still appears later. The seal, phone, Español, Get help, Volunteer, Donate, and page menu stay in reach. The header expands when people enlarge the text.

| Ink and ground | WCAG contrast |
| --- | ---: |
| Deep teal #034548 and gold #FFC62C | 6.86:1 |
| Maroon #931A1D and gold #FFC62C | 5.56:1 |
| Deep teal #034548 and warm paper #FFF9E9 | 10.25:1 |
| Maroon #931A1D and warm paper #FFF9E9 | 8.30:1 |

Scroll down from the truck. A stepped maroon layer prints across Get help over deep teal, followed by gold from the other direction. Only the ink moves. CSS uses the section's view timeline. Reduced motion, disabled JavaScript, and browsers without scroll timelines get the finished print immediately.

## Visitor paths

- [Get help](index.html#help) starts with food. The menu jumps directly to each program, including [victim support](index.html#victim), with its 24/7 number and Quick exit. The directory stays open.
- [Locations](index.html#places) separates the five offices from food distribution sites. The Commerce City office and the food pickup have different addresses. Only three offices have published phone numbers. The main number handles office hours.
- The top Volunteer and Donate links go straight to the form and Colorado Gives. The menu also links to [Volunteer](index.html#volunteer) and [Donate](index.html#donate) for details. Español opens the organization's Spanish site.
- On inner pages, the same header would lead to the service directory. Each program would start with its intake method, cost when available, location, and schedule. The relevant action would sit beside those details. A program photo and longer background would follow.

## Sources

All text, schedules, and destinations come from the [shared brief](../../docs/brief.md). The [photo inventory](../../docs/photos.md) credits Servicios de La Raza. The originals used here are mural-truck-comida-es-vida, bag-handoff-elder-2, yellow-tent-booth, and the Servicios seal. The side portraits use CSS crops of the handoff. All three photos have 800 and 1600 px WebP versions.

## Local checks

Open [index.html](index.html) directly. No build, sign-in, or remote assets are needed. With the root dependencies installed, Chrome available, and Playwright WebKit installed, run these commands here.

```sh
timeout 120 node screens/use.mjs
timeout 60 node screens/shoot.mjs
```

Each script serves this folder on a temporary loopback port and closes it on exit. The visitor test intercepts outbound clicks to avoid visiting the live site, opening forms, or making calls. It verifies activation and local destinations. It cannot confirm current availability of external services.

Chrome and WebKit passed the section links, Back, phone numbers, crisis exit, program hours, donation and volunteer destinations, 44 px targets, and reduced motion at 1440, 750, and 390 px. The keyboard route runs at 390 px, using Option+Tab for links in macOS WebKit. Both engines also ran layout checks at 1280, 1024, 768, and 320 px, and a no-JavaScript check at 390 px. Both passed horizontal overflow checks at 150% and 200% text size. Phone and tablet sizes are emulated. A separate local axe-core scan in Chrome found no violations at 1440, 750, and 390 px with the menu open and closed.

After reviewing the captures, I widened the word spacing, balanced the phone headline, adjusted the truck crop to keep both wheels visible, and moved the main number into the phone header. I also gave the moving ink the same stepped edge as the frame and adjusted the grid for enlarged text.

[Desktop](screens/desktop-first.png) · [Full desktop](screens/desktop-full.png) · [Tablet](screens/tablet-first.png) · [Phone](screens/mobile-first.png) · [Full phone](screens/mobile-full.png) · [First pull](screens/motion-1.png) · [Second pull](screens/motion-2.png) · [Finished print](screens/motion-3.png)
