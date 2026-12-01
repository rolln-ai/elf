# Art direction: modernization pass

Branch `t3/weecycle-modernization-2026`, based on `t3/weecycle-custom-site` at `6dd427e`. Written Tuesday, Dec 1, 2026 (America/Denver) after Haydn's 9:58 AM note on https://elf-weecycle.vercel.app/ (deploy `dpl_9aVDDsn3XSrsynDjWDhjMeBLsBCB`): "Better but it still feels like the weecycle site could use more modernization. Can you give it another pass."

This document amends [art-direction-type-balance.md](art-direction-type-balance.md), which amends [art-direction.md](art-direction.md). Where they disagree, this one wins. Anything it does not mention stays as built. A separate builder implements it. This thread changed no site code.

The builder records results in a new `docs/art-direction-modernization-build-notes.md`, in the same shape as [art-direction-type-balance-build-notes.md](art-direction-type-balance-build-notes.md).

---

## 0. What I looked at

I checked the live preview on Dec 1 at 1440×900 and 390×844 in the T3 preview browser (viewport emulation, not a physical phone), read the source for every component the pass touches, and reviewed the reference pack from Nov 30 (`design-references/` on `origin/t3/weecycle-art-direction`; it never merged into the build branch). Screenshots of the current state are in [art-direction-modernization/](art-direction-modernization/). They are 1280-wide captures of a 1440×900 viewport, so multiply pixel positions in the images by 1.125 to get CSS pixels.

![Home at 1440×900 today](art-direction-modernization/now-d-home-hero.jpg)

- **Home hero, 1440.** H1 at 80px in columns 1 to 7. The photo is 528×660 and sits inside the margins on a flat field. The lede ends at y 459, the door rules start at y 636, and the 177px between them is empty (review S1). The whole first screen is inset, centred and static. Nothing reaches an edge, so nothing feels confident.
- **Home hero, 390.** It works. The H1 is 45px, the 3:2 photo sits inside 16px margins, and both doors end at y 784. It is also the most generic screen on the site: a headline, a framed picture, two rows.

![Get Help at 1440×900 today](art-direction-modernization/now-d-get-help-hero.jpg)

- **Get Help, 1440.** "Get Help" is 80px but only 52px of ink (one line, trimmed), bottom-left, with 230px of empty paper above it. The lede and buttons on the right carry the first screen. The 21:9 photo starts at y 490 and stays inside the margins.
- **Every section below the hero** uses the same ledger. Title in columns 1 to 4, content in 6 to 12, on flat paper, for 9,000px (review S2). The campaign, events, impact and Our Village sections look alike. Nothing changes surface, scale or pace.

![Journey at 1440 today](art-direction-modernization/now-d-journey.jpg)

- **Journey.** The square stage and the left-to-right hand-off are good ideas. In practice the left column is empty below the facts list for about 400px of every chapter, and nothing tells you where you are in the five steps or lets you jump.

![Impact at 1440 today](art-direction-modernization/now-d-impact.jpg)

- **Impact.** Four figures at 96px Bricolage 500. Correct, calm, and indistinguishable from the events section above it. "7,112,288" is the most impressive fact WeeCycle has, and it gets the same treatment as a date.
- **Motion.** Only the journey moves. No page transitions, no reveals, no press states beyond colour.
- **Unused real photos.** `client-by-truck.jpg` and `girl-pink-coat-truck.jpg` (both 2000×1334, families in front of the WeeCycle truck with "Connecting Wee Ones to Baby Essentials" printed on its side) and `market-families.jpg` (1920×1080) are in `src/assets/photos/` and appear nowhere on the site. The CMS also assigns a photo to each campaign pillar (`eoy-2`, `eoy-3`, `eoy-4`), and the page doesn't render them.
- **Video.** WeeCycle's old `/impact-video/` page (now a 301 to `/about-us/#impact`) embedded a third-party video. No footage file exists in the repo or the CMS, and the CSP has `frame-src 'none'`. **Decision: no video.** Section 6.4 covers this.

**Verdict.** The type and the palette are right now. What reads as dated is the layout. Everything sits inside the same margins, at the same mid scale, on the same flat paper, and holds still. The 2026 sites in the pack (Walton, LORD, FinalFinal, Teenage Engineering, Stripe Press) share four habits that this site lacks:

1. One element per screen breaks the margin: a photo to the viewport edge, or type at a size that becomes the layout.
2. Scale jumps hard, from a 14px label to a 104px headline to a 160px figure, with little in between.
3. Surfaces change between sections: a darker band, a warmer band, a full-bleed photo.
4. Things respond, but only when the visitor does something: scroll, hover, press, navigate.

This pass adds those four habits using only WeeCycle's own photos, numbers, events and partner names.

---

## 1. The direction in one paragraph

Keep "Handed On": real gear passed from one family to the next, shown in WeeCycle's photos and stated in WeeCycle's words. This pass gives it a body. Photos run to the edge of the screen. The figures get a condensed cut of Bricolage at 160px. One ink band and one kraft band per page set the pace. And there is one motion idea, used everywhere, so it reads as a signature rather than a set of effects. The motion is the **hand-on wipe**: a photo is revealed left to right, the direction of the arrow in WeeCycle's logo, as it scrolls into view, and the journey's photos hand over to each other the same way. "Handed On" is still only a working name and never appears on the page.

---

## 2. Type

### 2.1 Families: keep both, add one subset

| Role | File | Family name in CSS | Axes shipped | Preload |
| --- | --- | --- | --- | --- |
| Display, headings, ledes | `public/fonts/bricolage.woff2` (unchanged, 63.5 KB) | `Bricolage` | `opsz` 12 to 96 (auto), `wght` 400 to 600, `wdth` pinned at 100 | Yes (unchanged) |
| Text, labels, buttons, nav | `public/fonts/atkinson-next.woff2` (unchanged, 18.7 KB) | `Atkinson Next` | `wght` 400 to 600 | Yes (unchanged) |
| **Figures (new)** | `public/fonts/bricolage-figures.woff2` (19.2 KB, measured) | `Bricolage Figures` | `opsz` 12 to 96, `wght` 400 to 600, **`wdth` 75 to 100** | **No** |

Bricolage Grotesque and Atkinson Hyperlegible Next stay. The review found the pair modern and the AI-slop audit passed. Haydn's note is about the site feeling conservative, and the type isn't the cause. Changing faces a third time in one day would cost a round of metric work and buy nothing. What the pair lacks is range, and Bricolage already has that range on its width axis. The current build throws it away by pinning `wdth` at 100.

**Why a separate figures file instead of opening `wdth` in the main file.** I measured both on Dec 1 with fonttools 4.x against `BricolageGrotesque[opsz,wdth,wght].ttf` from github.com/google/fonts:

- The main file with `wdth` 75 to 100 grows from 63.6 KB to 113.5 KB. That breaks the 90 KB preload budget and sits on the critical path of every page.
- A digits-and-punctuation subset with all three axes is 19.2 KB, needs no preload, and covers every place I want a narrow cut: the impact figures, event dates, the next-distribution date, the Our Village amounts, About's "2007" and every time of day.

