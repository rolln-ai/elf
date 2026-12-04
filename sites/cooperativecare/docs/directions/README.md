# Day 4 directions: two fixes and three ways to look

Written Dec 4, 2026, after Haydn's review of the merged Day 4 site. He said the boy in the hero photo was covered, the impact numbers needed better spacing, and the cream and navy look had started to resemble the other Elf Day sites.

Nothing here is on the live site. The branch is `t3/day-04-ccc-directions` and the pull request is a draft. It stays unmerged until Haydn says to merge.

The page reads newest first. The current design is the next section. Everything after it is the record of how we got there.

## Where it stands: PCCC's own brand, with motion

Haydn tried the Union Avenue preview live and said: "now that I play with it live I'm not sure I really like it. It feels a little bland and off brand considering their brand colors. Can we build back in their brand direction, but add really nice animation + stylign elements".

So the site is back on PCCC's navy and teal, and it moves. Union Avenue is in git history only (commit `b6f821f`). The fixes Haydn approved are kept: the hours in their own band, every face clear, the impact ledger, the CTA rules.

Preview: https://elf-cooperativecare-4wu008q94-rolln.vercel.app/ and https://elf-cooperativecare-4wu008q94-rolln.vercel.app/give/. A Preview deployment on `elf-cooperativecare`, noindex by header and meta tag, behind Vercel sign-in.

Video: [home-motion.mp4](brand-motion/home-motion.mp4) is a 41 second scroll through the home page with hovers. [home-reduced-motion.mp4](brand-motion/home-reduced-motion.mp4) is the same route with reduced motion on.

### The brand colours, and where each was checked

I measured these on Dec 4, 2026. `node scripts/brand-colours.mjs` repeats the logo count.

| Colour | Hex | Source |
| --- | --- | --- |
| Navy | `#155475` | The logo. 25,511 of the 43,086 opaque pixels in `public/logo.png`, 59.2%. Also `--e-global-color-primary` in the official site's Elementor kit |
| Teal | `#2E95A6` | The logo, the other 17,575 pixels, 40.8%. Also `--e-global-color-secondary` and `--e-global-color-accent` in the kit |
| Aqua | `#02D3C9` | Not in the logo. The official site uses it once, in `wp-content/uploads/elementor/css/post-9.css`, as 5px rules above and below one section |

`public/logo.png` is PCCC's own file. Its SHA-256, `ddec4664bc647c9972261d70e7ba7284f398837981f1d898f0888800c6a6a905`, matches `https://cooperativecare.org/wp-content/uploads/2025/09/Pueblo-Coop-Care-2018-Logo.png`, and the file holds exactly two colours. The repo has no crawl archive for PCCC, so I read the kit colours and the aqua rule from the live official site's stylesheets.

One correction to the first build. It treated the bright aqua as PCCC's giving colour and softened it to `#4FC9C1`, a colour that is in none of PCCC's files. Giving is now the logo teal.

### The palette

| Job | Colour | Share | Notes |
| --- | --- | --- | --- |
| Canvas | ice `#f1f8f9`, with white `#ffffff` for cards and reading sections | about 65% | Ice is white with 6% of the logo teal: a cool ground, where every other Elf site is warm cream |
| Ink | logo navy `#155475` for headings and help; the same navy taken down to `#0c3349` for body text, the impact band and the footer | about 28% | Body ink is 12.3:1 on ice. Headings are 7.6:1 |
| Accent | logo teal `#2e95a6` for edges and marks; taken down to `#1f7585` for filled buttons | about 6% | The logo teal is 3.5:1 on white, so it is never small text. White on the button teal is 5.3:1 |
| Spark | aqua `#02d3c9` | about 1% | Rules, and the highlight on navy, where teal is too dark to read. 4.4:1 on navy, 7.0:1 on deep navy, so large type and fills only |

Type is Besley for headings at weight 600 with slight negative tracking, and Figtree for text. The logo sets "Cooperative" in a heavy roman, and Besley is the closest open face to it.

Help is navy and giving is teal, on every ground. On the navy hero and the footer, help is white and giving is aqua, because teal on navy is 2.3:1.

### Styling elements

- **A navy hero.** The first screen is PCCC's navy with the headline in white Besley. The other Elf sites open on cream.
- **Two brackets on the photo.** Aqua corner brackets hold the hero photo from outside its top left and bottom right. They are drawn from the three Cs in PCCC's mark. They never touch the photo.
- **The aqua rule.** A 4px aqua rule runs under the hours band and over the footer, the way the official site rules off a section.
- **A teal rule over each section heading.** 48px wide, 4px tall.
- **Role colours on the three doors.** A 4px bar along the top of each: navy for help, teal for giving, deep navy for volunteering.
- **PCCC's mark as a line drawing.** Three Cs and a stem, redrawn in a thin white line, once, in the impact band from 1000px up. PCCC should approve this, since it is their mark redrawn.
- **An open-or-closed dot.** In the hours band the dot is filled teal when the doors are open and a hollow ring when they are not.
- **Small labels.** "Our impact in 2025", the give card's field labels and story dates are small, bold, upper case and tracked open.

### Motion

