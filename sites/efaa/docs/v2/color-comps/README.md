# EFAA colour: the logo against blue and two other options

Dec 3, 2026, for Haydn: "do a little color theory/analysis on their logo/primary colors vs. blue or other options." **Decision (Dec 3, 2026): Haydn chose palette 3, deep teal, and it is shipped.** See "Palette 3, deep teal" in [`../README.md`](../README.md) for the tokens, the measured contrast and the checks. The rest of this file is the analysis as written before the decision.

- Side by side: [side-by-side.png](side-by-side.png)
- Each at 1440: [1 current v2](1-current-v2-1440.png), [2 logo-forward](2-logo-forward-1440.png), [3 deep teal](3-deep-teal-1440.png)
- Sampled colours: [logo-colors.png](logo-colors.png)
- Values: [palettes.json](palettes.json), [sampled.json](sampled.json). Redraw with `node scripts/color-comps.mjs <base-url> docs/v2/color-comps`.

The comps are the real build (Source Serif 4 headings) with only the colour tokens swapped.

## What EFAA's colours are

Sampled on Dec 3, 2026 from the logo files and the CSS of www.efaa.org.

| Colour | Where it is | Role |
| --- | --- | --- |
| Gold `#B1841D` | Every coloured pixel of `EFAA_Logo-Color-1024x731.png` (seal and wordmark). `--color-content-primary` in the theme, 38 uses: buttons, dropdowns, link hover | **The brand colour.** The logo is one colour. The small `header-logo.png` exports it a little darker, `#A36F10` |
| Teal `#68B8B3` | `--color-content-secondary` and the link colour, 14 uses (plus `#67BAAF`, 3) | The second colour. As link text on white it is 2.3:1, which fails WCAG AA |
| Warm grey `#545759` | Body text and headings | Text |
| Stone `#E6E3E2` | Header background | Ground |
| `#2DA194`, `#EDB742`, `#35414A`, `#5D7380`, `#053E67` | One use each, all inside the newsletter popup's styles | Not the theme. `#053E67` is the only blue anywhere on the site |

Two things follow. **EFAA has no blue.** The navy and blue in v2 were chosen for the rebuild; they are not EFAA's. And **EFAA's own buttons are white on gold**, which is 3.4:1 and fails AA for text, so a faithful rebuild cannot copy the button as it is.

## The three palettes

| | 1. Current v2 | 2. Logo-forward | 3. Deep teal |
| --- | --- | --- | --- |
| Band and text | Ink navy `#0E1B33` | EFAA slate `#35414A` | Teal ink `#0F2F33` |
| Filled button | Blue `#123F8C`, hover `#0C2E6B` | Teal `#1F7A70`, hover `#17625A` (their `#2DA194`, darkened until white text passes) | Deep teal `#0E6B62`, hover `#0A524B` |
| Gold | `#B08018` rules, `#E2B44C` on the band | Seal `#B1841D` rules, their `#EDB742` on the band | Seal `#B1841D` rules, their `#EDB742` on the band |
| Chosen-amount tint | Sky `#EAF1FB` | `#E3F2F0` | `#E2F1EF` |
| Quiet ground | Mist `#F4F6FA` | Stone tint `#F3F2F1` | `#F3F6F5` |

### Contrast (WCAG 2.2; AA needs 4.5:1 for text, 3:1 for large text and for a control's edge)

| Pair | 1. Current v2 | 2. Logo-forward | 3. Deep teal |
| --- | ---: | ---: | ---: |
| White on the filled Donate / "Give $50 monthly" button | 9.93:1 | 5.15:1 | 6.37:1 |
| White on the button, hover | 12.97:1 | 7.16:1 | 9.05:1 |
| Button against the white card | 9.93:1 | 5.15:1 | 6.37:1 |
| Gold quote mark on the band | 8.88:1 | 5.71:1 | 7.77:1 |
| White quote on the band | 17.17:1 | 10.47:1 | 14.24:1 |
| Deck text on the band | 13.57:1 | 8.42:1 | 11.35:1 |
| Ink text on white | 17.17:1 | 10.47:1 | 14.24:1 |
| Fine print on white | 8.07:1 | 5.87:1 | 7.42:1 |
| Chosen amount on its tint | 11.41:1 | 6.22:1 | 7.78:1 |
| Seal gold rule on white (decoration, never text) | 3.53:1 | 3.39:1 | 3.39:1 |

