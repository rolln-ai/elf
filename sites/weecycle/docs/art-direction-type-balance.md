# Art direction: type and balance pass

Branch `t3/weecycle-type-balance`, based on `t3/weecycle-custom-site`. Written Dec 1, 2026 (America/Denver) after Haydn's 8:41 AM review of https://elf-weecycle.vercel.app/: "This wee cycle site does not look good. Can you rework the design to be more balanced, and more modern fonts."

This document amends [art-direction.md](art-direction.md) ("Handed On"). Where they disagree, this one wins. Everything it does not mention stays as built. A separate builder implements it. This thread changes no site code.

## 0. What I looked at

Live preview, Dec 1, 1440×900 and 390×844, home and Get Help, plus the source for every page.

- **Home at 1440×900.** The H1 is Catamaran 900 at 151px, four lines down the left. The photo is 301×400px and floats in columns 8–10, beside lines two to four, with about 230px of empty paper on its right. The two doors are full-width slabs (teal, then ink) 113 and 163px tall. The ink door's title starts at y≈890, so the fold cuts through "Donate".
- **Home at 390×844.** The H1 is 56px. The photo is 109×144px and wedged against the "g" of "Connecting". The doors are two 121px slabs, and the ink door's title wraps to "Donate Gear & Get / Involved".
- **Journey, chapter 2.** Paper label boxes ("Cribs (non-drop side only, 2012 or newer)", "Car seats (accident-free)") are pinned to fixed percentages of a portrait photo. Their leader lines run across the volunteer's face and torso. The paper halo under each line breaks it into dashes wherever it crosses a light area.
- **Get Help at 1440×900.** The H1 is 151px 900 in the left half and the right half is empty. The hero photo starts at y=754, so nearly none of it is on the first screen. Every interior page with a photo has the same problem.

Verdict: the "Handed On" ideas (real photos, paper and ink, orange only for money, one idea per section) are sound. The failures are scale and weight. The Black display face is so large that nothing else fits beside it, so the photos shrink and the color becomes slabs to compete.

---

## 1. Type system

### 1.1 Families

| Role | Family | Axes used | Source | License |
| --- | --- | --- | --- | --- |
| Display and headings | **Bricolage Grotesque** (Mathieu Triay, 2023) | `opsz` 12–96 (automatic), `wght` 400–600. Pin `wdth` at 100. | `ofl/bricolagegrotesque/BricolageGrotesque[opsz,wdth,wght].ttf` in github.com/google/fonts | SIL OFL 1.1 |
| Text, labels, buttons, nav | **Atkinson Hyperlegible Next** (Braille Institute and Applied Design Works, 2025) | `wght` 400–600 | `ofl/atkinsonhyperlegiblenext/AtkinsonHyperlegibleNext[wght].ttf` and `…Italic[wght].ttf` in github.com/google/fonts | SIL OFL 1.1 |

Catamaran is removed from the site. The old static Atkinson Hyperlegible files are replaced by Atkinson Hyperlegible Next.

### 1.2 Why this pairing

- **Bricolage has a real optical-size axis.** At 80px (`opsz` ≈ 80) the counters tighten, the ink traps open and the spacing closes up, so a 600 weight looks firm without going Black. At 22–28px (`opsz` ≈ 22–28) the same face opens up and reads calmly. One family covers the H1 down to the H3 with no second display face and no manual tracking hacks. This is the "optical sizing and tighter, more refined weights" Haydn asked for, built into the font itself.
- **It is a grotesque, but not a neutral one.** Its drawing comes from 19th-century French grotesques: slightly irregular and a little warm. That suits an organization whose whole job is secondhand things handed from one family to the next. It is contemporary without the startup look of Geist or the Framer-template look of Satoshi and General Sans. We use it in a restrained way: wdth 100, weights 400–600, and no stunt sizes.
- **Atkinson Hyperlegible Next is a choice about WeeCycle's readers, not about style.** WeeCycle already chose Atkinson. The Next release (2025) is a redrawn, more contemporary grotesque with a variable weight axis and wider Latin coverage, including the Spanish accents that WeeCycle's families need. Its letterforms are disambiguated (I/l/1, O/0, rn/m) for low-vision readers. That matters on the pages parents read in a car line on a phone: distribution times, reservation rules, FAQs. It stays the text face. We just move to the better version.
- **AI-slop audit.** There is no Inter, Geist, DM Sans, Space Grotesk, Manrope, Plus Jakarta or Outfit, and no "serif italic accent word" in the hero (the Instrument Serif tell). The two faces have different jobs. One is a characterful display grotesque used at moderate weights. The other is an accessibility text face with a reason to exist here. Neither is the default stack of a marketing template.

### 1.3 Loading (self-hosted; the CSP stays `font-src 'self'`)

The public CSP and the security review require no third-party font hosts. Build the files once and commit them to `public/fonts/`.

