# Under the Cottonwood

A volunteer holds a screech owl beneath a bare cottonwood in one of RMRP’s own photos. The tree grows new leaves beside the exam table and a recovering owl, with the Raptor Hotline always in reach.

## Type

Open Sans carries RMRP’s instructions, links, and phone number. Body copy is 19 to 20 px on wide screens and 18 px on phones, with 1.5 to 1.6 line spacing. Source Serif 4 at its display optical size picks up the wide bowls, bracketed serifs, and thick and thin strokes in the RAPTOR wordmark. The last clause of the headline takes the slant of the script tagline. The supplied PNG keeps the actual lettering intact. Both fonts are local Latin WOFF2 files from Google Fonts, with their licenses in [assets](assets/).

## Palette and contrast

| Role | Color | Use |
| --- | --- | --- |
| `--ink` | #13243c | Deep blue-black type and the outer focus ring |
| `--blue` | #005890 | Foothill blue for actions and the volunteer invitation |
| `--paper` | #fffdf8 | Warm ground for navigation, education, and contact information |
| `--haze` | #eee8f8 | Lavender tint behind the two photographic cutouts |
| `--pink` | #f098a0 | Action fill on blue |
| `--sky`, `--lilac`, `--iris` | #779fc6, #be9ae2, #9688c0 | Cottonwood printing colors drawn from the live header, links, and violet accents |

Checked with WCAG relative luminance, rounded to two decimal places.

| Foreground and background | Ratio |
| --- | ---: |
| Ink on paper | 15.36:1 |
| Ink on haze | 13.03:1 |
| Ink and white, including the two focus rings | 15.61:1 |
| Ink on pink | 7.21:1 |
| Blue on paper and paper on blue | 7.38:1 |
| Blue on haze, including the selected photo control boundary | 6.27:1 |
| White on blue | 7.50:1 |
| Pink control against blue | 3.47:1 |

The selected photo label also has an underline. Blue and ink links use the same colors when hovered. The artwork carries no copy.

## Layout and priorities

One fluid grid has twelve equal tracks and two outside margins. On a 1440 px screen the main left edge is 80 px, the center is 720 px, and the right edge is 1360 px. Copy spans six tracks, photos inside the margins span five, and a free track separates them. The volunteer and patient silhouettes reach the outside of the page. Their outlines follow the subjects in the actual photographs with SVG clip paths. One continuous lavender field leaves room for the words without placing them on either face.

At 720 px and below, the subjects come first and text follows on a solid ground. Text and inset photos share a 24 px margin at 390 px. The hotline is the larger, labeled telephone link, with the entire number visible. **Donate** gets the one solid button in the header because the telephone number already identifies the calling action. On phones those two controls stick together, while Volunteer stays visible beside the logo at the top. The link to RMRP’s advice sits directly below the hotline before any photo on phones. At 390 px it ends 196 px from the top. No one needs to operate the menu to reach these four destinations.

## Motion and interaction

The cottonwood in the opening is still. On the next two illustrated branches the leaves open from the base toward the tip as each branch enters the viewport. One CSS view timeline per branch controls an inherited number. The leaves take different portions of that range, and each grows from its own stem. Reading, tapping, and looking at the patient never require waiting for the animation. Reduced motion and browsers without scroll timelines get the fully leafed artwork.

Tycho’s two portraits come from his own biography. His adult portrait introduces him in his role as an ambassador. Native radio controls let visitors compare him with his first day in care by tapping a caption or using the arrow keys. The photos occupy one fixed frame, and nothing advances automatically. Only the compact navigation uses JavaScript.

## Inner pages

