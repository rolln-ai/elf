# Style board, from the Westside CARES pass

Written Dec 2, 2026 by the Day 2 art-direction thread. The build standard points at a shared `/style-board/` folder, but that folder is not in the repo on `main` yet. Entry 01 below is copied from Haydn's brief so it has a home, and entry 02 is the proposal from today's reference scan. Move both when the shared folder lands.

## 01. Grainy gradient palettes

Source: [@Palakonweb on X](https://x.com/Palakonweb/status/2127701706242925017).

Soft film-grain mesh gradients with one diagonal light sweep, in named four-color palettes. Rules: build the gradient from the organization's own colors or the closest earthy palette, always show the grain and one light sweep, no glowing blobs, use it for one hero, band or share card only, never on glass cards, render it with a CSS mesh and SVG `feTurbulence` or a tiny AVIF, and keep LCP intact.

### Used on Westside CARES: yes, once

It fits, for a reason that belongs to them. Their logo is already a gradient. The mountain inside the heart runs from emerald at the summit to sage at the foot, with white snow patches. So the one gradient on the site is that mountain, enlarged into the hours band on the home page.

- **Palette, "Westside morning".** `#0A6B53` deep emerald, `#098666` the logo and map green, `#93AB6E` the logo's sage, `#E0E3AD` the pale green their current site uses. No crimson in the mix, because red into green goes brown.
- **Shape.** The band's top edge is the logo's ridgeline, cut with a CSS mask. It is a mountain, not a blob.
- **Light sweep.** One diagonal band of warm white at about 20% opacity, at 118 degrees. It reads as morning sun on the east face. Westside CARES is open mornings, 9:30am to 12:30pm.
- **Grain.** An inline SVG `feTurbulence` tile, 220 px, blended with `soft-light` at 0.5 to 0.6 opacity. Visible at arm's length on a phone.
- **Where.** The home hours band only. Not the hero, which belongs to the neighbors' portraits. Not the share card, which uses a portrait. Not behind any card with blur.
- **Text on it.** Only the status headline and one line, both white and 24 px or larger, over the emerald zone where white measures 4.6:1 or better. Everything smaller sits on a solid paper notice inside the band.
- **LCP.** The band is below the first screen on phones and is pure CSS, so it costs no image request.

A sketch is in [art-direction/sketch-home-1440.jpg](art-direction/sketch-home-1440.jpg).

## 02. Proposed: the name on the building

Source: [Collective Gallery, Edinburgh](https://www.collective-edinburgh.art/), a Siteinspire pick. Capture: [design-references/collective-gallery.webp](design-references/collective-gallery.webp).

### What it is

One plain photograph of the organization's real building, shot from the street in daylight, with a short line of type set very large in one flat brand color across the bottom of the photo. The type straddles the photo's lower edge, half on the picture and half on the page. On Collective's site it is the gallery's name over the old City Observatory. Nothing else is on the screen except the nav.

It works because the photo proves the place exists and the type tells you what it is. A person who has to find the door next Tuesday now knows what the door looks like.

### How to use it without slop

- Use the organization's own photo of its own building. Never stock, never a render, never a skyline.
- Set the type in one flat color from the organization's palette. No gradient fill, no outline, no shadow, no blend mode.
- The line is a fact a visitor needs: the name, or better, the street address. Not a slogan.
- The type crosses only the bottom fifth of the photo, where the sidewalk or lawn is. It never crosses a face or the building's own sign.
- No overlay or tint on the photo. If the type is not legible on the photo, move it down until it is.
- Use it once per site, on the page about visiting. It is not a home hero for an organization whose first screen should show people.
- On phones the type drops fully below the photo if it would cover the entrance.
- No motion. The photo is `loading="eager"` only if it is the page's LCP image.

### Where it fits Westside CARES

The Service Area and Hours page. Their March 2025 photo of 2808 West Colorado Ave. shows the stucco building, the green trim and the sign. Set "2808 West Colorado Ave." across its base in crimson `#8F0024`. The home page does not use it, because the neighbors lead there.

### Why it belongs on the board

Most Elf Day organizations run a room people walk into: a pantry, a clinic, a warehouse, a shelter. Their sites usually hide the building or show it as a thumbnail in the footer. This idea is cheap, uses a photo they already own, and cannot be mistaken for a template.
