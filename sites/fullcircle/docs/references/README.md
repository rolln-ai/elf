# Reference Scan: Best-in-Class Studios and Nonprofits

Captured on December 8, 2026 at 1440x900 (desktop first screen) across 17 live sites spanning top nonprofits, civic foundations, digital design studios, and Awwwards/Godly curations. (`IDEO.org` returned a bot gate and was skipped.)

## Baseline diagnosis of the current Full Circle site

Before redesigning, we measured the current build at 1440px:
- **Home page word count:** 1,147 words across 9 sections, totaling 8,792px tall.
- **Top chrome:** three stacked bars (dark preview bar, saturated orange utility strip, and a header holding 5 dropdown menus plus 3 colored pill buttons).
- **First screen:** five competing text blocks on a dull grey-blue slab (`#D6DCE4`) beside a boxed photo in a thick 10px orange picture frame. The headline is an abstract vision statement ("We envision an inclusive community where youth and families thrive.") rather than immediately clarifying what Full Circle does in five seconds.
- **Below the fold:** long service bullet lists, full mentor qualification and benefit lists, a 7-portrait staff wall, multi-paragraph quotes, and two separate building photos compete for attention on the home page instead of living on their dedicated inner pages.

## Reference gallery (17 sites)

| # | Site | Category | Display scale & typography | Above-fold clarity & craft pattern | Screenshot |
| --- | --- | --- | --- | --- | --- |
| 1 | [charity: water](https://www.charitywater.org/) | Nonprofit | Freight Neo Pro 82px + Proxima Nova | Full-bleed human photography, single thin top utility bar, one unmistakable action, under 100 words on screen. | [01-charitywater.jpg](screenshots/01-charitywater.jpg) |
| 2 | [Big Brothers Big Sisters](https://www.bbbs.org/) | Nonprofit | Bebas Neue Pro 65px + Poppins | Direct mentoring peer: clear top-level paths ("Become a Big", "Enroll a Little", "Donate", "En Español") and warm mentorship photography. (Popup modal is an anti-pattern we avoid.) | [02-bbbs.org](screenshots/02-bbbs.jpg) |
| 3 | [Obama Foundation](https://www.obama.org/) | Foundation | Gotham Condensed 100px + Chronicle Text | Monumental type over rich photography, clean 5-link nav with one decisive Donate button, zero clutter. | [03-obama.jpg](screenshots/03-obama.jpg) |
| 4 | [Feeding America](https://www.feedingamerica.org/) | Nonprofit | Heavy display + clean sans | Separates two urgent user needs cleanly in the header ("Donate" and "Find Food") plus an immediate "Español" link in the top bar and a real Colorado family photo. | [04-feedingamerica.jpg](screenshots/04-feedingamerica.jpg) |
| 5 | [World Central Kitchen](https://wck.org/) | Nonprofit | Bold sans + DM Sans | Full-bleed team portrait with real people smiling at camera, crisp 2-button hero action, and 3-column story strip anchored along the bottom edge. | [05-wck.jpg](screenshots/05-wck.jpg) |
| 6 | [Acumen](https://acumen.org/) | Nonprofit | Gellix 100px + 22px body | Studio-grade restraint: warm off-white paper ground, deep brand purple used sparingly as a single focal anchor, giant confident type, 40 words total on screen, and a crisp hairline utility rule. | [06-acumen.jpg](screenshots/06-acumen.jpg) |
| 7 | [Environmental Defense Fund](https://www.edf.org/) | Nonprofit | Anton 56px + Libre Franklin | Clean single-row white header (5 nav items + 1 Donate pill), bold statement headline, structured 2-column editorial sections below. | [07-edf.jpg](screenshots/07-edf.jpg) |
| 8 | [Robin Hood Foundation](https://www.robinhood.org/) | Nonprofit | Soehne Schmal 80px + Soehne Buch | 70px uncluttered header (5 links + 1 pill), stark single-purpose statement type, generous white space. | [08-robinhood.jpg](screenshots/08-robinhood.jpg) |
| 9 | [Pentagram](https://www.pentagram.com/) | Studio | Plain grotesque, 60px header | Pure editorial restraint: hairline navigation, zero decorative borders around photography, photography carries the color while typography stays crisp and neutral. | [10-pentagram.jpg](screenshots/10-pentagram.jpg) |
| 10 | [AREA 17](https://area17.com/) | Studio | Editorial grotesque, 64px header | One clear purpose statement in generous space on crisp paper white, 5 plain text nav links, strong asymmetric grid rhythm. | [11-area17.jpg](screenshots/11-area17.jpg) |
| 11 | [Instrument](https://www.instrument.com/) | Studio | Instrument Sans, 50px header | Massive typographic confidence, pill-free calm navigation, dramatic contrast between display scale and crisp 12-14px metadata. | [12-instrument.jpg](screenshots/12-instrument.jpg) |
| 12 | [Work & Co](https://work.co/) | Studio | Helvetica Now Display 56px + Garamond | One idea per screen, clean horizontal hairlines separating chapters, single red brand accent used with discipline. | [13-workco.jpg](screenshots/13-workco.jpg) |
| 13 | [COLLINS](https://www.wearecollins.com/) | Studio | Portrait Text 72px + Graphik | High-contrast editorial serif on warm gallery paper (`#F9F8F5`), 24 words above the fold, zero visual noise, refined 74px header. | [14-wearecollins.jpg](screenshots/14-wearecollins.jpg) |
| 14 | [Koto Studio](https://koto.studio/) | Studio | Condensed grotesque + small mono/meta | Full-bleed hero frame with subtle corner metadata (live local time), crisp minimal navigation. | [15-koto.jpg](screenshots/15-koto.jpg) |
| 15 | [MetaLab](https://www.metalab.com/) | Studio | PP Eiko 88px editorial serif + Basis Grotesque | Dramatic high-contrast display serif paired with quiet tabular metadata ("EST. 2006", live MST time), architectural framing of a single centered visual. | [16-metalab.jpg](screenshots/16-metalab.jpg) |
| 16 | [Godly / Recent](https://godly.website/) | Curation | Clean neo-grotesque | Current top web picks share warm neutral surfaces, crisp 1px hairlines, restrained accent color, and uncluttered frames. | [17-godly.jpg](screenshots/17-godly.jpg) |
| 17 | [Awwwards SOTD](https://www.awwwards.com/websites/sites_of_the_day/) | Curation | Inter Tight + high-contrast editorial serifs | Editorial display typography (large optical serifs with tight tracking), full-bleed or clean-cut photography without thick borders, generous negative space. | [18-awwwards.jpg](screenshots/18-awwwards.jpg) |

## Seven studio patterns we are applying to Full Circle

1. **Quiet, single-tier chrome (Acumen, COLLINS, EDF, AREA 17):** Replace the loud saturated orange utility strip and triple-button header pileup with a calm, paper-toned header (`68-76px`), quiet hairline utility metadata (phone, live Leadville open status, Night mode, Español), and at most two crisp header actions ("Get help" and "Donate") so navigation breathes.
2. **Five-second purpose clarity above the fold (charity: water, AREA 17, Work & Co, Acumen):** Open with a short, unmistakable headline and one concise purpose line naming who Full Circle serves and where (youth development, family supports, immigrant services, and a Family Resource Center in Leadville, Colorado, in English and Spanish), paired with a large, borderless or finely framed photo of Full Circle's real youth smiling.
3. **Editorial display typography with optical contrast (COLLINS, MetaLab, Obama Foundation, Awwwards SOTD):** Upgrade from chunky municipal Young Serif + slashed-zero Atkinson to a refined high-craft editorial pairing: **Fraunces** (variable optical serif with soft warmth and studio poise, tight display tracking) paired with **Plus Jakarta Sans** (or clean humanist neo-grotesque with crisp tabular figures and full Spanish diacritics) and subtle uppercase tracked metadata labels.
4. **One idea per screen and drastic word cuts (Acumen, Work & Co, charity: water):** Cut the home page from 1,147 words down to roughly 320-400 words. Each band states one clear purpose, shows one real photo or voice, and offers one unmistakable link to the inner page where full details already live.
5. **Four unmistakable pathways right after the hero (Feeding America, BBBS, WCK):** Present Full Circle's four core paths cleanly in an editorial ruled index or 4-up pathway band: **Get help** (Family Resource Center and Immigrant Services), **Youth programs** (4th grade through high school), **Become a mentor** (mentoring since 1991), and **Give** (Colorado Gives).
6. **Photography without heavy picture frames (Pentagram, WCK, charity: water):** Drop the chunky 10px orange borders around every photo. Let Full Circle's own vibrant mountain photography (gold aspens, blue ice, rainbow mural portraits) carry the warmth on warm gallery paper (`#FAF8F4`), using the building's red-orange (`#B83B1A`) and logo purple (`#5C2774`) with studio discipline for actions, hairlines, and one rich deep-plum giving band.
7. **Calm, scannable inner pages (AREA 17, Pentagram, Work & Co):** Apply the same refined typography, generous margins, clean page heroes, hairline-ruled related links (instead of generic boxed card grids), and collapsible long sections (such as staff bios or long reference lists) so inner pages feel just as composed and unhurried.

## What shipped

Haydn reviewed two passes. The first, editorial pass was clear but plain. The second, which brought back the trim frames, still read as template parts: uppercase labels on every section, numbered circles, equal text cards, and paired pill buttons. The final home page drops all of those:

- **Imagery first:** the aspens photo fills the first screen with the headline set on it. Each path is a large photo beside a color block. Two rows of program photos follow, then the staff portraits in a scrolling row and the 7th Street building full width.
- **Scroll mechanics:** these are CSS scroll-driven animations, progressive and off under reduced motion.
  - The hero photo eases closer as you scroll.
  - The vision line brightens line by line.
  - The four path cards stick and stack, and each photo settles from a slight zoom.
  - The photo rows drift in opposite directions.
  - The building moves in parallax.
- **One action per block:** a single solid button, with any second option as a plain text link. The header and the floating bar carry only Get help and Donate.
- **Kept from the reference scan:** the five-second purpose headline, the four paths right after the hero, the cut word count, and hairline related rows on inner pages. Young Serif and Atkinson Hyperlegible Next stay as the type.
