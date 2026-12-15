# Valley Grown

La Puente gleans the Valley’s potato fields, grows kale in a dome, and serves lunch and dinner every day. This homepage borrows the look of a local produce label, putting the kitchen crew in front of Blanca Peak and the phone numbers right under the field rows.

## Type

The fat, soft serifs of Fraunces take their cue from the lettering on La Puente’s seals. Instructions and phone numbers use La Puente’s Work Sans with tabular numerals for scanning down the list. Body copy is 18px on phones and 19 to 20px at desktop widths. Both Latin variable fonts are local, with the licenses beside them.

## Palette

| Role | Color | Checked pairs and contrast ratios |
| --- | --- | --- |
| `--ink` | Brown `#3f2710` | 13.92 on white, 13.17 on paper, 7.21 on gold. Linen on the brown footer is 11.67. |
| `--paper`, `--linen` | Light printing stock `#fff8ea` and white linen `#f5e9df` | The lighter, warmer stock keeps the dark photo edges clear. The service directory uses plain white. |
| `--action` | Apple blossom `#ad4b42` | White text and heart on red 5.44. Red against paper 5.14. |
| `--action-dark` | Dark apple blossom `#8a3c34` | Phone numbers and links on white 7.56, links on paper 7.16. White on the hover fill 7.56. |
| `--field` | Dark pesto `#525825` | Paper on green and green on paper 7.14. Service icons on white 7.55. |
| `--sun` | Tulip tree `#f1ae44` | Gold against the green volunteer section 3.91. The button has brown text. |

The separators are `#948675` on white (3.54). The focus ring combines white and brown (13.92). Pesto `#676e2f`, smoky `#6c597a`, and its shadows and tints are landscape inks only. The grain sits behind the type. Even at the maximum 12% black overprint, the green place name and dark red link on paper retain at least 5.43. Forced colors remove the grain and add a button border.

## Layout and decisions

One 12-column grid is 87.5% wide up to 1372px, with 20px phone gutters and 14px below 375px. The edges at 1440, 1024, 768, and 390 are respectively 90, 64, 48, and 20px from each side. Only scenery and backgrounds bleed. The service rows inherit the tracks, and prose is capped at 60ch. The volunteer invitation moves below its photo at 800px. The kitchen photo moves above the headline at 700px.

**Donate** keeps the familiar red fill and goes straight to giving. **Get help** stays underlined beside it and jumps to the directory. **Volunteer** stays in the header even at 320px. The three urgent numbers fit the first 390×844 screen, including the shelter phone menu option. The plus signs and need labels open native disclosures for hours, addresses, eligibility, and program links. Calling is a separate target. The fourth line is the Street Outreach warmline.

People in a hurry can use the page before fonts, pictures, or scripts arrive. There is no client JavaScript, form, live embed, or novelty interaction to learn. The purpose of the $75 example is to show what one gift can do. It does not preselect an amount or designate a fund. I left the seasonal party on the linked Events page.

## Motion

The sun sinks behind the fields on the way to the shelter’s round-the-clock line. Two flowering stems grow around the Grow Dome as the volunteer invitation comes into view. Both use CSS scroll timelines. Text, photographs, and controls stay still. With reduced motion or without timeline support, the sun stays up and both stems are fully grown.

## Extending the design

- **Get help and programs** would open with this same list, expanded to all needs. Each program would lead with a direct phone, hours, location, and eligibility, followed by its own photo and seal. Separate meal hours, intake windows, and overnight availability. Give every food pantry its own town entry.
- **Donate and tax credits** would keep a specific gift example with the matching program and put eligibility, minimums, and the two Colorado credits beside the giving choices.
- **Volunteer and AmeriCorps** would distinguish local hours from a full-time commitment before showing each application.
- **Who we are** would use the shelter drawing and small archival photographs with the six decade entries in reading order.
- **Events** would give each entry a date, location, and registration link and retire expired entries.
- **Social enterprises** would give Milagros and each Rainbow’s End store its own street address and hours.
- **Contact** would separate the administrative office, postal address, and 24/7 shelter line.

## Sources and suggested edits

The [photo archive](../../docs/photos.md) supplies `staff-three-women-smiling.jpg`, `vegi-greenhouse-kale.jpg`, `volunteers-truck-potato-field.jpg`, and the original house logo and favicon. The kitchen and pickup outlines are hand-traced CSS clips. The pickup shows a field crew at harvest time. The source does not identify the pantry delivery vehicle. The ridge and furrows are original SVG drawings based on `valley-blanca-peak.jpg` and `potato-gleaning-field.jpg`. No people are identified.

The [homepage](../../docs/crawl/home.md) supplies the headline by cutting. The [VEGI motto](../../docs/crawl/programs__vegi.md) introduces [community volunteering](../../docs/crawl/volunteer-careers__community-volunteers.md). The gift heading comes from [Donate](../../docs/crawl/donate.md), and the example comes from the [Food Bank Network](../../docs/crawl/programs__food-bank-network-of-the-slv.md). I used the Alamosa listing’s noon opening and retained the fourth Thursday closure. The other details come from [Community Shelter](../../docs/crawl/programs__community-shelter.md), [Crisis Prevention](../../docs/crawl/programs__crisis-prevention.md), [Street Outreach](../../docs/crawl/programs__street-outreach.md), and [Contact](../../docs/crawl/contact-us.md).

Suggested source edits for La Puente to confirm include changing “12am” to “12pm” in the pantry header, clarifying the fourth Thursday in both listings, and distinguishing program hours from administrative hours. Check “spectific,” “passsions,” “meed needs,” and “administrativehours.” Standardize “Homecooked” and “Home-cooked,” and check the agreement of “network” with “assist” in the home metadata.

## Verification

Open [index.html](index.html) locally or serve this directory at any path. No login is needed. From the repo root, run `node sites/lapuente/concepts/gpt/screens/shoot.mjs` with the pinned dependencies and Playwright Chromium installed. It checks the grid, overflow, target sizes, phone destinations, keyboard operation, and mobile taps. The [desktop](screens/desktop-first.png) and [phone](screens/mobile-first.png) opening frames allow motion. The [desktop](screens/desktop-full.png) and [phone](screens/mobile-full.png) full captures disable motion and load every image before returning to the top. Phone tests use Chromium viewport and touch emulation.
