# Never carved before

The unpainted bear looks out from between the words of Scott Harrison’s story. A sequence of picture-book spreads follows the music box, the empty frame, the years of carving, and the town that built the carousel a home.

## Cover

Reference 3, masked headline, suggested changing the scale of a photograph inside type. The letters stay still so visitors can read them immediately. A close crop of the bear’s carved grain draws back inside the words, revealing the ribbons on the painted coyote in 1.39 seconds. The moving layer is hidden from assistive technology. The underlying heading is real text. Reduced motion and JavaScript off both give the painted cover immediately.

Bitter’s thick slab serifs leave room for the grain. One variable font serves four text sizes plus the cover, with spacing based on 8 px. The ground is #F0C18F, sampled from the bear’s forehead, with a light grain. Ink is #251912. The solid button uses letter red #D11F2F, and the links and leaf cuts use its darker shade #942019.

The test compares the brightest pixel in each letter crop with the darkest ground pixel. Minimum contrast is 3.40 to 1 for bare wood and 3.58 to 1 for paint, both at large display size. Ink and dark red reach 9.63 and 4.76 to 1 on the ground. White on letter red reaches 5.31 to 1.

## Decisions after review

- The first letters touched. I opened the spacing, eased the weight, darkened highlights in the paint, and trimmed a remnant of the workshop along the bear’s shoulder.
- At 750 px, two columns below the bear hold the plain description and hours, with the links aligned. On phones, the second line closes up above the bear. The sticky menu keeps all four principal actions in one row beneath the name and Story.
- The Marine portrait and memorial stay still. The carousel panorama introduces the full cast in color. The gallery uses twelve named cutouts, each with its own words from the supplied brief.
- “Open today” gives the day’s schedule in Denver time. The winter override comes first. With JavaScript off, the regular week and dated exception remain visible, and every animal line appears next to its picture.
- Further pages would give each animal a shareable portrait, put the full history and memorial in their own spreads, and expand Visit with parties, group visits, and access information. Tickets, volunteer signup, and giving go directly to the organization.

## Pictures

The supplied photographs are `bear-in-bare-wood` (hand-traced outline and grain crop), `scott-as-marine`, `frame-against-sky`, `carving-tools-in-dust`, `coyote-being-carved`, `carousel-panorama`, and `rooster-meets-maker` (cropped inside its frame). The badge is shown whole. The cutouts are Rooster, Rabbit, Elephant, Pig, Lynx, Peacock, Coyote, Duck, Giraffe, Panda, Zebra, and St. Bernard. Coyote also supplies the paint crop. Photos: Carousel of Happiness.

## Local review

No account is needed. Open [the homepage](index.html) directly, or run the following in this folder after installing the repository’s dependencies with Node 24.22.1.

```sh
python3 -m http.server 49291 --bind 127.0.0.1
```

- [Cover](http://127.0.0.1:49291/) shows the headline, daily hours, and ride price.
- [Story](http://127.0.0.1:49291/#story) opens at the music box.
- [Animals](http://127.0.0.1:49291/#animals) opens the gallery. Choose Rooster, use Next or the arrow keys, and close with Close or Escape.
- [Visit](http://127.0.0.1:49291/#visit) gives the week, address, directions, tickets, and accessibility information.
- [Volunteer](http://127.0.0.1:49291/#volunteer) lists roles and links to signup.
- [Donate](http://127.0.0.1:49291/#donate) explains the three gifts and links to the donation page.

Run the following in another terminal in this folder. Each script also accepts a different local URL as its first argument.

```sh
node screens/use.mjs
node screens/shoot.mjs
```

Chromium (Chrome channel) and WebKit passed the visitor paths at 1440, 750, and 390 px, including keyboard traversal, emulated taps at the narrower widths, Back, every portrait, link destinations, target checks, and console checks. No horizontal overflow appeared at 1440, 1280, 1024, 951, 768, 750, 701, 700, 390, or 320 px. The checks also covered motion geometry, resizing, a small scroll, winter hours, the return to regular hours, reduced motion, and disabled JavaScript. These are browser checks with emulated viewports. The scripts verify external URLs locally without visiting them.

See the [desktop](screens/desktop-first.png), [tablet](screens/tablet-first.png), and [phone](screens/mobile-first.png) covers, the full [desktop](screens/desktop-full.png) and [phone](screens/mobile-full.png) pages, and the [wood](screens/motion-1.png), [midpoint](screens/motion-2.png), and [paint](screens/motion-3.png) frames.