Every animation reports a state and runs once. Nothing loops and nothing follows the scroll position.

| What | When | How |
| --- | --- | --- |
| Hero headline | page load, home only | The 13 words rise into place in order, 42ms apart |
| Hero paragraph, buttons, Gives Day line | after the headline | Each rises 14px and fades in, 120ms apart |
| Hero photo | page load | A teal curtain lifts off it while the photo settles from 106% to 100% |
| Photo brackets | after the curtain | They close in on the two corners with one small overshoot |
| Section headings, doors, service rows, cards, the give card, the story block | when each scrolls into view | It rises 18px and fades in. Neighbours follow 70ms apart. The teal rule over a heading draws from the left |
| Impact figures | when each scrolls into view | It counts up to its value in 1.1 to 1.5 seconds, in tabular figures so the digits hold still |
| PCCC's mark in the impact band | when it scrolls into view | The four strokes draw themselves |
| Buttons | hover and press | A 2px lift with a spring and a soft shadow on filled buttons. A press sinks to 97% at once |
| Doors and story cards | hover | The card lifts 4px, its photo comes 4.5% closer, and its button fills |
| Service rows | hover | The thumbnail comes closer |
| Text links with an arrow | hover | The arrow moves 4px |
| Header links | hover, and the current page | A teal underline grows from the left |
| Give chooser | when a choice is made | A dark thumb slides to the chosen option with a spring, and the summary line ticks |
| Phone menu | open | It drops in 8px |
| Open dot | when the center is open | It rings twice, then rests |

### How the motion stays safe

- **The final values are in the HTML.** The figures, the headline and every block are in the page as plain text. The script only adds to them.
- **Nothing is hidden unless the script is running.** The script adds the "waiting" class only to blocks that start below the fold, and only after it has started. If it never runs, or throws, nothing is hidden. The hero entrance is CSS only, and every animation ends on the page's normal state.
- **Reduced motion means no motion.** With `prefers-reduced-motion: reduce` the script adds nothing, the figures do not count and the hover lifts are off.
- **Screen readers hear the real figure.** While a figure counts, the moving digits are `aria-hidden` and a hidden copy holds the final value.
- **Help pages are calm.** /get-help/ and /contact/ have no scroll reveals and no counting. They keep the hover and press feedback.
- **No layout shift.** Everything animates with transform, opacity or clip-path. The one shift Lighthouse found, the hero moving when the hours band gained its open-or-closed line, is fixed by holding that line's space from the first paint.

### What is kept from Haydn's earlier feedback

- The hours, open-or-closed line, address and phone are a white band between the header and the hero. They are not on, under or framed with the photo. On phones the headline sits between the band and the photo.
- All three children's faces are whole at every width. The boy's chin is 395px down the 927px photo; the frame shows the top 463px on phones and 627px from 700px up.
- The impact section keeps its spacing and its ledger.
- `src/lib/cta.ts` and `CtaGroup.astro` are untouched.

| Width | Capture | Photo shows | Band to photo |
| --- | --- | --- | --- |
| 375 | [hero-375.jpg](brand-motion/hero-375.jpg) | top 463px | 256px apart, headline between |
| 390 | [hero-390.jpg](brand-motion/hero-390.jpg) | top 463px | 256px apart, headline between |
| 768 | [hero-768.jpg](brand-motion/hero-768.jpg) | top 627px | 50px apart, different column |
| 1024 | [hero-1024.jpg](brand-motion/hero-1024.jpg) | top 627px | 260px apart |
| 1280 | [hero-1280.jpg](brand-motion/hero-1280.jpg) | top 628px | 166px apart |
| 1440 | [hero-1440.jpg](brand-motion/hero-1440.jpg) | top 628px | 166px apart |

Pages: [home 1440](brand-motion/home-1440.jpg), [home 390](brand-motion/home-390.jpg), [give 1440](brand-motion/give-1440.jpg), [give 390](brand-motion/give-390.jpg). Impact: [1440](brand-motion/impact-1440.jpg), [390](brand-motion/impact-390.jpg). The stills are taken with reduced motion, so they show the settled page.

### Checks on this build

| Check | Result |
| --- | --- |
| Build, with the CTA rules | pass |
| axe, 12 pages at 390 and 1440, motion on | 0 violations ([axe-motion.json](brand-motion/checks/axe-motion.json)) |
| axe, same 24 runs, reduced motion | 0 violations ([axe-reduced-motion.json](brand-motion/checks/axe-reduced-motion.json)) |
| Interactions, 63 checks | 63 pass ([interactions.json](brand-motion/checks/interactions.json)) |
| Lighthouse mobile, home | performance 98, accessibility 100, best practices 100, LCP 2.3s, CLS 0, TBT 0ms |
| Lighthouse mobile, /give/ | performance 100, accessibility 100, best practices 100, LCP 1.9s, CLS 0, TBT 0ms |
| Preview is noindex | `X-Robots-Tag: noindex, nofollow` and the robots meta tag, on / and /give/ |
| Live site | unchanged: same ETag and page hash, still deployment `hdeiwx61q` |

The interaction checks now cover the motion: the figures are in the HTML, they count and land on those values, nothing stays hidden after scrolling, and with reduced motion, with JavaScript off and on the two help pages nothing is hidden or animating. They still check the faces and the hours band at eight widths.

