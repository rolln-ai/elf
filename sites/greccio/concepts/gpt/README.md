# Santa Fe Sunflowers

At Greccio’s Santa Fe apartments, a gardener planted sunflowers alongside the vegetables in the community garden. His garden gives this homepage its colors, its opening portrait, and a small moment of motion when visitors reach the services that make gardens like this possible.

## Try the homepage

Open [index.html](index.html) directly or serve this folder at any path. No account, build, network connection, or API key is needed to view the concept. Telephone, email, donation, volunteer, and resident links have real destinations. No forms submit from this page.

- [Start here](index.html#top) to see the qualification call and Donate. The solid **See if you qualify** button uses the phone because Greccio tells prospective residents to call about availability first. The number is printed in the opening photo section. The sticky header keeps both actions in reach, while the resident shortcuts scroll away.
- [Properties](index.html#properties) distinguishes a general waitlist inquiry from the Jet Wing Flats interest list. Each opens an addressed email. No pop-up interrupts an applicant.
- [Resident resources](index.html#resources) has keyboard-operated disclosures. Open Community gardens for the [garden spotlight](https://www.greccio.org/post/greccio-garden-spotlight).
- [How you can help](index.html#give) goes to Colorado Gives and the volunteer page. The [footer](index.html#contact) links directly to the [communication notice](index.html#notice).

## Type, layout, and motion

Asap Condensed Bold has the narrow proportions of Myriad Pro Bold Condensed and rounded corners that echo the petals. Source Sans 3 has open counters and distinct numerals for the phone number and body copy. Both are self-hosted Latin WOFF2 files from Fontsource under the SIL Open Font License. Body text is 20 px on desktop and 18 px on phones, with a 64ch maximum for regular paragraphs.

The garden fills the first screen from edge to edge. On wide screens the left side of the photo is darkened over the fence and greens. On phones the photo sits above a solid deep ocean field. Each section uses the same 12-column grid with a maximum width of 1,296 px. Measured left edge and content width in CSS pixels follow.

| Viewport | Left edge | Content |
| ---: | ---: | ---: |
| 1440 | 90 | 1260 |
| 1024 | 64 | 896 |
| 768 | 48 | 672 |
| 390 | 20 | 350 |

At narrower widths, the reading order puts property and resource actions ahead of their supporting pictures. Thea’s photograph stays with her words. The footer keeps three short lists across a tablet and stacks them on a phone.

I drew the flowers in SVG with two whorls of petals and a spiral of seeds in Greccio’s blues. The two heads at Santa Fe open in succession as the garden enters view. Only those decorative heads change size and angle. CSS requires view timelines and no reduced-motion preference. Without either, every flower is already open. JavaScript only operates the compact menu, including focus and Escape.

## Color and contrast

The yellow comes from the sunflowers in Greccio’s garden story and seasonal newsletters. It picks out a single action against deep ocean. The sky and orange details in the drawing carry no information. The pale resource background is a tint of the sky band.

| Role | Use |
| --- | --- |
| `--ink` #0D1637 | Body copy, dark button text, and focus outline |
| `--ocean` #003A50 | Headings, links, and the primary dark surface |
| `--blue` #305F7E | Hover feedback |
| `--sky` #AFD3E9 | Resident label and decorative dividers |
| `--mist` #EAF5FA | Resource section |
| `--sun` #FFD35A | Primary action on dark fields |
| `--paper` #FFFFFF | Page, reverse text, and outer focus ring |

| Text or control and background, either direction | Contrast |
| --- | ---: |
| Ink and paper | 17.69:1 |
| Ink and mist | 15.96:1 |
| Ink and sun | 12.40:1 |
| Ocean and paper | 12.20:1 |
| Ocean and mist | 11.00:1 |
| Ocean and sun | 8.55:1 |
| Ocean and sky | 7.74:1 |
| Blue and paper | 6.85:1 |
| Blue and mist | 6.18:1 |

White text on the photograph uses a localized #002733 scrim. Comparing rendered white glyphs to the same pixels with the text hidden gave minimum ratios of 7.55:1 at 1440, 9.53:1 at 1024, and 9.68:1 at 768. Inline icons inherit text color. The dark and white focus rings stay visible on opposite backgrounds. Forced colors move all photo copy to its own area and use system outlines.

## Extending the concept

These are design notes for a future build. Only the homepage is prototyped.

| Destination | Treatment |
| --- | --- |
| [Properties](https://www.greccio.org/properties) and [individual properties](https://www.greccio.org/santa-fe) | A searchable list by name, location, and bedroom count. Give each place one large photo, then unit sizes, qualifying income by household size in a labeled table, and its leasing contact. Keep the portable screening report notice on Village at Solid Rock. |
| Apply and waitlist | Put the office call first. Follow with the waitlist email and links to property-specific income tables and applications. |
| [Jet Wing Flats](https://www.greccio.org/jet-wing-flats) | Label the rendering, give the expected opening, and lead with the property’s own interest email and phone. |
| Senior communities | Link directly to [The Atrium](https://www.greccio.org/the-atrium) and [Sunrise at Shiloh Mesa](https://www.greccio.org/sunrise-at-shiloh-mesa). Keep 62+ eligibility by each listing. |
| [Resident resources](https://www.greccio.org/what-we-do) | Expand the disclosures into direct links to stabilization and enrichment services. Show the courtyard and sunflower motion with Community Gardens. |
| Residents | Start with [rent and maintenance](https://account.appfolio.com/resident/sign-in) and the complete bilingual [habitability request](https://www.greccio.org/habitabilityrequest). Typeset [newsletters](https://www.greccio.org/blog/categories/resident-newsletter) as HTML with links to the originals. |
| [Ways to give](https://www.greccio.org/ways-to-give) and [Enterprise Zone](https://www.greccio.org/financial-donations) | Use the pantry team and one contribution action. Preserve separate instructions for Enterprise Zone gifts. |
| [Volunteer](https://www.greccio.org/volunteer-opportunities) | Lead with the team, then list roles, group options, and a link to the application. |
| [Our story and our founder](https://www.greccio.org/our-story) | Let the archival porch print sit at its natural scale alongside Claudia’s question about residents. |
| [Financial information](https://www.greccio.org/financial-information) | Pair each annual report with its audit by year, labeled by destination and file type. |
| [Greccio Commercial](https://www.greccio.org/greccio-commercial) | Give management and brokerage their own contact and property photography. Keep the link in the footer. |
| Contact | Put the address, linked phone, email, and Section 504 contact above any additional directions. |

## Sources and editorial choices

All photos and the logo come from the local [inventory](../../docs/photos.md). No outside photography or generated portraits were used.

| Local original | Use |
| --- | --- |
| `resident-gardener-santa-fe-garden.jpg` | Opening portrait. The garden post does not explicitly identify the person in this image, so the alt text leaves him unnamed. |
| `the-atrium-aerial-pikes-peak.jpg` | Properties, identified in the caption |
| `santa-fe-garden-courtyard.jpg` | The same property as the opening portrait, seen from its flower beds |
| `gordon-and-thea-at-home.jpg` | [Thea’s exact words](https://www.greccio.org/post/colorado-springs-affordable-housing-gordon-and-thea) beside their portrait |
| `food-pantry-volunteer-team.jpg` | Volunteer and giving section |
| `brand/greccio-logo-fullcolor.png` | Full header lockup |

The headline cuts the [home page](https://www.greccio.org) description. The introduction joins its resource and service-area wording. The same source supplies the leasing call and both legal notices. [What We Do](https://www.greccio.org/what-we-do) supplies the senior communities and services. The spring 2027 note and interest link come from the Jet Wing Flats page. Giving uses Ways to Give and the home page. Headings use sentence case and actions use short labels. Conflicting totals and historical donation amounts stay off this page.

Suggested edits for Greccio to approve include correcting “REQUEST MAINTAINANCE” in the current footer and reconciling the RentCafe reference on the habitability page with the AppFolio links elsewhere. The prototype uses the brief’s short label “Maintenance” and preserves the destination. Review Jet Wing’s list status before launch. Its opening is a property update, with no dated event promoted.

## Verification

Run `pnpm install --frozen-lockfile` at the repository root using its pinned Node and pnpm versions, then `node sites/greccio/concepts/gpt/screens/shoot.mjs` with Playwright Chromium installed. The script blocks remote requests, checks widths, alignment, tap heights, photo contrast, the menu, and reduced motion, and opens the resource disclosures by keyboard. Full captures scroll through the page, wait for every image, return to the top, and use indexed PNG to keep the folder small.

[Desktop first screen](screens/desktop-first.png) · [Desktop full page](screens/desktop-full.png) · [Mobile first screen](screens/mobile-first.png) · [Mobile full page](screens/mobile-full.png)

Chromium viewport checks covered 320, 390, 768, 1024, and 1440 CSS pixels. The mobile captures emulate 390 × 844 at 2×. No physical device was tested. Local axe-core 4.14.1 reported no violations at the four requested widths, with photo contrast checked separately above. Outbound destinations were checked against the supplied crawl and brief without opening them.