| Destination | Treatment |
| --- | --- |
| Raptor in distress | Begin with the phone number and RMRP’s call-first and photo advice. Keep When to Take Action, Handling, and Transporting as separate direct links. The first page distinguishes acting from observing. Handling starts with the condition about reaching the team. Transporting leads with arranging a staff meeting before travel. Leave the artwork out of urgent instructions. |
| Rehabilitation | Use the exam photo and a short text index. Triage, Enclosures for Recovery, and Release each get their own heading, a documented patient or enclosure, and a link to the next topic. Keep research and case inquiries easy to reach. |
| Educational Ambassadors | Make a species and name index with a separate memorial list. Each biography uses its own photos, the bird’s history, and its sponsorship link. Offer a first-day view only where both photos exist. |
| Education | Put scheduling lead time, the applicable fees, and the request link next to the program description. Give the request form a quiet page with the same readable measure. Keep tours distinct from school visits. |
| Donate | Lead with the donation form. Show the recurring terms beside each 1987 Club amount, and list other giving clubs by name. SOAR starts with the chosen bird and its sponsorship terms. Watson’s Wish List keeps vendor links beside the item instructions. |
| Volunteer | State eligibility and screening before the choice of Education & Outreach, Rehabilitation & Research, or Support. Each track keeps its actual shift requirements and application together. |
| About and history | Start with staff and the first hawk. Let the historical photos and text follow the move from CSU to East Vine Drive. Keep staff, facilities, and reports in a short index. |
| Events and the Gala | Give each upcoming event a dated line and a direct link. The Gala gets its venue, ticket link, and the Eggstravaganza artwork. Remove expired entries from upcoming events. |
| Contact | Keep the hotline apart from the office phone. Label the mailing and physical addresses separately, and keep the instruction to call before bringing a bird beside the map. |

## Sources and editorial decisions

All five photos come from the [RMRP inventory](../../docs/photos.md), resized as WebP. The cottonwood drawing and photo outlines are original inline SVG.

| Local asset | Inventory file |
| --- | --- |
| [Volunteer and screech owl](assets/cottonwood.webp) | `people-volunteer-lauren-cedar-screech-owl.jpg` |
| [Wing exam](assets/exam.webp) | `people-rehab-wing-exam.jpg` |
| [Tycho as a fledgling](assets/owlet.webp) | `bird-eastern-screech-owlet-tycho.jpg` |
| [Adult Tycho](assets/tycho.webp) | `bird-eastern-screech-owl-tycho.jpg` |
| [Great horned owl in care](assets/patient.webp) | `rehab-great-horned-owl-bandaged.jpg` |
| [Logo](assets/logo.png) | `brand/logo-dark-text.png` |

The headline cuts [Help Raptors](../../docs/crawl/help-raptors.md) after “we are ready.” The lead shortens [About](../../docs/crawl/about.md) to the rescue work. The [volunteer invitation](../../docs/crawl/volunteer.md) describes the work without identifying the staff member in the exam photo as a volunteer. The [ambassador definition](../../docs/crawl/education__educational-ambassadors.md) and [Tycho’s biography](../../docs/crawl/education__educational-ambassadors__eastern-screech-owl-tycho.md) supply the education text and caption fragments. The bandaged great horned owl in the giving section is a different bird from Tycho.

The [74-day average](../../docs/crawl/giving-clubs.md) and [monthly gift example](../../docs/crawl/donate__the-1987-club.md) refer to care across the program. The hospital sentence is cut to avoid implying walk-in access. Confirm the conflicting release rates, education day counts, and street address variants with RMRP before publishing those details. The Events link goes to the live calendar, so this concept has no dated promotion to expire. The [home page’s land acknowledgment](../../docs/crawl/home.md) is included in full.

## Run and verify

Open [index.html](index.html) locally or serve this folder under any static path. No build, sign-in, or external assets are needed. External links go to the organization’s actual destinations. The phone link opens the device’s dialer.

From the repository root, use the pinned Node and pnpm versions and run the [capture script](screens/shoot.mjs) with Playwright Chromium installed.

```sh
eval "$(fnm env)"
fnm use
pnpm install --frozen-lockfile
node sites/rmrp/concepts/gpt/screens/shoot.mjs
```

The script checks the shared edges, horizontal overflow, keyboard operation, sticky controls, and motion at 1440, 1024, 768, 390, and 320 px. Full captures scroll through the page in reduced motion, decode every image, and return to the top. Mobile captures use viewport emulation at 2× density.

[Desktop first screen](screens/desktop-first.png) · [Desktop full page](screens/desktop-full.png) · [Mobile first screen](screens/mobile-first.png) · [Mobile full page](screens/mobile-full.png)
