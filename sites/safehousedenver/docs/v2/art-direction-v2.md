# SafeHouse Denver v2 art direction: "Their site, done well"

Written Dec 3, 2026 (Fable 5.2, art direction and build in one thread). This replaces the look described in [`../art-direction.md`](../art-direction.md) ("Under this roof"). Content, safety behaviour, redirects and security are unchanged from v1.

Evidence for everything below is in [`compare/`](compare/): first screens and full pages at 1440×900 and 390×844 of the original site, Day 1, Day 2 and our v1, all captured Dec 3, 2026 before v2 was deployed.

## Why v2 exists

Haydn, the owner, on v1: "Their design looks way better than ours. Ours looks very similar to the past 2 websites we already made. The idea is to get variety." And: "maybe we just use their same image as the header but cleanup the rest of the page(s)?"

He is right on both counts. Put the three first screens side by side ([`compare/day1-weecycle-1440-first.png`](compare/day1-weecycle-1440-first.png), [`compare/day2-westsidecares-1440-first.png`](compare/day2-westsidecares-1440-first.png), [`compare/v1-safehousedenver-1440-first.png`](compare/v1-safehousedenver-1440-first.png)) and they are one template in three tints.

## What Day 1, Day 2 and v1 share

| | Day 1 WeeCycle | Day 2 Westside CARES | Day 3 v1 |
|---|---|---|---|
| Canvas | warm blush paper `#FBF4EF`-ish | warm cream `#F4F0E6`-ish | warm paper `#FAF6F1` |
| Top strip | near-black bar, small white text | near-black bar, small white text | near-black bar, small white text |
| Display type | large sentence-case display, tight tracking, dark ink | large sentence-case serif, dark ink | large sentence-case serif (Literata), dark ink |
| Pairing | display face + grotesk body | serif display + grotesk body | serif display + grotesk body (Hanken) |
| Hero | headline left in 3 lines, lede under it, action right or below | headline left in 2 lines, lede under it, cards right | headline left in 3 lines, lede under it, call panel right |
| Structure | 1px hairline rules above each block | soft rounded cards, hairlines | 1px hairline rules, no cards at all |
| Colour use | brand colour only on one button | brand colour only on buttons | brand colour only on one button and links |
| Buttons | rounded 8–12px, one filled per view | rounded 8–12px | rounded 12px, one filled per view |
| Density | quiet, small type below the headline | quiet | quiet, small type, nothing above 25px outside the h1 |
| Photo | one candid photo, right | row of portraits | none on the first screen |

Read as a list: tinted off-white ground, dark top strip, big sentence-case headline top left, a restrained editorial page under it held together with hairlines, the brand colour rationed to a single button. That is our house style. On v1 it also erased the organization: no photo, their purple reduced to a 40px logo and one button.

## What Haydn likes about the original

From [`compare/original-1440-first.png`](compare/original-1440-first.png) and [`compare/original-1440-full.jpg`](compare/original-1440-full.jpg):

1. **The hero.** A full-width photograph of a woman who looks strong, not hurt, with "I'M A SURVIVOR." in huge white Open Sans ExtraBold and hand-drawn purple tick marks around the letters. It says who the site is for in three words. It is the brand.
2. **Purple everywhere.** A purple bar on top, a purple Donate block, a purple band behind "SURVIVORS OF DOMESTIC VIOLENCE", purple cards, purple numerals, a purple half-footer. The page is unmistakably theirs from any scroll position.
3. **A loud uppercase voice.** Headings are ExtraBold capitals. One word of a heading sits in a filled purple box ("LATEST" NEWS, "HEALING" JOURNEYS).
4. **A plain white canvas** with square corners. No tint, no texture.
5. **Blocks, not rules.** Sections are solid fills and cards with pictures.