Lighthouse 12.8.2 ran against a local build served without compression, because the preview is behind Vercel sign-in. SEO scores 69 for one reason, `is-crawlable`: the preview is noindex on purpose.

## Earlier decision, now superseded: Union Avenue, with the hours in their own band

Haydn picked Union Avenue with one change: "I like union avenue but I don't like the text card under the image since they aren't directly related to."

Union Avenue was the site's base design for one round, at commit `b6f821f`. The hours band and the standalone photo came from this round and are kept.

### Where the hours went

The days, hours, open-or-closed line, address and phone are a full-width oxblood band between the header and the hero, on the home page. It holds the same facts as before and the address and phone are still links.

I put it there for three reasons.

- It reads as part of the site's frame, like the header, so nobody takes it for a caption. The photo is in the hero below, in its own limewash frame, with nothing on it or attached to it.
- A person who needs help sees the hours before anything else, on every screen size. It ends 192px down the page at 1440 and 293px down on a phone.
- On a phone the headline sits between the band and the photo, so the two never touch. From 700px the photo is in the right column, 36px or more below the band.

The footer and the hours card at the foot of the home page still repeat the hours, as before.

### The faces

The photo frame is width-fit and anchored to the top of PCCC's photo, so it crops only from the bottom. The lowest face is the boy's, and his chin is 395px down the 927px photo. The frame shows the top 463px on phones and the top 627px from 700px up. Nothing overlaps the photo at any width.

| Width | Capture | Photo shows | Band to photo |
| --- | --- | --- | --- |
| 375 | [hero-375.jpg](union-final/hero-375.jpg) | top 463px | 244px apart, headline between |
| 390 | [hero-390.jpg](union-final/hero-390.jpg) | top 463px | 244px apart, headline between |
| 768 | [hero-768.jpg](union-final/hero-768.jpg) | top 627px | 36px apart, different column |
| 1024 | [hero-1024.jpg](union-final/hero-1024.jpg) | top 627px | 208px apart |
| 1280 | [hero-1280.jpg](union-final/hero-1280.jpg) | top 628px | 161px apart |
| 1440 | [hero-1440.jpg](union-final/hero-1440.jpg) | top 628px | 161px apart |

`scripts/interactions.mjs` checks all of this at 320, 375, 390, 430, 768, 1024, 1280 and 1440, and fails if the band ever sits inside the hero.

Pages: [home 1440](union-final/home-1440.jpg), [home 390](union-final/home-390.jpg), [give 1440](union-final/give-1440.jpg), [give 390](union-final/give-390.jpg). Impact section, unchanged in layout: [1440](union-final/impact-1440.jpg), [390](union-final/impact-390.jpg).

### Preview

https://elf-cooperativecare-m35ib59g3-rolln.vercel.app/ and https://elf-cooperativecare-m35ib59g3-rolln.vercel.app/give/. It is a Preview deployment on `elf-cooperativecare`, noindex by header and meta tag, behind Vercel sign-in.

### What else changed with the decision

- Union Avenue's tokens are `src/styles/tokens.css` and its rules are in `global.css`. I checked the move by pixel-diffing all 12 pages at 390, 768, 1024 and 1440 against the Union Avenue theme build.
- Three small differences from that theme build, all on purpose. The hours heading is no longer faux-bold. The short Gives Day line on /give/ is 19px, where the theme had blown it up to 24 to 30px. The hairline beside phone story-card photos is lighter.
- Bessemer, Mirasol, the theme switch and the fonts only they or the old look used are deleted. They are still in commit `b8f5714`.
- The share image, `public/og.jpg`, is rebuilt in the new look by `scripts/og.mjs`. The old one had the hours card on the photo.
- The CTA rules in `src/lib/cta.ts` are untouched. `docs/cta-hierarchy.md` now names the Union Avenue role colours.

### Checks on the final build

| Check | Result |
| --- | --- |
| Build, with the CTA rules | pass |
| axe, 12 pages at 390 and 1440 | 0 violations ([checks/axe.json](union-final/checks/axe.json)) |
| Interactions, including the hero checks at eight widths | 54 of 54 ([checks/interactions.json](union-final/checks/interactions.json)) |
| Redirects | `vercel.json` unchanged. On the preview, `/donations` answers 301 to `/give/` |
| Preview is noindex | `X-Robots-Tag: noindex, nofollow` and the robots meta tag, on / and /give/ |
| Live site | unchanged: same ETag and page hash, still deployment `hdeiwx61q` |

The rest of this page is the record of how we got here. Start with the [contact sheet](contact-sheet.jpg), which puts the old live site beside the three directions at 1440 and 390.

## Fix 1: the hours sign no longer covers anyone

The white hours card used to hang over the lower left of the hero photo. From 1000px up it covered the boy's shoulder and chest and sat against his chin.

The sign is now a plate under the photo. It shares the photo's width and never overlaps it, so it cannot cover a face at any width. The photo frame is a little shorter (10:11, was 3:4) so the sign still lands in the first screen at 1440 by 900. From 700px the hero is two columns, which also stops the 726px-wide source photo being stretched across a tablet.

