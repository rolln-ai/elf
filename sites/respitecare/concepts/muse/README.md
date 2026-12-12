# Pebbles to Boulders

The homepage is a garden stepping-stone path through one childhood at Respite Care, because the org names its age groups Pebbles, Rocks, and Boulders. Every photo sits in a smooth, flat-bottomed stone shape, and in the age-groups section the stones literally grow, small to large on one baseline, as the kids do. The path ends where the org's own sentence ends, at the gift of time for families.

## Why this hero

The obvious first move was `girl-smiling-hands.jpg` full screen, which is what the current site already does, so this concept does not use it. The hero stone holds `toddler-red-heart.jpg` instead: a toddler on a green mat holding a big red paper heart. The red heart is the heart in the logo, the green mat is close to the brand mint, and the child's red trousers carry the crimson, so the first screen states the whole brand in one of the org's own photos before a word of decoration appears. No text sits over any photo, so on a phone the headline comes first and the stone photo follows whole, with the dock below.

## Type

Montserrat carries headings and body, because it is the org's own display face and its signature is the light-and-bold caps play ("Providing **PEACE OF MIND**"). Headlines keep that play at large sizes: light caps for the plain description and extrabold caps for the words that name the thing. Noto Serif, the org's other face, carries the roman serif feeling of the logo in three quiet places: the "Timnath, Colorado, since 1981" line, the "child first" belief, and the parent quote. No third face was introduced, because two own voices are stronger than a new one. Both families load from Google Fonts.

## Palette

Role tokens, one color and one job each, declared at the top of `style.css`:

| Token | Value | Job |
| --- | --- | --- |
| `--ink` | `#1D495B` | Headings and text on light grounds, and the dark ground |
| `--heart` | `#AA384C` | The one solid action per block, and the heart accent only |
| `--heart-hover` | `#8F2C3E` | Hover state of that action |
| `--mint` | `#D1E6D5` | Garden ground behind dark text |
| `--slate` | `#7B92AC` | Decoration only: the hero stone ring and rules |
| `--paper` | `#FFFFFF` | Page ground, and text on dark grounds |
| `--body` | `#3E4A4D` | Body text on paper only |

Contrast pairs actually used for text, computed and checked:

| Pair | Ratio | Use |
| --- | --- | --- |
| White on `--ink` | 9.7:1 | Navy sections, footer, phone dock, skip link |
| `--ink` on white | 9.7:1 | Headings, nav, hero copy |
| `--body` on white | 9.2:1 | Body text on paper |
| `--ink` on `--mint` | 7.4:1 | All text on mint grounds |
| White on `--heart` | 6.2:1 | Every solid button |
| White on `--heart-hover` | 8.1:1 | Button hover |
| `--heart` on white | 6.2:1 | Stone names, quote attribution, focus outline |

Slate blue `#7B92AC` never carries text, because white on it is only 3.2:1. Focus outlines are crimson on light grounds and mint on dark grounds, at 3 px with an offset.

## Layout and grid

One container (`.wrap`, 1240 px) and one twelve-column grid (`.grid`, 24 px gap) hold every section, so text, photos, and color grounds share the same column lines at 1440, 1024, 768, and 390. Full-width mint and navy grounds are section backgrounds; their content still sits on the same grid. The only true full-bleed element is the bowling-pins photograph, and its caption strip returns to the grid below it.

Stone placement is always on column lines, never at arbitrary insets. The hero stone spans columns 8 to 12 beside copy in 1 to 7. The three age-group stones share one baseline and span 3, 4, and 5 columns, so growth is drawn by the grid itself, and their labels reserve equal height so photo bottoms and label tops both align. On a phone the stones stack and step across the same twelve columns (1/8, 3/11, 2/13), widening as they go, so the path still reads. The new-home photograph uses one large rounded corner pair, sized to its column span, so no patch is half empty.

The header holds Donate as its one solid button with "For families" as a text link beside it. On a phone the header keeps Donate, and a slim dock carries For families, Donate, and Call, so a parent who just learned their child qualifies reaches the intake page or the phone number in one tap. Volunteer sits high in the desktop nav and in the closing block. Each block has one solid button plus at most two text links. Visible text is 375 words, counted from rendered `innerText` (see Checks).

## Motion

