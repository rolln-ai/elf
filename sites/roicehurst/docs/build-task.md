# Day 9 build task: Roice-Hurst Humane Society

Haydn picked **The Ampersand** (`sites/roicehurst/concepts/opus/`) and asked for "a quick AI slop pass to ampersand" that pulls in "some of the fun Fable ideas" (`sites/roicehurst/concepts/fable/`), then a full build that goes live. You are the builder. Build the real site under `sites/roicehurst/` (next to `docs/`, `concepts/`, and `gallery/`, which stay as they are).

## Read first

- `BUILD_STANDARD.md` (all of it), `docs/LESSONS_LEARNED.md` (especially "Day 8"), `docs/science-led-design.md`, `docs/redirect-check.md`, `templates/`.
- `sites/roicehurst/docs/brief.md`, `photos.md`, `crawl/` (one .md per live page, plus `_index.json`, `_images.json`, `_links.txt`), and `url-map.csv`.
- Both concept folders: `concepts/opus/` (README, index.html, styles.css) and `concepts/fable/` (README, index.html, styles.css, `tools/make-assets.mjs`, `fonts/`).
- Day 8's finished site as a model for structure only, never for looks: `sites/fullcircle/` (Astro 7 + Decap, `scripts/` for redirects, copy-check, axe, og, check-redirects, finalize-output, `vercel.json` noindex headers per host, HANDOFF.md).

**Do not load the live site.** rhhumanesociety.org went down at about 4:20 AM, probably from our crawl, and is still down. Everything you need is in `docs/crawl/` and `docs/photos/`. If you need a page the crawl lacks, use the Wayback Machine (`https://web.archive.org/web/2026id_/<url>`), one request at a time.

## 1. The homepage: the Ampersand, after a slop pass, with Fable's best ideas

Keep the Ampersand's core: every big photo is a person and a pet split at a red seam that closes as you scroll; the red "&" clasp; the two halves of "Not only find loving homes for pets, / but keep them there." traveling toward each other; the program list hung on a red leash; the big "Name & Pet" team roll; the Give section on red. Keep Montserrat (brand display face) and the brand palette.

Slop to fix (my read of the concept's full-page screenshot):

1. **Stock split hero.** Navy text block left, rounded photo card right is the generic SaaS hero. Use Fable's instead: the headline big in white on navy, then the pair photo **full-bleed** below it (Killian Odom & Cypher; Killian wears the Roice-Hurst hoodie with the face mark), splitting and closing on the first scroll, with Fable's name pill riding the seam (person's name on one half, pet's on the other, meeting into one pill). Keep the headline in the org's words and add the line that says what they are ("A nonprofit animal shelter and adoption center based in Grand Junction, Colorado", as Fable used it, if it is verbatim in the crawl). On phones, photo first, copy below on solid navy, no text on faces.
2. **Zigzag of rounded photo cards.** Every section is "rounded photo card on one side, text on the other," alternating, on a different flat band. That reads as a template. Break the rhythm with Fable's spine: one center line down the page where the seams and clasps stack, photos larger and bleeding off an edge, and Fable's off-level asides (text high on one side, a smaller aside low on the other). Not every photo needs a rounded card frame; vary it.
3. **The same button pair in every block.** Every section ends in the same navy pill plus two underlined links. Keep one solid button per block, but vary what sits beside it and where.
4. **Give on red** can use Leigh Ashman & Rune (Resource Advancement Officer, which is the fundraising job) as Fable did, or keep the kitten. Your call; say why.

Fable ideas to pull in:

- **The italic join.** Fable sets "&" and "and" in Playfair Display Black Italic from a tiny subset (`concepts/fable/fonts/`). Use it for the clasp ampersand, the "&" in the team roll, and the "and" in the headline. Nothing else uses it.
- **Name tags that meet.** The name pill on each seam is two halves that ride with their photo halves and join into one pill.
- **The face mark joins** in the footer: the cat half and the dog half of the logo slide together.
- **Visit across the center line:** the 1963 chicken coop history and today's hours slide toward the center line from either side, below a full-bleed photo of the front entrance (replaces the Ampersand's panel over the photo).
- **A happy tail aside** in Adopt (Pancake and his adopter, as Fable used it).
- **"Get warm fuzzies."** for Volunteer if it is in the crawl, as Fable found.

Keep the home page at or under about 450 visible words (header, footer, and preview note included), with the purpose clear in five seconds. Motion is CSS only, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, with `animation-timeline` in its own more specific rule (Lightning CSS folds it otherwise; see LESSONS "Technical"). The reduced-motion page is whole photos and is the designed default.

## 2. The full site

Stack: Astro + Decap CMS (git-based), static, like Day 8. Pin exact versions, pnpm 10.28.2 (`packageManager`), its own lockfile, Node via `fnm use` (there is a `.node-version` at the repo root).