`scripts/interactions.mjs` now measures the overlap at 390, 768, 1024 and 1440 and fails if it is not zero.

| Width | Before | After | Overlap before | Overlap after |
| --- | --- | --- | --- | --- |
| 390 | [before](fixes/before-hero-390.jpg) | [after](fixes/after-hero-390.jpg) | 350 x 28px, on his sweater | none |
| 768 | [before](fixes/before-hero-768.jpg) | [after](fixes/after-hero-768.jpg) | 728 x 28px, on his sweater | none |
| 1024 | [before](fixes/before-hero-1024.jpg) | [after](fixes/after-hero-1024.jpg) | 170 x 246px, on the boy | none |
| 1440 | [before](fixes/before-hero-1440.jpg) | [after](fixes/after-hero-1440.jpg) | 170 x 246px, on the boy | none |

Later the same day Haydn asked for the hours to leave the photo area altogether, so the plate under the photo is gone too. See the decision above. The style board entry "the sign on the photo" ([style-board-entry.md](../style-board-entry.md), entry 05) is marked withdrawn.

## Fix 2: the impact section has one rhythm

Before, the eight figures sat in two tight rows. On a phone 13,838 touched 1,403, and at 1440 two of the five lower labels wrapped under their numbers.

What changed:

- Section padding is 72px on phones and 120px from 1000px (was 56 and 96).
- One gap, 56px on phones and 72px on desktop, separates the total, the three lead figures, the service figures and the closing words.
- Inside a figure the order is rule, 20px, number, 12px, label.
- The five service figures are a ledger. Each row has a number column and a label column with a hairline between rows, so no label wraps under a number at any width.
- On a phone the three lead figures are two across with the third full width.
- The photo sits beside the ledger and the closing sentence has its own row.

| Width | Before | After |
| --- | --- | --- |
| 390 | [before](fixes/before-impact-390.jpg) | [after](fixes/after-impact-390.jpg) |
| 1440 | [before](fixes/before-impact-1440.jpg) | [after](fixes/after-impact-1440.jpg) |

Both fixes are in the base styles, so every direction inherits them.

## Survey: what the earlier Elf sites look like

Read from each site's tokens on `main`. SafeHouse Denver is not on `main`, so I read its tokens from `t3/day-03-safehousedenver-v3` and changed nothing there.

| Site | Ground | Ink | Accents | Type |
| --- | --- | --- | --- | --- |
| Westside CARES (Day 2) | stucco cream `#f6f1e6`, paper `#fffdf8` | green-black `#16241e` | green `#0b6b52`, crimson `#8f0024`, sage | Newsreader + Public Sans |
| WeeCycle (Day 1) | warm paper `#fff8f0`, kraft `#f1e3cf` | plum `#2b1e36` | orange `#ee7a10`, teal `#41bcc8` | Bricolage Grotesque + Atkinson Hyperlegible Next |
| EFAA (Day 3) | white, mist `#f3f6f5` | teal-black `#0f2f33` | deep teal `#0e6b62`, gold `#b1841d` | Source Serif 4 + Libre Franklin |
| SafeHouse Denver (not on `main`) | plum night `#1b0f21` | `#f7f0f9` | purple `#8a4a95`, amber `#ffc759` | Lexend |
| The hub | dark wood `#1e140d`, paper `#f5ecdc`, kraft `#c69a68` | `#241d2c` | cranberry `#b8293f`, pine `#285a4b`, gold `#e3a93c` | Fraunces + Atkinson Hyperlegible Next + Atkinson Mono |
| PCCC today (Day 4) | warm paper `#faf6ee`, kraft `#f1e6d2` | navy `#0c3349` | navy `#155475`, aqua `#4fc9c1` | Besley + Figtree |

### What to avoid

1. A cream or warm paper ground with white cards. Four of the six have one, within a few points of each other.
2. Kraft as the second surface. WeeCycle, the hub and PCCC all use it.
3. A bookish serif for headings over a neutral sans. Newsreader, Source Serif 4, Besley and Fraunces all do that job.
4. Teal or green as the colour of trust. Westside, EFAA, WeeCycle and PCCC all lean on it.
5. Navy or teal-black ink.
6. White cards with a 1px hairline and 6px corners.
7. Plum, WeeCycle's orange, and the hub's cranberry, pine and gold.
8. Lexend, Bricolage and Atkinson.

### Where the three directions still touch that list

- Bessemer's molten `#f0672a` is redder than WeeCycle's orange `#ee7a10`, and it sits on cool gray, not warm paper. It is still an orange.
- Union Avenue's sign gold `#f2b441` is near the hub's gold. Nothing else about it is close to any earlier site.
- Mirasol keeps a turquoise for help because PCCC's own logo is teal. Of the three it shares the most with the old palette, in that one colour.

## The three directions

All three keep PCCC's photos, words, pages and the CTA rules in `src/lib/cta.ts`. Each has four working colours with a job and a share of the page, one type pairing, and one or two moves that give it a character. None uses a gradient, a texture or a scroll effect.

### 1. Bessemer

