# Day 11 build task: St. Francis Center

Haydn liked two concepts, "Dusk to morning on Curtis Street" (`concepts/gpt-alt/`) and "Through our doors" (`concepts/fable/`). He asked for a blend: the first one's header layout, with the second one's content and animations, cleaned up and deslopped. That blend is `sites/stfrancis/concepts/blend/`. After seeing it he said:

> yes, build the full site from the blend. And make sure the color palette follows best design practice and we're making it as clean and clear as possible for all users

You are the builder. Build the real site under `sites/stfrancis/`, next to `docs/`, `concepts/`, and `gallery/`. Leave those three folders as they are, except for adding files to `docs/`.

## Read first

- `BUILD_STANDARD.md` (all of it), `docs/LESSONS_LEARNED.md` (especially "Day 8" and "Day 10"), `docs/science-led-design.md`, `docs/redirect-check.md`, and `templates/`.
- `sites/stfrancis/docs/brief.md` (section 2 lists the top tasks and every outside form, section 4 the contacts, section 5 the brand, and section 7 what's broken), plus `photos.md` (credit and alt-text rules), `crawl/` (one .md per live page, with `_links.txt` and `_images.json`), and `url-map.csv` (57 rows, each with a proposed status).
- The blend: `concepts/blend/` (README, index.html, style.css, today.js, assets, screens). Also read `concepts/fable/` for the inner-page ideas and door details, and `concepts/gpt-alt/` for the original header and hours panel.
- Day 10's finished site, as a model for structure only and never for looks: `sites/concretecouch/`. It is Astro + Decap, with `scripts/` for redirects, url-map, copy-check, axe, check-overflow, check-links, og, and finalize-output, plus per-host noindex headers and a CSP in `vercel.json`, and a HANDOFF.md.

Don't load sfcdenver.org unless the crawl is missing something. If it is, make one request at a time, politely.

## 1. The home page is the blend

Keep the blend's structure, copy, and motion: the dusk masthead and arrival hero, the Visit the Day Center panel with today's hours, the light under the door, the goal line with its underlines, the Day Center double doors and hours sign, Outreach, Employment Services with the photo doors, Housing with the 595 stat and David's quote, Volunteer, Give, and the footer. Also keep today.js's Denver-time logic, including the noon close on the third Wednesday. Keep the home page at or under about 450 visible words, counting the header, footer, and preview note.

Motion stays CSS-only. Wrap it in `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, and set `animation-timeline` in its own more specific `html ...` rule (Lightning CSS folds it into the shorthand; see LESSONS "Technical"). With motion off, the doors rest open and nothing hides content. No new motion types: inner pages may reuse the light under the door or the underline where it means something, but no generic fades.

Look at the blend once more with fresh eyes at 1440, 1280, 1024, 768, and 390. Fix any alignment that isn't on the 12-column grid, any half-empty color blocks (LESSONS Day 10), and anything on the banned list.

## 2. Color, contrast, and clarity for every visitor (Haydn's explicit ask)

Many visitors to this site are people experiencing homelessness. They often use an older or cracked phone, in bright sun or at night, sometimes with low vision, and sometimes on a library computer at high zoom. Donors and volunteers skew older. Design for all of them. "Clean and clear" is the bar, and it outranks decoration.

**The palette is a small set of tokens, and each token has one role.** Rebuild `style.css`'s colors into one documented token list with a role for each, then use roles, not raw hex, in components. Start from the blend's colors, which are the brand's own (see brief section 5): bottle green `#014534`, housing orange `#E37E4A`, campaign teal `#38A9A3`, the night and awning darks, and the warm morning and paper lights. Rules:

1. **Fewer colors, used consistently.** Use one dark ground family, one light ground family, the brand green, and one action color. Teal may stay only as a non-text accent, or as a fill behind dark text, if it earns its place. Say which in the rationale, and drop it if it doesn't.
2. **One meaning per color.** The solid primary button looks the same everywhere it appears on a given ground (Donate and Get help). Links look like links everywhere: underlined in running text, with a visible hover and focus state. Don't make a teal button in one block and an orange one in the next for the same kind of action.
3. **Contrast (WCAG 2.2):** body text must reach at least 4.5:1 against its ground, and aim for 7:1 (AAA) wherever the brand allows. Large display text needs at least 3:1, but aim for 4.5:1. Non-text UI needs 3:1 against every adjacent color (1.4.11): button edges where the fill is the only boundary, form field borders, the focus ring, the today marker, and the icons. Never put white on the orange or the teal (2.9:1). Never use orange or teal as text on a light ground (2.7:1).
4. **Never rely on color alone.** Today's hours row keeps its "Today" text. Links in prose are underlined. Errors and states are spelled out in words.
5. **Focus everyone can see.** Use a two-tone focus ring (for example, a dark outline plus a light offset ring) that clears 3:1 on every section ground: night, awning, morning, paper, green, and orange. Test it by tabbing through every page at 390 and 1440.
6. **Text never sits on a photo without a solid backing.** On phones, the photo comes first and the copy follows on a solid color (BUILD_STANDARD).
7. **Color-vision check:** run the key screens through protanopia, deuteranopia, and tritanopia simulations (Playwright plus an SVG color-matrix filter is fine). Confirm that green against orange and green against teal still read as different through lightness, not hue alone.
8. **Modes:** `forced-colors: active` keeps buttons bordered and readable, and hides the decorative doors, the light, and the underlines or makes them transparent. `prefers-contrast: more` deepens grounds and removes tints. Set `color-scheme` correctly. Dark mode isn't required, but don't break when the OS is dark.
9. **Enforce it in the build.** Add `scripts/contrast.mjs`. It reads the token list and a declared list of every text-on-ground and UI-on-ground pair the CSS actually uses, prints a table with ratios, and fails the build if a pair is below its threshold. Put that table in `docs/design-review.md` under "Color and contrast", with the role of each token.

**Clarity beyond color:**

- Use Atkinson Hyperlegible Next for body text (it was designed for low-vision readers; say so in the rationale) and Source Serif 4 for display. Body text is at least 18 px, with line-height around 1.5, lines of at most about 70 characters, left-aligned, and no all-caps runs.
- Text reflows at 320 CSS px and at 400% zoom with no horizontal scroll and no clipped text. It survives the WCAG text-spacing overrides (1.4.12).
- Touch targets are at least 44×44 px for primary actions, and never under 24×24.
- The first thing a guest needs is one tap away on every page: the address, today's hours, and the phone number. The header and phone dock hold only the top actions (Get help and Donate; Volunteer can be a text link). Phone numbers are `tel:` links, and the address links to a map search.
- Headings are plain and say what's under them, in the org's own words. One h1 per page, no skipped levels, a skip link, landmarks, and a reading order that matches the visual order.
- Plain words: when the org says the same thing twice, pick the shorter version of their own sentence. Don't paraphrase.

## 3. The full site

Stack: Astro + Decap CMS (git-based), static, as on Days 8 to 10. Pin exact versions and use pnpm 10.28.2 (`packageManager`) with its own lockfile. Get Node via `fnm use`; the repo root has a `.node-version`.

Every page reuses the crawl's own words, tightened and never invented. Each carries the dusk-to-morning palette and the door idea in its own quiet way, not as a copy of the home page. Use the paths from `url-map.csv` so most old URLs stay `kept`:

- **Get help** (`/need-help/`): the first visit, intake, Day Center hours (the same sign and today.js as the home page), the full list of services verbatim from the brief, the address, and the phone. This is the most important inner page. Make it the clearest page on the site.
- **Programs** (`/programs-services/`) and one page each for Day Services, Outreach, Employment Services, Housing, Supplemental Storage (its own address and phone), and Urban Education, if the crawl still supports it.
- **Who we are** (`/who-we-are/`), plus History, Staff, Job openings (with each opening page only if the crawl shows it as current; otherwise 301 it to the openings index with a reason), Contact, Core values, and News & publications (the Form 990 links and the newsletter signup).
- **Donate** (`/donate/`) leads straight to giving: the eTransfer form link, phone and mail, and the Colorado tax credit in one sentence each. Add Financial, In-kind (the needs list and the Donation Station), and Special events. Don't present the past Oct 16, 2026 gala as upcoming.
- **Volunteer** (`/volunteer/`): how to apply (pick the one Volgistics URL that works, and list the other under "Suggested edits"), 18+ for guest contact, the 3-month commitment, Sarah Taylor's contact, plus the handbook and safety-protocol pages.
- **Tours and events** (`/events/`, `/events/sfc-tour/`, and the two `/sfc-events/` tour pages): the first Friday of each month, as a CMS collection. Past dates hide by date, so test with the browser clock moved forward. Registration links to the live tour pages until there's a replacement form, and HANDOFF.md says so.
- Keep or retire the remaining crawl pages (Safe Outdoor Space, construction updates, the Warren Residences move-in, advocacy, Initiative 300, the COVID pages, and past galas) per the url-map. Confirm each row, and give a reason for every 301 and 410. Never blanket-redirect to `/`.
- A 404 page and a privacy note, if the live site has one.
- **Decap CMS at `/admin/`** for tour dates and events, home copy, hours (so staff can change the sign and today.js together from one data file), the in-kind needs list, job openings, and settings, set up as Day 10 did it. Record CMS ownership in HANDOFF.md.
- **Forms and outside links:** every item in brief section 2 (eTransfer, Volgistics, tour registration, Mailchimp, phone, mail, and social links) becomes something specific and is listed in HANDOFF.md. Nothing is silently dropped. List brief section 7's disagreeing numbers and typos under "Suggested edits" (don't silently pick or fix quotes; where the page must show one number, use the most recent dated source and say so), and list the structural fixes under "Fixed".
- **Photos:** follow `photos.md`. Credit Marc Piscotty, never use the Gemini AI images or the demo stock, and never name anyone in a photo. Resize to AVIF or WebP with width and height set.

