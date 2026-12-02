# Westside CARES art direction 2: Neighbors, on the wall

- Written Wednesday, Dec 2, 2026 (America/Denver), on Claude Fable 5.2. No Grok or Codex touched this.
- It replaces the visual layer of the first direction, [art-direction.md](art-direction.md) ("Glad you're here"), which shipped as draft PR #11. The content, CMS, URL map and redirects carry over unchanged.
- Branch `t3/rebuild-westside-cares-preview`. Preview: https://elf-westsidecares-v2.vercel.app/

## 1. Why a second direction

Haydn reviewed the first preview the morning it went up. His notes:

- It reads too much like yesterday's WeeCycle page, the background most of all. WeeCycle sits on warm paper `#FFF8F0`. The first Westside CARES build sat on stucco `#F6F1E6`. Side by side those are the same page color.
- Keep the accent and call-out colors. He likes the green and the crimson.
- Each day in the series should look drastically different from the day before, in its background treatment and its overall feel.
- Two references he loves: [tcosta.com](https://tcosta.com/) and the components at [ui.modimihir.com](https://ui.modimihir.com/).

The first direction also repeated WeeCycle's skeleton without meaning to: a dark headline at left, two path cards, people photos, all on cream. This one starts from a different room.

## 2. The idea

In January 2026 Westside CARES hung a portrait show at Auric Gallery in Colorado Springs. Their poster calls it "NEIGHBORS. A new understanding, stories of dignity & grace", "showcasing portraits that celebrate the resilience and stories of community members". The poster is dark, with one lit face and light serif type. The file is in their media library at `2025/12/Neighbors-AuricGalleryShow-Jan.2-15.2025.jpg`.

So the site is that room. The page is a dark gallery wall. Their Neighbor Photo Shoot portraits hang on it and are the light in it. The practical facts sit on a bright wall label. The logo's two colors stay exactly as they were and do the two jobs they did before: green means help is here, crimson means give.

Three parts:

1. The wall. A near-black ground with a faint warm wash from above and plaster grain. Portraits hang across the full width at stepped heights.
2. The label. One meadow-green card per page carries the open status, the address and the phone. It is the brightest thing on the page, so a neighbor finds it first.
3. The two rooms. One green room (today's hours and pantries) and one crimson room (giving). Everything else is wall, type and photographs.

## 3. What I took from the references, and what I left

| Reference | Taken | Left |
| --- | --- | --- |
| tcosta.com | A black page that trusts type. Running sentences set in a dim tone with the words that matter lit in white. One hairline. Nothing decorative. | His pure black, his grotesque, his single narrow column, the drawn signature and the hidden games. A nonprofit needs its doors and its people on the first screen. |
| Frost UI (ui.modimihir.com) | "Components that carry their own motion." One highlight that slides between items instead of every item lighting up. A sheet you drag back down. A switch whose knob stretches as you press it. | Glass. Frost's dock and pill are frosted panels. Here every moving piece is solid. The AI-slop rules ban glass as a default, and a frosted panel over a face is a bad idea anyway. |

The earlier Firecrawl scan of 26 sites in [design-references/](design-references/README.md) still stands. These two were added by hand on Dec 2 from Haydn's note.

## 4. Brand rationale and the swap test

| Choice | Why it belongs to Westside CARES | Swap test |
| --- | --- | --- |
| A dark gallery wall as the page | Their own Neighbors show at Auric Gallery, and its poster. The portraits were made to be looked at on a wall. | Passes. Take away the portraits and the show, and a dark page has no reason here. |
| Portraits as the light | 21 portraits from Neighbor Photo Shoot Day, all shot against the same cedar fence in even daylight. On a dark ground the cedar glows and the faces come forward. | Passes. Nobody else has these photographs. |
| The lights come up | The only entrance animation. Prints and the headline start dim and come up to full, left to right, the way a gallery's track lights are switched on before the doors open. Dim, never hidden, so first paint is not held. | Passes here. On another site it would be a fade. The Lights switch below is what makes it this site's motion and not a generic one. |
| The Lights switch | A dark page is hard to read on a phone in the sun, and many neighbors read this site outdoors. The switch turns the wall white and remembers the choice. | Passes. It is the same idea as the wall, and it solves this audience's problem. |
| "We are glad you're here." in one line across the wall | Their own refrain. It ends the opening paragraph of both Get Help and Give Help. | Passes. Their sentence, said by the people under it. |
| Lit words in a dim sentence | "Providing **care and compassion** to our neighbors in need." Their mission line with their two nouns lit. Editors mark the words with `**` in the CMS. | Borrowed from tcosta.com on purpose. It stays because the lit words are theirs. |
| The meadow placard | `#E0E3AD` is the pale green on their live site. A wall label is the one bright thing beside a print. Theirs holds the answer to "are you open". | Passes. |
| The green room with the logo's ridgeline | Kept from the first direction. The top edge is the mountain traced from their icon file. On black it reads as the mountain at first light, and they open in the morning. | Passes. Remove the logo and it has no reason to exist. |
| The week, by day | Six pantries rotate through the week. "Which one is today" is the real question, and the old site hid it in an accordion. Five tabs, hours and pantries for the day you pick. | Passes. The data is theirs. |
| Newsreader and Public Sans | Kept. Their poster and quote tiles use a light serif for the human voice. Public Sans is the typeface of U.S. public services, for an organization that walks neighbors through SNAP and Medicaid paperwork. | Same verdict as before. What changed is the scale and weight: 400, not 500, and one line 124 px tall. |

Style board: the grainy gradient (entry 01) is used twice now, for the green room and the crimson room, with their own greens and their own crimson. The proposed entry 02, "the name on the building", stays on the Visit page.

## 5. Color

The logo colors are unchanged. Only the ground moved.

| Token | Hex | Job |
| --- | --- | --- |
| `--wall` | `#0B0F0D` | Page ground. A green-black, so it sits with the logo |
| `--wall-2` | `#121815` | Raised cards: the week, the Menu sheet, the dock |
| `--text` | `#F3F5F2` | Type |
| `--text-2` | `#A7B1AB` | The dim tone for running sentences and captions |
| `--green` | `#0B6B52` | Get Help fills |
| `--emerald`, `--sage`, `--meadow` | `#098666`, `#93AB6E`, `#E0E3AD` | The green room, the placard |
| `--crimson` | `#8F0024` | Give Help fills, the crimson room |
| `--help-text` | `#A9C285` | Green that reads as text on the wall ("Today") |
| `--open-dot` | `#2FBF8F` | The lamp beside "Open" |

Contrast, computed:

| Pair | Ratio |
| --- | --- |
| Text on wall | 17.6:1 |
| Dim text on wall | 8.7:1 |
| White on green button | 6.5:1 |
| White on crimson button | 9.6:1 |
| "Today" green on wall | 9.9:1 |
| Ink on the meadow placard | 12.1:1 |
| Secondary ink on the placard | 6.5:1 |
| White on the green room, darkest to emerald | 9.4:1 to 4.6:1 |
| Lights on: text on white wall | 14.8:1 |
| Lights on: dim text | 6.8:1 |

Two honest weak spots. The crimson fill against the wall is 2.0:1 and the green fill is 3.0:1. Both buttons carry white labels at 9.6:1 and 6.5:1 and a hairline of light on their top edge, so the label never depends on the fill's edge. Crimson is never used as text on the dark wall. The address on the Visit page was crimson type in the first direction. It is white now.

Rules:

- Green and crimson fills sit side by side in one place only, the two doors (first screen, the dock, the Menu sheet). They never stripe and never share a panel.
- One bright card per page. If the placard is there, nothing else is meadow.
- Status is never color alone. The lamp is lit or hollow, and the words always say "Open" or "Closed".
- Hover on a dark wall goes one step lighter, not darker.

## 6. Layout

- The first screen: the statement in one line (two on a phone), the lit mission line and the live status at left, the two doors at right, then six portraits edge to edge at stepped heights. At 1440 by 900 all six fit above the fold. At 390 by 844 the first portrait starts at 477 px.
- The header: logo, five links in one hairline rail with a highlight that slides between them, the open lamp, the Lights switch, "Make a gift". Under 1180 px the links move to a Menu sheet.
- The dock: once the header scrolls away, a small solid pill at the bottom holds the status and the two doors. On phones it holds the doors and Menu.
- Interior pages: the same wall, serif titles, rows on hairlines with the sliding highlight, and the placard in the right column.
- The footer lists every page under their own headings ("Need Help?", "Keep in Touch!"). "Menu" jumps there if the script has not loaded.

## 7. Motion

Every piece is tied to something this organization has. All of it stops under `prefers-reduced-motion`.

| Motion | What it is | Why here |
| --- | --- | --- |
| The lights come up | Prints and headline words go from dim to full on load, 90 to 110 ms apart | The gallery |
| The spotlight | On a wide screen, the print under the pointer stays lit and lifts 8 px while the others fall back | Looking at one neighbor at a time |
| The glide | One highlight slides between nav links, service rows and giving rows | Frost UI's idea, on their lists |
| The week | The meadow highlight slides to the chosen day and the panel crossfades in place. The card never changes height | Pantries by day |
| The lamp | A slow pulse on the green dot while they are open, and only then | The open sign |
| The Menu sheet | Rises from the bottom edge. Drag the grip down 110 px or flick it to put it away | Frost UI's drawer |
| The Lights knob | Stretches as you press, then slides | Frost UI's switch |
| The clock line | A dot marks how far through today's open hours it is. It steps once a minute | 9:30 to 12:30 |

Nothing scrolls or advances on its own. The old site's carousel did, every ten seconds.

## 8. Science-led notes

- Lead with people: six identifiable neighbors with real smiles on the first screen, more than the first direction's five, and larger on phones.
- Statement headline: their own sentence, a statement, not a question.
- Rounded buttons and photo frames: 14 px buttons, 10 px prints.
- Words match the picture: the caption under the portraits is "Our neighbors". The photographer credit and the link to Neighbor Photo Shoot Day are still unconfirmed, so they are still left out.
- No number, story or quote was invented. The $1 million in-kind line is theirs.

## 9. What has not been done

This direction has not been through its own design review or security review. [design-review.md](design-review.md) and [security-review.md](security-review.md) record the first direction. Before this ships it needs:

- A design red team on the dark wall, the Lights switch and the phone first screen.
- A security pass on the one changed header: the CSP `script-src` hash, which changed because the inline script now also reads the Lights choice from `localStorage`.
- Fresh after captures, compare image and Lighthouse numbers from the final host.
