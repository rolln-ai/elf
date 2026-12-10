# Set by Hand

Treat the homepage like a mosaic laid on a worktable, with stepped black seams between the big pieces. Open on a group making public art, then show the clay, the hands that set it, and the neighbors in front of the finished wall.

## Layout and type

The opening photo shows the work while it is happening. The instructor's raised arm leads your eye along the tile wall, and the kids' raised hands show this is a group effort. The goose is memorable, but on its own it doesn't tell a visitor who made it or how to get involved. On a phone the photo comes first, followed by the mission and calendar button on solid pink. Nothing sits over a face.

The winged couch and the organization's cut-paper font belong to the wordmark, "community," and "junk." The HTML uses lowercase for the wordmark and "community" so the font renders a C instead of the winged couch. Jost supplies the rest. Its geometric proportions echo the site's Futura LT Book and leave the cut letters room to be irregular. Both fonts are local. The Jost license is in [assets/jost-license.txt](assets/jost-license.txt).

The calendar reads like a program posted at the site. Three dated rows sit beside the invitation, with a separate link to the live calendar. The Sam Dunlap wall is one story in three photographs rather than a gallery. The park section ends with a street address, hours, and ways to show up. Donate uses the solid pink header and dock button because giving already has a known destination. Volunteer stays alongside it as a text link and gets the solid button at the park.

## Color and motion

Black is the grout and the main text color. Pink is the first thing you see after the people, lime marks the calendar, cream is the worktable, butter is the park notice, and charcoal holds the footer. Every text pair below exceeds 4.5:1 under the WCAG contrast formula.

| Text and background | Contrast |
| --- | ---: |
| Black on cream, or cream on black | 20.08:1 |
| Black on pink, including the "community" lettering | 9.61:1 |
| Black on lime | 13.25:1 |
| Black on butter | 18.71:1 |
| Cream on charcoal | 10.17:1 |

The Wall of Inspiration photos start like pieces you can still nudge around. As the section comes into view, they rotate and settle into the joints, including the little pink offcut. Only those pieces move. The hero, captions, buttons, and text stay put. CSS ties the movement to the mosaic's view timeline. With reduced motion or no scroll-timeline support, the pieces start in their finished positions.

## Inner pages

| Page | What I'd carry forward |
| --- | --- |
| [Programs](https://www.concretecouch.org/programs) | Organize by what you can do, then put the location, schedule, and any age requirements next to each program. Use a photo of that activity. |
| [Projects](https://www.concretecouch.org/projects) | Show work in progress beside the finished piece. Put "Pitch us a project" above the archive and link straight to the planning sheet. |
| [Calendar](https://www.concretecouch.org/calendar) | Expand the posted program into a chronological list. Include the actual dates, location, and RSVP or price when relevant. Keep past events separate. |
| [Volunteer](https://www.concretecouch.org/programs/voluntopia) | Put Saturday Voluntopia and weekday Build the Coyote up front. Link current times rather than copying conflicting hours. |
| [Donate](https://www.concretecouch.org/donate) | Put the normal donation form first. Give the seasonal GIVE! campaign a separate, clearly labeled path, with no preselected recurring gift. |
| [Concrete Coyote](https://www.concretecouch.org/levitt) | Lead with the park and how to visit. Make the hours, street address, directions, Rocky Top Main Stage, and park workdays easy to find. |

## Photos

All five photographs came from the [local Concrete Couch inventory](../../docs/photos.md). No people are identified by name.

| Source file | Where it appears |
| --- | --- |
| `teacher-and-kids-at-mosaic-wall.jpg` | Opening photo. The desktop crop is biased left so the instructor stays in frame. |
| `child-hands-clay.jpg` | First Wall of Inspiration photo, working the clay. |
| `boy-pressing-tile.jpg` | Second Wall of Inspiration photo, setting a tile. |
| `volunteers-and-dog-at-mosaic-wall.jpg` | Third Wall of Inspiration photo, neighbors in front of the completed mosaic. |
| `rocky-top-stage-band-daytime.jpg` | The park, with a band, folding chairs, and the lime shade sails. |

## Copy and calendar calls

The mission headline keeps the home page's exact words, with sentence case and a period. The mission excerpt stops at public art. The wall text front-loads the local mosaic and moves "five years in the making" to the end of the sentence. Those are edits for space and clarity, not new claims. I'd suggest changing "take a peak" to "take a peek" in the live calendar introduction. That line isn't quoted here.

The calendar shows three listings as of Dec 10, 2026. After the final listed day ends in Colorado Springs, the small script switches to the three regular programs. With JavaScript off, the listings remain clearly dated and the live calendar link works. A production rebuild should use a maintained calendar feed or CMS entries instead.

## Run and check

From the repo root, run:

```sh
python3 -m http.server 43861 --bind 127.0.0.1
```

Open the [homepage](http://localhost:43861/sites/concretecouch/concepts/gpt/), [calendar](http://localhost:43861/sites/concretecouch/concepts/gpt/#calendar), [project story](http://localhost:43861/sites/concretecouch/concepts/gpt/#projects), or [park](http://localhost:43861/sites/concretecouch/concepts/gpt/#park). No account is needed. The page makes no outside requests. The action links point to the organization's existing pages and were checked against the local crawl, not visited.

Run the [capture script](screens/shoot.mjs) after installing the repo's pinned dependencies and Playwright Chromium:

```sh
node sites/concretecouch/concepts/gpt/screens/shoot.mjs
```

It starts and closes its own server, checks the page under a nested path, pins the capture date, and writes the four PNGs. The long mobile PNG places the dock at the end of the document so it doesn't cover the calendar heading. The mobile first view shows its actual sticky position. The phone was tested in viewport emulation, not on a physical device.

Verified no horizontal overflow at 1440 px or 390 px, plus spot checks at 320, 540, 768, 831, 1024, and 1920 px. Checked keyboard focus, the skip link, scroll-driven and reduced-motion states, and the calendar fallback. Axe found no WCAG 2.1 A or AA violations at either requested width. Its desktop contrast check could not infer the background under the rotated "community," so I verified that black-on-pink pair manually.
