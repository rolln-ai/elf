# Lunch Notes

Volunteers draw flowers and smiles on the lunch sacks they send out of the Boulder kitchen. This homepage borrows their paper, marker strokes, and serrated edges for a lunch note framed by two photographs of a meal arriving home.

## Open the concept

Open [index.html](index.html) directly, or serve the folder at any path. All assets are local. No account, build, or connection is needed to read the page. The enrollment, program, volunteer, and donation links lead to the real services.

[Desktop opening](screens/desktop-first.png) · [Desktop page](screens/desktop-full.png) · [Phone opening](screens/mobile-first.png) · [Phone page](screens/mobile-full.png)

## Type and color

The curves of **Bricolage Grotesque** echo the rounded wordmark. At weight 770 and optical size 36 it has the heft of a broad marker while keeping space between letters. **Atkinson Hyperlegible Next** gives the phone number, times, and addresses distinct letter and numeral shapes. Body text starts at 18 px on phones and reaches 20 px at 1440, with 1.48 line spacing. Both variable fonts are local Latin subsets, with their [Bricolage](assets/Bricolage-OFL.txt) and [Atkinson](assets/Atkinson-OFL.txt) licenses.

| Token | Color | Job |
| --- | --- | --- |
| `--ink` | #262222 | Reading text, links, and focus outlines |
| `--quiet` | #6B5D5D | Hours beside the phone and the preview note |
| `--action` | #CB4828 | Buttons and emphasis in large type or marks |
| `--pressed` | #A33D3D | Link and button hover |
| `--paper` | #FFF6E2 | Lunch note surface |
| `--tape` | #FFDA89 | Pale amber backing for the volunteer section and smile |
| `--gold`, `--leaf` | #E1941E, #27A12A | Decorative marker strokes |
| `--rule` | #D6D3CE | Decorative dividers on white |

### WCAG contrast