What is wrong with it, and what v2 cleans up: the hero lettering is cropped on a phone ("SURVIVOR" runs off both edges at 390px); the purple cards are rotated and the centred body text under them is small, bold and hard to read; heading sizes jump around; there is no quick exit that is always reachable at the top, no Spanish, and the safety content is several clicks deep; the lower half of the home page has a large empty gap; the footer is a split of unrelated blocks.

## The v2 system

White canvas, their purple in bands and blocks, their photo, their capitals. Square corners. Open Sans only.

### Palette (day)

| Token | Hex | Use |
|---|---|---|
| `--white` | `#FFFFFF` | page ground |
| `--purple` | `#8A4A95` | their brand purple as measured from their logo and bands. Bands, filled buttons, block cards, display headings |
| `--purple-deep` | `#6B2C76` | links and small purple text, button hover |
| `--purple-night` | `#2C1432` | footer band, quick-exit fill |
| `--lilac` | `#F5EEF6` | tinted blocks: cards, notes, table stripes |
| `--lilac-strong` | `#E6D5E9` | selected amount, hover on lilac blocks |
| `--ink` | `#221C25` | body text |
| `--ink-2` | `#5A5160` | secondary text |
| `--line` | `#DBD0DE` | card outlines |
| `--line-strong` | `#857A8A` | input borders |
| `--brick` | `#A32020` | form errors only |

Contrast pairs (WCAG 2.2, computed):

| Pair | Ratio | Passes |
|---|---|---|
| white on `--purple` `#8A4A95` (bands, buttons) | 6.0:1 | AA any size |
| `--purple` on white (display headings, 24px+ bold) | 6.0:1 | AA any size |
| `--purple-deep` on white (links, small text) | 9.3:1 | AAA |
| `--purple-deep` on `--lilac` | 8.2:1 | AAA |
| `--purple` on `--lilac` (card headings) | 5.3:1 | AA |
| `--ink` on white | 16.7:1 | AAA |
| `--ink` on `--lilac` | 14.6:1 | AAA |
| `--ink-2` on white | 7.5:1 | AAA |
| white on `--purple-night` (footer, quick exit) | 16.8:1 | AAA |
| `--line-strong` on white (input borders) | 4.1:1 | 3:1 non-text |

Their other purple, `#944499`, is 5.9:1 on white, so nothing needs darkening to reach AA. The deep purple exists for comfort on small text and for hover, not as a rescue.

### Palette (night)

v1's safety idea stays: when the phone is in dark mode the site is dark, with no toggle and nothing stored. Ground `#17111A`, raised blocks `#231A27`, text `#F1EAF3`, secondary `#C2B5C6`. Bands and filled buttons stay `#8A4A95` with white text (6.0:1). Purple text flips to `#D7ABDE` (9.5:1 on the night ground). The quick-exit fill flips to `#F1EAF3` with dark text. The hero photograph is not dimmed.

### Type

**Open Sans**, variable, weights 300–800, self-hosted (`public/fonts/open-sans-latin-wght-normal.woff2` and the italic, SIL OFL 1.1, Latin subset, 48 KB and 50 KB). One family.

Why Open Sans and not a "better" sans: the hero lettering is baked into their photograph in Open Sans ExtraBold. Any other face in the headings would put two different capitals alphabets a few pixels apart on the first screen. Using the same family makes the photograph and the page one piece of design. It is also the face on their print pieces and donation forms. This is a typographic point of view: it is theirs.

| Role | Size 390 → 1440 | Weight | Case | Line height |
|---|---|---|---|---|
| Display (home h1 in the band) | 30 → 52px | 800 | UPPERCASE | 1.05 |
| Page title (h1 in a page band) | 30 → 50px | 800 | UPPERCASE | 1.06 |
| News post title (h1 in a post band) | 28 → 40px | 800 | Sentence case: post titles run to 80 characters and are their authors' own wording | 1.15 |
| Section heading (h2) | 24 → 34px | 800 | UPPERCASE | 1.12 |
| Sub heading (h3) | 20 → 22px | 700 | Sentence | 1.25 |
| Lead | 19 → 22px | 600 | Sentence | 1.4 |
| Body | 17 → 18px | 400 | Sentence | 1.6 |
| Label, nav, buttons | 16px | 700 | Sentence, buttons UPPERCASE 15px +0.04em | 1.3 |
| Small | 15px | 400 | | 1.5 |
| Crisis number | 32 → 52px | 800 | tabular | 1.05 |
| Figures | 44 → 64px | 800 | tabular | 1 |