Pages (each reuses the crawl's own words, tightened, never invented; each carries the pairing idea in its own way, not a copy of the home page):

- **Adopt** (Shelterluv embed or link exactly as the live site does it, fees and what's included, visiting tips, Pets for Patriots, Happy Tails).
- **Get help** hub plus one page per program: Pet Pantry, Crisis Boarding, Low-Cost Vaccine Clinic, Spay/Neuter Assistance, Pet Behavior Counseling, Rehoming, and Lost and found (stray dogs go to Mesa County Animal Services). Homeward Hounds shows as paused, as the org says. Keep each program's form or outside link as it is live.
- **Volunteer and foster** (Better Impact links, junior volunteers, Hiking Program, Pack Walks).
- **Donate** (Neon CRM form or link as live, Jake's Fund, wish list, calendar, mail-in), **Events** (CMS collection; past events hide by date), **News/blog** (posts from the crawl), **About** (history, mission, vision, impact numbers in sentences), **Staff** (a wall of pairs), **Campus**, **Contact/Visit**, **Sábados en Español** if the crawl has it, privacy/accessibility if the live site has them, and a 404.
- Decap CMS at `/admin/` for events, news, home copy, and settings, as Day 8 did it. Record CMS ownership in HANDOFF.md.
- **Forms and embeds:** follow the brief's inventory. Every form, embed, and outside link becomes something specific, listed in HANDOFF.md. Nothing silently dropped. Fix the broken items the brief lists (the Pet Behavior 404, conflicting hours, the wooftrax label, empty alts) and list each under "Suggested edits" or "Fixed" in HANDOFF.md.
- **Header and phone dock:** only the top one or two actions (Donate solid, Adopt). Nav: Adopt, Get help, Volunteer, Donate, Visit, plus a menu for the rest.

## 3. URLs, SEO, noindex

- Fill every row of `docs/url-map.csv` with `kept`, `301` to a specific page, or `410` with a reason. The 533 `/tag/` and 13 `/category/` rows and 155 `/event/` rows need sensible, specific targets (a tag that matches a page goes there, past one-off events can 410 or go to the events page only if that page lists that event's series; never blanket to `/`). Implement in config, one hop, no chains, no trailing-slash bounces. Add a `scripts/check-redirects.mjs` and record the run against the deployed site in `docs/redirect-check.md`.
- Titles, descriptions, canonical, sitemap, robots, Organization JSON-LD matching visible content, a custom OG image per Day 8's `scripts/og.mjs` approach (built from their photo and brand, not a screenshot).
- **Noindex everywhere:** robots meta `noindex, nofollow` on every page and `X-Robots-Tag: noindex, nofollow` on `*.vercel.app` and `roicehurst.elf.rolln.ai` (and a catch-all), as in `sites/fullcircle/vercel.json`. Security headers and a CSP as Day 8 has them.
- The "About this preview" DemoNote in the footer: code at `https://github.com/rolln-ai/elf/tree/main/sites/roicehurst`, an offer to help at haydn@rolln.ai in the first person, and a link to https://elf.rolln.ai/. No analytics of any kind.
- Mobile Lighthouse performance 90+ on the deployed home page; images resized to WebP/AVIF from `docs/photos/`.

## 4. Deploy

Vercel project `elf-roicehurst` (team `rolln`, Git-disconnected). It currently serves the concept gallery; the site replaces it. From `sites/roicehurst/`: `vercel link --yes --project elf-roicehurst --scope rolln`, `vercel pull --yes --environment production --scope rolln` (delete any `.env*` it writes; gitignore `.vercel` and `.env*`), `vercel build --prod`, `vercel deploy --prebuilt --prod --scope rolln`. Never deploy from the repo root and never touch the hub project `elf-day-hub`. Production URL: https://elf-roicehurst.vercel.app/ (`roicehurst.elf.rolln.ai` is attached but its DNS record may not exist yet; the orchestrator handles DNS). Use your own unusual local serve port and stop only what you started.

Check after deploy: 200 without SSO on the home page and every page, `X-Robots-Tag` present, robots meta present, no console errors, no horizontal scroll at 390 px, axe clean (Day 8's `scripts/axe.mjs`), copy check (no em dashes, no spaced en dashes, Oxford commas).

## 5. Docs and reviews

- Write `sites/roicehurst/HANDOFF.md` (from `templates/HANDOFF.md`) and `README.md`, and a `docs/design-review.md` skeleton with your **Brand rationale** (type, color, layout, motion, tied to this org, plus the style-board idea if any fits) and the science-led check. A separate design-review thread and a security-review thread will then review your deployed site and write their findings into `docs/design-review.md` and `docs/security-review.md`. You will get a follow-up message to fix their findings.
- Screenshots of the home page at 1440 and 390 (first screen and full page) under `sites/roicehurst/docs/evidence/`.

## House rules

- Never invent copy, stats, quotes, names, or prices. Rearrange and tighten their own words. Name an animal only where the source names that animal in that photo.
- Always use Oxford commas. Never use em dashes, or spaced en dashes in their place, in anything you write (page text, alt text, meta, docs, commits).
- No outreach of any kind. Do not contact the org, touch its domain, send email, or post anything. Do not merge or open PRs into main. Do not change the hub (`src/`, root `vercel.json`, root `package.json`).
- Commit in logical steps on your branch and push it. Do not print secrets.

## When done

Reply with: the deployed URL and every page's URL, the commit SHA, what you changed in the slop pass and which Fable ideas you pulled in (one line each), the home page word count, the redirect-check result (counts of kept, 301, and 410, and any failures), Lighthouse mobile scores, axe results, and anything you could not do.
