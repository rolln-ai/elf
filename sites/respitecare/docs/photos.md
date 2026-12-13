# Respite Care: photo inventory

Every photo here is Respite Care's own, downloaded on Dec 12, 2026 from its WordPress media library (`https://respitecareinc.org/wp-content/uploads/...`). Where a page showed only a Brizy crop (`/uploads/brizy/imgs/...`), the original was found in the library by file name. One photo, `katies-garden-group.jpg`, exists only as a Brizy crop, so it is the largest crop (1110x658). Copies are JPEG at quality 80, no larger than 2000 px on the long edge; smaller originals keep their own size and were never upscaled. The site gives almost none of these alt text, so the descriptions below are ours, from looking at each image.

**Credit:** no photo carries a photographer credit in the library or on a page. The mission video is "produced by Listo Pictures" (`/our-mission`). Don't invent a credit.

**What is not here, on purpose:**

- **Brizy template stock.** Files prefixed `d03-` (`d03-Img-Girl-Pool`, `d03-Img-Tents`, `d03-funky-chair`, `d03-Img-Building-Pink`, and others) and the watering-can greenhouse photo on `/legacy-circle` (`da2d81ba085e70004a736e5e1c12892f.jpg`) come with the page builder's templates. They are not Respite Care's kids or places. **Never use them.**
- **Staff and volunteer headshots** (the `521A1106` to `521A9907` white-brick series, `horsecamp-1-of-1`, and the 2026 portrait uploads named after people). They belong on a Team page, not a home page.
- **Graphics with baked-in text:** Ball and Luncheon banners, sponsor logo sheets, campaign meters, the Colorado Gives Day banners, tax credit examples, and hiring flyers.
- **Architect's renderings,** except one kept for reference (`rendering-front-entry.jpg`). The building is finished and photographed now, so use the real photos.
- **Memorial photos** of people who have died (`/cathymarkley-memorial`, `/david-neenan-memorial`, `/anastasia-abshire-memorial`). Keep them on their own pages only.
- Most construction progress shots. Two are kept (`construction-timber-frame.jpg`, `beam-signing.jpg`).

All 1,160 library items are listed in `crawl/_media-library.json`; `crawl/_images.json` lists every image each crawled page references.

**Names:** don't name anyone in a photo. Many file names carry first names (`Bryce-smiling`, `Jason-tunnel`, `Lyla-Kristen-G-Tube-feeding`). That isn't permission, and these are children. Describe the photo, never the child.

**Dignity:** these are children with developmental disabilities and the people who care for them. Show them as the org does: joy, play, friendship, and trusted hands. Never crop to make a child look less capable, never put words in a child's or parent's mouth, and never set text over a face. Wheelchairs, gait trainers, ear defenders, and feeding tubes appear in the org's own photos as ordinary parts of a day. Keep them in frame; don't crop them out and don't make them the subject.

## Retouched on the site

The site uses its own copy of four photos, in `src/assets/retouched/`. The originals here stay as downloaded.

- `horse-camp-girl-on-horse.jpg`: the volunteer's name badge is blurred (no name badges in frame).
- `police-dog-visit.jpg` and `grand-opening-ribbon-cutting.jpg`: staff ID badges are blurred.
- `beam-signing.jpg`: cropped from the left so the frame holds the supporter signing the beam, not a bystander's legs.

`src/lib/faces.json` records where the faces are in each photo the site uses, so a build check can prove no painted edge or crop covers a face (`scripts/faces.mjs` writes it, `scripts/check-faces.mjs` checks it).

## Strongest full-bleed candidates

