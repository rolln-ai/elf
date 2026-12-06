# Art direction: Pull a Print

The site is a risograph press sheet. LAC is a co-op whose members teach printmaking, screenprint, and hang their own posters, so the page is printed the way their work is: flat inks on cream stock, overlapping where they cross, slightly out of register. The pitch and comps are in [../concepts/fable/concept-a/](../concepts/fable/concept-a/README.md).

## The sheet

- **Paper.** Cream `#F3EDE0` with a faint grain, drawn as an inline SVG noise texture. Section photos sit on a warmer `#EAE2D0`.
- **Slug line.** The strip a printer trims off runs across the top of every page. It reads "Lakewood Arts Council · Est. 1988", the sheet name, "4 inks" with four ink swatches, and a registration mark. It is hidden from screen readers.
- **Trim strip.** The same color bars and registration mark separate the shows sheet from the classes sheet on the home page.
- **Out of register, once.** The home headline and the 404 headline carry a hard sky offset (`.h1--reg`, `text-shadow: .07em .055em`). The offset is a second ink, not a glow. Every other heading prints flat in deep teal, so the offset stays a mark of the front sheet and not a filter.
- **Rules, not boxes.** Edges are 1.5px deep teal trim rules. Nothing has rounded corners except the round "Pull a print" sticker. There are no drop shadows. Raised things get a flat offset in a second ink, the way a misregistered plate looks.

## Inks

| Ink | Hex | Use |
| --- | --- | --- |
| Deep teal (key) | `#12303A` | All text, rules, and the key plate. It is the site teal `#335661` deepened |
| Sky | `#2FB4EE` | The LAC letters. Paths, posters, poster photos, and the home headline offset |
| Vermilion | `#E8541E` | Shapes, the underline, and the disc only |
| Vermilion fill | `#F0703C` | Fills that carry text, such as Donate |
| Sun | `#F6C445` | Paths, posters, and the photo ghost plate |

Measured contrast, deep teal on each ground: paper 11.9:1, paper-2 10.8:1, sun 8.6:1, sky 5.9:1, and vermilion fill 4.7:1. Deep teal on full vermilion is 3.8:1, so full vermilion never carries text. Paper on deep teal (the closing band) is 11.9:1. Words are never recolored. The one emphasis is a hand-drawn vermilion stroke under "make something."

## Type

- **Dela Gothic One** (OFL) for display: the headline, section heads, poster titles, type-only posters, and membership prices. It is wide and heavy like wood type, and not condensed.
- **Familjen Grotesk** (OFL, variable 400 to 700, with italic) for text. It replaces Hanken Grotesk from the pitch, as the brief asked. Its slightly ink-trapped shapes suit print, and it stays open at 17 to 18px.
- **Space Mono** (OFL) only for the press-sheet furniture: slug and trim lines, the breadcrumb, the edition number, the squeegee label, the "Original" button, and footer labels. Set in caps at 11 to 12px. Anything a visitor needs to read, such as dates, times, prices, and captions, is in Familjen Grotesk at 15 to 16px, with dates and prices in bold.

All three are self-hosted latin subsets in `public/fonts/`, with their OFL texts beside them. A metric-adjusted Arial Black fallback keeps the headline from jumping while Dela loads.

## Photos

- **Press prints.** Four of LAC's photos (the easel, a family class, Barb Tobiska at Open Studio, and two visitors) are separated into four ink plates by `scripts/prints.mjs`. The script uses a log-density solve, so the composite keeps faces warm and natural. The first screen shows one composite AVIF, which is the LCP image. The plates load only when someone reaches for the press.
- **Two-ink duotones.** Section photos are vermilion with a teal key, which reads as warm skin, not grey or blue. The full-color original appears on hover or with the "Original" button. Each one sits on a ghost plate in sun, sky, or vermilion, offset 10px.
- No type or ink shape ever sits on a face.

## Motion

- **The press** is the only animation that runs on request. A pull lasts about 1.25 seconds with an ease-in-out. The old print is cut away just ahead of the blade, and each ink follows a few percent behind the one before it, so the sheet is never blank. Each non-key plate lands 1 to 3.5px out of register in a new direction. The key plate stays put so faces hold their shape.
- **Hover.** Paths, posters, doors, and actions lift 2px onto a flat offset in a second ink. A poster's art scales up 4%.
- **Not built from the pitch:** the scroll-triggered "slide into register" on slugs and posters, and the "Hang it" offer after three pulls. Both added motion without helping anyone find a show or a class.
- **Reduced motion** turns off every transition, and the press swaps prints in one step.

## Layout

- **1440:** the headline and lede on the left, with Donate and Volunteer and then four paths. The press sits on the right. A ruled "On the press now" strip closes the first screen.
- **960:** the same, with the paths in two rows. The menu folds into a button below 1180px, while Volunteer and Donate stay visible.
- **390:** logo, Volunteer, Donate, and Menu in one row. Then the headline, the lede, and the two buttons. The press comes next, with the artist in the first screen, and then the four paths.

## Different from Days 1 to 5

The other days used photo-led heroes on white or dark grounds, soft serif or humanist faces, and card grids. This one is paper and flat ink, with a wide display face, an operable object in the hero, and posters instead of cards.

## Posters

Each current show prints as a poster cut from the show's own material, never from stock shapes. `scripts/posters.mjs` crops LAC's flyer or the show's artwork and prints it in two inks (sky or vermilion over teal) at 4:3:

- Handmade Gift Market: the dot and vase tiles from LAC's flyer, in vermilion.
- Aaron Edward Bradley and Gene Barber: Bradley's boardwalk and Barber's heron side by side, in sky.
- Artist's Choice: the poured-paint artwork on LAC's banner, in vermilion.
- Search and Find: no image is published, so the title is the image, set large in Dela Gothic over a heavy teal rule.

A new show without an `art` key prints as type, so an editor never needs an image to put a show up.

