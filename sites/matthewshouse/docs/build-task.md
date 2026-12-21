# Day 21 build task: The Matthews House, full site

This is the brief for the build thread (`Elf Day: matthewshouse build`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them in `HANDOFF.md`.

## The decision

On Dec 21, 2026, Haydn looked at the five concepts (https://elf-matthewshouse-concepts.vercel.app/). He chose GPT's concept, "Keep in Touch" (`concepts/gpt/`), and said: "Build this one out fully."

Build that concept as the full site. Port it; don't redesign it. Haydn's standing feedback (Days 11 to 20, in `docs/LESSONS_LEARNED.md`) names two failure modes:

- **Layering extra motifs reads as "messy and ai sloppy."** Add no motif, ornament, eyebrow label, icon, or color band the concept doesn't already have. Nothing comes in from the other four concepts:
  - no ropes or carabiners (Opus);
  - no edge-to-edge photo ranks or a yellow poster first screen (Fable);
  - no offset color blocks behind photos (Gemini);
  - no table or seat device (Muse).
- **Stripping a page to plain editorial reads as "plain and boring."** Keep the concept's character at full strength wherever its language belongs:
  - the staff panorama over deep navy;
  - Fraunces at display weight;
  - the yellow receiver beside the 24/7 number;
  - the yellow call dock;
  - the rotary phone beside Jerri's words.

### What to keep from `concepts/gpt/`

The source is `index.html`, `site.css`, `site.js`, `README.md`, `concept.json`, `assets/` (Fraunces and Atkinson Hyperlegible Next with their OFL licenses, the photos, and the logo), and `screens/` (with `shoot.mjs`). The README is the spec: its tables, "How it extends," and "Copy sources and decisions." Keep:

- **The idea.** When Jerri Schmitz met a young man in Old Town, she gave him $10 to put minutes on his phone so they could keep in touch. A yellow receiver draws attention to the number someone can call today. A rotary phone beside Jerri's words tells visitors why it's there.
- **The first screen:**
  - `team-2025-under-cottonwoods.jpg` as the full-width panorama, with the tighter phone crop at the right end of the same group;
  - the headline, "Support for youth, young adults, and families in Northern Colorado.", on deep navy below it;
  - beside it on desktop, the receiver with The Landing Youth Shelter label, the 24/7 voice number as a `tel:` link, and "Please call for an updated shelter schedule.";
  - on phones, the photo first, then the headline on solid navy. No text over faces at any width.
- **The header:**
  - the original logo (name and tree together);
  - Programs, Youth shelter, About us, and Contact;
  - Volunteer as a text link, Get help as an underlined text link, and Donate as the one solid button (yellow, navy border, heart);
  - the compact menu from `site.js`, with Escape and focus return, which works without JavaScript.
- **The phone dock:** yellow, fixed to the bottom of the screen. It holds "Youth shelter 24/7," the number as a `tel:` link, and Get help. It appears on every page and at every scroll position.
- **The home sections, in the concept's order and styles:**
  1. A safe place to land, with the empty common room.
  2. The Way We Help, as the native-disclosure program directory with one photo slot.
  3. From Day One, the founder's story on yellow beside the rotary phone.
  4. Together We Are Stronger: giving and volunteering beside the ambassadors photo.
  5. The footer.
- **The system:**
  - Fraunces for display and Atkinson Hyperlegible Next for text and numbers. Both are self-hosted with their OFL licenses, as the concept ships them.
  - The five role tokens and the contrast table in the README: navy, body, paper, cream, and yellow, one job each. Yellow never carries white type. The brand's orange, coral, sage, and olive appear only inside the logo and photos, unless a pair passes `scripts/contrast.mjs` and has one clear job.
  - The twelve-column grid in one container, 90rem maximum. At 1440 the outer lines sit at 80 and 1360. Story rows are six columns of photo and five of copy with one column of space between them.
  - Body copy at 18 to 20 px, with a 63ch measure.

### Motion for the whole site

Haydn wants one meaningful scroll-tied motion per idea, cleaned up and never everywhere. The concept has two, both tied to keeping in touch. The site has exactly these and nothing else:

- **The receiver's cord** loosens as the introduction moves past.
  - Pages: the home page head, and at most the `/shelter/` page head.
- **The finger wheel** turns and winds back as the founder's story comes into view.
  - Pages: the home page's From Day One section, and the story on `/about-us/`.

Rules:

- Both drawings are original inline SVG and decorative (`aria-hidden`). Only their parts move: never a headline, photo, or phone number.
- CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. With reduced motion, no support, or forced colors, readers get the complete static drawing.
- Put `animation-timeline` in its own, more specific rule after any shorthand, because Lightning CSS folds it otherwise.
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- Add no load animation, button lift, smooth scroll, or hover motion beyond color.
- `scripts/check-motion.mjs` proves three things:
  - each motion runs and finishes;
  - each is static under reduced motion;
  - nothing else on the site animates.

The receiver and the rotary phone are the site's only two drawings. Don't add new illustrations per page.

### Fix what the concept round left open

- **Headings, buttons, and labels come only from The Matthews House's site** (Day 15 lesson). Check every one in the concept against `docs/crawl/`. Use their words or a page's own title wherever the crawl has one. List anything you keep without a source in `docs/labels-ok.txt`, with a reason. The concept's section heads ("A safe place to land," "The Way We Help," "From Day One," and "Together We Are Stronger") are theirs. Check "Keep in Touch": it's the concept's title, not a heading on the site, so it must not appear as one.
- **The founding year.** /about-us/ dates Jerri's conversation to 2005, and the post "From Day One" says 2004.
  - Quote each page as written on its own page.
  - On the home page and in navigation, use /about-us/'s wording.
  - List the conflict under "Suggested edits."
- **Gift amounts stay as written.** The concept moved "$50" into the sentence ("Your $50 gift could provide…"). Put back the campaign page's own words, "$50 Ticket To Ride: Your gift could provide 10 meals at The Landing, 2 music lessons, five climbing passes for our weekly rock-climbing group, or even cover the cost of a housing application fee." Or quote the sentence without a dollar amount. Keep every "could" and "might."
- **The tax credit.** Use "may qualify" and link `/child-care-contribution-tax-credit/`. Quote neither "over $250" nor "$250 or more" outside the page that says it, and list the conflict.
- **One count per fact.** Numbers disagree from page to page (brief sections 4 and 7). Use the 2025 annual report's figures in sentences, never in a stat strip or counter. List each conflict:
  - "1,600" against "over 1,800"
  - "400+" against 303
  - "1,200+" against 835
- **Hours.** Give The Landing's number and "Please call for an updated shelter schedule." rather than hours you can't confirm.
  - The House's and The Landing's hours appear on /contact/ as the org wrote them, and the conflicts go under "Suggested edits."
  - "12 am" stays as written where it's quoted.
- **The story portraits.** "Lily," "Mark," and "Daniel" (names changed for privacy) are stories on the current site. Their portraits are excluded as likely stock. If a story appears, it appears as text with no photo beside it.
- **Keep the home page under about 450 visible words** (the concept has about 320; count it with `scripts/words.mjs`).

## Read first

1. All of `concepts/gpt/`, especially its README.
2. All of `docs/brief.md`:
   - audiences and top tasks (section 3);
   - facts with sources (section 4) and contacts (section 5);
   - brand (section 6) and what's broken (section 7);
   - the inventory of forms, embeds, and outside links (section 8);
   - the pages (section 9).
3. `docs/photos.md`, especially "Left out on purpose," "Uncertain," and "Names and dignity." The photos are in `docs/photos/` and `docs/photos/brand/`. Each file's source URL, size, alt, and pages are in `docs/photos/_photos.json`.
4. `docs/url-map.csv`: 80 old paths. Every status is a kickoff proposal.
5. The crawl in `docs/crawl/`:
   - 78 pages as Markdown: `page--<slug>.md`, `post--<slug>.md`, and the `tribe_*` event, series, venue, and organizer pages;
   - `_index.json`, `_links.json`, and `_sitemap.json`;
   - `_media.json`, the WordPress media library (400 items with date, title, alt, size, URL, and the post each is attached to).

   The crawl files repeat the header and footer menus, plus a hidden planned-giving widget ("Add Your Heading Text Here," "Lorem ipsum"). Ignore those.
6. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 11 to 18.
7. `docs/science-led-design.md` at the repo root.
8. The Day 20 site, `sites/farmtotable/` (merged to `main` in #70), the most recent finished build.
   - Read its `HANDOFF.md`, `docs/build-task.md`, `docs/design-review.md`, `docs/security-review.md`, and `docs/fix-task.md`, so you start with their fixes already in.
   - Reuse its project skeleton where it fits, but none of its look, words, or component designs:
     - Astro with exact pinned versions, static output on Vercel.
     - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
     - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build.
     - The build-time checks in `scripts/`: secrets, contrast, uploads, guards, vendor, map, CMS config, copy (page text against the crawl), labels, words, legal text, and links.
     - The browser checks: axe, edges, headings, overflow, focus, call, type, overlap, faces, motion, dates, and redirects.
     - `scripts/finalize-output.mjs` with `routing.json`, `scripts/release.mjs`, `robots.txt.ts`, and the headers and CSP.
     - The owner's `pnpm build` writes the redirect and 410 routes itself, not only the release script (Day 16).
   - Day 15's La Puente (`sites/lapuente/`) is the last site with a crisis audience. Read its `check-call` and phone-header handling.

Use only The Matthews House's words and facts from these files.

**Images are the one exception to "don't fetch."** Inner pages, posts, the team, and The Landing need more images than the 60 in `docs/photos/`.
- You may download image files listed in `docs/crawl/_media.json` or `docs/photos/_photos.json`, from `https://www.thematthewshouse.org/wp-content/uploads/` only.
- Make plain GET requests, one at a time, honoring the site's robots.txt crawl delay of 10 seconds.
- Prefer the original file. Save it under the site's own assets, resized and converted to AVIF or WebP. Never hotlink.
- Keep each image's alt text when it's a real description. Write a plain description when the alt is empty or a file name.
- Never fetch the photos.md "Left out on purpose" list (pexels and iStock files, the Lily, Mark, and Daniel portraits, the circle icons, and the rest). Never fetch campaign graphics with text baked in, such as giving trackers and badges.
- About 40 images that old posts reference at the uploads root return 404 on the live site. Leave those posts without them, and list them in `HANDOFF.md`.

**Documents: link, never re-host.** The PDFs in `_media.json` (the Giving Guide, sponsorship and business packets, flyers, and the quarterly report) stay links to their live URLs.
- Never link or re-host a Form 990 or any tax filing (Day 20: public 990s held e-file PINs and donor addresses). The live footer's "990" link to Google Drive is left out. Say so in `HANDOFF.md`, with a note that The Matthews House should check the file before linking it again.

Don't fetch pages, and don't submit anything. If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/matthewshouse/`, next to the existing `docs/`, `concepts/`, `gallery/`, and `usage-concepts.json`, which stay as they are.

- Static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`).
- Pin every dependency exactly and commit the lockfile.
- `gallery/` has its own `vercel.json` and `.vercel/` (linked to `elf-matthewshouse-concepts`). Keep it out of the site's build and output.

### Pages and paths (80 old paths in `docs/url-map.csv`)

The map's statuses are proposals. Confirm or change each one. Every row ends as `kept`, a `301` to one specific page, or a `410` with a reason. Keep the map and the config in sync. Each redirect is one hop, and nothing redirects to the home page.

WordPress serves these paths with a trailing slash (for example `/about-us/`). Each exact old path must return 200 with no redirect, and the unslashed form takes one hop at most.

- **Core pages:** build each at its old path with its own words from the crawl, tightened and arranged, never invented. Start from the concept README's "How it extends" table. The core pages are:
  - Home.
  - The end-of-year campaign (`/end-of-the-year-2026/`).
  - The Landing (`/shelter/`), Youth & Young Adult Programs, Parent & Caregiver Programs, Housing, and Graduation Support.
  - The audience pages `/my-friend/`, `/my-teen-young-adult/`, and `/my-student/`.
  - About Us (the story, team, board, and partners), Our Work, and Annual Report 2025.
  - Volunteer, Ways to Give, Business Membership, and the Child Care Contribution Tax Credit.
  - Program Referral, Events, the blog, Contact, and the Privacy Policy.
- **`/my-family/`** is in the live "I Want To Help" menu but returns 404, and the crawl has no page for it. Don't invent one.
  - Either `301` it to `/parent-caregiver-programs/`, the page with the same purpose, and keep it out of the menu,
  - or build it only from words the site already publishes for families.
  - Record the choice.
- **The campaign page:** keep the campaign's own words, the dates ("October 12 through December 31"), the weekly "stops" as written, and the four gift levels verbatim.
  - Don't show the "$… raised so far" total or the countdown.
  - The campaign ends Dec 31. Put its end date in the CMS, and hide the home page's campaign link and any campaign callout by date with no rebuild. The page itself stays at its path.
- **Posts (31):** each `post--*.md` keeps its path, title, date, text, and photos.
  - Tighten only by cutting.
  - "From Day One" and "The Story Behind Our Logo" are the founding story's sources. Keep them whole.
  - The blog index is a simple story list with a single reading column, as the concept's README says, not a grid of equal cards.
- **Events (11 events, 4 series, 8 venues, and 1 organizer):** every event in the crawl is past (July to September 2026).
  - Build an events list from the CMS that hides past events by date with no rebuild, with an honest empty state.
  - Each old event is `410` with a reason (a past one-time event), unless it holds lasting content.
  - The series `301` to the page that now covers them:
    - the Parent Café series to `/parent-caregiver-programs/`;
    - the others to `/events/`, only if `/events/` explains them; otherwise `410`.
  - Venues and the organizer are `410` (The Events Calendar plugin pages).
  - Don't invent a 2027 date. Test with the browser clock moved forward, as Days 14 to 20 did.
- **Leftovers:** `/elementor-5133/` and `/social-links/` are `410`.
- **Pop-ups:** none of any kind. The "Let's Talk!" chat button and its form go away. Contact covers it.

**Phones:** The Landing's number and Get help stay in reach at every scroll position on every page, and Donate is in the header (Days 15 and 16). `scripts/check-call.mjs` scrolls every page at 390 by 844 and proves it.

### Get help comes first

This site serves people in crisis as well as donors, which is rare for this series.

- **The emergency numbers** keep the live "It's An Emergency" wording and order, each as a `tel:` link:
  - "For youth and young adult shelter, call 970-699-3886."
  - "For youth and young adult programming, call 970-472-0609."
  - "For parents or caregivers of children under age 18, call 970-449-5191"
  - "For general health emergencies, please call 911."

  The text line (970.292.6887) appears where /contact/ gives it.
- **Where they appear:** on Get help, `/shelter/`, and Contact, and in the footer.
- **The Landing's details:** "Free. Confidential. Available right now.", "We welcome everyone, including LGBTQ+ youth.", the 15 to 20 age range, and self-referral are on `/shelter/`, word for word.
- **Get help** is `/shelter/` or a section of it. Choose one, keep the header link and the dock pointing at the same place, and record the choice. Every program page links to `/program-referral/`.
- **SafeCare** keeps its own state referral link, separate from the general referral.

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form, map, video, or feed. Link out to The Matthews House's own page or service instead, and record in `HANDOFF.md` what each one becomes on their own domain. Demo forms must never reach real lists (Day 11).

- **Donate:** every Donate button goes to https://secure.qgiv.com/for/thematthewshouse/. Pin it in `link-hosts.json`. The older Bloom (Kindful) campaign link is dropped unless a kept page links it.
- **Program referral:**
  - `/program-referral/` keeps its intro words.
  - The Community Care Link form (embedded by script) becomes a link to the live referral page, https://www.thematthewshouse.org/program-referral/.
  - Query-string variants (`/program-referral/?*`) land on the same page.
- **Other links out:**
  - SafeCare: the Colorado Office of Early Childhood form.
  - The tax credit Google Form, and the board application Google Form.
  - Volunteer positions on InitLive.
  - Jobs on Indeed, and the online store.
- **The contact form, the newsletter (Mailchimp and the Elementor email form), and the "Let's Talk!" popup** become links: Contact gets email and phone, and the newsletter links to the live site's signup. Never post to a list.
- **The YouTube video** (the Gary Darling post) is a link, not an embed. **The Google Map** becomes a plain map link.
- **No pop-ups, analytics, or trackers of any kind.** The live site's Google Analytics, Google Ads, Meta pixel, and Bloomerang tracker are not carried over.

### Legal text (word for word)

- The EIN line exactly as the live footer gives it ("EIN: 20-2894339").
- The addresses, phones, and email exactly as /contact/ gives them.

The copy check covers these. Fail the build if any word changes.

### Facts that conflict or date

Don't pick a side on The Matthews House's behalf. List each in `HANDOFF.md` under "Suggested edits," quoting each as written where the text is verbatim:

- the founding year (2005 on /about-us/, 2004 in "From Day One")
- the homelessness and service counts (brief section 7, item 4)
- The House's and The Landing's hours (item 7)
- "over $250" against "$250 or more" for the tax credit
- `/my-family/` in the menu while it returns 404
- the old posts' broken images
- the slips in item 9: "The Matthew House," "THM," "Is the shelter be open 24/7?", the stray "**", "Northern Colorado'sYouth," and the hidden widget's "Beneficaiary" and "Securites"
- anything else you find

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- the home page's copy, and the emergency numbers (one source for the dock, header, footer, and every page that lists them)
- the end-of-year campaign: dates, end date, gift levels, stops, and the button destination
- posts (title, date, author where shown, text, and images)
- events, with start and end times, language, place, and registration link; they hide by date with no rebuild
- programs (Connect Up, Experiential Education, Parent Cafés, SafeCare, housing programs, and graduation support), with age ranges, referral links, and contacts
- team members (name, role, photo, and bio) and the board
- partners and business members, and the business membership tiers as written
- giving: planned giving, the tax credit page's text, and the development contact
- volunteer info: positions link, internships, board application, and the coordinator
- locations and hours (as written), contacts, and the footer

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- Every section on every page uses one container and the concept's twelve-column grid. Check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens get one job per color. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI. White never goes on yellow.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- Readers are:
  - young people 15 to 20 who need somewhere to go tonight;
  - parents and caregivers;
  - people referring someone (teachers, caseworkers, counselors, friends);
  - donors (first in December), volunteers, business members, and partners.
- In five seconds they must see what The Matthews House does, how to reach The Landing now, and how to give.
- Body type is at least 18 px on phones, with nothing under 17 px. Tap targets are at least 48 px. Phone numbers use tabular numerals and `tel:` links. No thin gray text.

**Inner pages**
- Inner pages hold the home page's type scale, grid, palette, and spacing (Day 13).
- Body text keeps one measure, about 60 to 75 characters. No heading sits alone in a narrow column over empty space (Day 14).
- Program pages put the right referral beside each program, as the README's table says. Give the team, the annual report, the blog, and the campaign layouts of their own, drawn from the concept's story rows and directory, not rows of equal cards.
- The yellow ground belongs to the founder's story, Donate, and the dock. Don't paint whole inner sections yellow.

**Faces and photos**
- Faces stay clear of text and the drawings at every width.
- On phones, the photo comes first and the copy follows on a solid ground.
- Add a check that no overlay or drawing covers content, on the 404 page too (Day 15).
- Don't put a bright full-bleed photo band right under a dark band without a step between them (Day 17 memory: no harsh hero transitions). The concept's panorama over the navy headline is its own and stays.

**Content and dignity**
- Follow `docs/photos.md`, "Names and dignity":
  - Nobody pictured is identified as homeless, in crisis, in foster care, a shelter resident, or a client.
  - The Landing appears in its empty rooms and its front door.
  - Name people only where the site names them: the six staff head shots on /about-us/, and staff and board named in text.
  - Never set a quote or story beside a photo of someone who didn't say it. Jerri's words sit beside the rotary phone, not a person.
- Treat `graduate-cap-gown.jpg`, `family-to-family-bridge.jpg`, and the two bus photos as uncertain (photos.md). Leave them out unless a page's own text explains them.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page. Lead with people where the archive allows.

**Writing**
- Use Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files. Fail the build on any em dash or spaced en dash in the output.
  - The exception is the org's own verbatim text that contains one, for example the tax credit line "Tax Credit—allowing you to receive 50%…" and the shelter quote's attribution. List each kept dash in `docs/copy-check-ok.txt`, and keep the build check exact about them.
- The org's own words stay as they wrote them. `copy-check` compares page text against the crawl from the start (Day 16). Builders "fix" typos even when told not to; don't.
- Headings in all caps on WordPress may be set in sentence case without changing a word (Day 14). List them in `docs/copy-changes.md`.
- Where their text uses " – " as a dash (hours, for example), set it as "to," a colon, or two lines, and list the change.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host, including redirects, 410s, and the 404.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not The Matthews House's official site.
  - It links the repo, `https://github.com/rolln-ai/elf/tree/t3/day-21-matthewshouse/sites/matthewshouse`, until the site merges to main.
  - It makes the first-person offer to help, with haydn@rolln.ai.
  - It links the series, https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - NGO structured data that matches the visible content.
  - Custom Open Graph images (1200x630) from the org's own photos, with no text over faces.
  - Favicons from the tree mark.
- **Speed:** responsive images (AVIF or WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **Safety:** fail the build on auto-login or session-token URLs (Day 14).

## Deploy

The Vercel project is `elf-matthewshouse` (team rolln, Git-disconnected). It's attached to `https://matthewshouse.elf.rolln.ai/`, with DNS and a certificate in place.

- It serves the concept gallery until your first deploy. The gallery has moved to its own project, `elf-matthewshouse-concepts` (https://elf-matthewshouse-concepts.vercel.app/), so your site replaces it on `elf-matthewshouse`. `sites/matthewshouse/gallery/.vercel/` points at `elf-matthewshouse-concepts`. Don't deploy from `gallery/`.
- In `sites/matthewshouse/`, run `vercel link --yes --project elf-matthewshouse --scope rolln` **before** any `vercel pull`. Then run `vercel pull --yes --environment production --scope rolln`.
- Set the project's Node version to 24.x in its settings if it isn't already.
- After linking, delete any pulled `.env.local` and undo any `.gitignore` change the CLI wrote. Keep `.vercel/` and `.env*` files out of git.
- Deploy from a clean, pushed tree with the release-script pattern: `vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`.
- After each deploy:
  - Check that `https://matthewshouse.elf.rolln.ai/` and `https://elf-matthewshouse.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check over every map row against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-matthewshouse`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site;
  - how to own the CMS and auth, and how to remove noindex at cutover;
  - the forms, embeds, outside links, and documents, and what each became;
  - the suggested edits;
  - the brand rationale (type, color, layout, and motion, tied to The Matthews House), crediting GPT's concept and naming any style-board idea it borrows.
- `README.md`, `docs/redirect-check.md`, `docs/copy-changes.md`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch thematthewshouse.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Use your own unusual port for any local server, and stop only the server you started.
- Work on a branch `t3/day-21-matthewshouse-build`, started from `t3/day-21-matthewshouse`. Commit as you go, and push.
- Deploy a first preview as soon as the home page and header are solid, so Haydn can look early. Then keep deploying as the inner pages land.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live URLs
- the page count, and the count of each status in the URL map
- the `pnpm build` result and the redirect check result
- what's in the CMS
- the forms and embeds, and what each became
- anything you couldn't finish
- the judgment calls you made