- **`girl-smiling-hands.jpg`** (2000x1334, landscape): a girl with braids smiling straight at the camera, hands under her chin, a warm room soft behind her. The professional photo the org leads with today. On phones show it whole, then the copy below.
- **`boy-bowling-pins.jpg`** (2000x946, wide): a boy lying on a gym floor, laughing, surrounded by bright plastic bowling pins. Very wide; made for a full-bleed band.
- **`girl-playground-tractor.jpg`** (2000x972, wide): a girl crawling out of a yellow tractor-shaped play tunnel on a playground. Wide; a strong band.
- **`horse-camp-girl-on-horse.jpg`** (2000x1563): a girl in a purple helmet on a palomino, two volunteers steadying her (one in a CSU Cares shirt). Enrichment in one frame; professional quality.
- **`boy-laughing-bounce-house.jpg`** (1500x2000, portrait): a little boy belly-laughing in a bounce house. Pure joy; a phone hero.
- **`toddler-glasses-tunnel.jpg`** (1500x2000, portrait): a toddler in glasses crawling out of a red and yellow play tunnel, grinning. The current site's footer image.
- **`timnath-building-aerial.jpg`** (2000x1498): drone view of the new Timnath building, its timber gables and one-story wings, open plains behind. The place, new in 2026.
- **`grand-opening-ribbon-cutting.jpg`** (1330x2000): staff in red shirts and a child cutting the red ribbon at the new front doors.
- **`wilderness-camp-group.jpg`** (2000x1500): campers and counselors crowded together in front of a boulder, all smiling. Wilderness Camp.
- **`katies-garden-group.jpg`** (1110x658, small): kids, two in wheelchairs, and staff under the "Katie's Garden" arch. The garden is named in the org's history. Too small for full-bleed at 1440; use it in a column.
- **`staff-hug-boy.jpg`** (600x800, small) and **`staff-hug-girl-tablet.jpg`** (1500x2000): staff hugging kids, cheek to cheek. Trust, which is the whole promise.

On phones, keep text off faces: show the photo first and set the copy below it on a solid brand color.

## Every photo

Grouped by what it shows. Sizes are the saved copies. "Page" is where the live site uses it.

### Kids at play and in care

| file | size | what it shows | page |
| --- | --- | --- | --- |
| `girl-smiling-hands.jpg` | 2000x1334 | Girl with braids smiling to camera, hands under her chin, warm blurred room behind. | home hero (slide 1), Colorado Gives Day, Legacy Circle |
| `boy-laughing-bounce-house.jpg` | 1500x2000 | Toddler boy laughing hard on a bounce house. | home (newsletter band) |
| `toddler-glasses-tunnel.jpg` | 1500x2000 | Toddler in glasses crawling out of a red and yellow tunnel, grinning. | footer image on 17 pages |
| `boy-bowling-pins.jpg` | 2000x946 | Boy lying on the floor laughing among colorful plastic bowling pins. | /programs |
| `girl-playground-tractor.jpg` | 2000x972 | Girl crawling out of a yellow tractor play tunnel on a playground. | home hero (slide 3) |
| `toddler-red-heart.jpg` | 1500x2000 | Toddler on a green mat holding a big red paper heart. | /gift-confirmation |
| `toddler-yellow-tunnel.jpg` | 1500x2000 | Toddler cheering with both arms up inside a yellow play tunnel. | /group-volunteer-portal |
| `toddler-laughing-floor.jpg` | 1500x2000 | Toddler sitting on the carpet, laughing. | /group-volunteer-portal |
| `boy-beanbag-laughing.jpg` | 1499x2000 | Boy laughing in a big green beanbag chair. | /specialized-care |
| `boy-gait-trainer-playground.jpg` | 1500x2000 | Young boy smiling in a green gait trainer on a playground path. | /programs |
| `girl-sensory-bin.jpg` | 1500x2000 | Girl holding up a tub of sensory beans, smiling to camera. | /group-volunteer-portal |
| `dress-up-butterfly.jpg` | 1500x2000 | Girl in a pink dress held by a staff member in butterfly face paint and wings. | /programs |
| `teens-shaving-cream.jpg` | 2000x1500 | Teens and staff doing shaving-cream art at a table. | /our-mission |
| `prom-pink-dress.jpg` | 1500x2000 | Young woman in a pink gown, a man pinning her corsage, at a dance. | /our-mission (history) |
| `swing-with-staff.jpg` | 1500x2000 | Child on a swing, a staff member pushing, a park behind. | /group-volunteer-portal |
| `teen-girl-on-lawn.jpg` | 1500x2000 | Teen girl in a purple shirt grinning on a lawn at the new building, a pond behind. | /hugmanawards |
| `timnath-lawn-carrot.jpg` | 1500x2000 | An older woman helping a boy hold a carrot on the lawn of the new building. | /hugmanawards |

