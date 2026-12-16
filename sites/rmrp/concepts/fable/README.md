# A Higher Perch

Concept key `fable`, by Claude Fable 5.2. Day 16, Rocky Mountain Raptor Program.

## The idea

RMRP's recovery page says the perches in its enclosures "can be changed over time as the bird's skills improve," so this page is built from perches that get higher as the birds heal: a bandaged owl on the first screen, a hawk in a padded bed on the floor, a red-tailed hawk on a perch, and then a very tall perch with nobody on it, beside RMRP's photo of a release. The empty perch is the point of the whole organization, and it needs no bird silhouette flying across the screen to say so.

The perch itself is real. RMRP's own photos show wrapped perches in almost every enclosure. Here it is one drawn object, a rope-wrapped bar, and it does the same job everywhere: a bird stands on it. The owl's perch is also the top edge of the hotline band, so the patient sits on the phone number that saves it.

## Type

- **Headings: Libre Bodoni Bold.** I set the logo's wordmark next to seven faces. Libre Bodoni was the closest match to its heavy stems, flat serifs, and ball terminals. The current site sets headings in Raleway, which shares nothing with the logo.
- **Text: Open Sans,** already RMRP's body face. 20 px on desktop, 18 px on phones, 1.6 line height. The hotline number is Open Sans Bold, not Bodoni, because thin strokes are hard to read outdoors.
- Both are self-hosted (59 KB together). No text is smaller than 16 px.

## Palette

One color, one job. All of it comes from the logo, plus the site's header blue (lifted slightly) and violet.

| Token | Hex | Job |
| --- | --- | --- |
| `--hotline` | `#005890` | The Raptor Hotline. It also appears as a button's hover color. |
| `--care` | `#f7a1ac` | Patients and gifts (hero and Donate) |
| `--night` | `#0a2f4a` | The darkened first 24 hours, and the footer |
| `--recover` | `#beaad2` | Recovery |
| `--sky` | `#8fb4d8` | Release |
| `--school` | `#e9d9ee` | Educational Ambassadors and history |
| `--ink` | `#0a2a40` | Text, solid buttons, and perch posts |
| `--paper` | `#ffffff` | Plain ground, and text on the dark blues |
| `--rope-a`, `--rope-b` | `#fbf1f3`, `#8f7fb8` | The perch wrap |

Contrast, computed:

| Pair | Ratio |
| --- | --- |
| Ink on white | 14.81:1 |
| Ink on care pink | 7.51:1 |
| Ink on recovery violet | 6.96:1 |
| Ink on sky | 6.83:1 |
| Ink on school mauve | 11.02:1 |
| White on hotline blue, and the reverse | 7.50:1 |
| White on night | 13.83:1 |
| White on ink (buttons) | 14.81:1 |
| Rope strands (decorative) | 3.22:1 |

## Layout and grid

- One container (1,296 px at most) and one twelve-column grid for every section, four columns on phones. Text starts on column 1 or column 7. The release section uses three four-column parts.
- Birds are cut out and stand on perches. People stay in their full photos, in the place where they were working.
- Full-bleed things really reach the edge: the volunteer photo, the exam photo, and the hawk's bed, which runs off the left of the page because it runs off the left of the original photo.
- Desktop first screen: headline, owl, perch, hotline. Phone first screen: logo, Donate, and Menu, then the hotline, then the owl, then the headline. The hotline comes first in the HTML, and the hero has no links, so keyboard order matches both layouts.
- Checked in Chromium at 320, 390, 768, 1024, 1181, 1280, 1440, and 1920 px: no horizontal scroll, and no text crossing a photo. The one flagged case, the Donate heading and the tilted owlet, is only the owlet's transparent corner.

**The solid button is Donate.** The hotline gets more than a button: a full-width band with the number in digits about 57 px tall on a phone. Someone beside a road may need to read it aloud or dial it from another phone, and "Call now" can't do that. On phones, once that band scrolls away, a bar with the number and Donate takes its place at the bottom. On larger screens the header stays put and carries both.

## Motion

