# Day 10 build task: Concrete Couch

Haydn picked **Set by hand** (`sites/concretecouch/concepts/fable/`, Claude Fable 5.2). He said: "I like the set by hand fable one, but some of the alignment stuff is weird. Can you get it cleaned up, deslopped, and deployed live." You are the builder. Build the real site under `sites/concretecouch/` (next to `docs/`, `concepts/`, and `gallery/`, which stay as they are).

## Read first

- `BUILD_STANDARD.md` (all of it), `docs/LESSONS_LEARNED.md` (especially "Day 8"), `docs/science-led-design.md`, `docs/redirect-check.md`, `templates/`.
- `sites/concretecouch/docs/brief.md` (sections 7 and 8 list what's broken and every form, embed, and outside link), `photos.md`, `crawl/` (one .md per live page), and `url-map.csv` (694 rows).
- The concept: `concepts/fable/` (README, index.html, styles.css, shards.css, tiles.js, `tools/`, `fonts/`, `screens/`). Its README already sketches the inner pages. Follow it unless this task says otherwise.
- Day 9's finished site as a model for structure only, never for looks: `sites/roicehurst/` (Astro + Decap, `scripts/` for redirects, url-map, copy-check, axe, check-overflow, check-links, og, finalize-output, `vercel.json` noindex headers per host, HANDOFF.md). Day 8's `sites/fullcircle/` is the older model.

Load the live site (concretecouch.org) only if the crawl lacks something, one request at a time, and politely.

## 1. The homepage: Set by hand, aligned and deslopped

Keep the core: the charcoal "grout" ground with brand colors as tiles, the org's own Concrete Couch display face set letter by letter as tiles (`tiles.js`), Bricolage Grotesque for body, the pile of shards that becomes the mosaic couch, the fifteen "with us!" invitations docking beside a pinned "with us!", dawn-to-dusk light on the park photo, pressed tiles on scroll, and the section order. Keep it at or under about 450 visible words (header, footer, and preview note included).

**Alignment problems Haydn noticed (my read of `screens/desktop-full.png`, `desktop-first.png`, and `mobile-full.png`). Fix all of them, then look again at 1440, 1280, 1024, 768, and 390 for any others:**

1. **No shared grid.** The header, headline, and section text sit on about a 24 px gutter, the hero photo starts at 16 px, the pink mission patch ends at 1424, and inner sections use a different inset again. Put every section on one container and one set of column lines, so text, photos, and patches start and end on the same verticals.
2. **The hero is collaged, not composed.** The pink patch starts above the headline's cap line, overlaps the photo, and leaves a thin dark sliver between its bottom and the photo's right side. The lime "Serving the Pikes Peak Region since 2003" tile hangs off the photo's bottom left with a dark border. Rebuild the first screen so the headline, the mission patch, and the photo lock together on the grid: the patch top aligns with the headline top (or the photo top), its edges land on column lines, and the stepped "set in" edge is deliberate (a clean whole-tile step), not an accidental gap. Keep the photo big.
3. **Random stair-step edges between sections.** The two-step edges between sections land at arbitrary x positions and heights. Make the steps a system: one step size, landing on the same column lines every time, or drop them where they add noise.
4. **"What's on" breaks badly.** At 1440 the display line wraps to "WHAT'S" / "ON" with "ON" alone. Let it sit on one line (or size it so it does). The date chips are different widths, so the event titles start at different x positions. Give the chip a fixed column so every title starts on one line. On phones, "Las Posadas, 2 to 4 PM" drops below its chip while others sit beside it. Make every row behave the same.
5. **"Let's create together!" is cramped.** At 1440 it stacks one word per line in a narrow right column beside the wall photo. Give it the width it needs (two lines at most on desktop) and align its patch with the photo's top and bottom.
6. **The fifteen ways grid** has a two-up row over a three-up row with uneven photo heights. Make the photo grid line up (equal row heights, edges on the grid) and align the three columns of lines to the same column lines.
7. **Junk section:** the copy column is short and floats high beside the shard image. Align the copy block and the image to a shared top (or center) line and make the gutter between them match the grid.
8. **Park section:** the "Concrete Coyote" tile-sign photo sits in a notch that doesn't land on the grid, and the copy block's left edge differs from the section above. Align both.
9. **Buttons and links:** keep one solid button per block, but their baselines and spacing should be consistent from block to block.

**Slop pass (do this as a separate look after the alignment work):** check every item in BUILD_STANDARD's banned list and LESSONS "What Haydn called slop". In particular: no uppercase tracked eyebrows, no rows of equal text cards, no paired pills in every block, no ledes in quote marks, and no generic rounded cards. The mission patch ends in "humanize our world…" with the site's own ellipsis. A trailing ellipsis reads as cut off, so either end the patch at "to create public art." (the brief allows that clause on its own) or give the full sentence. The page should read as hand-built by this org, not as a template.

Keep the README's phone layout (photo first with nothing over it, then the headline on charcoal, then the pink patch, Donate, Volunteer, and What's on in the dock) and its reduced-motion default (every tile set, the couch whole, nothing pinned). Motion stays CSS only, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, with `animation-timeline` in its own more specific `html ...` rule (LESSONS "Technical"). `tiles.js` can stay as a tiny inline or bundled script.

