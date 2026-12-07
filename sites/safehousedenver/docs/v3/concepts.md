# v3 concepts

Three sketches, each a real HTML page in [concepts/](concepts/) rendered at 1440×900 and 390×844 with `node scripts/shoot-v3.mjs`. Each shows the home first screen and one help path ("I need a safe place to stay"). All text is SafeHouse Denver's own wording except the question, the five choice labels and "What happens next", which are new strings for SafeHouse to approve.

All three share the structure the owner suggested: the home page asks one question and offers five plain choices, and each choice opens a short page with the call, what happens next and one next step.

## A. "The light is on"

| | Home | Help path |
| --- | --- | --- |
| 390×844 | [concept-a-390.png](concepts/concept-a-390.png) | [concept-a-path-390.png](concepts/concept-a-path-390.png) |
| 1440×900 | [concept-a-1440.png](concepts/concept-a-1440.png) | [concept-a-path-1440.png](concepts/concept-a-path-1440.png) |

- **Idea.** A dim, quiet app. The ground is deep plum on every help screen, in day and night mode alike, so the phone doesn't light up a room and is harder to read over a shoulder. The house from SafeHouse Denver's logo (a triangle roof floating over a square body) is the container: the five choices are the rooms of the house. The one bright thing on the screen is the amber Call button, a lit window.
- **Palette.** Plum ground `#1B0F21`, house body `#2A1733`, their purple `#8A4A95` for the roof, lilac `#DDBFE4` for links and labels, amber `#FFC759` for calling and nothing else.
- **Type.** Lexend (SIL OFL), one family. It was designed to make reading easier under strain: wide, open letters and generous spacing. Headings at weight 700 with tight tracking, body at 400.
- **Graphic idea.** The roof and body from the logo, as flat geometry, on every help screen. No photographs of people anywhere on the help side.
- **Quick exit.** A light pill, top right, the only light object in the top area. **Crisis line.** Amber bar fixed to the bottom on phones; on desktop the number and Call sit in the right column. **Safety strip.** One quiet line under the preview note. **DemoNote.** A darker one-line strip at the very top.

## B. "Storeys"

| | Home | Help path |
| --- | --- | --- |
| 390×844 | [concept-b-390.png](concepts/concept-b-390.png) | [concept-b-path-390.png](concepts/concept-b-path-390.png) |
| 1440×900 | [concept-b-1440.png](concepts/concept-b-1440.png) | [concept-b-path-1440.png](concepts/concept-b-path-1440.png) |

- **Idea.** A poster. The house is a stack of flat colour floors under one roof, each floor a choice, running from near-black plum at the top to yellow at the bottom.
- **Palette.** Lilac ground `#F3E9F5`, plum `#23102A`, `#6B2C76`, their purple `#8A4A95`, `#C9A3D1`, yellow `#F6D36B`.
- **Type.** Archivo (SIL OFL) at its widest and heaviest, in capitals.
- **Graphic idea.** Colour floors and a large roof; numbered steps in heavy numerals.
- **Quick exit.** A plum block top right. **Crisis line.** A purple bar at the bottom. **Safety strip** and **DemoNote** as flat strips.

## C. "Finish the sentence"

| | Home | Help path |
| --- | --- | --- |
| 390×844 | [concept-c-390.png](concepts/concept-c-390.png) | [concept-c-path-390.png](concepts/concept-c-path-390.png) |
| 1440×900 | [concept-c-1440.png](concepts/concept-c-1440.png) | [concept-c-path-1440.png](concepts/concept-c-path-1440.png) |

- **Idea.** The page is one sentence. "Right now, I" is followed by five endings set as large serif lines; choosing one completes the sentence as the next page's heading.
- **Palette.** White, ink `#1F1424`, their purple for the sentence opening and the endings.
- **Type.** Instrument Serif for the sentence, Instrument Sans for everything else (both SIL OFL).
- **Graphic idea.** Typography only, with hairlines and small numerals.
- **Quick exit.** An ink pill. **Crisis line.** A purple pill bar. **Safety strip** and **DemoNote** as hairline rows.

## How they compare

| | A. The light is on | B. Storeys | C. Finish the sentence |
| --- | --- | --- | --- |
| Calm for a frightened reader | Yes: dim, low contrast between areas, one bright action | No: capitals and five loud colours | Yes |
| Unlike Day 1, Day 2, v1 | Yes: none of them is dark or uses the house | Yes | No: a serif on a pale ground, as all three are |
| Unlike v2 and their live site | Yes | Partly: flat purple bands again | Yes |
| The call stands out | Strongly: amber is used for nothing else | Weakly: yellow is also the "give" floor | Moderately: purple is also the heading colour |
| Uses their identity | Purple family, house mark | Purple family, house mark | Purple only |
| Risk | Long reading on a dark ground | Reads as shouting; "in danger" on black looks like an alarm | Reads as a magazine |

The choice and reasons are in [art-direction-v3.md](art-direction-v3.md).