Nothing is smaller than 15px. Uppercase is for headings and buttons only; body copy, leads and list rows are sentence case so long passages stay readable (the original sets whole paragraphs in bold centred text, which v2 drops).

**The highlight.** Their "LATEST NEWS" device: one phrase of a section heading sits in a filled purple box with white letters. v2 uses it on section headings, once per heading, never on body text.

### Space, corners, lines

- 4px ladder as before. Section rhythm 64 → 112px. Gutter 20 → 48px. Page width 1200px. Reading column 44rem.
- **Corners are square.** Radius 0 on bands, cards, panels, photos. 2px on buttons and inputs, enough to stop them looking broken on a phone, not enough to read as rounded. The only pill is the language switch.
- No hairline rules between sections. Sections are separated by space, by a change of ground (white, lilac, purple) or by being cards.
- No shadows, gradients, blur, texture. Flat fills only.

### Components

- **Band**: a full-width `--purple` block with white text. Used for the home statement and crisis line, every inner page's title, the yearly figures ("In 2023", their latest published), and the call-to-action above the footer.
- **Page band** (inner pages): kicker, uppercase h1, lead, all white on purple, left aligned on the page grid.
- **Block card**: square, flat. Three kinds: purple fill with white text (the primary door), lilac fill with purple heading (other doors, services, steps), white with a 1px outline (forms, the donate panel). News cards are text only: no cover photographs.
- **Door**: a block card that is one whole link, with an arrow at the bottom. Stacked below 1100px.
- **Buttons**: uppercase 15px bold, 2px corners, 48px tall (56px for Call and Donate). Filled purple on white; white fill with purple text on a band; outline for secondary.
- **Disclosure**: an outlined box with a bold summary and a plus/minus mark in a purple square. Open state fills the summary lilac. A stack has 8px gaps.
- **Link rows**: lilac blocks with bold deep-purple text and an arrow, 8px apart.
- **Note**: lilac block with a 4px purple bar on the left.
- **Table**: purple header row with white text, lilac stripes.
- **Quote**: 22px semibold with two purple corner ticks, borrowed from the hand-drawn ticks around the hero letters.
- **Help aside**: a lilac card with the crisis number, a filled Call button and "On this page", sticky from 860px.
- **Donate panel**: a white outlined card that overlaps the bottom of the purple page band at desktop width, so the "Continue to give $100" button is on the first screen.

### Hero (home)

Their file, unaltered: `Screenshot 2026-03-29 at 10.04.53 PM.png`, 2500×1073, fetched at original resolution from their Squarespace CDN on Dec 3, 2026 and stored as `src/assets/hero/im-a-survivor.png`. The lettering and tick marks are part of the picture. The build writes AVIF and WebP at 960, 1280, 1600, 1920 and 2500px wide, plus a phone crop, and preloads the right one as the LCP image.

- **The lettering box** inside the file runs from x 345 to 2105 and y 358 to 871 (13.8% to 84.2% across, 33% to 81% down).
- **1440**: full width, 1440×490 (34vw), `object-fit: cover`, `object-position: 50% 14%`. The picture scales to 1440×618 and loses 18px off the top and 110px off the bottom: wall and the lower part of the shirt. Her whole head, all the lettering and the plant stay (changed after the v2 review, finding 1).
- **390**: a separate crop, the centre 2000px of the width at full height (x 250 to 2250), drawn at 390×209. All of "I'M A SURVIVOR." fits with a 19px margin left and 28px right. The original site crops the word on a phone; this is the main fix to their hero.
- From 1440 up the height grows with the width to a 600px cap.
- **Legibility without a gradient**: none is needed. The lettering is already white on a mid-grey wall and a black shirt, as they designed it. No text of ours is set on the photograph. The real `<h1>` and the crisis line sit in the purple band directly under it, white on `#8A4A95` at 6.0:1.
- Alt text: "I’m a survivor." with a short description of the photograph.
- No motion, no parallax, no fade-in.

