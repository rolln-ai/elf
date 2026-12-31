# Downstream

Visitors can give, call about a streambank, or ask to volunteer before they start down the Rio Grande. A white line threads between photographs on two banks, connecting the high meadows to the Conejos River on the way to the state line.

## Type and grid

Geologica echoes the weight and rounded forms of the original lockup. Its variable Latin file is hosted here with the [SIL Open Font License](assets/OFL.txt). Four sizes cover navigation, body copy (18 to 22 px), row labels, and place names. The display size serves the opening sentence and the start of the journey. Spacing follows a four-pixel scale with fluid gutters.

The aerial runs to both edges. Each line of the headline steps out a little farther over the photograph so the channels stay visible. The same twelve columns hold the actions, the banks, and the office. The two center columns carry the river. The header uses a crop of the supplied waves, and the footer keeps the whole mark.

## Palette

Ratios calculated from sRGB relative luminance, rounded to two decimals.

| Pair | Use | Contrast |
| --- | --- | --- |
| White and deep river blue `#00315C` | Ground, type, and header | 13.18:1 |
| Pale blue `#E3EDF7` and deep river blue | Safety and giving panels | 11.12:1 |
| White and bright blue `#006DBF` | Donate | 5.33:1 |
| 62% pale blue mixed with river blue, on river blue | Unreached places | 5.19:1 |
| 90% bright blue mixed with river blue, on pale blue | Unreached canal heading | 4.91:1 |
| 82% bright blue mixed with pale blue, on river blue | Undrawn line | 3.29:1 |

## Motion and phones

[Our work](index.html#work) starts the trip. One original SVG path runs the height of the projects. CSS reveals the white stroke over its blue track at 55% of the viewport. Each heading changes color as it crosses the same point. A vertical clip keeps the tip level with the type as the photos change size. The line is schematic and gives no navigational guidance.

With reduced motion, without JavaScript, or without CSS view timelines, the complete line and final heading colors are visible immediately. JavaScript handles the menu and sets the enhancement class. On a phone the photo comes first, followed by solid blue and the headline. The line moves to the left margin. Phone and Donate remain visible when the menu is closed.

## Decisions and inner pages

- The header goes to [both ways to give](index.html#donate). The first action goes directly to [ColoradoGives](https://www.coloradogives.org/organization/ColoradoRioGrandeRestorationFoundation). The other two actions start a call or an email.
- The [boater warning](index.html#safety) has a direct header link. It sits at the canal near Del Norte, separate from the Farmers Union diversion. The West Fork entry covers the fire that started the watershed work. South Fork locates the valley entrance. The trip ends with the Conejos photograph, then the ways to help and the [Alamosa office](index.html#contact).
- A project page would show its location on the same line, the work and its photographs, the responsible contact, and links upstream and downstream. The Alamosa page would keep both languages. [Landowners](index.html#landowners) would lead to streambank, diversion, and beaver assistance. [Volunteer](index.html#volunteer) would keep volunteer days separate from the Water Leaders Course. This prototype links to existing project pages and uses the office inbox for both inquiries.
- After the first captures I kept Rio Grande together on phones, tightened the flood instruction, paired the fire photograph with West Fork, moved the warning anchor to the text, and changed the breakpoints to accommodate enlarged type. The main content has 426 words excluding links.

## Photographs

Photos: Rio Grande Headwaters Restoration Project.

- [Opening channels](assets/aerial-braided-green.webp)
- [High meadow](assets/mountain-meadow-meander.webp) and [willow structure](assets/beaver-dam-analog-2026.webp)
- [West Fork burn area](assets/burned-forest-west-fork.webp)
- [Rio Grande Canal](assets/diversion-tour.webp) and [Farmers Union Canal](assets/diversion-whitewater.webp)
- [Phase 5 planting](assets/volunteers-planting-willows.webp) and [Alamosa Riverfront](assets/alamosa-aerial.webp)
- [Conejos River](assets/fly-fishing-conejos-wide.webp)
- [Water Leaders Course](assets/water-leaders-guides.webp)

## Review

Open [the prototype](index.html) locally. No account or build is needed. With the repository dependencies installed, run these commands from this directory. Each script owns a temporary loopback server and closes it on exit.

```sh
timeout 120 node screens/use.mjs
timeout 90 node screens/shoot.mjs
```

[Visitor checks](screens/use.mjs) passed in Chrome and WebKit at 1440, 750, and 390 px for all six header destinations, Back, keyboard navigation (Option+Tab in macOS WebKit), focus, hit targets, the safety text, and reduced motion. Action clicks were intercepted locally and compared with the supplied destinations. No requests were made to the organization, no mail was sent, and no calls or donations were made.

Both engines passed checks at 1440, 1280, 1024, 768, 750, 390, and 320 px for overflow, overlap, resizing, small and halfway scrolls, 150% and 200% text, and console errors. With JavaScript disabled at 390 px the links and complete line remained available. The three action rows ended at 822, 708, 810, and 807 px on the four required first screens. At 320 by 740 the last action requires scrolling. These are emulated viewports.

[Desktop](screens/desktop-first.png) · [Full desktop](screens/desktop-full.png) · [Tablet](screens/tablet-first.png) · [Phone at 2x](screens/mobile-first.png) · [Full phone](screens/mobile-full.png)

[Start of the line](screens/motion-1.png) · [Wet meadows](screens/motion-2.png) · [West Fork and South Fork](screens/motion-3.png)