All three pass AA everywhere it applies. Palette 1 passes AAA on the button; palette 3 is close to it (7:1) and passes on hover; palette 2 passes AA only.

## 1. Current v2: navy, blue button, gold

- **Recognition.** The gold is EFAA's. Nothing else is. Someone who knows efaa.org would recognise the seal and not the site.
- **Colour theory.** Navy (hue about 220°) is almost exactly opposite the seal gold (about 41°) on the wheel. Complements make each other look more saturated, which is why the seal and the gold quote mark look their best here.
- **Feeling.** Navy and gold says bank, university, law firm: stable and trustworthy, also formal and a little cold. Blue is the most common colour among large charities and public agencies, so it is safe and not particular to EFAA.
- **Donate button.** The strongest of the three: 9.93:1, and the only saturated blue thing on the page.
- **With Source Serif.** Reads as a newspaper or an endowment report. Correct, and a little stern for a food bank.

## 2. Logo-forward: slate, teal button, gold

- **Recognition.** The closest to efaa.org today: grey text, teal accents, gold marks.
- **Colour theory.** A neutral band means the gold has nothing to push against, so it looks flatter and browner. Teal and gold sit about 135° apart, a friendly pairing, but the grey band dilutes both.
- **Feeling.** Calm and modest. Also tired. Beside Telma's photo the grey band looks like an unlit room, and the page loses the sense of an organisation with momentum.
- **Donate button.** Passes (5.15:1), with the least margin. A mid teal on a white card beside a grey band has the least pull of the three.
- **With Source Serif.** A serif in white on mid grey looks like a funeral programme. The lowest contrast of the three shows most in the serif's thin strokes.

## 3. Deep teal: EFAA's teal taken down to an ink, gold

- **Recognition.** Built from EFAA's two real colours and nothing else. The band is their teal at the depth of an ink; the button is the same hue, lighter. A visitor from efaa.org sees the same teal and gold, used with more confidence.
- **Colour theory.** One hue family (teal) at three depths, with gold as the single accent. Teal is cool enough for the gold to look warm against it, so the seal and the quote mark still glow, a little less than on navy. The band also picks up the trees in Telma's photo and most of EFAA's photographs, which are outdoors, so the photo and the band look like one picture. On navy the photo looks pasted on.
- **Feeling.** Deep green-teal reads as care, health, growth and food, and still as an institution (it is a common colour for credit unions, health systems and land trusts). Warmer than navy, more serious than the light teal on the current site.
- **Donate button.** 6.37:1 on the button, 9.05:1 on hover. Because the button shares the band's hue it stands out by lightness and position, not by colour. That is a small loss against palette 1. If the button needs more pull, the honest fix is size and placement, not a new colour.
- **With Source Serif.** The best of the three. White serif on deep teal with a gold mark looks like a well-made annual report, and the gold seal beside serif headings is one voice.

## Recommendation

**Move to palette 3, deep teal.** It is the only option that is both EFAA's own colours and strong enough to carry the band and the Donate button. Palette 1 is the best-looking navy-and-gold site, for an organisation that is not navy. Palette 2 is faithful and flat.

If Haydn would sooner keep the blue, palette 1 has no accessibility or legibility problem and can stay as it is.

Two smaller points whichever is chosen:

1. Use the seal's `#B1841D` for the gold rules (v2 has `#B08018`, a shade off) and EFAA's own `#EDB742` for gold on the band.
2. Gold stays a mark, never text or a button fill: white on `#B1841D` is 3.4:1.

Palette 3 is a token change in `src/styles/tokens.css` (`--ink`, `--ink-2`, `--blue`, `--blue-deep`, `--gold`, `--gold-lite`, `--sky`, `--mist`, `--ink-soft`, `--rule`) plus five literal navy values (the three shadows in `tokens.css` and the photo placeholder in `global.css`). The focus ring follows `--blue`. It would need the contrast table re-run on the inside pages and a fresh axe pass before shipping.