The mill. Pueblo made rail, and PCCC's own history names Colorado Fuel & Iron as a founder. Bessemer is the neighbourhood beside the mill.

| Job | Colour | Share | Notes |
| --- | --- | --- | --- |
| Canvas | galvanized `#dfe3e4` | about 70% | a cool gray |
| Ink | mill black `#151b1f` | about 18% | 13.4:1 on the canvas. Also the impact band and the footer |
| Surface | plate `#f3f5f5` | about 9% | header, cards, reading sections |
| Accent | molten `#f0672a` | about 3% | giving, and 53,975. Ink on it is 5.5:1. It is 2.4:1 on the canvas, so it is never small text there |
| Help role | blued steel `#1d4a66` | | plate on it 8.6:1 |

- Type: Archivo, held at its condensed width (68%) and weight 600 for headings, at normal width for text. IBM Plex Mono for labels, small, upper case and tracked open.
- Ground: flat gray with 2px ink rules between sections. Square corners. Cards have a 1px ink edge and the give card casts a hard ink shadow.
- Roles: help is blued steel, give is molten with ink type, act is ink.
- The moves: the condensed headline, and the total as the one molten thing on a black band.
- Captures: [home 1440](bessemer/bessemer-home-1440.jpg), [home 390](bessemer/bessemer-home-390.jpg), [give 1440](bessemer/bessemer-give-1440.jpg), [give 390](bessemer/bessemer-give-390.jpg)

### 2. Union Avenue

Brick. The page is the wall, the words are limewash painted on it, and the cards are painted signs. Named for Pueblo's brick Union Avenue historic district.

| Job | Colour | Share | Notes |
| --- | --- | --- | --- |
| Canvas | fired brick `#872b1c` | about 62% | the page ground |
| Ink | limewash `#fdf3e7` | about 20% | 8.0:1 on brick |
| Surface | painted sign `#fbf1e4` | about 14% | header, cards, reading sections. Text on it is oxblood `#2e0f0a`, 15.8:1 |
| Accent | sign gold `#f2b441` | about 4% | giving, and 53,975. It is 4.8:1 on brick, so fills and large type only. Oxblood on it is 9.6:1 |
| Deep | oxblood `#4a150d`, `#2e0f0a` | | the impact band and the footer |

- Type: Instrument Serif at weight 400 for headings, large and tight. Ysabeau Office, a humanist sans, for text. The hours are set in the sans because Instrument Serif's 1 reads as an l at small sizes.
- Ground: flat brick with limewash hairlines. Long reading (services, stories) happens on limewash so nobody reads paragraphs of light type on red.
- Roles: help is limewash on brick and brick on limewash, give is gold with oxblood type, act is oxblood.
- The moves: the brick ground itself, and the photo and hours sharing one limewash frame.
- Captures: [home 1440](union-avenue/union-avenue-home-1440.jpg), [home 390](union-avenue/union-avenue-home-390.jpg), [give 1440](union-avenue/union-avenue-give-1440.jpg), [give 390](union-avenue/union-avenue-give-390.jpg)

### 3. Mirasol

Southern Colorado sun. Mirasol is the Pueblo chile, which grows pointing at the sun. The colour comes in flat fields that meet edge to edge, the way a mural or a woven band uses it. There are no motifs, no papel picado and no chile drawings.

| Job | Colour | Share | Notes |
| --- | --- | --- | --- |
| Canvas | marigold `#f5c84c` | about 55% | the page ground |
| Ink | earth `#231a12` | about 15% | 10.8:1 on marigold. Also the footer |
| Surface | papel `#fff8e4` | about 22% | header, cards, reading sections |
| Accent | chile `#c23a22` | about 3% | giving only. Papel on it is 5.1:1. It is 3.4:1 on marigold, so fills and edges only |
| Help role | turquoise `#0b5560` | about 5% | help, the hours sign, the impact band. Papel on it 8.0:1 |

- Type: Alegreya at weight 500 for headings, Alegreya Sans for text at 20px. Lining figures throughout, and the hours in the sans, because Alegreya's old-style 1 reads as an I.
- Ground: fields of marigold, papel and turquoise with no rules between them. 12px corners.
- Roles: help is turquoise, give is chile with papel type, act is earth.
- The moves: the marigold ground, and the turquoise hours plate echoed by the turquoise impact band.
- Captures: [home 1440](mirasol/mirasol-home-1440.jpg), [home 390](mirasol/mirasol-home-390.jpg), [give 1440](mirasol/mirasol-give-1440.jpg), [give 390](mirasol/mirasol-give-390.jpg)

### My pick

Union Avenue. It looks like no other Elf Day site and it looks like Pueblo. Bessemer is the safest to live with and the most legible. Mirasol is the friendliest, and the one I would test with PCCC before shipping, because a bright yellow ground is a strong statement to make on someone else's behalf.

## Previews

These four are from commit `b8f5714`, before the decision. The final preview is in the decision section above. All are on the `elf-cooperativecare` project as Preview, never Production. Each sends `X-Robots-Tag: noindex, nofollow` and carries the robots meta tag. They sit behind Vercel sign-in, so open them while signed in to the rolln team.