| Foreground | Background | Ratio |
| --- | --- | --- |
| Ink | White, paper, or pale amber | 15.74, 14.64, or 11.72 to 1 |
| Quiet | White | 6.27 to 1 |
| White | Action or pressed button | 4.67 or 6.38 to 1 |
| Action | White, paper, or pale amber | 4.67, 4.34, or 3.48 to 1 |
| Pressed | White, paper, or pale amber | 6.38, 5.93, or 4.75 to 1 |
| Increased contrast action (#9B3017) | White, paper, or pale amber | 7.42, 6.90, or 5.53 to 1 |

On paper, orange is limited to large bold type, icons, and button fills. On pale amber it is a button fill. Focus has a white separation and a 3 px ink outline. Amber and green marks, tape, and stone rules carry no information. Forced colors hide the drawings and outline the buttons.

I sampled a 360 px square of the rendered paper in Chromium with its content hidden. The darkest pixel (#F2EAD8) still gave ink 13.14, orange 3.90, pressed 5.33, and increased contrast action 6.20 to 1. The texture only appears behind the opening and closing notes.

## Layout and motion

One 12-column grid sits inside 5% margins up to a 1344 px content width. The prints anchor to the outer three columns on each side of the six-column note. Only their outer edges bleed. On phones the prints share the first row and the note takes the full row below. The first row of navigation keeps Get meals and Donate together. Meal delivery, Menus, and Volunteer remain visible when the rest of the navigation collapses.

Delivery and giving share the same text and photo edges. The volunteer photo meets its amber background at the center line and reaches the window edge. The café and market use horizontal listings so addresses and hours can be compared directly. The text and photos stack at narrower sizes.

| Viewport | Shared edges in px, rounded | Note | Delivery photo |
| --- | --- | --- | --- |
| 1440 | 72 to 1368 | 396 to 1044 | 720 to 1368 |
| 1024 | 51 to 973 | 282 to 742 | 512 to 973 |
| 768 | 38 to 730 | 211 to 557 | 38 to 730 |
| 390 | 20 to 371 | 20 to 371 | 20 to 371 |

A smile draws beside [the real lunch sacks](assets/happy-sacks.webp) as they enter view. A heart finishes the note by the kitchen crew. Only SVG stroke length changes. CSS view timelines are gated on support and motion preference. Reduced motion and older browsers get both finished drawings. The only page JavaScript controls the small-screen menu, including Escape and focus return.

## Inner pages

| Page | How the idea continues |
| --- | --- |
| [Meal delivery](https://mowboulder.org/meals-menus/meal-delivery/) and [enroll](https://mowboulder.org/meals-menus/enroll/enroll-general/) | Start with the phone, sign-up hours, sliding scale, and delivery window on one note. Keep the phone visible beside the existing enrollment form. |
| [Menus](https://mowboulder.org/meals-menus/menus/) | Use the paper edge on a printable monthly menu with English and Spanish links above the dates. Keep special dietary information and holiday changes in text. |
| [Project Homecoming](https://mowboulder.org/meals-menus/project-homecoming/) | Use the house drawing for the five free meals. Pair eligibility with the separate recovery enrollment form and explain the option to continue. |
| [Volunteer](https://mowboulder.org/volunteer/) | Pair the packing counter and the delivery photograph. Lead with route length, age, and commitment, then show shifts and the existing Volgistics links. |
| [Give](https://mowboulder.org/give/) | Keep the kitchen crew and heart. Distinguish the one-time and recurring Qgiv links, followed by other ways to give. |
| [Eat Well Café](https://mowboulder.org/eat-well-cafe-boulder-lunch/) | Place the address, hours, and lunch menus beside a window table, with the café’s own logo. |
| [The Niche Market](https://mowboulder.org/boulder-corner-niche-market/) | Use the market logo and the pie photograph with the address, hours, and proceeds statement. Group product details by food. |
| [About](https://mowboulder.org/about-us/) | Start with the 1969 founding and a photograph of the delivery team. Connect the Canfield Street kitchen, volunteers, and annual reports through dated photographs. |

## Sources and editorial decisions

All photographs come from the [supplied inventory](../../docs/photos.md). The WebP files retain their source stems. The two opening prints are separate deliveries. No quotation is assigned to anyone pictured.

- [Laughing at the door](assets/delivery-laughing-at-door.webp) from Stories Showcase and [meal at the door](assets/client-at-door-with-meal.webp) from the 2025 annual report. I cropped the second around the face, sack, and tray.
- [Decorated sacks](assets/happy-sacks.webp) and [café diners](assets/cafe-table-two-diners.webp) from Stories Showcase.
- [Snowy delivery](assets/delivery-snow-three-laughing.webp) from Community Champions Week, [fruit pie](assets/fruit-pie.webp) from The Niche Market, and [morning packing crew](assets/morning-crew-packing.webp) from the blog.
- [Full logo](assets/logo-mowboulder.webp) from the original site header. The bag edge, paper texture, tape, and pen drawings are CSS and SVG decoration.

I used headline option three in the [brief](../../docs/brief.md), followed by the [home page mission](../../docs/crawl/home.md) to make the daily check and eligibility explicit. The closing heading comes from [About](../../docs/crawl/about-us.md). The price explanation ends at “Please call us to enroll.” The hours beside it are sign-up hours from About. I used the [delivery FAQ](../../docs/crawl/meals-menus__meal-delivery.md) for the delivery window. Its page description gives different times and should be reconciled before launch. I normalized the time format and used “to” for ranges.

The five-meal offer uses the [program’s eligibility text](../../docs/crawl/meals-menus__project-homecoming.md). The [driver description](../../docs/crawl/volunteer.md) ends after the route duration to keep driver shifts distinct from delivery times. The [café](../../docs/crawl/eat-well-cafe-boulder-lunch.md) and [market](../../docs/crawl/boulder-corner-niche-market.md) listings condense their addresses and hours. The prototype links to Qgiv directly and contains no forms, tracking, or remote embeds.

## Verification

From the repository root, run the following to repeat the captures and checks.

```sh
eval "$(fnm env)" && fnm use
pnpm install --frozen-lockfile
node sites/mowboulder/concepts/gpt/screens/shoot.mjs
```

[The script](screens/shoot.mjs) serves only the concept under a temporary local subpath and blocks off-site requests. It checks widths 320, 390, 768, 1024, 1280, and 1440, including horizontal overflow, first-screen phone visibility, 48 px targets, heading and alt coverage, destinations, focus, menu keys, and motion. First screens use 1440 × 900 at 1× and 390 × 844 at 2×. Full pages use reduced motion and CSS pixels after scrolling, decoding the images, and returning to the top.

I reviewed all four captures. A separate local axe pass reported zero violations at 320, 390, 768, 1024, and 1440, including the open menu where applicable. Background images required the separate contrast check above. Phone results are Chromium emulation. Live destinations were checked as link values only.