Two motions, both invented for this content and both CSS-only behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` in its own declaration after the shorthand and `overflow: clip` on ancestors:

1. **Pebbles settle.** Stone photos start at 1.09 scale and settle to 1 as they enter the viewport, like stones dropping into the path underfoot.
2. **The band opens.** The bowling-pins photograph starts clipped inside a wide rounded stone and opens to full bleed as it enters, play spilling out of the frame into the "before and after school, evenings, weekends, and overnight" strip below.

With reduced motion, neither runs and the page is complete and static. No JavaScript ships at all.

## What inner pages would do

- **Specialized care:** the stone path becomes a care path, one stone photo per training topic (medication, seizures, feedings), with the Registered Nurse sentence in Noto Serif at the top and the sliding-scale facts in plain prose.
- **Age groups:** the growing stones get their own page, one full-width stone per group with its own photo set, the early childhood stones named Caterpillars, Ladybugs, Bumblebees, and Butterflies as small stones before Pebbles.
- **Activities:** the full-bleed band treatment repeats per camp, each opening stone a camp photo with its caption strip below, Day Camp destinations as prose, not cards.
- **Our home:** the navy ground and the big rounded-corner photograph carry the Timnath building, with the tour as the one solid button.
- **For families:** the mint ground and the hug stone from the home page, the intake form as the one solid button, and the phone number as the first text link.
- **Volunteer:** the two-friends stone, the interest form as the one solid button, and the portal and sign-ups as text links.
- **Donate:** the heart accent and the parent quote treatment, with the gift form as the only solid action on the page.
- **Tour:** the new-home photograph treatment with Calendly as the one solid button.

## Photos used

All from `sites/respitecare/docs/photos/`, copied into `assets/` as WebP at quality 78 (the folder is about 1.1 MB). No child is named, no text sits over a face, and the parent quote is set alone with no photo beside it.

| Asset | Source photo | Where |
| --- | --- | --- |
| `hero-heart.webp` | `toddler-red-heart.jpg` | Hero stone |
| `hug-tablet.webp` | `staff-hug-girl-tablet.jpg` | A child first |
| `pebbles-tunnel.webp` | `toddler-glasses-tunnel.jpg` | Pebbles stone |
| `rocks-beanbag.webp` | `boy-beanbag-laughing.jpg` | Rocks stone |
| `boulders-lawn.webp` | `teen-girl-on-lawn.jpg` | Boulders stone |
| `bowling-pins.webp` | `boy-bowling-pins.jpg` | Full-bleed band |
| `horse-camp.webp` | `horse-camp-girl-on-horse.jpg` | Camps stone |
| `timnath-home.webp` | `timnath-building-aerial.jpg` | Our new home (cropped to remove the foreground construction tarp) |
| `two-friends.webp` | `day-camp-two-friends.jpg` | The gift of time |
| `logo-color.png`, `logo-white.png`, `mark.png` | `brand/` | Header, footer, favicon |

## Judgment calls, and suggested edits to the org's copy

- The headline is brief option 1, "Specialized care for children with developmental disabilities," set in the org's light-and-bold caps. "Peace of mind" does not appear; the promise is carried instead by the child-first belief and the parent quote, both quoted exactly.
- Facts are tightened by cutting, in the org's words: ages 6 weeks to 18, home away from home, nurse oversight and training topics, sliding fee scale, 24 hours and up to 14 overnight days, milestone programs, one story and three times as many children. The one numbers sentence uses the 2024-25 Impact Report (163 children, 58,032 hours, 585 volunteers) in prose, not as a stat strip.
- "Kids grow up here" is a short heading line written for this concept from the brief's age facts. It is the only sentence on the page that is not drawn from the org's published words, apart from nav labels and buttons. The build should confirm it with the org or swap it for their phrasing.
- The aerial photo is cropped to the building and pond because the original foreground is a construction tarp and cones, which would read as unfinished beside "our new home."
- Suggested edits for the org, unchanged here: the three hero slides each name a benefit rather than the service; the FAQ building size and the campaign square footage disagree, so no size is stated; past event dates (Ball, Luncheon, Colorado Gives Day) should come out of the menu.

## Checks

`screens/shoot.mjs` serves the folder locally and captures `desktop-first.png` (1440x900), `desktop-full.png`, `mobile-first.png` (390x844 at deviceScaleFactor 2), and `mobile-full.png`, with reduced motion and a top-to-bottom scroll for full pages. It also reports `document.documentElement.scrollWidth <= innerWidth` at 1440, 1024, 768, and 390, all true in the final run. Screenshots were read back and the layout fixed from them (removed floating dots, aligned stone labels, replaced a tiny logo mark over the quote with the heart).