### First screen, home

1440×900 from the top: preview note 60px, safety strip 48px, header 80px, hero 490px, then the purple band with "YOU WILL BE HEARD, BELIEVED AND SUPPORTED." on the left and the 24-Hour Crisis Line number with a white Call button on the right. At 390×844: note 60px, strip 38px, header 68px, hero 209px, the band with the statement, the number, and the fixed Call bar at the bottom.

### Safety furniture on a white and purple site

- **Quick exit** ("Leave this site ×"): fixed top right at every width, above every layer, first tab stop. Fill `--purple-night` `#2C1432` with white bold text and a 2px white ring. It is the one near-black object on the page, so it does not blend into any purple band or the white ground, and it is never the same colour as a donate or call button. Behaviour is untouched from v1.
- **Crisis line, desktop**: fixed beside the quick exit from 860px. White fill, 2px purple outline, the number in purple-deep.
- **Sticky call bar, phones**: fixed to the bottom below 860px. A dark `--purple-night` bar (so it separates from the purple bands) with one full-width white button, "CALL 24/7 (303) 318-9989". On the donate, contact and appeal pages the button is an outline so the page's own action leads. It unfixes at short heights (200% zoom) as in v1.
- **Preview note (DemoNote)**: the top strip, `--purple-night` with white text. It is ours, not theirs, so it is the dark neutral, not brand purple.
- **Safety alert strip**: directly under it, lilac with ink text and a bold "Safety alert:" in purple-deep. Both strips keep v1's reserved space on the right so the fixed tools never cover their text.
- **Header**: white, their logo at 52px (40px in v1, where it was hard to recognise), nav in bold ink, Donate as their purple block. Donate is filled only on pages with no filled action of their own in the first screen (home, news, contact, careers) and an outline elsewhere. The active language is a lilac segment. At night the logo is drawn white.

## Banned-pattern audit (BUILD_STANDARD "No AI-slop design")

- Purple gradients, glow, blobs: none. Purple is flat fills only.
- Glass, blur: none.
- Centred hero, three icon cards, CTA band: the hero is their photograph; the three doors are text blocks of different weights (one purple, two lilac) with no icons; left aligned.
- Emoji or check bullets: none.
- Inter or system fonts: Open Sans, chosen because it is the lettering in their own hero photo.
- Sparkles, orbs: none.
- Invented marketing copy: none. Every word is theirs or v1's reviewed text.
- Uniform rounded shadowed cards: corners are square, there are no shadows, and cards come in three fills.
- Fake stats or testimonials: figures and quotes are theirs, sourced.
- Unrelated animation: there is no decorative or scroll-driven motion. Press, hover colour and disclosure only.

Swap test: the photograph, the purple, the capitals in the same face as the photo's lettering, the highlight box and the tick marks are all taken from SafeHouse Denver's own site. Moved to another nonprofit they would be wrong.

## What is deliberately not carried over from the original

- Rotated cards and the skewed band: they cost legibility and break at phone widths.
- Their three stock photographs of mothers and children on the home cards and the stats band. The brief rules out victim stock imagery; the hero is the only photograph on the home page besides their own news covers.
- The handwritten "Hope. Healing. Connection." script: it would need a second remote or self-hosted font for three words.
- The bottom-right "ESCAPE SITE" button: the quick exit stays top right where the DV playbook and v1's tests put it.