## 4. URLs, SEO, and noindex

- Fill every row of `docs/url-map.csv`. Implement redirects in config with one hop, no chains, and no trailing-slash bounces (WordPress paths end in `/`, so pick Astro's `trailingSlash` to match). Add `scripts/check-redirects.mjs` and record the run against the deployed site in `docs/redirect-check.md`. The two PDFs are `kept`; serve copies from `/wp-content/uploads/...` only if they're in the crawl, and otherwise 301 them to their live URLs on sfcdenver.org and say why.
- Add titles, descriptions, a canonical, a sitemap, robots, and Organization JSON-LD that matches the visible content. Make a custom OG image (their photo and brand, not a screenshot; see Day 10's `scripts/og.mjs`).
- **Noindex everywhere:** the robots meta `noindex, nofollow` on every page, and `X-Robots-Tag: noindex, nofollow` for `*.vercel.app`, for `stfrancis.elf.rolln.ai`, and for any host that isn't sfcdenver.org, as in `sites/concretecouch/vercel.json`. Add security headers and a CSP as Day 10 has them.
- The "About this preview" note in the footer: the code at `https://github.com/rolln-ai/elf/tree/main/sites/stfrancis`, an offer to help at haydn@rolln.ai in the first person, and a link to https://elf.rolln.ai/. No analytics of any kind.
- Aim for a mobile Lighthouse performance score of 90 or higher on the deployed home page, with accessibility at 100.

## 5. Deploy

The Vercel project is `elf-stfrancis` (team `rolln`, Git-disconnected, projectId `prj_OuhX4ZpjFS1qNcy7QarAGdia7sGZ`, orgId `team_vkagLDwxSJVlequw5q9LnFbB`). It currently serves the concept gallery from `sites/stfrancis/gallery/`, and the site replaces it in production, as on Days 9 and 10.

1. Link the project by writing `sites/stfrancis/.vercel/project.json` by hand with those ids. Don't run `vercel link`, which can connect Git.
2. Work from `sites/stfrancis/`. Run `vercel pull --yes --environment production --scope rolln`, then delete any `.env*` file it writes, and gitignore `.vercel` and `.env*`.
3. Run `vercel build --prod --scope rolln`, then `vercel deploy --prebuilt --prod --scope rolln`.
4. Never deploy from the repo root, and never touch the hub project `elf-day-hub`.

`stfrancis.elf.rolln.ai` is already attached with DNS in place.

Check after deploy, on both https://stfrancis.elf.rolln.ai/ and https://elf-stfrancis.vercel.app/:

- every page returns 200 without SSO
- `X-Robots-Tag` and the robots meta are present
- there are no console errors
- there's no horizontal scroll at 320 and 390 px
- axe is clean on every page
- `scripts/contrast.mjs` passes
- the copy check passes (no em dashes, no spaced en dashes, Oxford commas)

## 6. Docs and reviews

- Write `sites/stfrancis/HANDOFF.md` (from `templates/HANDOFF.md`) and `README.md`. Also start a `docs/design-review.md` skeleton with three parts:
  - **Brand rationale:** type, color, layout, and motion, tied to this org, plus the style-board idea you borrowed.
  - **Color and contrast:** the table, the color-vision check, and the modes.
  - **Science-led check.**

  Separate design-review and security-review threads will review the deployed site and write into `docs/design-review.md` and `docs/security-review.md`. You'll get a follow-up message to fix their findings.
- Put screenshots in `sites/stfrancis/docs/evidence/`:
  - the home page and Get help at 1440 and 390, first screen and full page, with reduced motion
  - one shot mid-scroll with motion
  - one shot in forced-colors mode
  - one deuteranopia simulation

  Look at them yourself before you report.

## House rules

- Never invent copy, stats, quotes, names, or prices. Rearrange and tighten their own words.
- Always use Oxford commas. Never use em dashes, or spaced en dashes in their place, in anything you write: page text, alt text, meta, docs, and commits.
- No outreach of any kind. Don't contact the org, touch its domain, send email, or post anything. Don't merge or open PRs. Don't change the hub (`src/`, the root `vercel.json`, and the root `package.json`).
- Commit in logical steps on the current branch (`t3/day-11-stfrancis`) and push it. Don't print secrets.

## When done

Reply with:

- the deployed URL and every page's URL, plus the commit SHA
- the final token list with roles, and the contrast table's lowest ratio for text and for UI
- what the color-vision and forced-colors checks found and changed
- the home page word count
- the redirect-check result (counts of kept, 301, and 410, plus any failures)
- the Lighthouse mobile scores, and the axe results
- anything you couldn't do
