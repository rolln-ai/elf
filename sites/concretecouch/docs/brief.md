# Shared brief: Concrete Couch (Elf Days, Day 10)

Prepared Dec 10, 2026 (America/Denver) from a crawl of https://www.concretecouch.org/ the same morning. Every designer works from this file. Use only what is here, in `docs/crawl/`, and in `docs/photos/` (see `docs/photos.md`). If a fact is not here with a source, don't use it.

- **Organization:** Concrete Couch, Colorado Springs, Colorado (the Pikes Peak Region). Its home base is **Concrete Coyote Community Park**, "the almost 8 acre open space park and performance venue it owns in an area just SE of Downtown Colorado Springs" (https://www.concretecouch.org/levitt), at 1100 S. Royer St.
- **Live site:** https://www.concretecouch.org/ (Wix; 52 pages, 617 Wix Events pages, 9 store products, and 3 blog posts in its sitemap).
- **Status:** "Concrete Couch is a Colorado Springs Community Based 501(c)3 Non-Profit Organization Serving the Pikes Peak Region Since 2003" (home page).
- **Slug and preview host:** `concretecouch`, `https://concretecouch.elf.rolln.ai/` (or `elf-concretecouch.vercel.app` until that host is attached).
- **Before captures:** `src/content/days/concretecouch/captures/` (taken at about 4:02 AM, Dec 10, 2026). The phone first screen is a GIVE! logo and a 100-word funding appeal with no photo and no button.
- **The site sits behind a bot check.** Plain `curl` gets a 403 "Checking Your Request" page; a real browser (Playwright) gets through. Everything you need is local, so don't load concretecouch.org while designing. Links in a prototype may point there.
- **Crawl:** one Markdown file per page in [`crawl/`](crawl/), named after the path (`programs__voluntopia.md` is `/programs/voluntopia`). Headings, paragraphs, list items, buttons, forms, embeds, and images are kept in page order. `[IMG]` lines give each image's original Wix URL. `crawl/_images.json` lists every image with the pages it appears on, `crawl/_links.txt` every link, and `crawl/_index.json` every page crawled. Wix repeats some text (each "with us!" line appears twice), so dedupe when you quote.

## Why Concrete Couch

Concrete Couch has spent more than twenty years helping kids and community groups in Colorado Springs build public art together (mosaics, murals, sculptures, trails, and even their own park), and its photos of neighbors with trowels, tiles, and power tools are exactly what a homepage should lead with. It moves Elf Days to Colorado Springs and onto community-built public art, after three days in Loveland (youth gardening), Leadville (youth and family services), and Grand Junction (animal welfare). Its current site hides all of that: the phone's first screen is a wall of text about federal funding, the home page runs about 13,000 pixels on a desktop, Volunteer isn't in the menu, and a Wix store of placeholder coffee mugs and three generic blog posts sit beside the real work.

## 1. Mission and identity, in their words

- **What they do (home page, the line under "Let's create Together!"):** "We Build Community Through Creative Projects!"
- **Mission (home page, "Our Mission:"):** "To work with kids and community groups to create public art, to build community, and to create environments and experiences that humanize our world…" (the site ends it with an ellipsis).
- **Calendar intro (home page and /calendar):** "Our mission is to build community through creative projects, and we can't do that without your participation. Ever try to build community all by yourself? Nearly impossible!"
- **Longer description (https://www.concretecouch.org/levitt):** "Concrete Couch is a 20+ year old nonprofit that has been working with kids and community groups to create and install many of Colorado's favorite public art sculptures and murals with the mission of building community, creating places, and sharing skills in order to facilitate positive human connection with each other and the physical world around us."
- **How they work (https://www.concretecouch.org/projects, "Our Work"):** "We work in a community; connect with a group of people; help connect them with others in their community; and do something amazing for a local park, school or public space. On the way, people learn new skills, work with tools they've never used before and experience collaboration with others. And the result is something wonderful for the community to enjoy and for our participants to be proud of because they designed and built it."
- **Who they work with (/projects):** "We work with all kinds of schools, all kinds of people, and all kinds of community groups. We also work with military families, sports teams, and garden/cooking/environmental/other clubs. We work with juvenile offenders, senior citizens, differently-abled adults, and people fulfilling community service hours."
- **Invitation (home page):** "Let's create Together!" and "So Many Ways to BE PART OF THE cOUcH!"
- **The fifteen ways (home page list, verbatim):** "Make sculptures with us! Take classes with us! Build the park with us! Perform with us! Party with us! Teach with us! Dance with us! Explore nature with us! Volunteer with us! Cook with us! Eat with us! Share skills with us! Fundraise with us! Build buildings with us! Create trails with us!"
- **Their 7 Core Beliefs (home page, "We are what we believe in!"),** headings verbatim with their one-line bodies:
  1. "Community matters." "It's what holds us together—but the places where community happens are disappearing. We want to create new ones and strengthen old places." (The source has an em dash; if a concept quotes this line, split it into two sentences or use only the second sentence, and list the change in its README as a suggested edit.)
  2. "Making things is fun work." "Creativity is a fundamental human force that connects us to who we are. When we make things, we're being our best selves."
  3. "Junk is just raw material waiting for an idea." "You'd be amazed what we can do with a pile of stuff that's headed for the landfill."
  4. "Every community has strengths, assets, and resources." "We love discovering these resources and creating a venue for the sharing of skills, knowledge, tools, and ideas. Projects move forward and our communities grow stronger."
  5. "Sharing things with others makes people happier." "Sharing food, music, tools, materials and knowledge makes us all feel better about ourselves and our world. We're never happier than when we're sharing our gifts."
  6. "People who feel valued contribute more." "We love watching what happens when a person is given a welder, an engaging project, new friends, and enthusiastic support. This is sheer magic, and it's what gets us out of bed in the morning."
  7. "Getting dirty is liberating." "Most of our best times involved dirt, dust, paint, glue and some kind of unidentified gunk (respirators where appropriate). We make a mess to make things functional and beautiful."

  Don't set these as seven numbered circles or seven equal cards (both are banned). One or two beliefs, used where they fit, beat all seven.

### Headline: what the org does, in their words

Lead with what they do, not the name or the vision. Pick one per concept:

1. **"We build community through creative projects."** (home page, set there in title case with an exclamation mark). The clearest line on the site. Sentence case is fine; keep every word.
2. **"To work with kids and community groups to create public art."** The first clause of the mission (home page). A concept may set this clause on its own as the headline, with the rest of the mission below.
3. **"Let's create together!"** (home page heading). It's an invitation, not a description, so use it as a second line or a call to action, not as the only headline.

## 2. Audiences and top tasks

People in Colorado Springs and the Pikes Peak Region: neighbors and families who want to make, play, and learn at Concrete Coyote; volunteers (including people "fulfilling community service hours"); schools, neighborhood groups, and agencies that want a project; donors and sponsors; musicians, poets, artists, and vendors; and teens 16 and older looking for a summer internship.

| Audience | Top task | Where it lives today |
| --- | --- | --- |
| Donors | **Donate** (one time, monthly, or yearly) | `/donate` and the home page (Wix donation form: $50, $100, $200, $1,000, or other) |
| Donors, this season | GIVE! campaign gift | https://campaign.givepikespeak.org/nonprofit/concrete-couch (the home page's first block) |
| Volunteers | **Volunteer** at the park | `/programs/voluntopia` (Saturdays), `/programs/build-the-coyote` (Tuesdays and Thursdays); email community@concretecouch.org. No "Volunteer" item in the menu. |
| Everyone | **See what's on** and RSVP | `/calendar` (Wix Events; most RSVP buttons are free) |
| Schools and groups | **Pitch us a project** | `/projects` then `/project-planning-sheet` (Wix form) or its PDF |
| Groups and event hosts | Book Coyote Park or a workshop | email community@concretecouch.org (home page, /calendar) |
| Builders | Creative Builders Academy | `/creative-builders-academy` |
| Artists | Artist in Residency | `/copy-of-volunteer` (email info@concretecouch.org) |
| Teens 16+ | Summer camp internships | `/copy-of-volunteer` (email caitlin@concretecouch.org) |
| Festival-goers | Couchella, Lantern Parade, Juneteenth, Las Posadas | `/couchella`, `/lantern-parade`, `/juneteenth`, the calendar |

**The actions that belong at the top of every concept:** Donate and Volunteer, plus "See what's on" (the calendar). Pick one solid button for the header and phone dock (Donate is the safest; a concept may argue for Volunteer), and make the others text links. "Pitch us a project" is the fourth path and belongs on the page, since it is how most of the public art happens.

## 3. Facts you may use, each with its source

Use these as written. Don't round, don't restate as a different claim, and don't add a year the source doesn't give. **Never set numbers as a row of big figures (a stat strip).** Use one or two in a sentence where they help a reader act.

### The organization and the park

- "Serving the Pikes Peak Region Since 2003" (home page). Don't use the blog's "Founded in 2004" (see section 7).
- "With over twenty years' experience in transforming fanciful ideas into reality — and doing it in a fun, exciting, educational way — we can help." (/projects; it has an em dash, so quote only "With over twenty years' experience in transforming fanciful ideas into reality" if you use it)
- "Visit Concrete Couch's Concrete Coyote Community Park any time between Dawn and Dusk" (https://www.concretecouch.org/contact)
- "Located at the edge of downtown Colorado Springs, the almost 8 acre Coyote Park is a unique natural open-space park with access to riparian ecosystem via Shooks Run" (https://www.concretecouch.org/programs)
- The park has a stage: "Come jam, listen, or perform at Rocky Top Main Stage. We host a range of events from weekly jam sessions, to concerts, to multi-day music festivals." (https://www.concretecouch.org/live-music)
- "Junk is just raw material waiting for an idea." (core belief 3, home page)

### Programs (each one line, in their words)

All from https://www.concretecouch.org/programs unless noted. Days and times are from each program's own page.

- **Voluntopia:** "Come join The Couch for our volunteer days titled, 'VOLUNTOPIA,' where you can make a meaningful contribution to your community park, The Concrete Coyote, as we will work on anything from trail maintenance to ecosystem restoration to infrastructure building and more!" Saturdays, 10am to 1pm in the current listings (`/programs/voluntopia`; earlier listings say 9 am to 12 pm, so show "Saturdays" and link the calendar for times).
- **Build the Coyote:** "Make a lasting impact in your community by volunteering to help build our buildings at The Coyote!" Tuesdays and Thursdays, 9:00 AM to 12:00 PM (`/programs/build-the-coyote`).
- **Creative Builders Academy:** "Learn + Practice While Helping With Real Community Projects and Working Toward Industry Certificates." The OSHA-10 and HBI Pre Apprenticeship (PACT CORE) assessments open "after you have committed to at least 12 CBA sessions" (`/creative-builders-academy`). Current sessions renovate a bus for Food to Power.
- **Sustainability Skill Share:** "This Couch staple has been bringing community together for years to help share tips, tricks, and techniques for navigating the world in crafty, clever, and sustainable ways. From how to tie knots, to how not to buy lots, someone in the community has the secret." Second Saturdays, 10:00 a.m. to 12:00 p.m., location varies.
- **Citizen Science:** "There is a scientist in all of us! Let's explore the world together!" First Saturdays, 10:00 A.M. to 1:00 P.M. at Concrete Coyote.
- **Environmental Restoration Program:** "Using innovative landscaping methods, we are transforming Coyote Park into a beautiful and sustainable green space." "We are planting native trees and creating a thriving prairie ecosystem to enhance biodiversity." (`/programs/environmental-restoration-program`)
- **Trail Building:** "Come on out to Coyote Park to learn and practice the ancient art of trail building." "We'll provide all of the tools, materials, and training." (`/programs/trail-building`)
- **Coyoetry:** "poetry open mic night & featured poet!" "Whether you're a seasoned poet or writing your very first line, your voice belongs here." Sundays.
- **Music Jam:** "Come make music, dance, and jam with us during our music jam!" Tuesdays, 5:30 PM to 7:00 PM (event page for Jan 5, 2027). "Just learning your first chords? Great! Lead singer for a nationally touring band? Equally great!" (`/programs/music-jam`)
- **FAB LAB:** "Come create cool objects with Concrete Couch at the Manitou Arts Center (515 Manitou Avenue, Manitou Springs, CO, 80829)." Wednesdays; "children under the age of 13 must be with an adult!"
- **Yoga:** "Ground and gather outdoor community yoga" "All are welcome!"
- **Dancelympics:** guided warm-ups, "instruction in basic dance techniques," and "expressive movement." Thursdays at Concrete Coyote.
- **Most events are free:** "Most listings are free, all-ages, and don't require any sort of reservation" (home page and /calendar).

### Projects (real, with sources)

- **Pitch us a Project!** "Concrete Couch is always looking for new projects! Be it murals, mosaics, sculptures, garden beds, playgrounds, benches - pretty much anything creative that can help build community." (/projects) "We offer a FREE initial planning meeting." (/project-planning-sheet)
- **The Sam Dunlap Wall of Inspiration** (https://www.concretecouch.org/sam-dunlap-wall-of-inspiration): "Five years in the making, the Sam Dunlap Wall of Inspiration is a community-built mosaic in Colorado Springs." It "commemorates the life and legacy of Sam Dunlap (1933–2019), a lifelong Colorado Springs resident whose service and leadership shaped generations." "This mosaic is a direct reflection of the people of Southeast Colorado Springs: capturing its leaders and youth, their values and insights to who they are at this time on a monumental scale." Students at John Adams Elementary "learned clay and mosaic techniques while interviewing community leaders"; "These interviews were transformed into photo tiles with selected quotes and installed on the wall." Location: "Below the Highway 24 Martin Luther King Jr Bypass, near the intersection of Circle Dr and Fountain Blvd, across from Amy's Donuts." Funded by "John Adams Elementary School, community funding, and the State of Colorado in honor of Colorado's 150th anniversary as a state." In the news: Gazette, Aug 22, 2026 (https://gazette.com/2026/08/22/mural-honoring-colorado-springs-leaders-takes-shape/).
- **Focus on the Creek** (https://www.concretecouch.org/focus-on-the-creek): "The mural is a compilation of 10 sign board panels, each painted by a different artist/group of artists and installed under the historic stone bridge." "Combined, they tell an illustrative and bright collective story of the multitudes of Colorado Springs." The project "aimed to enhance Lower Shooks Run Creek's ecological health, improve safety along the Legacy Loop Trail, and foster community pride." Funded by "Arts in Society Colorado Art Grant and Draper Commons." Covered by KRDO, KOAA, and FOX21 (links in `crawl/_links.txt`).
- **Ivywild Bear Sculpture** (proposed): a mosaic sculpture of "Phil the bear, Ivywild's neighborhood mascot" for Ivywild Park (`/ivywild-bear`).
- **From the builders' page:** "From the giant mosaic pumpkin sculpture, to a permitted house and a commercial office to welded art fences to playgrounds and everything in between" (`/creative-builders-academy`).
- **Past projects archive:** https://publicartarchive.org/collections/Concrete-Couch ("Explore Past Projects" on /projects).

### Festivals and gatherings

- **Couchella 2026** (https://www.concretecouch.org/couchella): a three-day "Community, Music and Arts Festival," Oct 2 to 4, 2026, at Concrete Coyote. The retrospective lists "29 performances," "3 Days and nights," "$8000+ raised," "25 Causes supported," "40 Staff + Volunteers," "194 3 day passes," "140 Single day Tix," "7 Visual Installations," and "8 Artisan vendors." These are real, but don't set them as a stat strip; one in a sentence is plenty. Volunteers for Couchella 2027 "will receive free entry to Couchella for all three days and a food voucher!" (`/couchella-volunteers`). Photo credit: "Thanks to Brandon from Captain Spacedog Productions for capturing photos!"
- **Lantern Parade:** "the 15th annual Lantern Parade in Manitou Springs" on April 10, 2026, "free and open to the public!" (`/lantern-parade`; it's past, so don't present it as upcoming).
- **Juneteenth:** "Juneteenth Celebration Festival at Coyote Park," June 19, 4 to 8pm (`/juneteenth`; past for 2026).
- **Las Posadas:** Sunday, Dec 13, 2026, 2 to 4 PM at Concrete Coyote: "an afternoon of community, cultural traditions, a piñata, potluck, bonfire, and an impromptu play. Bring your friends, family, and a dish to share" (event page in the crawl). This is the next big community event after today.
- **Upcoming on the calendar** (as of Dec 10, 2026, from the home page widget): Dancelympics (Thu, Dec 10), THE NINA LIVE open song workshopping (Thu, Dec 10), Second Saturday Sustainability Skill Share at the Flying Pig Farm (Sat, Dec 12), Creative Builders Academy bus renovation for Food to Power (Sat, Dec 12; Wed, Dec 16; Sat, Dec 19), Voluntopia (Sat, Dec 12), LAS POSADAS (Sun, Dec 13), Coyoetry (Sun, Dec 13), Music Jam (Tue, Dec 15), Environmental Restoration Program (Wed, Dec 16), FAB LAB at the Manitou Art Center (Wed, Dec 16), First Saturday Citizen Science (Sat, Jan 2). A prototype can show three or four of these as a static list; label it with the date you took it from. The Santacon Sleigh Ride (Sat, Dec 12) is a ticketed event at Buffalo Lodge Bicycle Resort, not run at the park.

### Opportunities and prices (only where they help a reader act)

- Summer camp internships: "Our summer camp interns are ages 16 and older" and "Concrete Couch hosts around 10-15 interns each year." (`/copy-of-volunteer`)
- Artist in Residency: "We host four Artists in Residence per year. Artists earn a stipend of $500 for one week or $1000 for two weeks." (`/copy-of-volunteer`)
- Workshops for groups: "Generally we charge $500 per facilitated 90 to 180 minute session. This includes two teachers, pre-project planning and post-project evaluation, and most to all materials." (`/project-planning-sheet`)
- Couchella vendor fee: "Vendor fees are $50 to participate." (`/couchella-vendors`)

### People (named by the site; use names only in this context)

From https://www.concretecouch.org/contact, "Team:" Jeff Davis (Concrete Coyote Caretaker), Dustin Huth (Executive Director), Caitlin Hannigan (Director of Operations), Sarah Bedell (Project & Events Manager), Thomas Pantoja (Community Integrations Manager), Rhea Norris (Program Manager), Cedric Martin (Facilities and Materials Manager, Instructor), Steve Wood (Founder, Instructor: Arts, Builds, Trails, Music), and instructors David Reese-Cole, Reese Parkay, Brittney Smith, Don Appuzzo, Liam McJoynt, and Kai Gaynor. **None of the photos are captioned with these names, so never put a name on a face.**

### Quotes

There are no donor, volunteer, or participant testimonials on the site. Don't invent any. The only first-person words you may set as a quote are written into the work itself, for example Miss June's portrait tile ("I would like to be remembered as a good human being."), and only with her photo tile.

## 4. Contacts and places

- **Concrete Coyote Community Park:** 1100 S. Royer St., Colorado Springs, CO 80903. Open "any time between Dawn and Dusk." (https://www.concretecouch.org/contact)
- **Phone:** 855.45.COUCH, which the site spells out as "(855) 452-6824."
- **Email:** community@concretecouch.org ("Volunteering, Community Groups, Scheduling, Tours, Materials Donations, Sponsorship, Teaching, Development, Partnerships, Construction Projects, Landscaping, Playground Builds, Grants, General Info, etc."); also programs@ (lantern workshops), info@ (residency), caitlin@ (internships), sarah@ (Wall of Inspiration volunteers), and giving@concretecouch.org (linked on the site).
- **Social:** Facebook https://www.facebook.com/concretecouch, Instagram https://www.instagram.com/concretecouch
- **Newsletter:** "Join our mailing list!" form on /contact.
- **FAB LAB location:** Manitou Art Center, 515 Manitou Avenue, Manitou Springs, CO 80829.

## 5. Brand assets

- **Logo mark:** the winged couch drawing, `docs/photos/brand/flying-couch.svg` (black line art). The header shows the name as text, "concretecouch.org," in the display face.
- **Display face:** the org's own hand-cut font, **"Concrete Couch Regular"** (made with Calligraphr, Aug 2024), in `docs/photos/brand/display-font.woff2` and `.ttf`. White letters knocked out of black blocks, like cut paper. What we found when we rendered it:
  - Uppercase and lowercase letters both draw as the block capitals. **Uppercase C draws the winged couch** instead of a C, so type in lowercase (or avoid capital C) unless you want the couch.
  - It has `. , ! ? '` but **no digits** and none of `& ( ) : ; - / @ $` (those fall back to the next font). Keep it to short display words.
  - The site uses it for headings like "LET'S CREATE TOGETHER!" and "OUR MISSION:".
- **Other faces on the site:** Sora (700 and 400) for some headings ("Giving Time is Here!"), Futura LT Book and Light for the menu and body (a Wix-licensed face; Jost on Google Fonts is a close free kin), and Arial for the beliefs.
- **Colors** (computed from the live page):
  - hot pink `#FF89C2`, the home hero's gradient (with salmon `#F3A78F` and charcoal at the corners)
  - lime `#BADA55`, the "7 Core Beliefs" ground
  - cream `#FFF9F2`, the page ground
  - butter `#FFF1CC`, the gallery ground
  - charcoal `#403E3D`, footer and lines
  - black, used for the display type, the flying couch, and the wavy black "drip" dividers between sections
  Black on hot pink, lime, cream, and butter all pass AA. White on hot pink and white on lime fail AA; don't set white text on them.
- **The look today:** a hot pink to cream gradient hero, the mosaic goose cut out on the right, black cut-paper type, a lime beliefs section, and black hand-drawn wave dividers. It's loud, homemade, and joyful, which is right for them; the problem is layout and length, not personality. A quiet, neutral editorial redesign would lose what makes them them.

## 6. Photos

See [`photos.md`](photos.md): 99 of the org's own photos with descriptions, sizes, sources, and full-bleed notes, plus the brand files. The strongest people photos are kids and neighbors making mosaics at Concrete Coyote, the volunteers in front of the finished Wall of Inspiration, and builders with power tools. The strongest place photos are the Rocky Top stage under its lime and yellow shade sails and Shooks Run under the stone bridge. Most Couchella stage photos are by Captain Spacedog Productions and need a credit line.

## 7. What's broken or confusing on the current site

- **The phone's first screen is a wall of text.** A GIVE! logo, then "Giving Time is Here!" and about 100 words about federal funding, before any photo, mission, or button. Donate is an underlined sentence ("Click here if you can spare even $10…").
- **Very long home page.** About 13,000 px on desktop (and past 16,000 px on a phone), mostly an 18-row event widget, a donation form, seven beliefs, and two rows of sponsor logos.
- **Volunteer is not in the menu.** The menu is Home, Programs, Projects, Concrete Couchella, Calendar, Donate, and Contact. The home page's only button, "Get Involved," goes to the contact page.
- **Two donate paths with no explanation:** the GIVE! campaign link and the Wix donation form.
- **Template leftovers are live and in the sitemap:** `/general-5` and `/copy-of-volunteer` ("This is a Paragraph. Click on 'Edit Text'…"), `/events`, `/event-sponsors`, `/editing-page`, and `/inquiry-services-page` (AI-style copy that misspells the name as "Concret Couch"). A Wix store shows nine placeholder products (a ceramic coffee mug, a tote bag) with a cart icon in the header. The three blog posts are generic text that misspell the name and give the wrong founding year (2004).
- **Past dates shown as upcoming** on program pages (October and November sessions listed under "Upcoming Dates").
- **The work is buried.** The home gallery ("Here's some stuff we've helped you make in the past!") has no captions, and Projects lists only two past projects.
- **Accessibility and SEO:** the fifteen "with us!" items are each in the page twice (a list item and a heading), almost no image has alt text, the home page has no meta description, and its title is "Home | Concretecouch."
- **Small copy errors to list as suggested edits** (don't fix silently in quotes): "take a peak" (calendar intro), "Colorado Spring, CO" (program pages), "1o:00 a.m." (Skill Share), "Jospeh" (a sponsor logo's alt text), and "grant from _____" (Juneteenth page).

## 8. Inventory: forms, embeds, and outside links

Record what each becomes in the build's HANDOFF. For a homepage prototype, link out to the live page.

- Wix donation form (`/donate`, home page) and GIVE! campaign (https://campaign.givepikespeak.org/nonprofit/concrete-couch)
- Wix Events calendar with RSVP and ticket pages (`/calendar`, `/event-details-registration/...`)
- Contact form and mailing list signup (`/contact`)
- Project planning sheet form (`/project-planning-sheet`) and its PDF
- Volunteer forms: Wall of Inspiration (`/sdwi-volunteer`), Couchella volunteers, artists, performers, vendors, and the (closed) talent show
- Couchella feedback form with reCAPTCHA (`/couchella`) and the Couchella Zeffy peer-to-peer page (https://www.zeffy.com/en-US/peer-to-peer/couchella)
- Liability waiver (`/waiver`)
- Holiday potluck registration embed (`/holiday`, 2025)
- Google Maps embeds on program pages; YouTube links (`/sam-dunlap-wall-of-inspiration`); the Public Art Archive collection
- Wix store and cart (placeholder products) and member login
- PDFs: Focus on the Creek overview, Lantern Building Guide, project planning sheet