## 2. The full site

Stack: Astro + Decap CMS (git-based), static, like Days 8 and 9. Pin exact versions, pnpm 10.28.2 (`packageManager`), its own lockfile, Node via `fnm use` (there is a `.node-version` at the repo root; run it from the repo root).

Pages (each reuses the crawl's own words, tightened, never invented; each carries the tile idea in its own way, not a copy of the home page). The concept README's "Inner pages" section is the starting plan:

- **Programs** index (the fifteen "with us!" lines) and one page per program in the crawl, with day and time, one photo, and the RSVP or sign-up link as live. Past dates never show.
- **Projects**: "Pitch us a project" with the free planning meeting and the project planning sheet (form or PDF as live), then past projects with captions from the crawl. **Sam Dunlap Wall of Inspiration** and **Focus on the Creek** get their own pages.
- **Concrete Coyote** (the park): address, hours (dawn to dusk), Rocky Top stage, Shooks Run, booking, map.
- **Volunteer**: a real menu item. Voluntopia and Build the Coyote, community service hours, internships, Couchella volunteering, the waiver.
- **Calendar / What's on**: a CMS collection, past events hide by date, linking to the live Wix event pages for RSVP and tickets.
- **Concrete Couchella**: as the crawl has it, with its forms and Zeffy link as live (credit Captain Spacedog Productions wherever its photos appear, if the crawl says so).
- **Donate**: the two paths explained in a sentence each (Wix form, GIVE! campaign), linking out as live.
- **About** (mission, beliefs, history in sentences), **Contact** (contact form and mailing list as live or linked), privacy or accessibility if the live site has them, and a 404.
- **Drop** the Wix store placeholder products, the template pages (`/general-5`, `/copy-of-volunteer`, `/events`, `/event-sponsors`, `/editing-page`, `/inquiry-services-page`), and the three generic blog posts: 301 or 410 them with reasons in the url map, and list each under "Removed" in HANDOFF.md.
- Decap CMS at `/admin/` for events, programs' dates, home copy, and settings, as Day 9 did it. Record CMS ownership in HANDOFF.md.
- **Forms and embeds:** every item in brief section 8 becomes something specific, listed in HANDOFF.md. Nothing silently dropped. List the brief's section 7 copy errors under "Suggested edits" (don't silently fix quotes) and the structural fixes under "Fixed".
- **Header and phone dock:** only the top actions (Donate solid, plus Volunteer and What's on). Nav: Programs, Projects, The park, What's on, Volunteer, Donate, plus a menu for the rest.

## 3. URLs, SEO, noindex

- Fill every row of `docs/url-map.csv` with `kept`, `301` to a specific page, or `410` with a reason. Never blanket to `/`. Implement in config, one hop, no chains, no trailing-slash bounces. Add `scripts/check-redirects.mjs` and record the run against the deployed site in `docs/redirect-check.md`.
- Titles, descriptions, canonical, sitemap, robots, Organization JSON-LD matching visible content, a custom OG image per Day 9's `scripts/og.mjs` approach (their photo and brand, not a screenshot).
- **Noindex everywhere:** robots meta `noindex, nofollow` on every page and `X-Robots-Tag: noindex, nofollow` on `*.vercel.app` and `concretecouch.elf.rolln.ai` (and a catch-all), as in `sites/roicehurst/vercel.json`. Security headers and a CSP as Day 9 has them.
- The "About this preview" DemoNote in the footer: code at `https://github.com/rolln-ai/elf/tree/main/sites/concretecouch`, an offer to help at haydn@rolln.ai in the first person, and a link to https://elf.rolln.ai/. No analytics of any kind.
- Mobile Lighthouse performance 90+ on the deployed home page; images resized to WebP/AVIF from `docs/photos/`.

## 4. Deploy

Vercel project `elf-concretecouch` (team `rolln`, Git-disconnected, projectId `prj_EyXHbQqjgE5tq2kjspt0diEDFBPG`, orgId `team_vkagLDwxSJVlequw5q9LnFbB`). It currently serves the concept gallery from `sites/concretecouch/gallery/`; the site replaces it. Link by writing `sites/concretecouch/.vercel/project.json` by hand with those ids (do not run `vercel link`, which can connect Git). From `sites/concretecouch/`: `vercel pull --yes --environment production --scope rolln` (delete any `.env*` it writes; gitignore `.vercel` and `.env*`), `vercel build --prod --scope rolln`, `vercel deploy --prebuilt --prod --scope rolln`. Never deploy from the repo root and never touch the hub project `elf-day-hub`. Production URL: https://elf-concretecouch.vercel.app/. `concretecouch.elf.rolln.ai` is attached; the orchestrator handles its DNS.

The gallery stays in the repo under `gallery/`; it's fine that the site replaces it in production, as on Day 9.

Check after deploy: 200 without SSO on the home page and every page, `X-Robots-Tag` present, robots meta present, no console errors, no horizontal scroll at 390 px, axe clean, copy check (no em dashes, no spaced en dashes, Oxford commas).

## 5. Docs and reviews

- Write `sites/concretecouch/HANDOFF.md` (from `templates/HANDOFF.md`) and `README.md`, and a `docs/design-review.md` skeleton with your **Brand rationale** (type, color, layout, motion, tied to this org) and the science-led check. Separate design-review and security-review threads will then review your deployed site and write into `docs/design-review.md` and `docs/security-review.md`. You will get a follow-up message to fix their findings.
- Screenshots of the home page at 1440 and 390 (first screen and full page, reduced motion and with motion mid-scroll) under `sites/concretecouch/docs/evidence/`. Look at them yourself before you report, specifically for the alignment items above.

## House rules

- Never invent copy, stats, quotes, names, or prices. Rearrange and tighten their own words. Name a person only where the source names that person in that photo.
- Always use Oxford commas. Never use em dashes, or spaced en dashes in their place, in anything you write (page text, alt text, meta, docs, commits).
- No outreach of any kind. Do not contact the org, touch its domain, send email, or post anything. Do not merge or open PRs into main. Do not change the hub (`src/`, root `vercel.json`, root `package.json`).
- Commit in logical steps on your branch and push it. Do not print secrets.

## When done

Reply with: the deployed URL and every page's URL, the commit SHA, each alignment fix (one line each), what the slop pass changed, the home page word count, the redirect-check result (counts of kept, 301, and 410, and any failures), Lighthouse mobile scores, axe results, and anything you could not do.
