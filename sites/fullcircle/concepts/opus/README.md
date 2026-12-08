# Signs on 7th Street

Concept by Claude Opus 5.5 for Elf Days, Day 8 (Dec 8, 2026). Homepage prototype only: open `index.html` directly or serve this folder from any path.

## 1. The idea

The homepage is the front wall of Full Circle's building at 115 E 7th St. in Leadville: grey clapboard, red-orange trim, windows that hold their own photos of kids and staff, and the round hand-painted signs that already hang on that wall in English and Spanish. Each round sign carries one thing people come for (the mission in both languages, Get help with the phone number, a mentor's story, the youth's own words), and its painted rim draws itself as a full circle when it comes into view.

Why it belongs to Full Circle and nobody else: the circle is their name and their logo (eight figures holding hands in a ring); the round bilingual signs and the trimmed windows are on their actual building (see `building-signs-migratory-species.jpg` and `building-front-winter.jpg`); and the mission sign on the wall already pairs "Our Mission" with "Nuestra Misión," which is language justice made physical. Swap test: grey siding with red-orange window trim and round two-language plaques is a picture of one building in one mountain town. Moved to another nonprofit's site it would read as a picture of Full Circle.

## 2. Type

- **Young Serif** (headings, sign lettering, names). A sturdy, slightly soft old-style serif that reads like painted sign lettering and echoes the serif on their real mission sign. It is warm without being cute, and it has a point of view at large sizes ("Full Circle of Lake County," "bend, breathe, bounce, shoot.").
- **Atkinson Hyperlegible Next** (body, buttons, nav). Designed by the Braille Institute for legibility, it handles long Spanish words and small type inside the round signs, and it suits an audience that includes many second-language readers. One side effect: its slashed zero shows in "(719) 486-2400." That is an intentional legibility feature of the face; if Full Circle finds it too technical, switch numerals or the phone line to Young Serif.

Both are SIL Open Font License fonts, self-hosted as Latin-subset woff2 files in `fonts/` (about 67 KB total). No Google Fonts request at runtime.

## 3. Palette

Taken from the building, the painted signs, the mural, and the logo.

| Token | Hex | Role |
| --- | --- | --- |
| `--wall` | `#D6DCE4` | Clapboard, page background (siding lines drawn with CSS) |
| `--trim` | `#C8401C` | Red-orange trim: window frames, section bands, header rule (decorative only) |
| `--trim-ink` | `#B23A16` | Trim when it carries text: utility bar, Get help buttons, phone on the Get help sign |
| `--purple` | `#5C2774` | Full Circle logo purple: links, Donate button, the give section |
| `--purple-deep` | `#47195C` | Hover for purple buttons and links |
| `--cream` | `#FBF7EF` | Sign faces, header, boards |
| `--paper` | `#F4EEE2` | "Inside the building" (staff section) |
| `--ink` | `#221B2B` | Body text |
| `--ink-soft` | `#4A4453` | Secondary text |
| `--night` | `#2B2A4A` | Footer, the mural's deep mountain blue |
| `--gold` | `#E8C766` | Accent on purple and night (quote, Donate button in the give section) |
| Rims | `#3B95A3` teal, `#C97A8C` rose, `#7B2E6E` plum, `#DDB03A` gold, `#C23A2E` red, `#E0874A` apricot | Sign rims and list rings, sampled from the real signs and mural. Decorative, never text. |

Contrast ratios checked with the WCAG 2.x relative luminance formula:

| Text on background | Ratio |
| --- | --- |
| ink `#221B2B` on wall `#D6DCE4` | 12.08 |
| ink on cream `#FBF7EF` | 15.60 |
| ink-soft `#4A4453` on wall | 6.78 |
| ink-soft on cream / paper | 8.76 / 8.10 |
| purple `#5C2774` on wall / cream / paper | 7.62 / 9.84 / 9.10 |
| white on trim-ink `#B23A16` (utility bar, Get help) | 5.98 |
| white on hover `#962F10` | 7.75 |
| trim-ink on cream (phone on the Get help sign) | 5.60 |
| white on purple (Donate) | 10.51 |
| cream / gold `#E8C766` / lilac `#E9DFF0` on purple | 9.84 / 6.40 / 8.15 |
| ink on gold (Donate in the give section) | 10.16 |
| cream / `#D9D3E8` / `#C4BED6` / gold on night `#2B2A4A` | 12.82 / 9.42 / 7.62 / 8.35 |

All text passes AA; nearly all passes AAA. The red-orange `#C8401C` is never used behind small text (white on it is 4.99, fine, but the darker `#B23A16` is used to keep margin).

## 4. Motion

- **The rims close.** Every round sign, staff portrait, and youth-answer plaque has a painted rim drawn as an SVG circle. When it scrolls into view, the rim paints itself around in one full turn (about 1.2 seconds, staggered a little across a row). It is the organization's name acted out, once, and then it stays still.
- **The logo turns one step.** Hovering the header logo rotates the mark 45 degrees, so the next figure in the ring of eight takes the top.
- **Signs straighten.** The youth-answer plaques hang a few degrees off, like hand-hung signs; hovering one straightens it.
- Buttons lift 1 px on hover.