| Build | URL |
| --- | --- |
| Current look with the two fixes | https://elf-cooperativecare-6cwcygqcb-rolln.vercel.app/ |
| 1. Bessemer | https://elf-cooperativecare-nklorwcrz-rolln.vercel.app/ |
| 2. Union Avenue | https://elf-cooperativecare-o7kp13oak-rolln.vercel.app/ |
| 3. Mirasol | https://elf-cooperativecare-r7xbxyfrn-rolln.vercel.app/ |

Add `give/` to any of them for the give page.

## The theme switch (removed)

At `b8f5714` a `PUBLIC_THEME` variable picked a direction at build time, and each direction was a stylesheet in `src/styles/themes/`. That let the three be previewed without touching the live look. Once Haydn picked Union Avenue, its tokens and rules moved into `tokens.css` and `global.css`, and the switch, the other two themes and their fonts were deleted.

Still to do when this ships: deploy to production by hand, as `HANDOFF.md` describes, and only when Haydn says so.

## Checks on the final build

| Check | Result |
| --- | --- |
| Build, with the CTA rules | pass |
| axe, 12 pages at 390 and 1440 | 0 violations ([checks/axe.json](union-final/checks/axe.json)) |
| Interactions, including the hero checks at eight widths | 54 of 54 ([checks/interactions.json](union-final/checks/interactions.json)) |
| Redirects | `vercel.json` unchanged. On the preview, `/donations` answers 301 to `/give/` |
| Preview is noindex | `X-Robots-Tag: noindex, nofollow` and the robots meta tag, on / and /give/ |
| Live site | unchanged: same ETag and page hash, still deployment `hdeiwx61q` |

The rest of this page is the record of how we got here. Start with the [contact sheet](contact-sheet.jpg), which puts the old live site beside the three directions at 1440 and 390.

## Fix 1: the hours sign no longer covers anyone

The white hours card used to hang over the lower left of the hero photo. From 1000px up it covered the boy's shoulder and chest and sat against his chin.

The sign is now a plate under the photo. It shares the photo's width and never overlaps it, so it cannot cover a face at any width. The photo frame is a little shorter (10:11, was 3:4) so the sign still lands in the first screen at 1440 by 900. From 700px the hero is two columns, which also stops the 726px-wide source photo being stretched across a tablet.

`scripts/interactions.mjs` now measures the overlap at 390, 768, 1024 and 1440 and fails if it is not zero.

| Width | Before | After | Overlap before | Overlap after |
| --- | --- | --- | --- | --- |
| 390 | [before](fixes/before-hero-390.jpg) | [after](fixes/after-hero-390.jpg) | 350 x 28px, on his sweater | none |
| 768 | [before](fixes/before-hero-768.jpg) | [after](fixes/after-hero-768.jpg) | 728 x 28px, on his sweater | none |
| 1024 | [before](fixes/before-hero-1024.jpg) | [after](fixes/after-hero-1024.jpg) | 170 x 246px, on the boy | none |
| 1440 | [before](fixes/before-hero-1440.jpg) | [after](fixes/after-hero-1440.jpg) | 170 x 246px, on the boy | none |

Later the same day Haydn asked for the hours to leave the photo area altogether, so the plate under the photo is gone too. See the decision above. The style board entry "the sign on the photo" ([style-board-entry.md](../style-board-entry.md), entry 05) is marked withdrawn.

## Fix 2: the impact section has one rhythm

Before, the eight figures sat in two tight rows. On a phone 13,838 touched 1,403, and at 1440 two of the five lower labels wrapped under their numbers.

What changed:

- Section padding is 72px on phones and 120px from 1000px (was 56 and 96).
- One gap, 56px on phones and 72px on desktop, separates the total, the three lead figures, the service figures and the closing words.
- Inside a figure the order is rule, 20px, number, 12px, label.
- The five service figures are a ledger. Each row has a number column and a label column with a hairline between rows, so no label wraps under a number at any width.
- On a phone the three lead figures are two across with the third full width.
- The photo sits beside the ledger and the closing sentence has its own row.

| Width | Before | After |
| --- | --- | --- |
| 390 | [before](fixes/before-impact-390.jpg) | [after](fixes/after-impact-390.jpg) |
| 1440 | [before](fixes/before-impact-1440.jpg) | [after](fixes/after-impact-1440.jpg) |

Both fixes are in the base styles, so every direction inherits them.

## Survey: what the earlier Elf sites look like

Read from each site's tokens on `main`. SafeHouse Denver is not on `main`, so I read its tokens from `t3/day-03-safehousedenver-v3` and changed nothing there.

