# The Same Chair

A scroll gives another person in La Junta a turn in the same leather chair. Halfway through, the whole room cuts to a ballroom on stage, then the portraits return with an invitation to join in.

## Try it

Open [the page](index.html) directly in a current browser. No account, install, or server is needed. Scroll either way, press Page Down or Page Up, or use the handwritten Scroll control to move one cut at a time. Start again returns to the opening pair.

The underlined verbs in the invitation open native popovers. Each gives the practical answer before sending anyone to the official site. Tab reaches the links and Escape returns to the invitation.

- **See a show** explains that the 2027 season is unannounced and nothing is on sale. Once sales open, tickets cost $18 through [the ticket office](https://www.picketwireplayers.org/tickets/) or by phone.
- **Act or help backstage** gives the number, explains that no experience is necessary, and offers the option of showing up at any audition. [Get involved](https://www.picketwireplayers.org/get-involved/) has the full details.
- **Become a Patron** explains the $20 yearly starting gift and links to [the Annual Patron Drive](https://www.picketwireplayers.org/donate/).
- **Box office** has the phone, email, street address, and volunteer concept credit.

## Photographs and pacing

The [photo inventory](../../docs/photos.md) and [archive](../../docs/photos/) supplied all photography and the unaltered badge. I selected nine of the fourteen September portraits. The backs of the chairs in 02, 10, and 13 were too far above or below the others. In 05 and 11, the woodwork would interrupt the continuous wall. A strip of real brick from 02 continues behind the group. No sitter has a readable name, a caption, or an assigned role.

[The optional preparation script](prepare.mjs) records the coordinates of both eyes together, hairline, and chair edge on each proof. It crops the midpoint between the eyes to (520, 490) in a 1040 by 1080 image. The brick is masked above and around the hair, keeping each person's original chair. The back still moves a little with sitting height. Pairing similar chair heights on each side limits that movement without stretching faces. The ballroom is a single cut to the archived teal gown photograph. The photos come from different years.

The first draft put the badge on the left and the links in three rows on the right. After looking at the captures, I joined the words in the space between the heads, gave the links hand-drawn underlines, cleaned up the wall above the chair, and moved answers into the same space. The short white marks track the cuts.

## Type, contrast, and access

[Source Serif 4](assets/sourceserif4-OFL.txt) carries the facts, like a local newspaper notice. [Caveat](assets/caveat-OFL.txt) makes the question look like a note left for the next person. Both fonts are local. The smallest body copy is 18 CSS pixels.

I checked the darkest pixel of the encoded brick, RGB (187, 185, 168). Dark wood ink (#211815) measures 8.80:1 and leather links (#681323) measure 6.22:1 there. White over a 64% black shadow measures 6.71:1 even over pure white. The shadows sit behind the controls at the bottom and the question during the ballroom cut. Keyboard focus adds a three-pixel outline.

A narrow screen follows one chair. Those cuts group the high and low backs on opposite sides of the ballroom scene. The next two cuts and the previous cut decode ahead of use. A late frame leaves the previous one in place. The full phone download is about 1.2 MB, including the narrow ballroom crop. Nothing advances on a timer. Reduced motion, disabled JavaScript, or a very short window gives a linear reading with the introductory portrait, all the volunteer roles, the stage, and the closing invitation. The same native controls work throughout.

Inside the site, each answer could have its own URL. The ticket page would keep the season and availability together above the chair. A volunteer page could step through the jobs, with the box office number always available. A Patron page could leave the gift amount and the way to give together on the brick.

## Sources

- The [round two brief](../../docs/concept-tasks/round-2/astra-2.md) specifies the identity sentence, question, credit, and destination URLs. [History](../../docs/crawl/pages/history.md) records the founding and first performance in 1968. The [shared brief, sections 3 to 6](../../docs/brief.md) records volunteer status, the ticket service's no-sale message, contact details, and the badge.
- The [2027 season](../../docs/crawl/pages/current-season.md), [gift certificates](../../docs/crawl/pages/gift-certificates.md), [FAQ](../../docs/crawl/pages/faq.md), and [ticket page](../../docs/crawl/pages/tickets.md) supply availability, price, and booking methods. The availability language reflects the December 28, 2026 archive.
- [Get Involved](../../docs/crawl/pages/get-involved.md) supplies the roles, the experience policy, and the two closing sentences beginning “New faces are always welcome.”
- [Patron](../../docs/crawl/pages/patron.md) gives the annual minimum. [Annual Patron Drive](../../docs/crawl/pages/annual-patron-drive.md) supplies the campaign name.

## Reproduce the captures

With the repository dependencies and Chrome installed, run `timeout 90 node screens/shoot.mjs` from this folder. The [script](screens/shoot.mjs) visits every cut in both directions, checks layout width, checks keyboard access and the destinations without following external links, and exercises both fallbacks. The mobile views are Chrome emulation.

The [desktop](screens/desktop-first.png) and [phone](screens/mobile-first.png) openings are single captures. The [desktop sequence](screens/desktop-full.png) and [phone sequence](screens/mobile-full.png) stitch five viewport captures at CSS resolution to cover the full scroll height. A conventional single exposure of a pinned page only photographs the first frame and the empty scroll space. See also [a turn](screens/state-turn.png), [the stage](screens/state-stage.png), and [the closing invitation](screens/state-welcome.png).
