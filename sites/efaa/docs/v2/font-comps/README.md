# EFAA display face: comps and pick

Dec 3, 2026, after Haydn's note on v2: "the header font still seems weirdly narrow." The display face was League Gothic, a condensed gothic. Body and interface text stay in Libre Franklin.

Sheet: [contact-sheet.png](contact-sheet.png). Rows are the home hero at 1440, "Our impact in 2025" at 1440, then both at 390. Columns are the four faces.

| | League Gothic (v2) | Source Serif 4 | Fraunces | Archivo |
| --- | --- | --- | --- | --- |
| Hero 1440 | [png](0-league-gothic-hero-1440.png) | [png](1-source-serif-4-hero-1440.png) | [png](2-fraunces-hero-1440.png) | [png](3-archivo-hero-1440.png) |
| Impact 1440 | [png](0-league-gothic-impact-1440.png) | [png](1-source-serif-4-impact-1440.png) | [png](2-fraunces-impact-1440.png) | [png](3-archivo-impact-1440.png) |
| Hero 390 | [png](0-league-gothic-hero-390.png) | [png](1-source-serif-4-hero-390.png) | [png](2-fraunces-hero-390.png) | [png](3-archivo-hero-390.png) |
| Impact 390 | [png](0-league-gothic-impact-390.png) | [png](1-source-serif-4-impact-390.png) | [png](2-fraunces-impact-390.png) | [png](3-archivo-impact-390.png) |
| Cut | Regular | Semibold 600, optical size by font size | Semibold 600, SOFT 0, WONK 0 | Bold 700, width 100 |
| Licence | OFL | OFL | OFL | OFL |

The comps are the real build with only the type tokens swapped (`scripts/font-comps.mjs`, [options.json](options.json)). The three candidates are set at 80px (76px for Archivo) at 1440; the shipped quote is 88px.

## Pick: Source Serif 4

1. **It matches the logo.** The "efaa" inside the gold seal is a serif italic. A serif headline continues the seal. League Gothic and Archivo have nothing in common with it.
2. **A quote reads as a person speaking.** "Now, I can sleep at night." in a bold sans reads as a campaign line. In a serif it reads as Telma's words, which is what it is.
3. **It looks like an institution that has been here since 1918.** Even stroke contrast, plain numerals, no quirks. The proof numbers (7,921, 95, 589, 89%) look like figures from an annual report.
4. **It pairs with Libre Franklin.** A transitional serif over an American gothic is the standard newspaper pairing, and the two were already the plan in v1's "Front page" direction. The serif carries the headings; Franklin carries the buttons, labels, nav and body.
5. **Spanish is covered.** á é í ó ú ñ ü ¿ ¡ are in the subset and drawn by the same designer, not composed by the browser. Checked on /es/ ("Cambiando vidas una familia a la vez").
6. **One 32 KB file.** Weight 600 only, optical size 20 to 60 kept as an axis so 22px card titles get the sturdier text cut and the 88px quote gets the finer display cut.

## Why not the others

- **Fraunces.** The warmest of the three and the quote looks good in it. But its ball terminals and high contrast read as a food or lifestyle brand at heading sizes, and the Elf Day hub already uses Fraunces, so EFAA would look like a page of the hub.
- **Archivo.** Sturdy and clear, and the widest. It is too close to Libre Franklin to do a different job, and the hero reads as a startup landing page.
- **Newsreader, Literata, Hanken Grotesk, Bricolage** were not considered: Westside CARES, SafeHouse and WeeCycle use them.

## What changed in the build

- `public/fonts/source-serif-4-display.woff2` (32 KB, OFL text beside it) replaces `league-gothic.woff2`. Cut from the upstream variable font with fonttools: weight pinned to 600, optical size 20 to 60, Latin and Latin-1 plus typographic marks. To cut it again (source: `ofl/sourceserif4/SourceSerif4[opsz,wght].ttf` in github.com/google/fonts):

  ```sh
  uvx --from fonttools --with brotli fonttools varLib.instancer SourceSerif4.ttf wght=600 opsz=20:60 -o ss4-600.ttf
  uvx --from fonttools --with brotli pyftsubset ss4-600.ttf --flavor=woff2 --output-file=source-serif-4-display.woff2 \
    --layout-features='kern,liga,lnum,tnum,pnum,locl' \
    --unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+0152,U+0153,U+2013,U+2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2039,U+203A,U+20AC,U+2122,U+2192,U+2212"
  ```
- `src/styles/tokens.css`: the face, a Georgia fallback matched to it (92%, so the swap moves nothing), a new `--w-display` weight token, and a type scale for a normal-width face. A condensed face needs to be set much larger to carry the same weight, so the sizes came down: quote 116 to 88px, h1 84 to 60, h2 64 to 44, h3 38 to 26, proof numbers 88 to 64. Leading opened from 1.0 to 1.04 (quote), 1.1 (h1, h2) and 1.2 (h3).
- `src/styles/global.css`: every display rule takes its weight and leading from tokens. The display face is on the hero quote, all h1 to h3, door titles, card titles, proof numbers, gift amounts, pull quotes, the donate band headline and the phone menu links. Buttons, labels, nav, the name beside the roundel and body text stay Libre Franklin.
- **The quote now sizes itself to its column** (`14.4cqi`, capped at 88px), so it is always the two hand-set lines. Before this, v2 broke it into three lines in a narrow range just above 1100px wide (seen at 1120 on the live demo), a width the review never shot. `scripts/quote-sweep.mjs` checks every 10px from 320 to 1920, with the web font and with the fallback.