| Site | Ground | Ink | Accents | Type |
| --- | --- | --- | --- | --- |
| Westside CARES (Day 2) | stucco cream `#f6f1e6`, paper `#fffdf8` | green-black `#16241e` | green `#0b6b52`, crimson `#8f0024`, sage | Newsreader + Public Sans |
| WeeCycle (Day 1) | warm paper `#fff8f0`, kraft `#f1e3cf` | plum `#2b1e36` | orange `#ee7a10`, teal `#41bcc8` | Bricolage Grotesque + Atkinson Hyperlegible Next |
| EFAA (Day 3) | white, mist `#f3f6f5` | teal-black `#0f2f33` | deep teal `#0e6b62`, gold `#b1841d` | Source Serif 4 + Libre Franklin |
| SafeHouse Denver (not on `main`) | plum night `#1b0f21` | `#f7f0f9` | purple `#8a4a95`, amber `#ffc759` | Lexend |
| The hub | dark wood `#1e140d`, paper `#f5ecdc`, kraft `#c69a68` | `#241d2c` | cranberry `#b8293f`, pine `#285a4b`, gold `#e3a93c` | Fraunces + Atkinson Hyperlegible Next + Atkinson Mono |
| PCCC today (Day 4) | warm paper `#faf6ee`, kraft `#f1e6d2` | navy `#0c3349` | navy `#155475`, aqua `#4fc9c1` | Besley + Figtree |

### What to avoid

1. A cream or warm paper ground with white cards. Four of the six have one, within a few points of each other.
2. Kraft as the second surface. WeeCycle, the hub and PCCC all use it.
3. A bookish serif for headings over a neutral sans. Newsreader, Source Serif 4, Besley and Fraunces all do that job.
4. Teal or green as the colour of trust. Westside, EFAA, WeeCycle and PCCC all lean on it.
5. Navy or teal-black ink.
6. White cards with a 1px hairline and 6px corners.
7. Plum, WeeCycle's orange, and the hub's cranberry, pine and gold.
8. Lexend, Bricolage and Atkinson.

### Where the three directions still touch that list

- Bessemer's molten `#f0672a` is redder than WeeCycle's orange `#ee7a10`, and it sits on cool gray, not warm paper. It is still an orange.
- Union Avenue's sign gold `#f2b441` is near the hub's gold. Nothing else about it is close to any earlier site.
- Mirasol keeps a turquoise for help because PCCC's own logo is teal. Of the three it shares the most with the old palette, in that one colour.

## The three directions

All three keep PCCC's photos, words, pages and the CTA rules in `src/lib/cta.ts`. Each has four working colours with a job and a share of the page, one type pairing, and one or two moves that give it a character. None uses a gradient, a texture or a scroll effect.

### 1. Bessemer

The mill. Pueblo made rail, and PCCC's own history names Colorado Fuel & Iron as a founder. Bessemer is the neighbourhood beside the mill.

| Job | Colour | Share | Notes |
| --- | --- | --- | --- |
| Canvas | galvanized `#dfe3e4` | about 70% | a cool gray |
| Ink | mill black `#151b1f` | about 18% | 13.4:1 on the canvas. Also the impact band and the footer |
| Surface | plate `#f3f5f5` | about 9% | header, cards, reading sections |
| Accent | molten `#f0672a` | about 3% | giving, and 53,975. Ink on it is 5.5:1. It is 2.4:1 on the canvas, so it is never small text there |
| Help role | blued steel `#1d4a66` | | plate on it 8.6:1 |

- Type: Archivo, held at its condensed width (68%) and weight 600 for headings, at normal width for text. IBM Plex Mono for labels, small, upper case and tracked open.
- Ground: flat gray with 2px ink rules between sections. Square corners. Cards have a 1px ink edge and the give card casts a hard ink shadow.
- Roles: help is blued steel, give is molten with ink type, act is ink.
- The moves: the condensed headline, and the total as the one molten thing on a black band.
- Captures: [home 1440](bessemer/bessemer-home-1440.jpg), [home 390](bessemer/bessemer-home-390.jpg), [give 1440](bessemer/bessemer-give-1440.jpg), [give 390](bessemer/bessemer-give-390.jpg)

### 2. Union Avenue

Brick. The page is the wall, the words are limewash painted on it, and the cards are painted signs. Named for Pueblo's brick Union Avenue historic district.

| Job | Colour | Share | Notes |
| --- | --- | --- | --- |
| Canvas | fired brick `#872b1c` | about 62% | the page ground |
| Ink | limewash `#fdf3e7` | about 20% | 8.0:1 on brick |
| Surface | painted sign `#fbf1e4` | about 14% | header, cards, reading sections. Text on it is oxblood `#2e0f0a`, 15.8:1 |
| Accent | sign gold `#f2b441` | about 4% | giving, and 53,975. It is 4.8:1 on brick, so fills and large type only. Oxblood on it is 9.6:1 |
| Deep | oxblood `#4a150d`, `#2e0f0a` | | the impact band and the footer |

- Type: Instrument Serif at weight 400 for headings, large and tight. Ysabeau Office, a humanist sans, for text. The hours are set in the sans because Instrument Serif's 1 reads as an l at small sizes.
- Ground: flat brick with limewash hairlines. Long reading (services, stories) happens on limewash so nobody reads paragraphs of light type on red.
- Roles: help is limewash on brick and brick on limewash, give is gold with oxblood type, act is oxblood.
- The moves: the brick ground itself, and the photo and hours sharing one limewash frame.
- Captures: [home 1440](union-avenue/union-avenue-home-1440.jpg), [home 390](union-avenue/union-avenue-home-390.jpg), [give 1440](union-avenue/union-avenue-give-1440.jpg), [give 390](union-avenue/union-avenue-give-390.jpg)

### 3. Mirasol