With `prefers-reduced-motion: reduce`, every rim is drawn complete from the start, no transitions run, smooth scrolling is off, and nothing moves on hover except color. Without JavaScript the rims are also drawn complete, and the mobile nav shows as a plain list.

## 5. Inner pages

The whole site would be a walk along and into the building: outside pages on clapboard with windows and signs, inside pages on the warm paper of the interior, all with the same three actions in the header.

- **Get help** (`/get-help`, Spanish `/es/ayuda`): opens on one big Get help sign with the phone number and email, then the Self Referral Form embedded on the page itself (not three levels down), with "A member of our Family Resource Center Team will contact you within two business days" above the submit button. Below: Family Resource Center services, Immigrant Services, the language access paragraph, the FRC hours (once Full Circle confirms which set is right), and the partner agency referral form on its own sub-page. Stacy Contreras and Adriana Rodriguez pictured as the people behind it.
- **Mentoring** (`/mentoring`): Since 1991 at the top, the free-throw story sign, "What it takes" and "What Full Circle provides," Zulay Castrillon's portrait, the Become a Mentor application form embedded, then two small doors: Refer a youth (Google Form) and Report mentor hours (Salesforce).
- **Youth programs** (`/youth`): one arched window per age group (4th and 5th, 6th, 7th and 8th, high school) with its own sign: who can join, when it meets, transport and snacks, how to sign up. The youth focus-group answers as plaques. Angel Martinez as the face of the section. The CASEL competencies as a row of small signs with one line each.
- **Family and immigrant services** (`/families`): parenting classes (English and Spanish, dinner and childcare), 1:1 coaching, Growing Great Kids home visiting, the diaper program, and Immigrant Services (citizenship practice, DACA Information Nights, Know Your Rights, driver's license workshops) with the newsletter signup for workshop dates. Each service is a round sign on the left with details on the right.
- **Donate** (`/donate`): purple, inside the building. "You make hope possible in Lake County," the diaper program quote, one or two precise numbers from By the Numbers in sentences, then Donate, Become a Monthly Supporter, and (on Colorado Gives Day only) Schedule My Colorado Gives Gift, all to Colorado Gives. The "By the Numbers" report becomes its own readable page linked from here.
- **Spanish version** (`/es/`): a full mirror, not a stub. Every sign is set the way the real wall sets it, with the Spanish as the primary line; the mission and vision use Full Circle's own Spanish from `/nuestros-valores`. All other Spanish copy must come from Full Circle or a translator they approve. In this prototype the "Español" links point to `#`.

## 6. Notes

- **Copy:** every sentence of body copy is Full Circle's own, from the brief and crawl. Short headings, labels, and alt text are mine and kept plain. A few phrases are lightly condensed from their pages (for example the youth group descriptions and the mentor requirements list); quoted text is verbatim.
- **Em dashes in their quotes:** two quotes contain an em dash in the original. "Your steady support creates the kind of stability families count on" is quoted up to the dash, then their list continues after a colon. The free-throw story is quoted with an ellipsis after "The ball swished through," so their dash and the words "and something clicked" are left out. Haydn may prefer to keep their dash inside the quotation mark.
- **Photo pairing:** the 7th and 8th grade girls photo sits with Middle School (their own caption says so) and the teen circle with High school. The sledding photo is placed with 4th and 5th grade only for layout; the site doesn't say which group it shows. Confirm or swap.
- **Hours:** the footer set ("Monday-Thursday: 8:00am-4:00pm, Friday: CLOSED") is shown, per the brief. The site has two other sets; Full Circle should confirm one.
- **Numbers used:** 30 active mentors and the waitlist goal (mentoring), 57,668 diapers (donate). Both say "this year" as the report does and link to it. No stat strip.
- **Colorado Gives Day:** a "Today is Colorado Gives Day" line with the scheduling link shows only when the date in Denver is 2026-12-08, so the page reads correctly after today. The main Donate button always goes to the Colorado Gives donate URL.
- **Get help in the header** jumps to the on-page Get help section in this prototype; in the full site it goes to `/get-help`. The Self Referral Form link goes to their current `/family-resource-center` page, where the form lives today.
- **Links used:** Colorado Gives donate and organization pages, `tel:+17194862400`, `mailto:frc@fullcircleleadville.org`, `/mentor-match`, the referral Google Form, the Salesforce mentor-hours form, `/for-frc-partner-agencies`, `/family-services`, `/middle-school`, `/high-school`, `/blog`, `/in-the-news`, `/join-our-team`, `/bod`, Instagram, and Facebook.
- **Logo:** the PNG mark and seal from `photos/brand/` are used as WebP. A full build should redraw them as SVG.
- **Not used on the homepage:** board names, funders (they belong on an About page with "This institution is an equal opportunity provider" next to the Food Bank of the Rockies partnership), In the News items, and LIPS.
- **Sizes:** 17 images as WebP (about 1.8 MB), 3 font files (about 67 KB). The hero image is the largest at about 470 KB. The screenshots are saved as palette PNGs to keep the whole folder near 5 MB.
- **Screens:** `screens/` holds the four required PNGs and `shoot.mjs`, which also checks every width from 320 to 1600 px for horizontal scroll (none).
