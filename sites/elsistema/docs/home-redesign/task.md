# Day 17 home page redesign, below the first screen

This brief is for two designers working at the same time and apart: Fable (`fable`) and GPT (`gpt`). Each makes its own version. It is self-contained. Work alone, with no subagents and no questions. Make sensible calls and write them down.

## Why

The El Sistema Colorado rebuild is live and noindexed at https://elsistema.elf.rolln.ai/. Haydn likes its first screen: GPT's young violinist cutout on black, with the shirt's burst behind her only. On Dec 17, 2026, he said that below it "it feels like it got very AI sloppy," and asked to work it through with Fable and GPT "to get it to be beautiful."

The page as it is now: `before/desktop-1.webp` to `before/desktop-3.webp` in this folder, at 1440 wide.

## What reads as slop now

These are the orchestrator's notes. Confirm or overrule them with your own eyes.

- **One template, ten times.** Every section is a full-width band of a new color with a big heading on the left and a ruled list or a plain rectangle photo on the right. The grounds jump from white, black, and black to white, black, teal, a photo, black, crimson, gold, and black, with nothing carrying from one to the next.
- **The same hairline list four times:** the after-school facts, the ensembles, the events, and the giving circles.
- **A lonely heading.** "The Afterschool Music Program" sits alone over empty white, and its facts list repeats the first screen's words.
- **The stage is crammed.** The paragraph, two links, and the instrument sentence are stacked in the top left, with the instruments below.
- **The burst is now everywhere.** It appears behind the violinist, around the 300, and as the ring around the paper-violin photo. Three times is a pattern used up.
- **Photos dropped into slots.** The ensembles, concert, giving, and volunteer photos are plain rectangles filling the right column, with no point of view.
- **Type contrast without rhythm.** Huge headings over small body text, with the same spacing everywhere.
- **The concert photo** runs full width and then hands off to an events list that has nothing to do with it.

## What to make

Redesign the home page from the end of the first screen to the footer, so it is beautiful, specific to ESC, and nothing like a generator's page. It should feel like it was designed by the same hand as the first screen: the shirt's black, ESC's own photos of kids with instruments, the logo's colors, and Poppins. Then let it breathe.

Some directions worth testing, not a recipe:

- Fewer, longer sections with a rhythm of their own, instead of a new band per heading.
- Photos used with intent: large, cropped with a point of view, paired, or cut out where ESC's own cutouts allow.
- One structure for lists of things, used once or twice, not everywhere.
- Color used for meaning (giving, joining), not one band per section.
- Motion, the stage, and the 300 placed where they carry the story.

Read Haydn's past feedback before you start: `docs/LESSONS_LEARNED.md` at the repo root (Days 8 and 11 to 16), "No AI-slop design" in `BUILD_STANDARD.md` with its banned list, and `docs/science-led-design.md`. Look at GPT's concept (`sites/elsistema/concepts/gpt/`) and Fable's (`concepts/fable/`), with their screenshots. GPT's page below its first screen is a useful reference for photo use, but don't copy either one.

## Fixed

- **The first screen** (`.hero` in `src/views/Home.astro` and its CSS) stays exactly as it is, as do the header, the phone dock, and the footer's content. You may restyle the footer only so it fits your page.
- **Only ESC's words.** Every heading, line, label, and button comes from `src/content/` (the crawl-checked text), or from `docs/crawl/` with the build's checks passing. No new copy. You may drop lines and sections from the home page. Every section's content must still be reachable from the site (it already is, on inner pages).
- **The home page stays at about 450 visible words or fewer.** `node scripts/words.mjs /` reports it.
- **The two motions Haydn kept:**
  - Opus's instrument stage: four instruments at true size, standing up as the stage scrolls in.
  - Fable's 300 strokes lighting around "We currently serve over 300 students from all across Denver every week."

  Keep both on the home page, but restage them however you like. Add no other motion: CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, and `check-motion` must pass.
- **The burst** may appear once more on the home page beyond the first screen, at most. That includes the 300's strokes. Drop the Early Childhood ring from the home page, or replace it with something better.
- **Content the page must still carry:**
  - both after-school interest forms, in English and in Spanish
  - Early Childhood family registration and the preschool link
  - the coming events, with dates
  - Donate and the monthly giving circles
  - Volunteer
- **Brand and accessibility:**
  - Poppins only (400, 600, 800), the role palette in `src/styles/tokens.css`, and `scripts/contrast.mjs`.
  - Text at least 18 px on phones, tap targets at least 48 px, and faces kept clear of text and art.
  - On phones, the photo comes first and the copy follows on a solid ground.
  - The banned list in `BUILD_STANDARD.md`, and Oxford commas with no em dashes in everything you write.
- **Inner pages** are out of scope, but they share `global.css` and the components. They must look exactly as they do now: put new home rules under `.home` or in a home-only file. Run the browser checks on every page, not just the home page.

## Work

1. In a fresh checkout, create branch `t3/day-17-elsistema-home-{KEY}` from `origin/t3/day-17-elsistema`, at commit `96eb3fd0` or later. Use Node 24 via fnm (`eval "$(fnm env)" && fnm use`) and pnpm 10.28.2. Run `pnpm install --frozen-lockfile` in `sites/elsistema/`.
2. Before you code, write `docs/home-redesign/{KEY}/direction.md`, about 300 words: what you see as the problem, your idea for the page, its section order, how photos, color, and type work, and where the stage and the 300 go.
3. Build it. `pnpm build` must pass. Serve the build with `node scripts/serve.mjs <port>`. On every page (`node scripts/paths.mjs`), run these checks: axe, edges, headings, overflow, focus, call, right, type, overlap, and motion. Run all checks in the foreground with timeouts.
4. Look at your page at 1440, 1280, 1024, 768, and 390, and fix what you see. Do at least two passes of looking and fixing.
5. Save full-page screenshots at 1440 and 390 (scroll through first so lazy images load, with reduced motion so everything is finished) to `docs/home-redesign/{KEY}/desktop.webp` and `phone.webp`, WebP under about 1.5 MB each, plus the first scroll below the hero at 1440 as `desktop-below-hero.webp`.
6. Deploy a **preview, not production**, from `sites/elsistema/`. Run `vercel link --yes --project elf-elsistema --scope rolln` if `.vercel/` is missing, then `vercel pull --yes --environment preview --scope rolln`, `vercel build`, and `vercel deploy --prebuilt --scope rolln`. **Never use `--prod` or `pnpm release`.** Production stays as it is until the orchestrator picks.
7. Commit as you go, and push your branch.

## House rules

- No outreach, no form submissions, no PRs, no merging, and no hub changes.
- Don't touch DNS, production, or elsistemacolorado.org.
- No git history rewrites.

## Finish

End with:

- the branch and last commit SHA
- the preview deployment URL
- the screenshot paths
- the visible word count
- the check results
- three sentences on what makes your version beautiful and specific to ESC
- anything you weren't sure about