It also fixes review finding S5. Atkinson Next has only `zero` and `zero.tf`, and `zero.tf` is a composite of the slashed `zero` (checked in the font's GSUB and glyph table on Dec 1), so it has no unslashed zero. Bricolage's zero has no slash.

Build command, run outside `src/` (the same tools as the last pass):

```sh
fonttools varLib.instancer 'BricolageGrotesque[opsz,wdth,wght].ttf' wdth=75:100 wght=400:600 opsz=12:96 -o brico-fig-inst.ttf
pyftsubset brico-fig-inst.ttf \
  --unicodes='U+0020-003A,U+2009,U+2013,U+2212' \
  --layout-features='kern,tnum,lnum,case' \
  --flavor=woff2 --output-file=public/fonts/bricolage-figures.woff2
```

The range `U+0020-003A` covers space, `!"#$%&'()*+,-./`, the digits and the colon. Budget: 20 KB or less. The OFL license file already covers it (same family).

```css
@font-face {
  font-family: 'Bricolage Figures';
  src: url(/fonts/bricolage-figures.woff2) format('woff2-variations');
  font-weight: 400 600;
  font-stretch: 75% 100%;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0020-003A, U+2009, U+2013, U+2212;
}
:root {
  --font-figures: 'Bricolage Figures', 'Bricolage', 'Bricolage Fallback', Arial, sans-serif;
}
.t-figure, .t-date, time, .amount {
  font-family: var(--font-figures);
  font-variant-numeric: tabular-nums lining-nums;
  font-optical-sizing: auto;
}
```

Because the figures face only has digits and punctuation, a `time` element reading "Wednesday, Dec 2, 9:00 AM to 10:00 AM" takes its digits and colons from Bricolage Figures and its letters from the next family in the stack. For `time` set the stack to `'Bricolage Figures', 'Atkinson Next', ...` so the letters stay Atkinson. Addresses and phone numbers stay all Atkinson, where the slashed zero is useful.

**Layout shift.** Every element that uses the figures face either has a fixed-width cell (`min-width` in `ch`, or a grid track) or sits in a line whose width doesn't move anything below it. The fallback during swap is Bricolage at `wdth` 100, which is wider, so give figure cells `overflow: visible` and their final width from the start. CLS must stay at 0 (section 13).

### 2.2 Scale

The type-balance scale stays (`--display` 80/45 through `--label` 14). Add three sizes and change one rule.

| Token / class | 1440 | 390 | `clamp()` | Family · weight · width | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `--display-xl` / `.t-display-xl` | 104px | 48px | `clamp(3rem, 1.7rem + 5.333vw, 6.5rem)` | Bricolage 600, wdth 100 | 0.96 | −0.03em | Home H1. Interior H1s of one or two words. |
| `--figure-xl` / `.t-figure-xl` | 160px | 64px | `clamp(4rem, 1.771rem + 9.143vw, 10rem)` | Bricolage Figures 500, `font-stretch: 80%` | 0.9 | −0.02em | The four home impact figures only |
| `--date` / `.t-date` | 88px | 56px | `clamp(3.5rem, 2.757rem + 3.048vw, 5.5rem)` | Bricolage Figures 500, `font-stretch: 80%` | 0.9 | −0.02em | Day numbers in event lists and the next-distribution strip (that one is 64px fixed, see 5.2) |
| `.t-figure` (existing) | 96px | 56px | unchanged | now Bricolage Figures 500, `font-stretch: 80%` | 1.0 | −0.03em | About "2007", Our Village amounts at `--h1` size |

Measured widths (HarfBuzz on the variable font, tabular figures, before tracking). "7,112,288" is 4.255em at wdth 100 and 3.051em at wdth 80. At 160px and wdth 80 it is about 445px after tracking. At 64px it is about 178px, which fits a 358px phone column with room to spare. "baby essentials" in Bricolage 600 is 6.778em. At 104px with −0.03em tracking that is about 660px, inside the 752px of columns 1 to 7. At 48px it is 304px, inside 358px.

Rules:

- **Nothing heavier than 600.** Unchanged.
- **Width is the only axis that changes for effect, and only on figures.** Headings and text stay at `wdth` 100. The review warned that Bricolage's character comes from restraint, so the narrow cut belongs to the numbers and makes them read as one family of objects: dates, counts, amounts, years.
- **One axis animation is allowed** (section 7, row M6): an event row's day number goes from `font-stretch: 80%` to `100%` on hover, inside a fixed-width cell. No weight animation anywhere, as before.
- `opsz` stays automatic. Never set it with `font-variation-settings`.
- Ink on paper, plum for secondary text, paper on the home ink band. No orange type.

### 2.3 Size pairs to hold

The pass depends on jumps, so don't let the builder fill the gaps with in-between sizes. Per screen at 1440:

- Home hero: 104 (H1), 24 (lede), 28 (door titles), 14 (labels). Nothing between 28 and 104.
- Ink band: 48 (H2), 160 (figures), 24 (figure labels), 40 (partner names, see 8.3).
- Interior hero: 104 or 80 (H1), 24 (lede), 14 (crumbs).

---

## 3. Colour, surface and depth

### 3.1 Tokens

The six colours and their meanings are unchanged: orange is money only (D8), teal is help only, peach is only a focus ring on ink. Add one surface and two helpers.

| Token | Value | Use | Contrast (measured) |
| --- | --- | --- | --- |
| `--kraft` | `#f1e3cf` | One warm band per page (section 3.2). The colour of the cardboard boxes in WeeCycle's warehouse and distribution photos. | Ink on kraft 12.4:1, plum on kraft 8.1:1, teal-deep link on kraft 4.67:1, orange-deep on kraft 4.58:1 |
| `--hairline-paper` | `rgba(255, 248, 240, 0.2)` | Rules on the ink band | |
| `--paper-72` | `#c4bbbc` (paper at 72% over ink, flattened) | Partner names and secondary text on the ink band | 8.3:1 on ink |

Kraft against paper is 1.2:1. That is deliberately subtle: it reads as a change of surface, not as a coloured block. Do not add tints of teal, orange or plum. There is still no green and no gradient anywhere.

### 3.2 Where surfaces change

| Surface | Allowed on | Notes |
| --- | --- | --- |
| Paper with grain | Everything by default | `body` background |
| Kraft with grain | At most **one full-bleed section per page** (listed per page in sections 5 and 10), plus the Distribution Calendar's sticky aside panel and the hover fill on doors and event rows | Full-bleed, no radius, no shadow, no border |
| Ink | **Home only, one band**: impact plus partners (section 5.6). Plus the demo note and the existing small ink fills (default `.btn`, involved-door chip, partner filter's checked segment). | Replaces type-balance §4.3's "no ink section" and acceptance check 6. The 480px rule now allows exactly this one band. |
| Full-bleed photo | One per page outside the hero, on long pages only (section 6.2) | |

### 3.3 Grain

A paper grain gives the flat cream some physical texture without glass, blur or gradients. It is a static tile, rasterised once, and costs nothing per frame.

```css
:root {
  --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .17 0 0 0 0 .12 0 0 0 0 .21 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E");
}
body { background: var(--paper) var(--grain); }
.band-kraft { background: var(--kraft) var(--grain); }
@media (forced-colors: active) { body, .band-kraft { background-image: none; } }
```

- The colour matrix paints the noise in ink (`#2b1e36` is about .17/.12/.21) at about 3.5% average opacity. If it reads as dirt rather than paper at 100% zoom on a 2× screen, lower the `.07` alpha. Don't raise it above `.09`.
- The CSP already allows `img-src data:`, so this needs no header change.
- No grain on the ink band, photos or buttons. Never put grain on a `position: fixed` layer or use `mix-blend-mode` for it. Both cost a repaint on every scroll frame on phones.

### 3.4 Depth without shadows

No `box-shadow`, no `backdrop-filter`, no glass, no frosted header. Depth comes from overlap and motion. Photos bleed under the header's edge and past the margins. The scroll-linked parallax inside photo frames (section 7, M3) shows that the image is a layer behind its frame. That's enough.

---

## 4. Grid

### 4.1 The grid stays, plus a bleed

Twelve columns, 80px columns and 32px gutters at 1440, 64px margins (`--margin`), content 1312px wide. One column below 900px. What's new is a defined way to break out to the viewport edge.

```css
:root {
  /* distance from the content edge to the viewport edge */
  --bleed: calc((100vw - min(100vw - 2 * var(--margin), var(--max) - 128px)) / 2);
}
main { overflow-x: clip; } /* clip, not hidden: keeps position: sticky working */
.bleed-right { margin-inline-end: calc(-1 * var(--bleed)); }
.bleed-full  { margin-inline: calc(-1 * var(--bleed)); }
```

`100vw` includes the scrollbar on Windows, which is why `main` clips horizontally. Acceptance check A4 measures horizontal overflow on every page.

### 4.2 The no-dead-gap rule

This replaces "air" rows and the type-balance §5.1 "40% empty paper" rule with something the builder can measure:

1. **No `1fr` spacer rows.** Vertical space inside a block comes from the 4px spacing scale only. In the hero, the photo's height follows the text column, not the other way round.
2. **Side-by-side columns must end together.** In any grid where two top-level items sit side by side, their content bottoms must be within 160px of each other, unless the shorter one is `position: sticky`. A short title beside long content becomes sticky (section 10.2), so the left side carries the title down the page instead of leaving 600px of empty paper.
3. **The largest gap between consecutive blocks in a column is 64px**, except between sections (`--section`).

### 4.3 Spacing changes

- `--section` stays (128 at 1440, about 74 at 390).
- Full-bleed photo bands and the ink and kraft bands have no outer margin. Their padding is `--section` / 2 top and bottom inside the band, so a band's content sits the same distance from its edge as a section from its neighbour.
- Two banded sections never touch. Paper always separates them.

---

## 5. Home

### 5.1 Order

| # | Section | Surface | Change |
| --- | --- | --- | --- |
| 1 | Hero | paper, photo bleeds right and top | Rebuilt (5.2) |
| 2 | Campaign (while `campaign.enabled`) | **kraft band** | Pillar photos rendered (5.3) |
| 3 | Upcoming Distribution Events | paper | Tear-off dates, sticky title (5.4) |
| 4 | Journey | paper | Step rail, hand-on wipe (5.5) |
| 5 | Impact and partners | **ink band** | 160px count-up figures, partner wall (5.6) |
| 6 | Our Village | paper | Amounts in figures, row hover (5.7) |

Six sections, the same count as today. When the campaign is off, the kraft band moves to Our Village.

### 5.2 Hero

#### Desktop (900px and wider), checked at 1440×900

```
x: 0   64                                    816 848                        1440
y:100 ┌──────────────────── header bottom ─────────────────────────────────────┐
      │                                             ┌──────────────────────────┤ ← photo top = header bottom
  156 │ Connecting                                  │                          │
      │ wee ones to                (104/0.96/600)   │                          │
  429 │ baby essentials                             │    baby-and-mom.jpg      │
  457 │ WeeCycle's mission is to recycle essential  │    592 × 716             │
  523 │ baby gear and match it to Colorado families │    object-position       │
      │                                    (lede)   │    50% 28%               │
  563 │ ▬▬▬ teal 3px ▬▬▬▬▬▬▬   ▬▬▬ ink 3px ▬▬▬▬▬▬▬▬  │                          │
      │ Find Help & Support [→] Donate Gear &   [→] │    bleeds to the         │
      │ Diapers, wipes, …       Get Involved        │    viewport's right edge │
  704 │                         Donate gear, …      │                          │
  744 │ Dec │ Next distribution · 9:00 AM to 10:00 AM                          │
      │  2  │ Lakewood · St. Paul's Episcopal Church  Distribution Calendar →  │
  816 │ Wed │                                       └──────────────────────────┤ ← photo bottom = strip bottom
      └────────────────────────────────────────────────────────────────────────┘
```

- **Grid.** Text block in columns 1 to 7. Photo from column 8's left edge (x 848) to the viewport's right edge (`grid-column: 8 / -1` plus `.bleed-right`), 592px wide at 1440.
- **Photo.** `baby-and-mom` (1928×2560). Its top sits on the header's bottom edge (y 100 at 1440 with the 28px demo note), with no top padding, so the photo runs under the space where the header shrinks on scroll. Its height comes from the text block (`align-self: stretch`) with `min-height: 560px` and `max-height: 820px`. `object-fit: cover`, `object-position: 50% 28%`. `sizes="(max-width: 899px) 100vw, 41vw"`, widths `[480, 640, 900, 1200, 1600]` (none above the source's 1928). Keep `loading="eager"` and `fetchpriority="high"`. No caption. The alt text stays.
- **Text block.** `display: flex; flex-direction: column` with fixed gaps, top padding 56px. No `1fr` row.
  1. **H1** in `--display-xl` (104px), the same three spans, ink. Cap top at y 156, using `text-box: trim-both cap alphabetic` as now. Clamp its size for short windows with `font-size: min(var(--display-xl), 11.5svh)`.
  2. **Lede**, 28px below. WeeCycle's mission sentence as now, `--lede`, `max-width: 34ch`.
  3. **Doors**, 40px below. Anatomy from type-balance §4.1, plus N1: both titles get `min-height: 2lh` so the two descriptions start on the same line. Hover adds a kraft fill (section 7, M7).
  4. **Next-distribution strip**, 40px below (section 8.1). Its bottom edge is the photo's bottom edge.
- **Measured targets.** At 1440×900: H1 156 to about 429, lede to about 523, doors 563 to about 704, strip 744 to about 816, photo 100 to 816. At 1440×780 the H1 clamps to about 90px, so the strip ends at about 778. At 1280×800 it ends at about 784. Doors and strip must be fully visible at all three sizes. The dead band is gone at every size, because there is no free space left to distribute.
- **Scroll moment.** While the hero scrolls away, the photo pushes in from scale 1 to 1.06 (section 7, M2). The type doesn't move.
- **Between 900 and 1100px.** Same structure. The photo's bleed keeps it to the edge. Check 1024×768. The involved door title may wrap. Nothing may overflow.

#### Phone (under 900px), checked at 390×844

1. Demo note on one line (N6). Change its text to "Volunteer-built preview. Official site: weecycle.org." This is our disclosure, not WeeCycle copy. Height 28px.
2. Header, 28 to about 101.
3. H1 at 48px, the same three spans, from y about 125 to about 251.
4. 20px gap, then the photo **full-bleed** (`.bleed-full`, 390px wide) at 3:2 (390×260), `object-position: 50% 18%`. Ends about 531.
5. 20px gap, then the two doors stacked, 12px apart, ending at about 757.
6. 24px gap, then the next-distribution strip (it peeks at the fold at about 781). On phones it comes after the doors because the doors are the first decision.
7. The lede stays hidden below 600px, as now.

### 5.3 Campaign (kraft band)

The band is full-bleed kraft with grain. Its content sits on the grid.

- **Row 1.** "This holiday season" in `--label`, then the title in `--display` (80/45) across columns 1 to 7. Body (`--lede`), the orange **Donate today** and the deadline line in columns 8 to 12, last-baseline aligned to the title's last line (the M1 technique).
- **Row 2, 64px below.** The three pillars as columns 1 to 4, 5 to 8 and 9 to 12. Each pillar is its CMS photo (`eoy-2`, `eoy-3`, `eoy-4`, all 1024×1024) at `aspect-ratio: 4 / 5`, `object-fit: cover`, `object-position: 50% 35%`, then the H3 and body under a hairline. Each photo uses the hand-on wipe as it enters (section 7, M1), staggered by `animation-range` offsets of 0, 4% and 8%, so they arrive left to right.
- The campaign's separate square photo is removed. `eoy-3` now appears once, as pillar 2. That keeps the rule that no photo repeats within a page.
- **This is not three feature cards.** The pillars have no boxes, icons, borders or shadows, use real photos, and carry WeeCycle's own words. They sit under a left-aligned title, not a centred hero. Keep it that way.
- **Phone.** Title, body, Donate today, deadline, then the pillars as a horizontal scroll-snap row. Each pillar is 78vw wide with 16px gaps and `scroll-snap-align: start`. The row is a focusable region: `tabindex="0"`, `role="region"`, `aria-label="This holiday season"`, with a visible focus ring. The scrollbar stays visible (`scrollbar-width: thin`) so it's obvious the row scrolls. This saves about 500px of phone height.

### 5.4 Upcoming Distribution Events

- Title in columns 1 to 4, `position: sticky; top: 96px` (section 10.2). List in columns 6 to 12.
- **Tear-off date.** Each row's date becomes a 120px-wide cell: the month ("Dec") in `--label` Atkinson 600, the day number in `--date` (88/56) Bricolage Figures 500 at `font-stretch: 80%`, and the weekday ("Wed") in `--label` plum. "Dec 2" now reads as a calendar page, and S5 is fixed for dates.
- Times inside `time` use the mixed stack from section 2.1.
- Row hover: kraft fill fades in over 180ms (with 16px inline padding reserved at rest so nothing moves), and the day number widens from 80% to 100% (M6).
- Every row and field stays (D2). The `data-ends` hiding in `site.ts` is unchanged.
- **Phone.** The date cell sits above the row's text as one line: month, day at 56px, weekday.

### 5.5 Journey: step rail and hand-on wipe

The chapters, copy, facts, captions and photos are unchanged. What changes is navigation and the hand-off.

**Desktop (900px and wider, with scroll-driven animation support, no reduced-motion preference).**

```
| cols 1–2: rail (sticky) | cols 3–6: chapter text | col 7–12: stage (sticky square) |
|  01  We Collect   ●     |  We Collect            |  ┌──────────────────────┐       |
|  02  Cleaned            |  WeeCycle collects…    |  │  photo wipes in      │       |
|  03  We Partner         |  ── facts ──           |  │  left → right        │       |
|  04  We Distribute      |                        |  └──────────────────────┘       |
|  05  Taysia             |                        |  caption                        |
|  ┃ progress line        |                        |                                 |
```

- **Rail.** A `<nav aria-label="Our Process steps">` holding an `<ol>` of five links to `#journey-collect`, `#journey-clean`, `#journey-partner`, `#journey-distribute` and `#journey-story`. It sits in columns 1 to 2 with `position: sticky; top: 50vh; transform: translateY(-50%)`, so it rides at the vertical centre beside the stage.
  - Each item is the number ("01" to "05") in Bricolage Figures 500 at 14px, then the label in `--label`. Labels: "We Collect", "Cleaned", "We Partner", "We Distribute", "Taysia". Chapter 2 has no WeeCycle title, so "Cleaned" is a UI label taken from its sentence ("inspected, disinfected and cleaned"). It is the only new word in the journey.
  - A 2px vertical track runs down the left of the list (ink at 18%). Its ink fill grows with `transform: scaleY()` on `animation-timeline: scroll()` scoped to the journey through `view-timeline-name: --journey` on the `<section>`, `animation-range: contain 0% contain 100%`.
  - The active item is ink with a 600 weight and an 8px ink tick on the track. Inactive items are plum at 400. `site.ts` sets `aria-current="step"` with an IntersectionObserver on the five `.text` blocks (`rootMargin: '-45% 0px -45% 0px'`). The visual state comes from that attribute, so it works the same with or without scroll-driven animation.
  - Clicking an item scrolls to that chapter. `scroll-padding-top` (88px) and the existing smooth scrolling handle the offset. Reduced motion jumps instantly.
- **Text column** moves from columns 1 to 5 to columns 3 to 6 (400px, which suits the 34ch lede). Keep `min-height: 92vh` and `padding-top: 22vh`.
- **Stage.** Same sticky square frame, columns 7 to 12. Replace the `pass` keyframes' opacity and translate with the hand-on wipe. Each incoming photo goes from `clip-path: inset(0 100% 0 0)` to `inset(0 0 0 0)` over 27% to 36% of its chapter's `cover` range, with its inner `img` easing from `scale(1.06)` to `scale(1)` over the same range. Photos stack by row (`z-index: var(--row)`), so the new one covers the old and nothing needs to leave. The first photo starts revealed. Captions crossfade (opacity only), because they differ in length.
- **Delete** the `pass`, `pass-first` and `pass-last` keyframes. The new ones are `hand-on` (stage photo), `hand-on-caption` and `rail-fill`.

**Phone, and any browser without support.**

- The rail becomes a horizontal sticky bar at the top of the journey, below the header: `position: sticky; top: 0` when the header is hidden, `top: 64px` when it's shown (driven by the same class the header uses, section 9). It is 44px tall, paper, with a hairline under it. The five items scroll horizontally if they don't fit. When `aria-current` changes, `site.ts` scrolls the active item into the bar's view with `rail.scrollTo({ left, behavior })`. Never call `scrollIntoView`, because it can scroll the page.
- The chapters stay stacked. Each photo uses the general hand-on wipe as it enters (M1).
- Without scroll-driven animation (Firefox today), the desktop layout falls back to stacked chapters, as now, with the rail as the sticky bar.
- With reduced motion, everything is visible, the rail still works as links, and nothing animates.

**Give row.** The closing "Donate Gear →" and orange Donate stay as built.

### 5.6 Impact and partners (ink band)

This is the page's one dark moment and its live element. It shows the scale of WeeCycle's work in its own numbers and partners.

**Band.** Full-bleed `background: var(--ink)`, no grain. Paper text. Hairlines in `--hairline-paper`. Focus rings in peach. Padding `--section` top and bottom.

**Impact.**

- Row 1: the H2 "WeeCycle's Impact 2024: A Year in Review" (from `impact.json` `homeTitle`) in `--h2`, paper, columns 1 to 7.
- Then four ledger rows, one per `homeStats` entry, each with a paper hairline on top:
  - The figure in `--figure-xl` (160/64), Bricolage Figures 500, `font-stretch: 80%`, paper, columns 1 to 7. Right-aligned (`text-align: end`) so the digits line up on their last place.
  - The label in `--lede`, `--paper-72`, columns 8 to 12, last-baseline aligned with the figure.
  - Row padding 24px top, 32px bottom.
- The figures count up once when they enter the viewport (section 8.2).
- Under the ledger in `--label`, `--paper-72`: the note ("*Some duplication of services exists") and the "Impact by year and annual reports" link in paper with a paper underline.
- Phone: each row stacks with the figure (64px, left-aligned) over its label (`--body`).

**Partners**, 96px below the impact block, still in the band.

- A `--label` line "Our partners" in `--paper-72` (UI label) over a hairline.
- Two rows of partner names (section 8.3) that drift sideways as the page scrolls.
- The link "Find baby gear through our partners →" (Get Help's existing link label) to `/get-help/partners/`, in paper with a paper underline.

**Header over the band.** When the header sits over the ink band, its bottom hairline becomes transparent. Add a class from an IntersectionObserver on `.band-ink`. This keeps the old "strikethrough" artifact from coming back when light text slides under the paper header (section 9.1).

### 5.7 Our Village

- Paper (kraft if the campaign is off).
- Title in columns 1 to 4, sticky. Tier rows in columns 6 to 12.
- Each row: the amount as one unit (N4), "$12" in `.t-figure` at `--h1` size (56/36) Bricolage Figures 500, `font-stretch: 80%`, with "per month" in `--label` directly beneath it in the same cell. Then the description (`--body`), then the orange **Join** button. The row hover is the kraft fill.
- The four rows and "Join Our Village" keep linking to `https://secure.qgiv.com/for/ourvillage/`.

### 5.8 Phone height budget

The home page at 390 must be 10,200px or shorter (it is 9,578 today). The pillar carousel saves about 500px. The full-bleed hero photo, the partner wall and the rail bar add about 400.

---

## 6. Photography

### 6.1 Rules

- **Crop to the frame, never to a face** (type-balance §5.3) still applies. The builder checks every crop at 1440 and 390 and adjusts `object-position`.
- **Bleed when the source is big enough.** A photo may run to the viewport edge only if its source is at least 1600px wide for full-bleed, or at least 1200px wide (or 1900px tall for portraits) for a right-edge bleed. Smaller sources (`gear-drive-strollers` 600, `volunteer-lauren` 761, `eoy-*` 1024, `stroller-market` 771, `sorting-clothes` 1000) stay inside the grid.
- **Still banned:** masks, rounded photo corners over 0px, frames, tilts, stickers, duotones, colour grading, overlays, text set on top of photos, and stock images.
- Captions stay in the museum-label style (`--small` 600, plum, or `--paper-72` on ink).
- `sizes` must match the rendered width: `100vw` for full-bleed, `41vw` for right-bleed heroes. Never ask Astro for a width above the source (the `widthsFor` helper in `Journey.astro` shows how).

### 6.2 Assignments

| Photo | Source | Where | Treatment |
| --- | --- | --- | --- |
| `baby-and-mom` | 1928×2560 | Home hero | Right bleed, `50% 28%`; full-bleed 3:2 on phone at `50% 18%` |
| `eoy-2`, `eoy-3`, `eoy-4` | 1024² | Home campaign pillars | 4:5 in-grid, wipe |
| Journey five | as built | Home journey | Square stage, hand-on wipe |
| `drive-thru-distribution` | 1600×771 | Get Help hero | Full-bleed band, `50% 55%`. It is 1:1 at 1440 on 1× screens and soft on 2× screens. Accepted, because it is WeeCycle's only drive-through photo. |
| **`client-by-truck`** | 2000×1334 | **Get Help interlude** (between "What you need to know" and events) | Full-bleed band, `50% 30%`, keeping her face and the truck's printed line in frame. Alt: "A WeeCycle client standing in front of the WeeCycle truck". Caption: "At a WeeCycle Mobile Baby Essentials distribution." (the caption WeeCycle already uses for distributions) |
| `handing-diapers` | 2000×1506 | Donate hero | Full-bleed band, `50% 35%` |
| **`girl-pink-coat-truck`** | 2000×1334 | **Donate interlude** (between "sounds" and Our Village) | Full-bleed band, `62% 35%` so her face sits right of centre. Alt: "A smiling girl in a pink coat in front of the WeeCycle truck". No caption. |
| `team-at-van` | 1920×1080 | About hero | Full-bleed band, `50% 40%` |
| **`market-families`** | 1920×1080 | **About interlude** (between mission and history) | Full-bleed band, `50% 45%`. Alt: "Families and WeeCycle volunteers at a market table". |
| `van-market` | 1920×1080 | Programs hero | Full-bleed band, `50% 50%` |
| `volunteer-group` | 1920×2560 | Get Involved hero | Right bleed, as the home hero |
| `young-volunteers` | 1920×2560 | Volunteer hero | Right bleed |
| `sorting-clothes` | 1000×1333 | Gear Donations hero | Stays in columns 8 to 12 (too small to bleed), 4:5 |
| `volunteer-lauren` | 761² | Volunteer quote | Unchanged |

Write each alt text from what is in the photo, as above. Check them against the images before shipping. The three interludes take the place of the "one full-width photo between sections" that review S2 asked for.

### 6.3 Full-bleed band anatomy

```css
.photo-band { position: relative; height: clamp(320px, 56svh, 600px); overflow: hidden; }
.photo-band img {
  position: absolute; inset: -6% 0; width: 100%; height: 112%;
  object-fit: cover; /* object-position per photo */
}
```

The image is 12% taller than its frame so the parallax (M3) has room and never shows an edge. On phones the band is `aspect-ratio: 3 / 2` (390×260) and has no parallax. The caption sits under the band, inside the grid, starting at column 8 (left-aligned there), or at the left margin on phones.

### 6.4 Video: none

WeeCycle has no footage the site can use. The repo has no video files, the CMS has no video field, and the old `/impact-video/` page embedded a third-party player that the CSP blocks (`frame-src 'none'`). Don't add stock footage. Don't fake motion with a slideshow, a Ken Burns loop or an animated photo stack. The scroll-linked movement in section 7 is this site's motion. If WeeCycle later supplies a file, the slot is the About interlude: a muted, `playsinline`, `loop`, `preload="none"` MP4/WebM under 2.5 MB, no autoplay under reduced motion, with a poster frame from `market-families`. That needs only `media-src 'self'` added to the CSP.

---

## 7. Motion

### 7.1 Principles

1. **One signature.** The hand-on wipe goes left to right, the direction of the logo's arrow. Every photo reveal, the journey hand-off and the view transition's direction use it. Nothing moves right to left, except the second partner row (M5), which drifts against the first so the two rows read as an exchange.
2. **The visitor causes it.** Scroll, hover, press or navigation starts every motion. Nothing loops on its own or plays on load. The one exception is the count-up, which runs once when the figures come into view.
3. **Content is never hidden waiting for motion.** Scroll-driven animations are position-based, so anything already in view renders in its finished state, and browsers without support show everything. JS motion starts from the finished state and only resets what is off-screen.
4. **First screen stays still.** No entrance animation on anything visible at load. That protects LCP and avoids a flash before the first paint settles.
5. **Cheap properties only.** `transform`, `opacity`, `clip-path`, and `font-stretch` on a fixed-width cell. Never width, height, top/left, margins or `filter`.
6. **No libraries.** CSS scroll-driven animations inside `@supports (animation-timeline: view())`, and short `site.ts` additions. Keep the `vite.build.cssTarget` setting so lightningcss doesn't fold `view()` into the shorthand.

### 7.2 Tokens

```css
:root {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);  /* existing: settle */
  --ease-press: cubic-bezier(0.3, 0, 0.2, 1);
  --t-press: 90ms;
  --t-hover: 180ms;
  --t-ui: 260ms;  /* header, menu sheet */
}
```

### 7.3 The motion list

Everything outside this table is still. Every row has a reduced-motion behaviour. "Reduced" means `@media (prefers-reduced-motion: reduce)`. Put all motion CSS inside `@media (prefers-reduced-motion: no-preference)` so that reduced motion is the default and needs no overrides.

| # | What | Trigger | Spec | Reduced motion | No support |
| --- | --- | --- | --- | --- | --- |
| M1 | **Hand-on wipe** on photos below the first screen (`.reveal`) | Scroll into view | `clip-path: inset(0 100% 0 0)` to `inset(0)`, inner `img` `scale(1.06)` to `1`. `animation-timeline: view(); animation-range: entry 5% cover 30%; animation-fill-mode: both; animation-timing-function: var(--ease)` | Shown, still | Shown, still |
| M2 | Home hero photo push-in | Scroll | `img` `scale(1)` to `scale(1.06)`, `transform-origin: 50% 28%`. `animation-timeline: scroll(root); animation-range: 0 80svh` | Still | Still |
| M3 | Band parallax (`.photo-band`, 900px and wider) | Scroll | `img` `translateY(-5%)` to `translateY(5%)`, `animation-timeline: view(); animation-range: cover 0% cover 100%` | Still, centred | Still |
| M4 | Journey rail fill, stage hand-off, `aria-current` | Scroll | Section 5.5 | Rail links only, `aria-current` still updates, no fill or wipe | Stacked fallback, `aria-current` still updates (it's JS) |
| M5 | Partner wall drift | Scroll | Row 1 `translateX(0)` to `translateX(calc(-1 * var(--overflow)))`, row 2 the reverse. `animation-timeline: view(); animation-range: cover 0% cover 100%` (section 8.3) | Rows become horizontal scroll containers | Same as reduced |
| M6 | Event day number widens | Hover or focus-within on an event row | `font-stretch: 80%` to `100%` over `--t-hover`. The cell is a fixed 120px, so nothing reflows. | Stays at 80% | n/a |
| M7 | Door and row hover | Hover or `:focus-visible` | Kraft fill fades in (`background-color` over `--t-hover`). Door rule 3px to 6px (as built). Chip arrow `translateX(4px)`. | Kraft fill and rule appear instantly, no arrow move | n/a |
| M8 | Buttons and doors press | `:active` | `transform: translateY(1px) scale(0.98)` over `--t-press` `var(--ease-press)`, back over `--t-hover` | No transform. Colour still changes. | n/a |
| M9 | Link underline | Hover or focus | The 2px underline grows left to right (`background-size` 0% to 100% on a `linear-gradient` underline, or `scaleX` on a pseudo-element), over `--t-hover` | Underline always full | n/a |
| M10 | Count-up | The figures enter the viewport, once | Section 8.2 | Final numbers, no count | Final numbers (no JS) |
| M11 | Header hide and show | Scroll direction | Section 9.1, `translateY(-100%)` over `--t-ui` | Header never hides | n/a |
| M12 | Phone menu sheet | Menu button | Section 9.3 | Opens instantly | n/a |
| M13 | Page transitions | Same-origin navigation | Section 7.4 | None | Normal navigation |

### 7.4 View transitions (cross-document, CSS only)

Use native cross-document view transitions. Don't use Astro's `<ClientRouter />`: it adds a client router and inline script that the CSP's single script hash doesn't cover, and the site doesn't need it.

```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }
}
.demo-note   { view-transition-name: demo-note; }
.site-header { view-transition-name: site-header; }
.action-bar  { view-transition-name: action-bar; }
.hero-photo  { view-transition-name: hero-photo; }  /* exactly one per page */
.page-title  { view-transition-name: page-title; }  /* the H1, one per page */

::view-transition-old(root) { animation: vt-out 160ms var(--ease-press) both; }
::view-transition-new(root) { animation: vt-in 260ms var(--ease) both; }
@keyframes vt-out { to { opacity: 0; } }
@keyframes vt-in  { from { opacity: 0; transform: translateX(-12px); } }
::view-transition-group(hero-photo) { animation-duration: 380ms; animation-timing-function: var(--ease); }
::view-transition-group(page-title) { animation-duration: 300ms; animation-timing-function: var(--ease); }
```

- The header, demo note and action bar stay put across pages, so navigation feels like moving inside one site.
- The new page arrives 12px from the left, which matches the hand-on direction.
- The hero photo's frame morphs from one page's hero to the next (portrait split to wide band, for example), and the images crossfade inside it. The H1 moves to its new position and size.
- **A duplicated `view-transition-name` on a page cancels the whole transition.** Only the hero photo gets `hero-photo`, and only the H1 gets `page-title`. Never put a name on a repeated component. Acceptance check A12 counts them.
- Browsers without support (Firefox today) navigate normally. Chrome 126 and later and Safari 18.2 and later get the transition.
- The active nav underline doesn't animate between pages. It just appears.

### 7.5 JavaScript budget

All new behaviour goes in `src/scripts/site.ts` as small functions, each guarded by a feature check and each a no-op if its markup is missing. Budget: total same-origin JS on home is 10 KB gzipped or less. No third-party scripts, no inline scripts (the CSP has one hash, for the existing one), and no `scroll` listener that runs work every frame. The header listener is rAF-throttled and does no layout reads beyond `scrollY`.

New functions: `nextDistribution()` (if the existing `data-max` logic isn't enough), `countUp()`, `journeyRail()`, `headerAutoHide()`, `headerOnInk()`, `menuSheet()`, and the action-bar changes. Each respects `matchMedia('(prefers-reduced-motion: reduce)')` and listens for changes to it.

---

## 8. Live elements

All three are built from content already in the CMS. None adds a statistic, partner or event that isn't in `src/content/`.

### 8.1 Next distribution (home hero)

The hero's most useful fact for a family is when and where the next distribution is. It is also the fact that makes the page feel current.

**Markup.** Render the next three events from the `distributions` collection (sorted by `start`) server-side in a list with `data-event-list data-max="1"`. Each `li` has `data-ends` set to its `end`. `site.ts` already hides ended events and caps the list at `data-max`, so the first event that hasn't ended shows, with no new logic. Rebuilds refresh the three.

```
 Dec │ Next distribution · 9:00 AM to 10:00 AM · Drive-through
  2  │ Lakewood · St. Paul's Episcopal Church        Distribution Calendar →
 Wed │
```

- Left cell, 72px wide: month in `--label` Atkinson 600, day in Bricolage Figures 500 at 64px with `font-stretch: 80%`, weekday in `--label` plum. A 1px ink hairline on its right.
- Right cell: line 1 is "Next distribution" (UI label, `--label` 600 ink), then " · ", the `time` (mixed stack) and the format ("Drive-through" or "Walk-up" from `format`), in `--small` plum. Line 2 is "{city} · {venue}" in `--h3` at 22px, Bricolage 600, ink.
- Action at the right end of line 2. If `reservationRequired` and `registrationUrl` exist: "Reserve a time", linking to that URL with the same visually hidden "for {city}, {date}" suffix as `EventList`. Otherwise "Distribution Calendar" to `/get-help/distribution-calendar/`. It is a text link with a teal-deep underline and arrow, because teal means help.
- **Empty state.** If all three have ended (a stale build), the `[data-empty]` sibling shows "Upcoming Distribution Events" (WeeCycle's heading) with the Distribution Calendar link, in the same 72px-tall box. The hero's bottom alignment holds either way.
- **Phone.** The same strip, after the doors, 64px tall. Line 2 wraps if it has to, and the action drops to line 3.
- No pulsing dot, no "live" badge, no countdown timer. The date carries it.

### 8.2 Impact count-up (home ink band)

```html
<p class="impact-figure t-figure-xl" data-count="7112288">
  <span aria-hidden="true" class="count">7,112,288</span>
  <span class="sr-only">7,112,288</span>
</p>
```

- The server renders the final number in both spans. Without JS, or with reduced motion, nothing changes.
- On load, `countUp()` finds each `[data-count]`. If the element is already intersecting the viewport, or the user prefers reduced motion, it does nothing. Otherwise it sets the visible span to "0" and sets `min-width` on the span from the final string's length in `ch` (tabular figures, so the width is exact). The ledger doesn't move.
- An IntersectionObserver at `threshold: 0.4` starts each figure once. Each counts from 0 to its value over 1,400ms with ease-out cubic, formatted with `Intl.NumberFormat('en-US')` every frame, with the four starts staggered by 120ms. The last frame writes the exact final string.
- If the tab is hidden mid-count, jump to the final values.
- The screen-reader span never changes. The visible span is `aria-hidden`.
- Values come from `impact.json` `homeStats` only. The labels stay as written, including the asterisk.

### 8.3 Partner wall (home ink band)

- Source: every entry in the `partners` collection (77 today), sorted by name, rendered as one `<ul aria-label="Partner organizations">`. Split visually into two rows by CSS. Names only, no logos (WeeCycle has none on file) and no links, because 77 tab stops in a decorative band would bury the keyboard path. The one link under the rows goes to the full directory. Every name appears exactly once. No duplicates for looping.
- Type: Bricolage 400 at `--h2` size (48px at 1440, 32px at 390) in `--paper-72`. Names separated by 48px of space, no bullets or dots. `white-space: nowrap` per name.
- Layout: each row is a single non-wrapping line (`display: flex; gap: 48px; width: max-content`) inside an `overflow: clip` frame the width of the viewport. Split the list in markup order: names 1 to 39 in row 1, 40 to 77 in row 2 (by index at build time, using two `<li>` groups inside the one `ul`, or `display: contents` and `grid-row` placement).
- Drift (M5): `--overflow` is the row's width minus the viewport width, set once by `site.ts` (and on resize) as a CSS custom property. Row 1 moves left by `--overflow` across the band's view range, row 2 moves right. A visitor scrolling through the band sees most of the names pass.
- Reduced motion, and browsers without scroll-driven animation: each row becomes `overflow-x: auto` with `scrollbar-width: thin`, `tabindex="0"`, `role="region"` and `aria-label="Partner organizations, row 1"` (and row 2), so visitors can move through the names themselves.
- Hover on a name does nothing. The names aren't links.

---

## 9. Header, menu and action bar

### 9.1 Header

The structure and sizes stay (72px, 64px once scrolled, via `top: -8px`, logo 150px, nav Atkinson 500 16px, orange Donate). Changes:

- **Paper, solid.** No transparency, no blur. The bottom hairline (`--hairline-soft`) appears once `scrolled` is set, as now.
- **Logo** scales to 0.88 when scrolled (`transform`, `transform-origin: left center`, over `--t-ui`). No layout change.
- **Auto-hide** (M11). After the page has scrolled more than 480px, scrolling down by more than 6px adds `header-hidden` (`transform: translateY(-100%)`). Scrolling up by more than 6px removes it. It never hides while the phone menu is open, while focus is inside the header (`focusin` removes it), or under reduced motion. The phone journey rail and sticky section titles read the same class to choose their `top`.
- **Over the ink band** (home), the hairline becomes transparent (`header-on-ink`), as in 5.6.
- **Nav hover.** The underline grows left to right (M9). The active page keeps its 2px ink underline 6px below the baseline.
- **Donate on `/donate/`** (N5) gets the same 2px ink underline under the button, 6px below it, plus `aria-current="page"` (already set).
- Keep `view-transition-name: site-header` (7.4).

### 9.2 Demo note

Ink strip, 28px, one line at both widths with the shorter text from 5.2. It stays visible at the top of the page (not sticky).

### 9.3 Phone menu sheet

The current menu toggles the nav open. Make it a full-height sheet:

- The sheet covers the viewport below the header, paper with grain. The five nav links are in Bricolage 600 at `--h2` (32px), one per line, 20px apart, left-aligned. The orange Donate button is full width at the bottom, 56px tall. WeeCycle's phone and email from `site.json` sit under it in `--small`.
- Opening: the sheet reveals top to bottom with `clip-path: inset(0 0 100% 0)` to `inset(0)` over `--t-ui`. The links fade in and rise 8px, staggered 30ms. Reduced motion opens instantly.
- The button label switches from "Menu" to "Close" (UI label), keeping `aria-expanded`.
- While open: `inert` on `main`, the footer and the action bar, `overflow: hidden` on `html`, focus moves to the first link, Escape closes and returns focus to the button (Escape already works).

### 9.4 Mobile action bar (review S4)

- Paper bar with a hairline top, 8px padding plus the safe area, as now.
- "Get help" keeps its teal fill and ink text. "Get involved" becomes paper with a 2px ink border and ink text, so only the teal half reads as a fill.
- Don't show the item for the section you're in (no "Get help" anywhere under `/get-help/`, no "Get involved" under `/get-involved/`). When only one item is left, it fills the bar.
- No bar at all on `/donate/`.
- Behaviour is otherwise unchanged: it hides over the footer, and on home it waits for the doors to scroll away.

---

## 10. Interior pages

### 10.1 Heroes: three layouts

Pick the layout from the photo, as `PageHero` already does with `portrait`.

**Split-bleed** (portrait sources at least 1900px tall: Get Involved `volunteer-group`, Volunteer `young-volunteers`). This is the home hero's structure. Crumbs, H1, lede and action in columns 1 to 7. Photo from column 8 to the viewport's right edge, its top on the header's bottom, its height following the text column (min 560, max 820). Get Involved keeps its three door rows in the hero (M2). Gear Donations stays in-grid (the source is 1000px) with the photo in columns 8 to 12 at 4:5.

**Band-bleed** (landscape sources at least 1600px wide: Get Help, Donate, About, Programs).

```
y 148 │ Home / Get Help (crumbs, --label)                                        │
      │                                          │ lede (--lede, cols 8–12)       │
      │                                          │                                │
      │ Get Help                (--display-xl)   │ [Distribution Calendar →]      │
      │ ─ last baseline ───────────────────────────── last baseline ─            │
      ├────────────────── full-bleed photo band, 56svh ──────────────────────────┤
```

- Row 1: crumbs at the top of columns 1 to 7. Under them, the H1 (`--display-xl` for one or two words, `--display` for three to six, `--h1` for longer) at the bottom of the row, last-baseline aligned with the lede and actions in columns 8 to 12 (the M1 fix stays). The crumbs at the top and the H1 at the bottom frame the space between them, so it reads as layout, not leftover.
- Row 2, 48px below: the photo band, full-bleed, height `clamp(320px, 56svh, 600px)`, parallax M3, `view-transition-name: hero-photo`. At 1440×900 it starts at about y 490 and shows about 410px above the fold.
- Caption under the band, starting at column 8.
- Phone: crumbs, H1 (48px for one or two words), lede, actions, then the band full-bleed at 3:2.

**Type-led** (no photo: Contact, Distribution Calendar, Partners, Partner Login, Used Car Seat, 404). H1 in `--display-xl` across columns 1 to 10, up to two lines, `text-wrap: balance`. The lede and action go under it in columns 1 to 7. Contact keeps its `dl` in columns 8 to 12, top-aligned with the lede rather than the H1, with values in `--h3` 500. The Distribution Calendar H1 runs two lines at 104px ("Distribution / Calendar"). That's intended: on this page the scale is the design.

H1 sizes by page: `--display-xl` for Get Help, About Us, Programs, Get Involved, Volunteer, Contact Us, Partners, Distribution Calendar (two lines) and Partner Login (two lines). `--display` for Gear Donations. `--h1` for Donate (the long sentence), Used Car Seat and 404.

### 10.2 Section pattern

The 4/6 title pattern stays, with four changes:

1. **Sticky titles.** The column 1 to 4 title gets `position: sticky; top: 96px` (or `top: 24px` while the header is hidden) and `align-self: start`. This is review S2. It must not overlap the next section: the sticky element's containing block is its own section, so it releases at the section's end.
2. **One kraft band per page.** Listed in 10.3.
3. **One photo interlude** on Get Help, Donate and About (6.2), with the wipe and parallax.
4. **Everything below the first screen that's a photo** gets `.reveal` (M1).

Rows (events, needs, tiers, FAQ, team) get the kraft hover fill only where the row is a link or holds one (M7). Static rows don't react.

### 10.3 Page by page

| Page | Hero | Kraft band | Interlude | Notes |
| --- | --- | --- | --- | --- |
| Get Help `/get-help/` | Band-bleed, `drive-thru-distribution` | "What you need to know" (9 rows), title sticky, list in columns 6 to 12 | `client-by-truck`, after "What you need to know" | Events use tear-off dates. FAQ summaries in `--h3`. |
| Distribution Calendar | Type-led | The sticky aside "What you need to know", columns 10 to 12, as a kraft panel with 24px padding, radius 0 | none | Full event list in columns 1 to 8 with tear-off dates. This is the page families use most, so the dates must scan down one edge. |
| Partners | Type-led | none (the directory is the page) | none | D3 filter unchanged. Count line uses the existing count label. Partner names in `--h3`. The 4/8 rows stay. |
| Get Involved | Split-bleed, `volunteer-group` | "More ways" section | none | Three door rows in the hero (M2). The Funds chip stays orange (money). N2: drop the arrow chip on rows that also show WeeCycle's text link, so each door has one affordance (the text link). |
| Gear Donations | In-grid split, `sorting-clothes` | Accepted / not accepted (side by side, columns 6 to 8 and 10 to 12) | none | Hours `dl` beside the action, as built. Long sections keep sticky titles. |
| Volunteer | Split-bleed, `young-volunteers` | Lauren's quote section | none | Quote at `--lede` × 1.15 as built. |
| Donate `/donate/` | Band-bleed, `handing-diapers`, H1 `--h1` | Our Village | `girl-pink-coat-truck`, between "sounds" and Our Village | **D13:** "Donate Today" and "Be A Difference Maker" keep linking to `https://secure.qgiv.com/for/v5thab/` while the campaign is on. S3: the "sounds" H2 drops to `--lede` × 1.15 and sits under the list in columns 6 to 12, list first in source order (as built). No mobile action bar. |
| About `/about-us/` | Band-bleed, `team-at-van` | Impact by year table | `market-families`, between mission and history | "2007" in `.t-figure` at `font-stretch: 80%`. Table numbers in Bricolage Figures 400 at 18px, right-aligned. S7: right-edge fade on the table wrapper while it can scroll further. Team photos get `.reveal`, staggered by column. |
| Programs | Band-bleed, `van-market` | Second program block | none | Program titles at `--h1`. |
| Contact | Type-led with `dl` | none | none | |
| Partner Login, Used Car Seat, 404 | Type-led | none | none | |

---

## 11. Keep and remove

**Keep**

- Bricolage Grotesque (600 maximum, `wdth` 100 for text and headings) and Atkinson Hyperlegible Next, self-hosted, `font-src 'self'`.
- The six colours and their meanings. Orange is money only (D8). Teal is help only. Peach is a focus ring on ink only.
- All of WeeCycle's copy, event rows and fields (D2). New UI labels are limited to exactly these: "Next distribution", "Our partners", "Cleaned" (rail), "Close" (menu), the shorter demo-note text, and the alt texts and captions in 6.2.
- Real WeeCycle photos only, with alt text and museum captions.
- The journey's chapters, facts, sticky stage and left-to-right hand-off.
- Hairline rows, the 4/6 title pattern, M1 last-baseline alignment, and the M2 Get Involved doors.
- Every live Qgiv link: `/for/weecycle/` (general), `/for/ourvillage/` (monthly), and `/for/v5thab/` for the campaign and `/donate/` Donate Today while the campaign is on (D13). Keep the build-time host allowlist.
- All 708 redirect paths (1,400 checks, 0 failures). Never redirect a path to the homepage as a catch-all.
- noindex as both the robots meta and the host-scoped `X-Robots-Tag`.
- The CSP exactly as it is, and the S1 to S12 security fixes.
- Decap CMS editability. Every new element reads from an existing collection or settings file (`distributions`, `partners`, `impact`, `campaign`, `village`, `stories`).

**Remove**

- The `1fr` air row in the home hero, and every spacer row like it.
- The in-margin hero photos on home, Get Help, Donate, About, Programs, Get Involved and Volunteer (they bleed now).
- The campaign's standalone square photo (`eoy-3` moves into the pillars).
- The journey's `pass`, `pass-first` and `pass-last` keyframes.
- The "Get involved" ink fill in the action bar, the current-section bar item, and the bar on `/donate/`.
- Slashed zeros in dates, times, amounts and figures.
- Type-balance acceptance check 6 as written. It now allows the home ink band.

**Never add**

- Purple or any gradient, glass, blur, frosted header, drop shadows, glowing buttons.
- A centred hero, three icon feature cards, emoji or icon bullets, sparkles, hearts outside the logo, stitching, dashed borders, tilts, stickers, masks.
- Inter, Geist, Satoshi, DM Sans, Space Grotesk, Manrope, Plus Jakarta, General Sans, or a serif italic accent word.
- Buzzword copy, invented statistics, invented partners, invented events, stock photos or stock video.
- Auto-playing carousels, marquees that run without scrolling, cursor followers, custom cursors, page loaders, scroll hijacking or snapping the whole page.
- Any third-party script, font host or embed.

---

## 12. Constraints the builder must keep

| Constraint | Target |
| --- | --- |
| Mobile Lighthouse (13.x) on `/`, `/donate/`, `/get-help/`, `/get-help/partners/`, `/about-us/` | Performance, accessibility and best practices each 95 or higher. SEO stays about 69 (only `is-crawlable`, from the intended noindex). |
| Core Web Vitals in those runs | CLS 0.02 or less (0 preferred, as today). LCP 2.5s or less. TBT 100ms or less. |
| Fonts | Preloaded fonts 90 KB or less together (unchanged at about 82 KB). `bricolage-figures.woff2` 20 KB or less, not preloaded. |
| JS | 10 KB gzipped or less on home, same origin, no inline scripts |
| Redirects | `pnpm check:redirects` against the new deploy: 708 paths, 1,400 requests, 0 failed |
| Headers | `vercel.json` `headers` unchanged (diff shows no change) |
| noindex | Meta and `X-Robots-Tag` present on `/`, `/donate/`, `/about-us/`, `/get-help/partners/` |
| Process | Prebuilt CLI deploys to the preview. No merge to main, no email, no X posts, no attaching `elf.rolln.ai`. |

---

## 13. Acceptance checks

Measure each page at **1440×900** and **390×844**, plus the home hero at 1440×780, 1280×800 and 1024×768. Record results in `docs/art-direction-modernization-build-notes.md`. Run motion checks once with motion allowed and once with `prefers-reduced-motion: reduce` emulated. Phone results are viewport emulation, and the notes must say so.

**Layout**

- **A1. Home hero geometry, 1440×900.** Photo left edge at x 848 ±1. Right edge equal to `innerWidth`. Top equal to the header's bottom ±1. Strip bottom equal to photo bottom ±2. H1 computed `font-size` 104px (48px at 390). The doors and strip are fully inside the viewport at 1440×900, 1440×780 and 1280×800. At 390×844 both doors end above y 844.
- **A2. No dead band in the home hero.** The vertical gap between consecutive blocks in the text column (H1, lede, doors, strip) is 48px or less at 1440 and 390.
- **A3. Column balance.** On every page, for every grid with two top-level items side by side, the two content bottoms are within 160px of each other, or the shorter item's computed `position` is `sticky`. Report the script and any exceptions.
- **A4. No horizontal overflow.** `document.documentElement.scrollWidth === innerWidth` on every page at both widths, at rest and after scrolling to the bottom.
- **A5. Bleeds.** Hero photos on Get Help, Donate, About and Programs have `getBoundingClientRect().width === innerWidth`. Hero photos on home, Get Involved and Volunteer touch the right viewport edge.
- **A6. Surfaces.** At most one `.band-kraft` per page. Exactly one `.band-ink`, on home only. No other element with an ink or teal background wider than 480px, apart from the demo note.
- **A7. Phone height.** Home at 390 is 10,200px or less. Report every page's height at both widths.

**Type**

- **A8.** 0 computed `font-weight` above 600 on any element.
- **A9.** `document.fonts` loaded faces are only `Bricolage`, `Atkinson Next` and `Bricolage Figures`, plus fallbacks.
- **A10.** Every `time`, `.t-figure`, `.t-figure-xl`, `.t-date` and tier amount has a computed `font-family` starting with `"Bricolage Figures"`. 0 slashed zeros in those elements (screenshot spot-check: events, impact, Our Village, About "2007" and the impact table).
- **A11.** Computed `font-stretch` is 100% on every heading and 80% on every figure at rest.

**Motion**

- **A12. View transitions.** The stylesheet has an `@view-transition` rule inside `prefers-reduced-motion: no-preference`. On every page, exactly one element has `view-transition-name: hero-photo` (or none on type-led pages) and exactly one has `page-title`, with no duplicated names. Home to Get Help in Chrome keeps the header still (record a short screen capture).
- **A13. Reduced motion.** With reduce emulated, after scrolling every page top to bottom in 200px steps: `document.getAnimations().length === 0`, the header never gets `header-hidden`, every count shows its final value, the partner rows are scrollable regions, and every photo is fully visible (`clip-path` computes to `none`).
- **A14. Motion allowed (Chrome).** `.reveal` photos and the journey stage have animations whose `timeline` is a `ViewTimeline`. The home hero photo has a `ScrollTimeline`. No element visible in the first viewport at load has a running time-based animation.
- **A15. Firefox fallback.** In current Firefox, every page renders with all content visible, the journey stacked with its rail bar, and the partner rows scrollable.

**Live elements**

- **A16. Next distribution.** It shows the first event in `distributions` whose `end` is still in the future. Override `Date.now` to after Dec 19, 2026 and reload: the empty state shows, and A1's bottom alignment still holds.
- **A17. Count-up.** The final visible strings equal `impact.json` `homeStats` formatted en-US, exactly. The `.sr-only` text never changes during the count. CLS during the count is 0 (PerformanceObserver `layout-shift` entries while scrolling through the band).
- **A18. Partner wall.** The `ul` has exactly as many `li` as files in `src/content/partners/` (77 today), with no duplicate names. It contains no links. The one link below it goes to `/get-help/partners/`.
- **A19. Journey rail.** Five items. `aria-current="step"` moves through all five while scrolling. Clicking each item puts its chapter text's top within 120px of the viewport top (with the header shown). The phone rail is sticky and never scrolls the page sideways.

**Header and bar**

- **A20. Header.** It hides after scrolling down more than 480px and shows on scrolling up. Tabbing into the header while it's hidden shows it. With the menu open, it never hides.
- **A21. Strikethrough regression.** Scroll home in 10px steps from 0 to 1,200 at 1440×900 and 390×844, and also through the ink band from its top minus 200px to its bottom: 0 frames where the header's hairline crosses light text on a dark field.
- **A22. Action bar.** No "Get help" item under `/get-help/`, no "Get involved" item under `/get-involved/`, no bar on `/donate/`. Only teal has a fill.
- **A23. Menu sheet.** Focus moves into it on open, Escape closes it and returns focus, `main` is `inert` while open.

**Brand, content and platform**

- **A24. D8.** Every rendered element with an orange, orange-deep or peach background, text or border sits inside a link to `/donate/` or `secure.qgiv.com` (peach focus rings on ink excepted).
- **A25. D13 and Qgiv.** `/donate/` Donate Today and Be A Difference Maker go to `/for/v5thab/`. The home campaign and journey Donate go to `/for/v5thab/`. Our Village goes to `/for/ourvillage/`. All three Qgiv URLs return 200.
- **A26. Photos.** No photo repeats within a page. No crop cuts a head at either width (screenshot every photo placement). Alt texts match their images.
- **A27. Contrast.** axe-core reports 0 contrast violations on every page at both widths, including the kraft and ink bands and every hover state you can force.
- **A28. Platform.** Lighthouse, redirects, headers and noindex as in section 12. Network log on home shows only same-origin requests until a Qgiv link is clicked.
- **A29. Slop audit.** Repeat the table from [design-review-type-balance.md](design-review-type-balance.md) (on `origin/t3/weecycle-design-review-type-balance`) against section 11's "Never add" list, and record pass or fail per row.

---

## 14. Build order

This order keeps the site shippable at every step and puts the riskiest performance work first.

1. Fonts (figures subset, tokens, A8 to A11).
2. Grid bleed helpers, grain, kraft and ink tokens. Home hero with the next-distribution strip (A1, A2, A4, A16).
3. Header auto-hide, on-ink, menu sheet, action bar (A20 to A23).
4. Interior heroes (split-bleed, band-bleed, type-led), sticky titles and kraft bands (A3, A5, A6).
5. Motion M1 to M3 and M6 to M9, then view transitions (A12 to A15).
6. Journey rail and hand-on stage (A19).
7. Ink band: impact count-up and partner wall (A17, A18, A21).
8. Interludes and the remaining page notes. Then the full acceptance pass, Lighthouse, redirects and a design review.

## 15. Test links for this direction

All on the public preview, no login needed. Each one shows the current state that this pass changes.

- Home hero dead band, scale and bleed: https://elf-weecycle.vercel.app/ at 1440×900. Expect after the build: photo to the right edge, 104px H1, next-distribution strip under the doors, no gap.
- Interior hero: https://elf-weecycle.vercel.app/get-help/ at 1440×900. Expect a full-bleed photo band and a 104px "Get Help".
- Journey rail: https://elf-weecycle.vercel.app/#journey at 1440×900 and 390×844.
- Ink band, count-up and partner wall: https://elf-weecycle.vercel.app/ scrolled past the journey.
- Donate rules (D13, no action bar, interlude): https://elf-weecycle.vercel.app/donate/ at 390×844.
- Partners directory, the target of the partner wall's link: https://elf-weecycle.vercel.app/get-help/partners/

## 16. Open questions

None. Two things for WeeCycle later, neither of which blocks the build:

- A larger photo of a gear drop-off would let journey chapter 1 bleed. The 600px source holds it inside the grid.
- Home shows the 2024 figures and About shows 2025 (still open from D13). The count-up shows whatever `impact.json` `homeStats` holds.
