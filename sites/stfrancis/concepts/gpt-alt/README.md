# Dusk to morning on Curtis Street

The first frame is the lit Day Center doorway on Curtis Street at dusk, with the mission and today's hours just below it. The page moves into the 7 am opening, past the work of the Day Center and its volunteers, and ends with a key turning in an apartment door in daylight.

## Type and color

Source Serif 4 picks up the classic serif of the seal lockup. The display cuts hold their shape at large sizes, and the serif also gives the hours a clear place in the first screen. Atkinson Hyperlegible Next gives the address, links, and schedule more distinct letter and number shapes. Both Latin subsets are served locally with their licenses.

The masthead is near-black, the mission sits on awning maroon, and lamp orange marks the visit panel and Donate. The next three sections move through warm peach, sand, and paper. Deep key-fob green carries the daytime headings and primary actions, and campaign teal appears on the Volunteer button and along the closing photograph. No type sits on a photograph.

| Foreground | Background | Contrast |
| --- | --- | --- |
| Cream `#FBEFDF` | Header and dock `#21171A` | 15.40:1 |
| Cream `#FBEFDF` | Awning maroon `#332126` | 13.36:1 |
| Soft cream `#E9D0BD` | Awning maroon `#332126` | 10.26:1 |
| Lamp `#F6AB7D` | Awning maroon `#332126` | 7.96:1 |
| Night `#21171A` | Donate orange `#E37E4A` | 6.11:1 |
| Ink `#28221E` | Peach `#EFD4B9` | 11.05:1 |
| Ink `#28221E` | Sand `#F5E4D2` | 12.64:1 |
| Ink `#28221E` | Paper `#FFF8ED` | 14.88:1 |
| Key-fob green `#014534` | Peach, sand, and paper | 7.77:1, 8.89:1, and 10.46:1 |
| Paper `#FFF8ED` | Key-fob green buttons `#014534` | 10.46:1 |
| Dark green `#112723` | Campaign teal `#38A9A3` | 5.51:1 |
| Footer ink `#584C41` | Footer `#F3ECDF` | 7.08:1 |

## Layout and motion

One twelve-column grid sets the inset and column lines for the masthead, mission, visit panel, daylight photographs, and footer. The dusk frame is the only edge-to-edge photo. The tablet keeps the split compositions, and the phone stacks the photos and copy on the same inset. The closing crop keeps both the lock and house-shaped fob in view.

A narrow wedge of lamplight extends across the transition into the Day Center as it enters the viewport. CSS drives the wedge on a view timeline. Reduced motion or missing timeline support leaves the wedge drawn in full. The story, photos, and links never depend on motion.

## Inner pages

I would carry the daylight palette into service pages instead of replaying the dusk sequence. The first-visit page would put the address, today's hours, and intake rules on the first screen, with the weekly schedule visible by default. Housing would explain OneHome and ongoing case management directly beneath the opening photograph. Giving and volunteering would keep their own primary tasks and use the campaign colors for buttons.

## Photography

- `evening-arrivals.jpg` opens on the Day Center doorway, with room for the scene to read without a caption or a headline over a person.
- `curtis-street-building.jpg` shows what to look for on Curtis Street. The image is a daylight reference, not a claim about when it was taken.
- `volunteer-laundry.jpg` puts a volunteer and the work of the laundry room beside the volunteer invitation.
- `key-in-door.jpg` closes with the apartment key and St. Francis Center fob. Photo by Marc Piscotty / © 2025, credited in the footer.

## Copy and visitor decisions

- The header and phone dock jump to the on-page Day Center details in one tap. The Get help link there and the first-visit button open the official Need Help page.
- Today's hours use the date in Denver and include the third-Wednesday noon close. With JavaScript disabled, the panel gives the daily opening time and the weekly schedule is still available. These are published hours, not a live open status or a holiday calendar.
- Kept the assigned mission line and the seal's motto. Shortened the first-visit identification sentence and the service list for scanning. The homepage does not try to describe the full intake process or suggest that the Day Center is open at dusk.
- No impact figures or resident quote are needed to explain the key photo. Facts and photos come from the [shared brief](../../docs/brief.md) and [photo inventory](../../docs/photos.md).

## Run and verify

From the repo root, run `python3 -m http.server 49437 --bind 127.0.0.1`, then open the [homepage](http://127.0.0.1:49437/sites/stfrancis/concepts/gpt-alt/). No account is needed. [Day Center details](http://127.0.0.1:49437/sites/stfrancis/concepts/gpt-alt/#visit) should show today's Denver hours and the Curtis Street address. [Weekly hours](http://127.0.0.1:49437/sites/stfrancis/concepts/gpt-alt/#weekly-hours) should open the published schedule.

Run `fnm use`, `pnpm install --frozen-lockfile`, and `node sites/stfrancis/concepts/gpt-alt/screens/shoot.mjs` from the repo root to regenerate the PNGs. The script uses installed Chrome by default. Set `PLAYWRIGHT_CHROMIUM=1` to use a locally installed Playwright Chromium. It serves the concept under a nested path, checks the grid and overflow at 1440, 1024, 768, and 390 px, tests keyboard navigation and the no-JavaScript fallback, and checks Denver dates against weekday, weekend, and third-Wednesday hours. The full captures use reduced motion and load lazy photos before returning to the top. The phone full capture places the dock at the end of the image so it does not cover a photo. The first capture shows the live fixed position. Phone checks use viewport emulation.

The final captures passed the grid and overflow checks at all four widths. An axe-core scan reported no violations at 390 and 1440 px. The screenshots and those scans used the local preview, not the official site.