### Staff and kids together

| file | size | what it shows | page |
| --- | --- | --- | --- |
| `staff-hug-boy.jpg` | 600x800 | Staff member hugging a grinning boy from behind, cheek to cheek. | /hugmanawards, /new-families |
| `staff-hug-girl-tablet.jpg` | 1500x2000 | Staff member hugging a girl in green glasses who holds a tablet, outdoors. | /colorado-gives-day |
| `staff-holding-girl-gym.jpg` | 1500x2000 | Staff member holding a small girl in pink in the gym. | /specialized-care |
| `staff-boy-medal.jpg` | 1500x2000 | Staff member laughing with a boy wearing a medal. | /specialized-care |
| `staff-g-tube-feeding.jpg` | 660x880 | Staff member smiling with a toddler on her lap during a feeding-tube meal. | /specialized-care (training) |
| `camp-bench-staff-kids.jpg` | 1500x2000 | Two staff and two kids on a bench at a mountain camp, eating and laughing. | /hugmanawards |
| `staff-group.jpg` | 2000x1500 | A big group of Child Care Specialists posed in a conference room. | /apply |

### Enrichment: camps, field trips, visitors

| file | size | what it shows | page |
| --- | --- | --- | --- |
| `horse-camp-girl-on-horse.jpg` | 2000x1563 | Girl in a purple helmet on a palomino; two volunteers steady her. | /colorado-gives-day |
| `horse-camp-boy-helmet.jpg` | 2000x1334 | Boy in a blue riding helmet and glasses looking back over his shoulder, smiling. | library (2023 horse camp) |
| `petting-a-horse.jpg` | 1500x2000 | Teen leaning over a fence to rest his head on a pony's neck. | /group-volunteer-portal |
| `wilderness-camp-group.jpg` | 2000x1500 | Campers and counselors packed together in front of a boulder. | /our-mission (1997 Wilderness Camp) |
| `wilderness-camp-rock-climbing.jpg` | 2000x1333 | Two climbers on a granite slab, roped in, one helping the other. | home hero (slide 2) |
| `wilderness-camp-helmet-wheelchair.jpg` | 2000x1333 | Boy in a helmet in a wheelchair under pines, laughing. | /activities |
| `wilderness-camp-trail-wheelchair.jpg` | 1500x2000 | Staff guiding a boy in a wheelchair through aspens and wildflowers. | /colorado-gives-day |
| `hike-wheelchair-staff.jpg` | 1500x2000 | Boy in a wheelchair and two staff on a forest trail, all smiling. | /specialized-care |
| `day-camp-two-friends.jpg` | 2000x1499 | Two young friends with arms around each other on the grass, snack cups in hand. | /activities, /opportunity |
| `day-camp-archery.jpg` | 600x800 | Teen at archery with a volunteer, green bow raised, both laughing. | /volunteer |
| `day-camp-bass-guitar.jpg` | 600x800 | Boy in ear defenders playing a bass guitar with a volunteer at a museum. | library (2026 Day Camp) |
| `day-camp-fishing.jpg` | 600x800 | A young man and a boy fishing at a pond, from behind. | library (2026 Day Camp) |
| `day-camp-hug.jpg` | 600x800 | A girl and a volunteer hugging, both laughing. | library (2026 Day Camp) |
| `day-camp-friends-earmuffs.jpg` | 600x800 | Boy in red ear defenders and a "Be True to You" shirt with a volunteer. | library (2026) |
| `day-camp-kayak.jpg` | 600x800 | Boy in a life vest on a green kayak with a smiling volunteer. | /volunteer |
| `day-camp-bowling.jpg` | 600x800 | Two boys at a bowling alley, one holding a red ball, both grinning. | /volunteer |
| `police-dog-visit.jpg` | 1500x2000 | A police officer and his black dog visiting; a girl reaches to pet it. | /opportunity |
| `therapy-dog-boy.jpg` | 1500x2000 | Boy sitting beside a fluffy therapy dog. | /volunteer |
| `boy-garden-harvest.jpg` | 1500x2000 | Boy in the Respite garden holding up a squash and a toy sword. | /group-volunteer-portal |
| `katies-garden-group.jpg` | 1110x658 | Kids, two in wheelchairs, and staff under the "Katie's Garden" arch. | /activities, /opportunity |
| `garden-shed-volunteers.jpg` | 2000x1500 | Three volunteers by the colorful garden shed. | library (2026) |

