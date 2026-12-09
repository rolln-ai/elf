# The Bond Line

Portraits of people with their pets frame Roice-Hurst's two jobs, finding homes and keeping pets with their families. A red leash clips into a navy ring as the support programs come into view.

## Type

The same Montserrat Roice-Hurst already uses, self-hosted. The compact, heavy headline holds its own next to a close portrait, while the body copy and links get looser spacing and smaller shifts in weight. The small caption plates borrow a collar tag's shape and put both names on equal footing.

## Palette

The brand's navy `#0f3580`, red `#a02f36`, and teal `#82c0c7` carry the page. Warm paper `#f7f0e5` and ivory `#fffaf2` pick up the light in the portraits, and ink `#172849` is reserved for smaller copy on paper.

| Text and its background | Contrast |
| --- | ---: |
| Navy on paper, or paper on navy | 10.07:1 |
| Ivory on navy | 10.98:1 |
| Navy on teal, or teal on navy | 5.60:1 |
| Ivory on red | 6.84:1 |
| Red on paper, or paper on red | 6.28:1 |
| Ink on paper | 12.92:1 |

## Layout

Leigh and Rune share one side of the split first screen. On the other side, the mission and the two paths, adoption and pet support, sit on solid navy. The help section reverses that composition with Caitlyn and Spoinkey alongside the program links. A full-width volunteer photo opens up the page after those two close portraits. The kitten image is smaller, leaving room for what a gift can support.

On a phone, the photographs lead each section, and text sits below on a solid color. The header's Adopt, Volunteer, and Donate links move into the bottom dock rather than appearing twice. Only Donate gets a filled button there.

## Motion

The red lead's clasp travels toward the ring as the programs section enters view. It overshoots slightly and seats into place. Only the illustrated lead moves, while headings, links, and photos stay put. CSS runs the motion only when the browser supports view timelines and the reader hasn't requested reduced motion. Otherwise the clasp starts joined.

## Where the inner pages go

- **Adopt.** Start with the Shelterluv list and clear dog and cat filters, then put the shelter hours and leash or carrier instructions next to the visit details.
- **Get help.** Put the Pet Pantry, Crisis Boarding, vaccination, spay and neuter, and behavior paths up front. Each program should say who it serves and link to its existing application or booking form.
- **Volunteer and foster.** Keep the roles separate, with the volunteer process and junior rules on one page and the foster handbook, checklist, and application on the other. Use the existing Better Impact entry points.
- **Donate.** Keep the Neon CRM form first. Separate general gifts, Jake's Fund, and the wish list so donors can tell where their support goes. Keep one-time and recurring giving explicit.

## Photos

All are Roice-Hurst's own photos from the [inventory](../../docs/photos.md). The assets are resized WebP copies with no retouching.

- [Leigh Ashman and Rune](../../docs/photos/staff-leigh-ashman-and-rune-2400.jpg), from the staff page. The mission portrait, with a smaller source for phones.
- [Caitlyn Murphy and Spoinkey](../../docs/photos/staff-caitlyn-murphy-and-spoinkey.jpg), from the staff page. A cat in the arms of a veterinary technician, next to the pet support section.
- [Junior volunteer at the pool](../../docs/photos/volunteer-girl-and-dog-at-kiddie-pool.jpg), from the volunteer page. The hands meeting the dog's nose give the volunteer section its own moment.
- [Newborn kitten in gloved hands](../../docs/photos/donate-newborn-kitten-in-gloved-hands.jpg), from Donate and Kitten Season. It shows care without claiming that Jake's Fund paid for this kitten's treatment.

## Judgment calls and suggested edits

- The h1 is the [verbatim mission](../../docs/brief.md#1-mission-and-identity-in-their-words). The next line keeps the start of Roice-Hurst's own description, so visitors know right away that it's a shelter and adoption center.
- "More than a shelter" shortens the heading in the [programs crawl](../../docs/crawl/programs.md). The lines underneath are Roice-Hurst's own words. The [donation crawl](../../docs/crawl/donate.md) repeats "fund" in its description of Jake's Fund. I cut the second use.
- The portraits identify the staff and their pets as the staff page does. They don't imply a pet is available for adoption or a staff member is a client of a support program.
- Keep the official contact page hours, not the old menu hours. Leave Homeward Hounds off the homepage while the program is paused. If a full build highlights behavior counseling, use the current program URL found in the crawl rather than the old broken homepage link.
- The homepage links to the existing pages instead of embedding forms, adoptable pets, or third-party scripts. Destinations come from the brief and crawl. The live host wasn't contacted during this work.

## Try it locally

From the repository root, run `python3 -m http.server 8647 --bind 127.0.0.1`. Then open the [homepage](http://127.0.0.1:8647/sites/roicehurst/concepts/gpt/) or [go straight to pet support](http://127.0.0.1:8647/sites/roicehurst/concepts/gpt/#pet-help). No account is needed. The first link should show Leigh and Rune with the mission and adoption link. On a phone width, Adopt, Volunteer, and Donate remain visible in the dock.

[Shoot the screenshots](screens/shoot.mjs) from the repository root after running `eval "$(fnm env)"`, `fnm use`, and `pnpm install --frozen-lockfile`.

```sh
node sites/roicehurst/concepts/gpt/screens/shoot.mjs
```

The script runs Chromium against a nested URL on a temporary loopback server. Set `CHROME_CHANNEL=chrome` to use an installed Google Chrome, or `AXE_SCRIPT` to a local axe-core script for the optional accessibility scan. The full mobile sheet places the dock at the bottom so the second photo isn't covered in the capture. The running page keeps it fixed to the viewport.

Checked at 1440×900 and 390×844 with no horizontal overflow, 182 visible words, and no axe WCAG A/AA findings. The keyboard skip link and pet support jump work, and the clasp stops moving with reduced motion enabled. Mobile screenshots use a 2x emulated viewport, not a physical device.
