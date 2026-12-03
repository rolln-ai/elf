# Style board, from the SafeHouse Denver pass

Written Dec 3, 2026 by the Day 3 art-direction thread. The shared `/style-board/` folder is still not on `main`, so entries 01 and 02 live in [the Westside CARES entry](../../westsidecares/docs/style-board-entry.md). This file records what Day 3 did with them and proposes entry 03. Move it when the shared folder lands.

## 01. Grainy gradient palettes

### Used on SafeHouse Denver: no

Their colour is purple. A gradient built from their own colours is a purple gradient, which is the first banned pattern in the build standard and is ruled out by the Day 3 brief. The site has no gradient, grain or light sweep anywhere.

## 02. The name on the building

### Used on SafeHouse Denver: no, and it must never be

SafeHouse runs a confidential emergency shelter. A photograph of any of their buildings, or an address set in type, could put someone in danger. Add a line to this entry's rules when the board moves: never use it for an organization with a confidential location.

## 03. Proposed: follow the phone into the dark

Source: the Day 3 brief's own reader, a person on a phone at night with someone nearby. The technique is the standard [`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) media query. Proof: the night panel in [art-direction/style-tile-1440.png](art-direction/style-tile-1440.png).

### What it is

The site has a second set of colour tokens for dark mode and applies them whenever the visitor's device asks, with no switch on the page and nothing stored. By day it is warm paper with dark ink. At night it is a dim ground with pale ink, and the one filled button flips to a pale fill so it is still the only bright thing to press.

It works because a person who has their phone in dark mode has already said how bright they want a screen. A white page at 1 AM lights a face and a room. For most sites that is a comfort. For this one it is a safety matter.

### How to use it without slop

- Build the night colours from the organization's own hue taken nearly to black. For SafeHouse the ground is `#1B141E`, an aubergine. Not pure black, not navy, not a generic slate.
- No glow, neon, gradient or "dark mode aesthetic". It is the same quiet page with the values inverted.
- Recompute every contrast pair for the night set. Body text stays AAA.
- No toggle and no saved preference. A toggle is one more control to explain and a stored value is one more trace on the device.
- Check the logo on the dark ground. Ask for a transparent file, or set it on a small paper chip.
- Photographs are not dimmed or tinted. If a photo is too bright for the night page, it probably should not be on that page.
- The quick-exit blank overlay follows the scheme: white by day, black at night, so the flash does not light the room.

### Where it fits SafeHouse Denver

Everywhere, through `tokens.css`. The home statement, the crisis line and the sticky call bar are the parts that matter most.

### Why it belongs on the board

Many Elf Day organizations serve people who look for help late, on a phone, in a shared room: shelters, crisis lines, clinics, food banks checking tomorrow's hours. It costs one block of CSS, no JavaScript and no image requests, and it cannot be mistaken for decoration because the visitor never sees it unless they need it.

## v2 (Dec 3, 2026)

The site was redesigned the same day. What v2 did with entries 01 to 03, and a proposed entry 04 ("start from the organization's own best screen"), are in [v2/style-board-v2.md](v2/style-board-v2.md).