### Volunteers

| file | size | what it shows | page |
| --- | --- | --- | --- |
| `football-volunteer-chalk.jpg` | 2000x1692 | A CSU football player crouching with a toddler, a football, cones, and chalk. | /van-drive |
| `football-volunteer-handoff.jpg` | 2000x1652 | A player handing a football to a toddler. | /van-drive |
| `football-volunteer-bench.jpg` | 1669x2000 | A player and a teen sitting on a bench, talking. | /van-drive |
| `football-volunteer-baby.jpg` | 1578x2000 | A player holding a baby, smiling big. | /van-drive |
| `football-volunteer-bubbles.jpg` | 1315x2000 | A player blowing bubbles with a toddler girl. | /van-drive |
| `volunteer-tricycle.jpg` | 1404x2000 | A volunteer in a Rams shirt guiding a toddler on a tricycle. | /van-drive |
| `volunteers-pool.jpg` | 2000x1500 | Volunteers and kids in a swimming pool, goggles on. | /activities |
| `volunteer-two-toddlers-slide.jpg` | 1500x2000 | An older volunteer at the bottom of a slide with two toddlers on his lap. | /volunteer |
| `volunteer-and-boy.jpg` | 600x800 | An older volunteer in a cap holding a boy on his lap. | library (2026) |
| `volunteer-pool-toddler.jpg` | 540x720 | A volunteer poolside with a toddler on her lap. | /volunteer |

### The building and the community

| file | size | what it shows | page |
| --- | --- | --- | --- |
| `timnath-building-aerial.jpg` | 2000x1498 | Drone view of the finished Timnath building, timber gables, plains behind. | /our-home |
| `grand-opening-entrance.jpg` | 1330x2000 | Staff and board in front of the timber entry under the Respite Care sign, ribbon up. | /boardofdirectors |
| `grand-opening-ribbon-cutting.jpg` | 1330x2000 | Staff in red shirts and a child cutting the ribbon. | /our-home, /our-mission |
| `grand-opening-tour-lobby.jpg` | 2000x1330 | Visitors touring the lobby under the dandelion-seed donor wall. | /our-home, /tour |
| `grand-opening-sticker.jpg` | 1500x2000 | A hand holding a "Respite Care Grand Opening" sticker in front of the building. | /our-home |
| `construction-timber-frame.jpg` | 2000x1500 | The entry's timber frame standing before walls went up. | /construction-updates |
| `beam-signing.jpg` | 2000x1500 | A supporter signing a steel beam with a marker. | /construction-updates |
| `lemay-building-2004.jpg` | 2000x1500 | The former Lemay Avenue building (2004 to 2026). | /our-mission |
| `rendering-front-entry.jpg` | 2000x1125 | Architect's rendering of the front entry (Neenan). Reference only. | /building-updates, /campaign |

## Brand files (`brand/`)

| file | what it is |
| --- | --- |
| `RC-Logo_Color-02.png` (901x900) | Stacked logo: a line-drawn figure embracing a red heart, "Respite Care" in a classic roman serif, "TM," and the tagline "Embracing Extraordinary Kids and Their Families" in an italic humanist sans between two rules. Black and red on transparent. |
| `RC-Logo_Color-03.png` (1023x362) | The same, horizontal: figure and heart left, "RespiteCare" as one word, tagline below. The header logo today. |
| `RC-Logo_White-02.png` (901x900) | Stacked logo in white, for dark grounds. |
| `zoomed-in-logo.png` (724x694) | The figure and heart mark alone; the favicon source. |
| `RC_Capital-Campaign-Lockup_black-with-red-heart.png` (317x103) | Capital campaign lockup, black with a red heart. Small; reference only. |
| `Clouds_background.png` (2550x2529) | The white brush-stroke edge the site uses between sections (white on transparent). A brand texture, not a photo. |