Southern Colorado sun. Mirasol is the Pueblo chile, which grows pointing at the sun. The colour comes in flat fields that meet edge to edge, the way a mural or a woven band uses it. There are no motifs, no papel picado and no chile drawings.

| Job | Colour | Share | Notes |
| --- | --- | --- | --- |
| Canvas | marigold `#f5c84c` | about 55% | the page ground |
| Ink | earth `#231a12` | about 15% | 10.8:1 on marigold. Also the footer |
| Surface | papel `#fff8e4` | about 22% | header, cards, reading sections |
| Accent | chile `#c23a22` | about 3% | giving only. Papel on it is 5.1:1. It is 3.4:1 on marigold, so fills and edges only |
| Help role | turquoise `#0b5560` | about 5% | help, the hours sign, the impact band. Papel on it 8.0:1 |

- Type: Alegreya at weight 500 for headings, Alegreya Sans for text at 20px. Lining figures throughout, and the hours in the sans, because Alegreya's old-style 1 reads as an I.
- Ground: fields of marigold, papel and turquoise with no rules between them. 12px corners.
- Roles: help is turquoise, give is chile with papel type, act is earth.
- The moves: the marigold ground, and the turquoise hours plate echoed by the turquoise impact band.
- Captures: [home 1440](mirasol/mirasol-home-1440.jpg), [home 390](mirasol/mirasol-home-390.jpg), [give 1440](mirasol/mirasol-give-1440.jpg), [give 390](mirasol/mirasol-give-390.jpg)

### My pick

Union Avenue. It looks like no other Elf Day site and it looks like Pueblo. Bessemer is the safest to live with and the most legible. Mirasol is the friendliest, and the one I would test with PCCC before shipping, because a bright yellow ground is a strong statement to make on someone else's behalf.

## Previews

These four are from commit `b8f5714`, before the decision. The final preview is in the decision section above. All are on the `elf-cooperativecare` project as Preview, never Production. Each sends `X-Robots-Tag: noindex, nofollow` and carries the robots meta tag. They sit behind Vercel sign-in, so open them while signed in to the rolln team.

| Build | URL |
| --- | --- |
| Current look with the two fixes | https://elf-cooperativecare-6cwcygqcb-rolln.vercel.app/ |
| 1. Bessemer | https://elf-cooperativecare-nklorwcrz-rolln.vercel.app/ |
| 2. Union Avenue | https://elf-cooperativecare-o7kp13oak-rolln.vercel.app/ |
| 3. Mirasol | https://elf-cooperativecare-r7xbxyfrn-rolln.vercel.app/ |

Add `give/` to any of them for the give page.

## How the themes work

`PUBLIC_THEME` picks a direction at build time: `bessemer`, `union-avenue` or `mirasol`. `src/lib/theme.ts` reads it, and `src/layouts/Base.astro` then sets `data-theme` on the page, inlines `src/styles/themes/<name>.css` and preloads that theme's fonts. The preview banner names the direction.

With `PUBLIC_THEME` unset, which is how the live site is built, the page gets no attribute, no theme CSS and no theme font. An unknown value fails the build.

```sh
cd sites/cooperativecare
PUBLIC_THEME=union-avenue pnpm build      # or pnpm dev
PUBLIC_THEME=union-avenue vercel build --scope rolln && vercel deploy --prebuilt --scope rolln   # a preview, never --prod
```

The themes do not touch `src/lib/cta.ts` or `CtaGroup.astro`. They remap the three role colours and nothing else, so the build still fails on a second primary, a third secondary or a sixth action.

### When a direction is picked

1. Move that theme's tokens into `src/styles/tokens.css` and its rules into `global.css`, then delete `src/styles/themes/`, `src/lib/theme.ts` and the two hooks in `Base.astro` and `DemoNote.astro`.
2. Delete the fonts the other two used (`public/fonts/LICENSES.md` lists them).
3. Update the colours named in `docs/cta-hierarchy.md` and `docs/art-direction.md`, and `og.jpg`.
4. Deploy to production by hand, as `HANDOFF.md` describes.

## Checks on the three directions

Run Dec 4 on local builds of `b8f5714`, one per direction plus the old look. Results are in [checks/](checks/). The final build's checks are in the decision section above.

| Check | Current + fixes | Bessemer | Union Avenue | Mirasol |
| --- | --- | --- | --- | --- |
| Build, with the CTA rules | pass | pass | pass | pass |
| axe, 12 pages at 390 and 1440 | 0 violations | 0 | 0 | 0 |
| Interactions, 54 checks | 54 pass | 54 | 54 | 54 |

Redirects: `node scripts/redirects.mjs` regenerates `vercel.json` with no change, and the live check passed 287 of 289 requests with the 2 known platform exceptions ([checks/redirect-check-live.md](checks/redirect-check-live.md)). The previews are behind Vercel sign-in, which the redirect script cannot pass, so I spot-checked one old path on a preview by hand (`/donations` answers 301 to `/give/`).

Captures come from `scripts/directions-shots.mjs` and `scripts/directions-sheet.mjs`, against builds served by `scripts/serve-dir.mjs`. The `live/` folder is the site as merged, `current/` is the same look with the two fixes.