```sh
# fonttools + brotli (pip install fonttools brotli), run outside the repo's src
U='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD'

fonttools varLib.instancer 'BricolageGrotesque[opsz,wdth,wght].ttf' wdth=100 wght=400:600 opsz=12:96 -o bricolage-inst.ttf
pyftsubset bricolage-inst.ttf --unicodes="$U" --layout-features='kern,ccmp,locl,mark,mkmk,case,tnum,lnum' --flavor=woff2 --output-file=public/fonts/bricolage.woff2

fonttools varLib.instancer 'AtkinsonHyperlegibleNext[wght].ttf' wght=400:600 -o atkn-inst.ttf
pyftsubset atkn-inst.ttf --unicodes="$U" --layout-features='*' --flavor=woff2 --output-file=public/fonts/atkinson-next.woff2

fonttools varLib.instancer 'AtkinsonHyperlegibleNext-Italic[wght].ttf' wght=400 -o atkn-it.ttf
pyftsubset atkn-it.ttf --unicodes="$U" --layout-features='*' --flavor=woff2 --output-file=public/fonts/atkinson-next-italic.woff2
```

- Size budgets, measured with these exact commands on Dec 1 (fonttools 4.x): `bricolage.woff2` is about 64 KB, `atkinson-next.woff2` about 19 KB. Budgets are ≤ 66 KB and ≤ 25 KB, with the italic ≤ 20 KB. Bricolage keeps only the features listed. With `*` it is 80 KB, mostly for fractions, superiors and ordinals the site never uses. Do not narrow `opsz`, because it saves only about 2 KB.
- Preload the two roman files in `Base.astro`, replacing the Catamaran and Atkinson preloads. Do not preload the italic. Ship it only if `grep -rn "<em>\|<i>\|font-style: italic" src` finds a use. If nothing uses it, leave it out.
- Copy `OFL.txt` for both families into `public/fonts/LICENSE-Bricolage.txt` and `LICENSE-AtkinsonNext.txt`. Delete `catamaran.woff2`, the three `atkinson-*.woff2` files and their license files.
- Keep `font-display: swap` and metric-matched fallbacks so CLS stays 0. Measure the overrides with `@capsizecss/metrics` or fontaine against Arial. Do not copy the Catamaran numbers.
- **Share images (satori)** need TTF, not woff2. Generate static instances for `scripts/` only: Bricolage `wght=600 opsz=96 wdth=100` and Atkinson Next `wght=400`. Re-render every OG card with the new H1 face. These files are build inputs and never ship to the browser.

```css
@font-face {
  font-family: 'Bricolage';
  src: url(/fonts/bricolage.woff2) format('woff2-variations');
  font-weight: 400 600;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Atkinson Next';
  src: url(/fonts/atkinson-next.woff2) format('woff2-variations');
  font-weight: 400 600;
  font-style: normal;
  font-display: swap;
}
/* + 'Bricolage Fallback' and 'Atkinson Next Fallback' on local('Arial') with measured overrides */

:root {
  --font-display: 'Bricolage', 'Bricolage Fallback', Arial, sans-serif;
  --font-body: 'Atkinson Next', 'Atkinson Next Fallback', system-ui, -apple-system, 'Segoe UI', sans-serif;
}
h1, h2, h3, h4, .t-display, .t-h1, .t-h2, .t-h3, .t-lede, .t-figure {
  font-family: var(--font-display);
  font-optical-sizing: auto; /* the default; never override opsz with font-variation-settings */
}
```

### 1.4 Scale

Eight sizes. Each fluid value is a single `clamp()` that lands exactly on the two checkpoints. The names replace `--statement`, `--title`, `--voice` and `--figure`.

| Token / class | 1440 | 390 | `clamp()` | Family · weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `--display` / `.t-display` | 80px | 45px | `clamp(2.75rem, 2rem + 3.3vw, 5rem)` | Bricolage 600 | 1.0 | −0.025em | Home H1, short interior H1s (≤ 4 words), campaign title. At most two per page. |
| `--h1` / `.t-h1` | 56px | 36px | `clamp(2.25rem, 1.75rem + 2.1vw, 3.5rem)` | Bricolage 600 | 1.05 | −0.02em | Long interior H1s (`size="title"`), the 404 H1 |
| `--h2` / `.t-h2` | 48px | 32px | `clamp(2rem, 1.45rem + 1.85vw, 3rem)` | Bricolage 600 | 1.08 | −0.02em | Section titles, journey chapter titles, "Donate Gear" link |
| `--h3` / `.t-h3` | 28px | 22px | `clamp(1.375rem, 1.2rem + 0.65vw, 1.75rem)` | Bricolage 600 | 1.18 | −0.01em | Pillars, event titles, door titles, FAQ summaries, tier names |
| `--lede` / `.t-lede` | 24px | 19px | `clamp(1.1875rem, 1rem + 0.6vw, 1.5rem)` | Bricolage 400 | 1.38 | −0.005em | Ledes, journey chapter sentences, quotes, the Donate "sounds" list |
| `--body` | 18px | 17px | `clamp(1.0625rem, 1rem + 0.15vw, 1.125rem)` | Atkinson Next 400 | 1.6 | 0 | Body copy, lists |
| `--small` | 15px | 15px | `0.9375rem` | Atkinson Next 400 | 1.45 | 0.005em | Door descriptions, captions, event meta, footer |
| `--label` / `.t-label` | 14px | 14px | `0.875rem` | Atkinson Next 600 | 1.3 | 0.01em | Labels, table heads, crumbs. Sentence case. Never all caps. |
| `.t-figure` | 96px | 56px | `clamp(3.5rem, 2.6rem + 3.8vw, 6rem)` | Bricolage 500 | 1.0 | −0.03em | Impact numbers, About "2007" |
| Buttons | 17px | 17px | `1.0625rem` | Atkinson Next 600 | 1 | 0.005em | All `.btn`, the mobile bar |
| Nav | 16px | 16px | `1rem` | Atkinson Next 500 | 1 | 0 | Header links |