One motion: in Recovery and Release, the perch rises as the section scrolls in. The recovery perch comes up 200 px with its hawk. The release perch comes up 520 px with nobody on it. It is CSS only (`animation-timeline` on a named `view()` timeline), it finishes by the time the section fills the screen, and no text moves. With reduced motion, or in a browser without scroll timelines, every perch is already at full height, and that is the version in the full-page screenshots.

## Inner pages

- **Raptor in distress and its three how-to pages:** no perch art above the number. The blue band opens the page, then RMRP's own lists in large type with one photo for each sign of distress. Handling leads with its warning. Wyoming, Nebraska, and other wildlife links sit near the top.
- **Rehabilitation and its stages:** each stage opens in its own color with its bird at that stage's height. Hospital, recovery, and flight enclosures are three perch heights inside Recovery.
- **Educational Ambassadors:** every current ambassador on long perches, sorted by species, with a separate quiet page for the memorials. Each bird's page opens with that bird alone on a perch, its name, its story, and a Sponsor button.
- **Education and program requests:** staff and ambassador photos, fees in a plain table, the ten-week notice beside the request button, and tours below.
- **Donate:** the four monthly amounts, the giving clubs as a list, SOAR by bird, and Watson's Wish List by store. Watson gets the perch on his page.
- **Volunteer:** three tracks with age, shift, and commitment stated first, each led by a photo of someone doing that work.
- **About and history:** the 1979 hawk, the bottling plant, the values, staff, and board.
- **Events and the Gala:** dated rows that remove themselves after the event. Eggstravaganza eggs take turns on the perch.
- **Contact:** hotline, office, mailing address, and the note that the building isn't open daily.

## Photos used

All from `sites/rmrp/docs/photos/`, as WebP:

- Cut out: `rehab-great-horned-owl-bandaged`, `rehab-hawk-in-donut-bed`, `rehab-red-tailed-hawk-perch`, `rehab-great-horned-owlet-crate`, `eggstravaganza-owl-egg-2014`, and the ambassadors Cedar, Hazel, Azulito, Hopper, Tycho, and Eowyn.
- Whole: `people-volunteer-lauren-cedar-screech-owl`, `people-rehab-wing-exam`, `people-susan-baker-vulture-wings-snow`, and the release panel from `home-banner-five-photos` (393 px wide, shown at about 416 px).

The cutouts were made on this Mac with Apple's Vision framework. Backgrounds were removed and nothing on a bird was repainted. The owlet is turned 7 degrees so that both feet meet the perch.

## Judgment calls

- **The first screen leads with a patient, not a person.** The standard says to lead with people. Here the headline is about the birds, and the bandaged owl explains the work faster than a smiling portrait can. A volunteer's face fills the next screen. A little blood shows below the bandage at full size. If RMRP finds that too much, the owlet can take its place.
- **The headline is cut.** The original reads "When they cannot fly, we are ready, 24 hours a day, every day, to do whatever it takes to help them heal." I removed the hours so nobody assumes the building is open all night.
- **Other cuts to RMRP's words:** the triage paragraph joins the start and end of a longer passage, the perch sentence drops "arranged to accommodate individual bird's injuries and disabilities and can be," the release sentence drops the banding clause, and the ambassador sentence ends at "teaching assistants." Nothing was added. "The First 24 Hours" is cut from "Triage – The First 24 Hours."
- **Small labels are mine:** "Read about triage," "Other wildlife," "Meet our staff," and similar link text.
- **Word count:** 426 words in the main page. The footer adds 145, and 101 of those are the land acknowledgment, kept whole.
- **Bird sizes in the lineup are not to scale.** Owls and the kestrel are smaller than the hawks, but not by true measurements.
- **The ambassador photos are cropped by the perch,** because most of the originals stop above the feet.
- **The Dec 20 program hides itself** after 3:30 pm Mountain time that day. Tested with the browser clock set to Dec 21.

## Suggested edits for RMRP

- A large release photo would do more for this page than anything else. The only one on the site is a 393 px strip.
- Pick one release rate. The site says 75%, "nearly 75%," and "80% or more." This page uses the one from About.
- "The raptor is ... given a second chance of freedom" on the Release page differs from the tagline, "a second chance at freedom."

## Screenshots

`node sites/rmrp/concepts/fable/screens/shoot.mjs` from the repo root. It serves the folder from a sub-path, so it also proves that every URL is relative.
