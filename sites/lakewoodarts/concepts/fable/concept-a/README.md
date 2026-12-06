# Concept A: Pull a Print

![Concept A at 1440](concept-a-1440.png)

## 1. Name

Pull a Print.

## 2. The idea

The site is a press sheet. The page is cream paper, and everything on it is printed in three inks taken from the LAC logo and site: sky, vermilion, and deep teal, with sun yellow as a fourth. Photos of artists are printed in two inks. Flat shapes overlap and make a third color where they cross, the way a risograph or screenprint does. A slug line runs across the top of each section like the strip a printer trims off, with a sheet number, the inks used, and a registration mark. The headline is slightly out of register on purpose. Each show gets its own small poster. None of the first five Elf Days sites looks like this, and it suits a co-op whose members teach printmaking and hang their own posters.

## 3. Type

- **Dela Gothic One** (Google Fonts, OFL). Display. Wide, heavy, a little lumpy, like wood type. Used for the headline, section heads, and poster titles. It is wide, not condensed.
- **Hanken Grotesk** (Google Fonts, OFL), 400, 500, and 700. Text. Open and readable at 16 to 20px.
- **Space Mono** (Google Fonts, OFL). Slug lines, sheet numbers, dates, and captions only, in caps at 11 to 12px. Never body copy.

## 4. Palette

| Ink | Hex | Source |
| --- | --- | --- |
| Paper | `#F3EDE0` | supporting, the stock |
| Deep teal (key) | `#12303A` | the site teal `#335661`, deepened for text |
| Sky | `#2FB4EE` | the LAC letters in the logo (sampled near `#00AAEE`) and the site blue |
| Vermilion | `#E8541E` | the site's orange-red |
| Vermilion fill | `#F0703C` | a lighter pull of the same ink |
| Sun | `#F6C445` | supporting |

Contrast, measured:

- Deep teal on paper is 11.9:1. All body text uses this pair.
- Deep teal on sky is 5.9:1 and on sun 8.6:1. Both pass AA for body text.
- Deep teal on full vermilion is 3.8:1, which fails AA for small text. Full vermilion is only for shapes, the underline, and the disc. Buttons and tiles that carry small text use the lighter vermilion fill, where deep teal reads at 4.7:1.
- White on vermilion is 3.7:1, so the build never puts white text on orange.
- Paper on deep teal (closing band) is 11.9:1.

Words are never recolored. Emphasis is one hand-drawn vermilion stroke under "make something".

## 5. Motion and interaction

**The press.** The hero photo sits on a press bed with a wooden squeegee across its top edge. Drag the squeegee down, or press the round "Pull a print" button, and the image prints in passes. Sky goes down first, then vermilion, then the deep teal key, each wiping in behind the blade over about 400ms. Every pull lands a few pixels out of register in a new direction and bumps the edition number ("No. 0047"), so no two visitors get the same print. After three pulls the button offers "Hang it", which scrolls to the shows.

**Scroll.** Each section's slug line and poster shapes start 6 to 10px out of register and slide into place as the section enters the viewport. Posters lift 4px and their two inks separate a little on hover and on focus.

**Keyboard.** The squeegee is a real `<button>`. Enter or Space pulls a print. The drag is an extra, never the only way. Focus rings are 3px deep teal with a paper gap.

**Touch.** The squeegee drags vertically only inside the photo frame with `touch-action: pan-y` everywhere else, so it never traps page scroll. The round button is 108px on phones.

**Reduced motion.** With `prefers-reduced-motion: reduce` the print appears fully registered, pulls swap in one step with no wipe, and scroll effects are off.

The photo is always fully visible before, during, and after a pull. Ink shapes sit behind or beside the photo and never cross a face.

## 6. Hero composition

**1440.** Slug line across the top. Under it, the logo, five nav links, then Volunteer (outlined) and Donate (orange with a hard shadow) at the right. The left seven columns hold the headline in five lines, two sentences of copy, and four path tiles: See a show, Take a class, Become a member, and Calls for art. The right five columns hold the print, a tall two-ink photo of an artist drawing a pastel portrait at her easel. A vermilion disc rises behind its top right corner, a sun bar and a dot field sit behind the bottom, the squeegee rests on top, and the "Pull a print" sticker hangs off the lower right corner. A ruled strip closes the first screen with what is on now and the hours.

**390.** Short slug line, then logo, Volunteer, and Donate in one row. Headline at 33px, the copy, the four paths as a 2x2 grid of tap targets, then the press at full width with the squeegee and the artist's head inside the first screen.

## 7. References

Details and screenshots are in [`../refs/README.md`](../refs/README.md).

- RISOTTO Studio. The overprint, where two inks make a third, and the cream stock.
- Hato Press. The one-ink photo treatment.
- Printed Matter. Mono slug lines and a pen mark over type.
- Pentagram (Poetry Foundation case). One poster per show.
- Stedelijk. The ruled "on now" strip and the sticker button.
- Poolsuite. The site as one object you operate.
- OH no Type and Colophon. A heavy wide display face and flat yellow.

## 8. Comps

- `concept-a-1440.png` (1440x900 first screen)
- `concept-a-1440-scroll.png` (1440 wide, full page with shows, classes, and the closing band)
- `concept-a-390.png` (390x844 first screen)
- `concept-a-390-scroll.png` (390 wide, full page)
- Source: `index.html`. Reshoot with `node sites/lakewoodarts/concepts/fable/scripts/shoot-comp.mjs a` from the repo root.

## Content notes

All copy and facts come from lakewoodarts.org as read on Dec 6, 2026. The photos are LAC's own, from their Squarespace pages, run through a two-ink gradient map by `../scripts/prep-assets.mjs`. The poster art is abstract shapes, not their flyers. Things to confirm before a build:

- The brief says established 1986. The logo and the About page both say 1988, so the comp says 1988.
- The site footer lists two sets of hours. One says Thursday to Sunday, the other adds Wednesday. Both agree on Friday 12 to 9 and weekends 12 to 5. The comp uses "Thursday to Sunday".
- The gallery is at 6501 West Colfax Ave. One footer block says Lakewood and the other says Denver.
- The artist at the easel is not named on their site, so the caption does not name her.