Rules:

- **No weight above 600 anywhere.** There is no 700, 800 or 900 in display, buttons, nav or event dates. `strong` in body text is Atkinson Next 600.
- **No weight animation.** Remove the `heavier` keyframes (impact figures) and the `weigh` keyframes (journey titles).
- **Measure.** Body ≤ 66ch, ledes ≤ 34ch, H1/H2 governed by their columns, `text-wrap: balance` on headings and `pretty` on paragraphs (already global).
- **Color.** Type is ink (`#2b1e36`). Secondary text is plum. Nothing typographic is orange except the orange-deep text-link hover that already exists. "wee ones" in the H1 is no longer orange (see §2).

---

## 2. Home hero

### 2.1 Desktop (≥ 900px), checked at 1440×900

Twelve-column grid. Content is 1312px wide (§5 margins), with 32px gutters and 80px columns.

```
| cols 1–7 (752px)                                   | 8 | cols 8–12 → photo (528px)  |
|  Connecting                       ← cap top = photo top                           |
|  wee ones to                                         |   ┌──────────────────────┐  |
|  baby essentials            (80px / 600 / lh 1.0)    |   │                      │  |
|                                                      |   │  baby-and-mom.jpg    │  |
|  WeeCycle’s mission is to recycle essential baby     |   │  4:5, cover,         │  |
|  gear and match it to Colorado families in need.     |   │  object-position     │  |
|                                     (lede, 24px)     |   │  50% 30%             │  |
|                                                      |   │                      │  |
|                    (air)                             |   │                      │  |
|  ▬▬▬▬▬▬ teal 3px ▬▬▬▬▬▬▬   ▬▬▬▬▬▬ ink 3px ▬▬▬▬▬▬▬    |   │                      │  |
|  Find Help & Support [→]   Donate Gear &        [→]  |   │                      │  |
|  Diapers, wipes, baby…     Get Involved              |   │                      │  |
|                            Donate gear, donate…      |   └──────────────────────┘  |
|                     ← door bottoms = photo bottom →                                 |
```

- **Split: 7/5.** The text block takes columns 1–7. The photo takes columns 8–12 (`grid-column: 8 / -1`), so its right edge sits on the wrap's right margin. Nothing floats and there is no empty column to its right.
- **Photo.** `baby-and-mom` (1928×2560). Use `aspect-ratio: 4 / 5`, `object-fit: cover`, `object-position: 50% 30%`, width 100% of the column (528px → 660px tall). Cap the height for short laptop windows: `height: clamp(520px, calc(100svh - 220px), 660px)`, so the whole hero, doors included, stays above the fold at 1440×780 as well as 1440×900. `sizes="(max-width: 899px) calc(100vw - 32px), 37vw"`, `widths={[480, 640, 900, 1200]}`, `loading="eager"`, `fetchpriority="high"`. No caption on the hero. The alt text stays.
- **Headline.** "Connecting / wee ones to / baby essentials" as three fixed spans (`display:block`). That gives the same three lines at both breakpoints, with the longest line ("baby essentials") measured at about 527px at 80px. That leaves about 225px of air before the photo, which is intended. The size is `--display`, 80px, Bricolage 600, all ink. Remove the `.wee` orange-deep span (D8: orange means money). Remove the nested 12-column grid inside the H1.
- **Alignment.** The left block is a grid that stretches to the photo's height: `display:grid; grid-template-rows: auto auto 1fr auto; align-self: stretch`. Row 1 is the H1, row 2 the lede, row 3 air, row 4 the doors.
  - The H1's cap top lines up with the photo's top edge. Use `text-box: trim-both cap alphabetic` on the H1. Where `text-box` is unsupported (`@supports not (text-box: trim-both cap alphabetic)`), use `margin-top: -0.16em` and verify it within 2px.
  - The bottom edge of the doors lines up with the photo's bottom edge, which the grid stretch does for you.
- **Lede (new on home, WeeCycle's own sentence).** "WeeCycle’s mission is to recycle essential baby gear and match it to Colorado families in need." This sentence is already on About and in the meta description. It goes 32px under the H1, uses `--lede` and is limited to `max-width: 34ch`. It gives the left column a second voice so the space between the H1 and the doors reads as air, not as a gap.
- **Doors and CTAs.** See §4.1. In the hero they sit side by side in two equal 360px columns with a 32px gutter, inside columns 1–7.
- **Spacing.** Hero top padding is 48px below the header at 1440 (24px at 390). The hero ends at the photo bottom. The next section (campaign) starts after `--section` (128px). With the header at 72px and the demo note at 29px, the photo runs from y≈149 to y≈809 at 1440×900.

### 2.2 Phone (< 900px), checked at 390×844

Stacked in one column, 16px margins.

1. H1, `--display` 45px, same three spans. "baby essentials" measures about 311px, which fits 358px. If the fallback font is wider before the swap, the span simply wraps. The metric-matched fallback keeps that from shifting layout.
2. 24px gap, then the photo at full content width (358px). Use `aspect-ratio: 3 / 2` (358×239), `object-fit: cover`, `object-position: 50% 18%` so the parent's face and the baby's face both stay in frame. It is no longer a 109px thumbnail tucked beside the type.
3. Lede: hidden below 600px (`display:none`). The doors already say what WeeCycle does, and the phone budget goes to the doors.
4. 24px gap, then the doors stacked, full width, 12px apart (§4.1).

Expected positions: header bottom ≈124 (demo note 47, header 77), H1 148–283, photo 307–546, help door 570–680, involved door 692–804. Both doors are fully above 844. The sticky "Get help / Get involved" bar still waits for `[data-bar-after]` (the doors) to leave the screen.

### 2.3 Between 900 and 1100px

Keep the 7/5 split. The photo's clamp and the type clamps scale down together. Below 900 the stack takes over. Check 1024×768. The hero must not overflow, and the involved door title may wrap to two lines.

---

## 3. Warehouse photo annotations (all journey chapters)

**Decision: remove every on-photo annotation.** That means the `<svg class="leads">`, the leader paths, the halo paths, the anchor dots, the absolutely positioned `.labels`, the `draw` and `appear` keyframes, and the `ax/ay/lx/ly` coordinates in `Journey.astro`. A label pinned to a percentage of a photo can't know where a face is, and these photos are of real volunteers and families.

The facts stay, because they are WeeCycle's own content (D2: no cuts). They become a plain list in the chapter's **text column**, under the chapter sentence, on every screen size:

```
We Collect                                   (h2, 48/32)
WeeCycle collects new and gently used baby   (lede)
gear during Gear Collection events held at
our Warehouse weekly.
──────────────────────────────────────────── hairline
5590 Joliet St., Denver                      (--small, ink)
──────────────────────────────────────────── 
Tuesdays 9 a.m. to noon                      
──────────────────────────────────────────── 
…
```

- Markup: `<ul class="facts rows">` under `.ch-text`, 24px below it, `max-width: 34ch`. Each `li` uses `--small`, Atkinson Next 400, ink, with `padding-block: 10px` and a hairline under it. Reuse the `.rows` pattern with the smaller padding. There is no marker dash, because the hairline is the marker.
- Same data as today: chapter 1 gets the address and hours, chapter 2 the two most-needed items, chapter 3 "Over 160 partner organizations statewide", chapter 4 the first two need-to-know lines. Rename the `labels` field to `facts` and drop the coordinates.
- The photo's `figcaption` stays one sentence, as now.

**Journey stage.** This fixes the "small photo in a void" problem there too.

- Text is in columns 1–5 and the stage in columns 7–12 (642px at 1440). Column 6 is the gutter of air.
- Every stage photo sits in the same **square frame**: `aspect-ratio: 1`, `width: 100%`, `max-height: 72vh`, `object-fit: cover`. Each photo fills its column, and the frame no longer jumps between portrait and square images. Object positions:
  - `gear-drive-strollers`: `50% 50%`. It is 600px native, so a square 642px frame upscales it 1.07×. That's accepted at desktop only. Drop the `native` max-width special case.
  - `warehouse-diapers`: `50% 28%`. Keeps the volunteer's face and hands with the Huggies stack behind her.
  - `distribution-table`: `50% 50%` (already square).
  - `stroller-market`: `50% 40%`.
  - `toddler-wagon-diapers`: `50% 35%`.
- `sizes="(max-width: 899px) calc(100vw - 32px), 45vw"`, widths `[480, 760, 1100]`.
- Keep the sticky stage and the photo hand-off animation. Reduce the translate in `pass`, `pass-first` and `pass-last` from ±10% to ±4%. Chapter titles no longer change weight.
- On phones, keep the stacked chapters, use the same square frame at full width capped at `max-height: 60svh`, and put the facts list under the sentence.

---

## 4. Color panels

### 4.1 The two doors (home hero)

They stop being full-width slabs. Each door is a paper block whose color shows up in two small, exact places: a 3px top rule and a 44px arrow chip. The meaning stays (teal = help, ink = gear / get involved), and the weight drops by about 90% of its painted area.

```
▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬ 3px, door color, full door width
                                    ┌────┐
Find Help & Support                 │ →  │  44×44, radius 6px, door color fill
                                    └────┘
Diapers, wipes, baby food, formula and baby gear
for Colorado families. No documentation is required.
```

| Part | Help door | Involved door |
| --- | --- | --- |
| Background | paper (none) | paper (none) |
| Top rule | `border-top: 3px solid var(--teal)` | `border-top: 3px solid var(--ink)` |
| Title | `--h3` (28/22), Bricolage 600, ink | same |
| Title wrap | "Find Help & Support" is one line (261px at 28px) | "Donate Gear & Get Involved" (357px at 28px) wraps to two lines at desktop inside the 300px title cell and fits one line on phones (282px at 22px). That is fine on paper. |
| Text | `--small` 15px, plum, `max-width: 40ch` | same |
| Arrow chip | 44×44, `background: var(--teal)`, ink arrow | 44×44, `background: var(--ink)`, paper arrow |
| Hover/focus | rule → 6px (with `margin-top: -3px` so nothing shifts), chip → `--teal-hover`, arrow moves 4px | rule → 6px, chip → plum, arrow moves 4px |

- Layout inside a door: `display:grid; grid-template-columns: 1fr 44px; column-gap: 16px; row-gap: 8px; padding-top: 20px`. The title is in row 1, col 1. The chip is in row 1, col 2, `align-self: start`. The text is in row 2, spanning both columns.
- The whole door is the link (as now). The focus ring is the global teal-deep ring.
- Neither door is orange (D8). The involved door is never teal.

### 4.2 The "Donate" strikethrough/overlap glitch: diagnosis and fix

**Diagnosis (reproduced on the live preview, 1440×900).** There is no `text-decoration`, pseudo-element or background on the door. Computed `textDecorationLine` is `none` on `.door-involved` and `.door-title`, and `::before`/`::after` are `none`. The glitch is a clipping artifact from two things.

1. **The sticky header slices it while scrolling.** `.site-header` is `position: sticky`, on an opaque paper background, `z-index: 50`, and gets a 1px `--hairline` bottom border once `.scrolled` is set. At scrollY ≈ 840 the header's bottom edge (y=76) crosses the first line of "Donate Gear & Get" (white Catamaran 900 at 51.84px, line box y=50–99). The paper header hides the tops of the letters, the hairline runs straight across them at about x-height, and what's left looks like white text with a line through it. That is the "strikethrough" in Haydn's screenshot.
2. **The fold cuts it on first load.** On a 1440×900 first screen the ink door's title starts at y≈890, so the bottom edge of the window shows a 10px band of white letter tops on ink. It reads as the same kind of overlap.

The slab design made both worse: 52px Black white-on-ink letters, a hard 1px line, and a door that straddles the fold.

**Fix (all four parts are required):**

1. The door is replaced by §4.1. Its title is 28px Bricolage 600 **ink on paper**, so there is no white display type on a dark field for the header to cut.
2. The doors live inside the hero and end at the photo's bottom edge. At 1440×900 and 1440×780 the doors must be fully above the fold, and at 390×844 both doors must end above y=844 (§2.2).
3. Header: on `.scrolled`, drop the paper header to 64px tall (from 72px) and keep a 1px hairline at `rgba(43,30,54,0.12)` (weaker than the 0.18 content hairline). Leave `z-index` and stickiness alone. Ink-on-paper text sliding under paper now just disappears cleanly.
4. Acceptance: scroll the home page in 10px steps from 0 to 1200 at 1440×900. No frame shows a line crossing light-on-dark text under the header.

### 4.3 The ink impact section (home)

The full-bleed ink section goes away. It is the third slab on the home page, and its 230px peach figures repeated the size problem.

- Impact moves to paper as a normal section, with the title (`--h2`) in columns 1–5.
- The figures form a 2×2 ledger in columns 7–12 at desktop, stacked on phones. Each cell has a hairline on top, the number in `.t-figure` (96/56, Bricolage 500, ink, `font-variant-numeric: tabular-nums`) and the label in `--small`, plum, underneath. "7,112,288" measures about 335px at 96px.
- The foot note and the "Impact by year and annual reports" link sit under the ledger in `--label`.
- Peach is no longer used for type anywhere. It stays only as the focus-ring color on the remaining ink surfaces (§4.5).

### 4.4 Mobile action bar

It goes from an ink strip to paper.

- Bar: `background: var(--paper)`, `border-top: 1px solid var(--hairline)`, 8px padding (plus the safe area).
- "Get help": teal fill, ink text. "Get involved": ink fill, paper text. Both are 48px tall, Atkinson Next 600 at 17px.
- Behavior is unchanged: it stays hidden until the doors scroll off.

### 4.5 Ink that stays

Ink fill is allowed on: the default `.btn` (non-money, non-help actions), the involved door's arrow chip, the mobile bar's "Get involved" button, the partner filter's checked segment, and the demo-note strip at the very top. The demo note is a required disclosure, so it stays ink at 28px (one line at 1440, `--small` 13px type). Nothing else gets an ink or teal background wider than a button.

---

## 5. Site-wide layout, spacing and components

### 5.1 Grid and rhythm

```css
:root {
  --max: 1440px;                          /* outer */
  --margin: clamp(16px, 4.45vw, 64px);    /* 64 at 1440, 17 at 390 → content 1312 / ~356 */
  --gap: clamp(16px, 2.2vw, 32px);        /* 32 at 1440, 16 at 390 */
  --section: clamp(72px, 3.4rem + 5vw, 128px); /* 128 at 1440, ~74 at 390 */
  --s1: 4px; --s2: 8px; --s3: 12px; --s4: 16px; --s5: 24px; --s6: 32px; --s7: 48px; --s8: 64px; --s9: 96px;
}
.section { padding-block: calc(var(--section) / 2); }  /* adjacent sections sum to one --section */
```

- Twelve columns everywhere ≥ 900px. One column below 900px.
- Vertical spacing uses the 4px scale only. Standard pairs:
  - label → title: 16px
  - title → lede: 24px (16px phone)
  - lede → body or list: 32px (24px)
  - body → actions: 32px (24px)
  - photo → caption: 10px
  - between list rows: hairline plus 16–20px padding (22/18px on event rows)
- **The section title pattern** for every interior section is title in columns 1–4 and content in columns 6–12 (the current pages use 1–4 / 5–12). Column 5 is air, which balances the page better than butting the content against the title. Below 900px the title stacks above the content with 24px between.
- **One idea per screen** still holds, but no section should leave more than about 40% of a 1440×900 screen as empty paper beside a single element. If a section has one short element, put it in the 4/6 title pattern instead of letting it sit alone.

### 5.2 Buttons and links

- `.btn`: 48px tall (was 56), `padding: 0 20px`, radius 6px, Atkinson Next 600 17px, arrow glyph 0.85em with a 10px gap. Fills: ink (default), `.btn-give` orange with ink text (money only), `.btn-help` teal with ink text. No 64px "big" variant. Remove `.give-funds .btn { min-height: 64px; font-size: 1.35rem }`.
- The header Donate button: 40px tall, 16px, orange.
- `.link`: Atkinson Next 600, with the 2px underline as built.
- At most one filled button per screen, excluding the header and the mobile bar (as before).

### 5.3 Photos

- Photos fill their grid column. Use a fixed aspect ratio per placement and `object-fit: cover` with an explicit `object-position`. The "uncropped" rule in art-direction.md (§2 idea 2 and the interior-page photo rule) is replaced by "crop to the column, never to a face": the builder checks each crop at 1440 and 390 and adjusts `object-position` so no head is cut.
- Still banned: masks, frames, tilts, stickers and duotones. Captions keep the museum-label style, now in `--small` 600, plum.

### 5.4 Header and footer

- Header: 72px tall (64px once scrolled), logo at 150px wide (132px on phone), nav in Atkinson Next 500 16px with 28px between items, and the active item marked by a 2px ink underline 6px below the baseline. Donate is the orange button.
- Footer: same structure. Swap the type to the new tokens (headings `--h3`, body `--small`) and drop any 800/900 weights.

### 5.5 Shared components

| Component | Change |
| --- | --- |
| `PageHero` | See §6.1. |
| `EventList` | Date (`Dec 2`) in `--h2` Bricolage 500, ink, tabular numbers (was 900). Place line in `--h3`, venue in `--lede` 400. Meta in `--small` plum. Row layout unchanged. On the home page, columns 1–4 title and 6–12 list. |
| `VillageTiers` | Amounts in `--h3` Bricolage 600 (was 900). Rows on hairlines. The orange "Join" button stays (money). |
| `details.faq` | Summary in `--h3`. "+"/"−" glyph in Atkinson Next 400 at 24px. |
| `.ticks` lists | Keep the short-rule marker, 1.5px thick. |
| `Journey` | §3. The closing "give" row: "Donate Gear →" in `--h2` (was `--title` 900) in columns 1–6, hours in `--small`. The orange `.btn-give` "Donate" is standard 48px in columns 8–12, aligned to the same baseline as the "Donate Gear" text. |
| Campaign (home) | Label, then the title in `--display` across columns 1–8, then a 7/5 row: body (`--lede`) plus the orange "Donate today" plus the deadline in columns 1–6, and the photo (`eoy-3`, square, 528px, no upscale since the source is 1024) in columns 8–12. The pillars stay three columns on hairlines with titles in `--h3`. |

---

## 6. Interior pages

All pages are checked at 1440 and 390. The rules in §5 apply everywhere. Below is what is specific to each page.

### 6.1 `PageHero` (every interior page)

There are two layouts, picked automatically from the photo's orientation (the component already computes `portrait`).

**A. Portrait photo: 7/5 split, like the home hero.** Used on Get Involved (`volunteer-group`), Volunteer (`young-volunteers`) and Gear Donations (`sorting-clothes`, 1000×1333: 528px wide, no upscale).
- Crumbs, H1, lede and action go in columns 1–7. The photo goes in columns 8–12 at 4:5, `object-position: 50% 30%`, with the same height clamp as the home hero and the caption under it.
- The H1 cap top aligns to the photo top, and the action's bottom aligns to the photo's bottom through the same stretch grid.

**B. Landscape photo: title row plus wide photo, in the first screen.** Used on Get Help (`drive-thru-distribution`), About (`team-at-van`), Programs (`van-market`) and Donate (`handing-diapers`).
- Row 1: crumbs, then the H1 in columns 1–7. The lede and action go in columns 8–12, bottom-aligned to the H1's last baseline (`align-self: end`). This is the Walton/Opportunity balance: the statement on the left, the reading on the right, both resting on one line.
- Row 2, 48px below: the photo across columns 1–12 at `aspect-ratio: 21 / 9`, `object-fit: cover`, with the caption under it. At 1440×900 the photo starts at about y≈470, so at least 400px of it is on the first screen (it is at y=754 today).
- Object positions: `drive-thru-distribution` `50% 55%`, `team-at-van` `50% 40%`, `van-market` `50% 50%`, `handing-diapers` `50% 35%`.
- On phones it all stacks: crumbs, H1, lede, action, then the photo at `3 / 2`.

**C. No photo.** Used on Contact, Distribution Calendar, Partner Login, Used Car Seat and 404. The H1 goes in columns 1–8, with the lede and action under it in columns 1–7. On Contact, the contact list (`dl`) goes in columns 8–12, top-aligned with the H1, so the first screen isn't half empty.

**H1 size.** Use `--display` when the title is 4 words or fewer (Get Help, About Us, Get Involved, Volunteer, Programs, Contact Us, Gear Donations, Distribution Calendar, Partner Login). Use `--h1` (56/36) for longer titles: Donate ("You give hope, comfort and a strong start for every child"), Used Car Seat, 404 and Partners if it runs long. Replace the `size` prop's meaning: `'display' | 'h1'`, with the default picked by word count.

### 6.2 Page notes

- **Donate** (`/donate/`). Hero layout B with H1 `--h1`. Its "Donate Today" button keeps pointing where D13 sends it: while the holiday campaign is on, it goes to `https://secure.qgiv.com/for/v5thab/`. The builder must not regress this. The "sounds" list: items in `--lede` with hairlines between them, in columns 6–12. The section title in `--h2`, columns 1–4. Our Village ledger as in §5.5. "More Ways to Give" uses the 4/6 title pattern.
- **Get Help** (`/get-help/`). Hero B, teal "Distribution Calendar" plus the partners text link. "What you need to know" (9 rows) stays as a full hairline list in columns 6–12. Events use the 4/6 pattern. FAQ summaries in `--h3`.
- **Distribution Calendar** (`/get-help/distribution-calendar/`). Hero C. The full `EventList` takes columns 1–8, and "What you need to know" sits in a sticky aside in columns 10–12 (`position: sticky; top: 96px`) at desktop, under the list on phones. This is the page families use most, so dates must scan: `--h2` dates at 500 weight, left-aligned on one column edge.
- **Partners** (`/get-help/partners/`). Hero C (or B if a photo is added later). The filter disclosure keeps D3 behavior. Restyle the segments to 40px, Atkinson Next 600 15px, 1px ink border, with ink fill when checked. Partner names in `--h3`, descriptions in `--small`. Directory rows on hairlines in columns 1–12 with a 4/8 internal split (name and city | description and links). Remove any 900 weight from the index letters, and use `--h2` 500 for those.
- **Get Involved** (`/get-involved/`). Hero A. The three door rows (gear, time, funds) use the §4.1 door anatomy without color chips. They are ink-ruled rows with an ink arrow chip, because all three are "get involved" doors. The exception is the funds row, whose chip is orange because it links straight to a donation form. Rows sit in a 3-up grid at desktop and stack on phones.
- **Gear Donations** (`/get-involved/gear-donations/`). Hero A. The hours `dl` goes beside the action in the hero's left column as a 2-column hairline table. The long sections (accepted, not accepted, checklist, locations, car seats, receipt) use the 4/6 title pattern. The accepted and not-accepted lists go side by side in columns 6–8 and 10–12 at desktop. No content is cut (D2).
- **Volunteer** (`/get-involved/volunteer/`). Hero A. Lauren's quote: the photo (`volunteer-lauren`, 761px square) in columns 1–5 and the quote in `--lede` at 28px (one step up: use `font-size: calc(var(--lede) * 1.15)`) in columns 7–12, with the name in `--label`.
- **About** (`/about-us/`). Hero B. The impact table: heads in `--label`, numbers in Atkinson Next 400 tabular at 18px, right-aligned, rows on hairlines. "2007" in `.t-figure` (500) in columns 1–4, beside the history text in 6–12. Team grid: 4-up at desktop, 2-up on phones, square photos, name in `--h3` at 22px, role in `--small`.
- **Programs** (`/programs/`). Hero B. The two program titles drop from `t-statement` to `--h1` (56/36), in columns 1–7, with the lede in 8–12 bottom-aligned (the same pattern as hero B). Primary action: teal "Find Help & Support".
- **Contact** (`/contact/`). Hero C with the `dl` on the right, as in §6.1. The contact values (phone, email, address) go in `--h3` 500 so they're easy to read and tap.
- **Events list on home** follows the 4/6 pattern (§5.5). Events must keep every row and field (D2).
- **404, Partner Login, Used Car Seat.** Hero C and `--h1`. No special layout.

---

## 7. Keep / remove

**Keep**

- Real WeeCycle photographs only, with alt text and museum-label captions.
- The palette and its meanings: paper, ink, plum, orange = money only (D8), teal = help only, peach only as a focus ring on ink.
- The donated-stroller journey (four chapters plus Taysia's quote), the sticky stage and the photo hand-off.
- One idea per section. Hairline rows. Short rules as list markers.
- All 708-path redirects, the S1–S12 security fixes, the CSP (`font-src 'self'`), noindex and the `X-Robots-Tag`, Lighthouse 100 mobile, CLS 0, and every live Qgiv link. That includes D13: `/donate/` "Donate Today" goes to `https://secure.qgiv.com/for/v5thab/` while the campaign is on. The campaign and journey Donate buttons also go to `/for/v5thab/`, and Our Village to `/for/ourvillage/`.
- All copy and event rows (D2). The only addition is the hero lede on home, which reuses WeeCycle's mission sentence.
- The CMS collections and settings files. `Journey` keeps reading facts from settings.

**Remove**

- Catamaran (files, `@font-face`, preload, license) and the static Atkinson files.
- Every weight above 600, the `heavier` and `weigh` animations, and `--statement`, `--title`, `--voice` and `--figure` (renamed per §1.4).
- The orange "wee ones" in the H1.
- The full-width teal and ink door slabs, the full-bleed ink impact section, and the ink mobile bar.
- On-photo labels, leader lines, halos, anchor dots and their keyframes.
- The floating 301px / 109px hero photo, and the nested grid inside the H1.
- The 64px "big" Donate button variant.
- The "never crop" rule (replaced by "crop to the column, never to a face").

## 8. Acceptance checks for the builder

Measure every page at 1440×900 and 390×844 (and the home hero at 1440×780 and 1024×768), and record the results in a new `docs/art-direction-type-balance-build-notes.md`.

1. 0 computed `font-weight` > 600 on any element.
2. 0 elements using a font family other than Bricolage, Atkinson Next or their fallbacks. `document.fonts` lists only those two (plus the italic if it ships).
3. Home hero: the photo's left edge is at column 8 and its right edge on the right margin, ±1px. H1 cap top = photo top ±2px. Door bottom = photo bottom ±2px. Both doors are fully visible at 1440×900, 1440×780 and 390×844.
4. 0 SVG leader lines or absolutely positioned labels over photos (`.leads`, `.labels` are gone).
5. The 10px-step scroll check in §4.2 passes.
6. No element with a teal or ink background is wider than 480px, apart from the demo note.
7. Font payload: preloaded fonts ≤ 90 KB together. Mobile Lighthouse 100 on `/`, `/donate/`, `/get-help/partners/` and `/about-us/`. CLS 0. LCP ≤ 2.5s.
8. Redirect check: 1,400 of 1,400 against the new deploy. Spot-check the Qgiv links above.
9. Re-render the OG cards with the new face, then visually check every page at both widths for crops that cut a head.

## 9. Open questions

None blocking. Two notes for WeeCycle later, neither of which stops the build:

- A larger photo of a gear drop-off would let chapter 1 avoid its 1.07× upscale (carried over from the build notes).
- If WeeCycle has its own brand-guide display face, it would override §1. Their current site uses Catamaran only as a web font, with no brand guide on record, so we proceed with Bricolage.
