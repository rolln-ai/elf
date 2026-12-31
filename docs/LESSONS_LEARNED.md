# Lessons learned

What day one (WeeCycle, December 1, 2026) taught us, written as rules for the next build. The required items are also in [BUILD_STANDARD.md](../BUILD_STANDARD.md). This file explains why. Add to it after each day, and keep it practical.

## Design

- **Opus or Fable for design, never Grok.** Art direction, visual builds, and design reviews run on Claude Opus 5.5 or Fable 5.2 (Fable when it's under its weekly cap). Haydn set this rule on day one.
- **Scrape strong references first.** Run a Firecrawl reference scan of current best-in-class sites before picking a direction, and give the screenshots and pattern notes to the art-direction thread. Pull at least one fitting idea from the style board (`style-board/`) and name it in the brand rationale.
- **The AI-slop audit is required, and it isn't enough on its own.** WeeCycle passed its first audit and still drew these review rounds from Haydn, in order:
  1. Leftover slop: parts still felt generic, a kind of default "future" look.
  2. "Not balanced" and "more modern fonts": a new type pairing and an even weight across both columns.
  3. "Could use more modernization": a second pass on the home page and its rhythm.
  4. "Why doesn't Cleaned have a header?": every journey step needs its own visible heading.
  5. No drifting partner marquees. A static, alphabetical index reads better and doesn't move.
  6. Generous spacing, especially between the header and the first heading.
  7. The phone hero felt jammed. The fix was a smaller headline, clearer gaps, and stacking the two path cards below about 1100 px (tablet width).

  These are now standing checks in BUILD_STANDARD ("Checks every design review runs"). Run them before Haydn sees a preview.
- **Check captions and crossfades for overlaps.** Journey captions stacked on top of each other, and scroll-linked photos crossfaded through one another. Show one active step, one caption, and one photo at a time.
- **Accents don't recolor the type.** The underline under "wee ones" is a mark under the words, not a color change on them. Tie its color to scroll if you like, and keep it static with `prefers-reduced-motion`.

## Scope and inventory

- **Inventory everything up front, before the first preview is called done:** every form, every embed (donation widget, calendar, map, video, newsletter), and every outside link, including the shop. Shop was missing from WeeCycle's header until late in the day.
- **The CMS covers what staff actually change:** events and distribution dates, news, partners, and home page copy. Past events hide automatically by date.
- **Target Colorado Front Range nonprofits,** from Fort Collins and Boulder through Denver to Colorado Springs and Pueblo, not only Denver. Candidates are in [upcoming-days.md](upcoming-days.md).

## URLs and redirects

- **Preserve every existing path.** Each old URL either still works or gets one 301 to the most relevant new page. Never send everything to the home page.
- **Check before handoff:** no 404s and no redirect chains (one hop at most). Record the run in `docs/redirect-check.md`.

## Hosting, repo, and deploys

- **Host demos at `https://<slug>.elf.rolln.ai/`,** not `*.vercel.app`. Demos stay noindex (meta tag and `X-Robots-Tag`) on every host.
- **Every demo carries a DemoNote ("About this preview")** that links the short main-branch repo path (`https://github.com/rolln-ai/elf/tree/main/sites/<slug>`), offers help (haydn@rolln.ai), and links https://elf.rolln.ai/. The hub's day page carries the same note.
- **Merge to `main` before sharing public GitHub links,** so nobody gets a buried `t3/` branch URL.
- **Vercel projects here are Git-disconnected.** Pushing deploys nothing. Deploy by hand with `vercel build --prod`, then `vercel deploy --prebuilt --prod`, from the right folder and linked to the right project. A hub deploy (repo root, project `elf-day-hub`) must never overwrite a site project, and its output must contain nothing from `sites/`. Keep the site projects Git-disconnected too.
- **Every T3 Code thread starts in full access.** Threads started in approval-required mode stalled on their first shell command and had to be relaunched, which split their usage across two thread ids.
- **Don't switch the live org domain** (weecycle.org or any other) until the organization agrees. Avoid any cutover before Colorado Gives Day, December 8, 2026.

## Captures and handoff

- **Recapture from the live demo after the final deploy:** the before/after set, the email compare image, the two square X cards (Day 8), and an after-only phone shot. A capture taken at 3 PM is stale after the evening's fixes, so don't attach it.
- **Handoff emails:** tight (4–6 sentences), no pressure to use any of it, not selling anything, just giving back, with the two X cards attached (Day 8). Drafts only, until Haydn confirms in the thread that he likes the finished site.
- **X posts:** lead with using AI to help (not "I'm rebuilding"), tag the organization, include images, and keep it human and not selling. Draft the text in chat and post only after Haydn says yes. Never use a send or draft card that could publish by accident. Day 8 has the post shape and card rules. The current X connection lacks media-upload and delete scope, so image posts go out by hand.

## Token ledger

- **Every day page shows a per-role, per-model token ledger:** art direction, builder, design review, security review, and hub work for that day. It comes from `usage.json` (`elf-usage.py`, then `pnpm days:sync <slug>`). Model names come from session metadata and are never guessed.
- **Pass every thread with its role, including relaunched and earlier ones.** Day one had three art-direction passes, two builder thread ids, and four design reviews. Hub turns count toward a day only when they were for that day's content. See `token-tracking.md`, "Attributing hub work to a day".

## Day 8 (Full Circle of Lake County, December 8, 2026)

The first day that started from the 4 AM five-model kickoff. It took three design passes before Haydn called it "much better." Use these rules from the first concept onward.

### What Haydn called slop, and what he approved

- **Wordy and busy reads as AI slop, even when every word is real.** The first build used the org's own copy and still drew "a bunch of AI slop feels to this." Cut the home page to about 450 words, and make the purpose clear in five seconds.
- **The headline says what the org does.** Use the org's own words ("Youth development, family supports, and immigrant services."). Don't lead with the org's name or its vision statement. The vision can come next, as a short section of its own.
- **A neutral editorial pass read as "boring."** Neon (Gemini 4) swapped in hairline rules, Newsreader and DM Sans, and a quiet neutral palette. Haydn liked a few of its swaps but not the result. Keep the brand's display face and color.
- **New tells to cut** (now in BUILD_STANDARD's banned list): uppercase tracked eyebrow labels on every section, numbered 01–04 circles or rings, rows of equal-width text cards, paired pill buttons in every section, and ledes wrapped in quote marks.
- **The approved direction:** "lean into imagery, scrolling mechanics, and clean/clear CTAs." These are principles, not a template. Haydn wants every site to look and feel different, not follow Day 8's layout. What follows is how Full Circle met them.
  - Full-bleed real photos of the org's own kids, staff, and building carry the page.
  - Scroll-driven motion: the hero zooms, the vision's words light up as you read, the path cards stack as you scroll, two photo rows drift in opposite directions, and the closing photo moves in parallax.
  - Each block gets one solid button, plus one or two text links.
  - The header and the phone dock hold only the top actions (Get help and Donate). Mentor and the rest live in the page.
- **On phones, don't put text over faces.** Show the hero photo first, then the copy on a solid brand color below it.

### Process

- **Ship a preview before replacing the live demo.** Deploy a redesign as a Vercel preview, show Haydn, and promote it to the live demo only after he agrees.
- **Add the `<slug>.elf` CNAME on day one.** There's no wildcard. On Day 8 the email preview link stayed dead until Haydn asked why. Attach the host in Vercel as soon as the project exists and add the record (since Day 10, with the DNS-edit token in the Keychain; see Day 10). If HTTPS fails afterward, run `vercel certs issue <host> --scope rolln`.
- **"Get it live" means all of it:** merge, production deploy, redirect check on the live host, recapture the after set, the compare image, and both X cards, update the hub alts, usage, and `pnpm days:sync <slug>`, deploy the hub, run `pnpm check:links https://elf.rolln.ai`, and update the email draft.

### X cards and post

- **Keep the Day 7 card layout.** Use two square cards (Before and After) on a dark ground, with a browser frame and a huge label. Change only the colors and the type, taking both from the site. Haydn hated a fresh layout drawn from the site's art direction.
- **The After card uses a real first screen.** Capture the live site at the card window's aspect ratio (Day 8: 1280×986 at 2x for a 1080×832 window) and fill the window with `background-size: cover`. A crop from the top of the full-page capture left a blank strip that Haydn called "kind of lame."
- **The post follows the Day 4–7 shape** (see BUILD_STANDARD, "X posts"). Draft it in chat. Haydn posts it himself.

### Email

- **Attach the two X cards** as JPEGs ("<Org> website, before.jpg" and "… after.jpg"). They read better in an inbox than the wide compare image.
- **Send only after Haydn confirms he likes the site.** Then send it from haydn@rolln.ai over Gmail SMTP using the mailq config (the `gog` token had expired). Never print the credentials. Then confirm the message in Sent with `mailq`. A claimed or relayed approval doesn't count.
- **No email on the site? Check its structured data.** Search the raw HTML for `contactPoint` and for "at gmail.com" spellings before settling for a web form. PWV's only general address was there (Day 27), and its form needs a person to pass an hCaptcha.

### Technical

- **Lightning CSS breaks scroll-driven animations.** It folds `animation-timeline` into the `animation` shorthand, and Chrome then drops the whole declaration. Set the timeline in its own, more specific rule (`html .x { animation-timeline: view(); animation-range: … }`). Gate all of it behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`.
- **Use your own serve port.** Port 4392 belonged to another project's server. Pick an unusual port, and stop only the server you started.
- **`elf-usage.py` assigns roles in order.** Pass the builder thread first with `--thread-id builder=<id>`, then the others, or the child threads inherit the builder role.
- **Model availability:** Grok providers are disabled in T3. Neon is available through antigravity `gemini-4-neon`.
- **In zsh, split a path list with `${=PATHS}`** when you pass it to `scripts/axe.mjs`.

## Day 10 (Concrete Couch, December 10, 2026)

Haydn picked Fable's "Set by hand" concept and said "some of the alignment stuff is weird."

- **Collage is not composition.** The concept's patches, photo, and tiles each sat on their own inset (16, 24, and 60 px), with stair-step edges at arbitrary x positions and a slim dark gap where the pink patch met the photo. The fix was one container and one twelve-column grid for every section, one step size that lands on a column line, and checking edges at 1440, 1280, 1024, 768, and 390. The kickoff now asks every concept for this.
- **Aligned boxes can still look wrong when half empty.** After the grid fix, the design review's main finding was patches and columns with 270 to 1,000 px of blank color. Size a patch to its content, and don't pair a short heading column with a tall list.
- **`hidden` loses to `display: grid`.** Past event rows stayed visible because a component rule overrode the attribute. Add `[hidden] { display: none !important; }` and test date hiding with the browser clock moved forward.
- **Whole-page captures use reduced motion.** Scroll-pinned sections leave screen-tall blank stretches in a single full-page screenshot, so `pnpm capture` now sets `reducedMotion: 'reduce'` for the `full` frames. The first-screen frames keep motion.
- **The DNS token lives in the Keychain.** Haydn asked for the Cloudflare token to be remembered. It's in the login Keychain as service `elf-cloudflare-dns`, account `rolln.ai`: `T=$(security find-generic-password -s elf-cloudflare-dns -a rolln.ai -w)` inside the command that calls the Cloudflare API. Never print it, write it to a file, or hand it to a child.
- **Codex archives finished rollouts.** `elf-usage.py` now also looks in `~/.codex/archived_sessions/`, so GPT concept and review rows count without `--session`.

## Day 11 (St. Francis Center, December 11, 2026)

Haydn liked two concepts and asked for a blend: one concept's header, the other's content and animations, "cleaned up and deslopped." Then he asked that "the color palette follows best design practice and we're making it as clean and clear as possible for all users."

- **Blends work.** Take the first screen from one concept and the content and motion from the other. Keep only the motion that means something: here, the doors that are real St. Francis Center doors, the light under the door, and the underlines. Write down which part came from which concept.
- **Make "clear for all users" something the build checks.** Give the palette a short list of role tokens, so one color has one job. Declare every text and UI pair the CSS uses, and let `scripts/contrast.mjs` fail the build below 4.5:1 for text or 3:1 for UI. Also check simulated color vision, forced colors, and `prefers-contrast`. Brand orange and teal both fail under white text (about 2.9:1), so they carry dark text or sit behind large type.
- **`overflow: hidden` steals a scroll timeline.** An element with `overflow: hidden` becomes a scroll container, so a `view()` animation inside it freezes partway. Use `overflow: clip`. Day 11's `scripts/check-motion.mjs` catches it by sampling the animation's progress while scrolling.
- **Demo forms must not reach real lists.** A newsletter form on the preview posted to the org's real Mailchimp audience. On preview hosts, link out to the org's own signup page, and keep the real form for the org's domain.
- **An approved hero can stay.** The dusk hero's people are motion-blurred, so "lead with people" is only partly met. Haydn kept it. Clear faces went into the Donate hero, the Get help photo, and every share image instead.

## Day 12 (Respite Care, December 12 and 13, 2026)

The overnight kickoff stalled when the Mac's disk filled. Haydn picked up the next day, chose a second-round concept, opus-alt "Painted Edges," and asked for the full build the same day as Day 13.

- **Ask for a second round when the first five look alike.** All five first concepts opened on the same split hero, and three used the same pebbles-to-boulders stone idea. Two more concepts, briefed to rule out both, produced the one Haydn picked.
- **Don't tie a photo's height to the window when anything overlaps it.** Title photos sized with `100svh` shrank to a strip on 1280×720 laptops, and the painted edge covered children's faces. The fix was a fixed aspect ratio with a minimum height, a focal point for each photo, and a committed map of face boxes that a browser check tests at every width.
- **Big caps headings must never break inside a word.** `overflow-wrap: break-word` on the body split "OPPORTUNITIES" and "CONTRIBUTION" across lines. Set `overflow-wrap: normal` on headings, size each one to fit its longest word, and check that no word spans two lines.
- **Link the Vercel project before the first `vercel pull` in a fresh worktree.** In a checkout without `.vercel/`, `vercel pull --yes` created a new Git-connected project named after the folder, and the next push built in it. Run `vercel link --yes --project elf-<slug> --scope rolln` first.
- **Shoot the Before card's first screen fresh.** The full-page before capture caught the old carousel halfway through a fade. A 1440×1110 shot taken right after the first slide loads shows the old site as a visitor sees it.

## Day 13 (Meals on Wheels of Boulder, December 13, 2026)

Haydn liked the Opus concept's header but said "as you scroll down it feels compact and sloppy," then picked it for the full build.

- **A strong first screen doesn't carry the rest of the page.** Below the hero, the concept had small type, tight sections, and photos dropped wherever they fit. The fix was a bigger type scale (body 19 to 22 px, section heads up to 4.25rem), section spacing up to 10rem, and a column subgrid shared by the timetable rows, so the time, text, and photo line up from row to row. Every brief after that asked for inner pages held to the same scale and grid as the home page.
- **Wide pages can still have narrow text.** The design review's top finding was text squeezed into a few hundred pixels beside an empty column, for example on Volunteer. Give each layout one measure for body text (about 60 to 75 characters), and check it on the longest inner pages at 1440 as well as on the home page.
- **Write the brief for each pass before starting it.** The build, both reviews, and the fix round each got a task file in `sites/<slug>/docs/` saying what was in scope, what was fixed, and what counted as done. Every finding came back as fixed, decided, or accepted, with a reason.
- **X cards come from a fresh first-screen shot.** Cropping a full-page capture to the card's 1440×1110 frame cut the next section's heading in half. A live shot with a 1440×1110 viewport shows the first screen the way a visitor sees it. Load the card HTML from a file with `page.goto`, because `setContent` won't load `file://` images.

## Day 14 (Durango Adult Education Center, December 14, 2026)

Haydn picked GPT's "Side by Side" concept but said "it feels like we're saying learn English to earn your diploma." Then he asked for citizenship tutoring under the English side, a deslop pass, and the full build merged the same day.

- **Two programs side by side can read as one path.** "Earn your diploma. Improve your English." stacked into one sentence on phones, so it read as steps. The fix was an audience label over each half ("No high school diploma?" and "Learning English?"), its own link under each, and a rule between them on phones. Every later brief and review checked every page for wording that joins the two in order. The design review still found one: a story caption, "ESL, then HSE student."
- **Deslop means no invented headings or labels, and no styling added to the org's words.** The pass removed italic accent words from section headings, emphasis added inside a quote, and two labels the concept had invented. The fix round also set every heading in sentence case without changing a word.
- **Lonely headings are the inner-page version of "compact and sloppy."** A heading in a narrow column sat over 400 to 2,300 px of empty space on 27 sections. One system rule fixed it: the heading stays beside its text on wide screens and sits above it on narrow ones.
- **Crawls can carry live credentials.** The org's public ECTS page linked an Apricot auto-login URL, and the crawl kept it in `_links.json`. The site never showed it, but the repo did. Redact such links during the crawl, and fail the build on auto-login or session-token URLs. Squash-merge so main's history stays clean.
- **Move the concept gallery before the build deploys.** The gallery moved to its own project, `elf-<slug>-concepts`, so the site could take over `elf-<slug>` and its demo host.
- **Delegate children branch from the parent's checkout, and a branch can only be checked out in one worktree.** To merge review branches into a build branch that a child still held, merge on a detached HEAD and push to the branch ref.

## Day 15 (La Puente, December 15, 2026)

Haydn asked to "build Neon's concept with GPT's animations and illustrations," then asked for it merged, live on the hub, and the email and X post queued, all the same day.

- **Name every part of a blend.** The build brief listed exactly what came from each concept: Gemini's layout, signboard, seals, type, and palette, and only GPT's valley drawing, sun, wreath, harvest crew, paper grain, and two scroll motions. It also dropped the base concept's own three motions. The design review found the blend intact, with nothing else from GPT carried in.
- **A concept's headings are invented copy too.** The approved concept's section headings ("Get help today," "Your gift meets an immediate need") weren't La Puente's words, and the design review filed them as high. The fix used headings from the org's own site ("Need services?", "Your support changes everything") and each program's name. From now on, every build brief says that up front.
- **Decorative art can hide a page from every automated check.** The valley drawing covered the whole 404 page, but it was `aria-hidden` with `pointer-events: none`, so axe, focus, and overflow all passed. The fix gave the strip its own positioning context and added a check for drawings over content, run on the 404 page too.
- **A crisis audience needs a phone link at every scroll position.** On phones the header now sticks with Call Shelter, Get help, and Donate, and a browser check scrolls every page at 390 by 844.
- **Scroll before a full-page screenshot.** Lazy images below the fold show as empty boxes otherwise, which looks like a broken build.
- **A new Vercel project needs its settings pulled before `vercel build`.** Moving the gallery to `elf-lapuente-concepts` failed with `project_settings_required` until `vercel pull --yes --environment production` ran after `vercel link`.


## Day 16 (Rocky Mountain Raptor Program, December 16, 2026)

Haydn picked GPT's "Under the Cottonwood" concept that morning and asked to "build it out fully and get it ready for release." It was the first single-concept build since Day 13, and the largest site so far: 478 old paths from a WordPress sitemap.

- **A builder "fixes" typos even when the brief says not to.** The build corrected about 20 of RMRP's slips, and some corrections changed facts: an application email became the general inbox, and a board line was dropped. The design review filed it as high. The fix put RMRP's words back, and `copy-check` now compares page text against the crawl. Every build brief should ask for that check from the start.
- **A big WordPress site needs image fetching in scope.** The brief's photo set (63 images) covered the home page and main sections, but not 20-odd ambassador biographies, staff pages, and 75 posts. The build brief allowed plain GETs of image files listed in `_images.json`, and nothing else. Name that exception up front.
- **Old event and archive URLs can be 410.** The 117 past calendar events and the tag, media, and author archives became 410 with reasons, and only two event addresses RMRP still reuses got a 301. A 410 with a reason in the map passes the "no lost paths" rule. A redirect to `/events/` for every old event would not.
- **Phones need the advice link, not only the phone number.** The sticky hotline and Donate bar passed `check-call`, but "When to take action" scrolled away. The check now requires both.
- **Test the owner's build command, not just the release script.** HANDOFF's `pnpm build` skipped the step that writes the redirect and 410 routes. The release script ran it, so the live site was fine. Days 14 and 15 carry the same command and haven't been retested.
- **Card HTML needs `<meta charset="utf-8">`.** Without it the middle dot in "Elf Days 16 · elf.rolln.ai" rendered as "Â·".

## Day 18 (Mt. Carmel Wellness & Community Center, December 18, 2026)

Haydn asked for a blend of the best of all five concepts. He called the first blend "messy and ai sloppy" and the stripped-back second one "plain and boring." Then he went back to GPT's concept, "The Ribbon Hem," and asked for the full site built from it and shipped the same day.

- **A blend can fail in both directions.** Stacking every concept's best motif looked like AI slop, and removing the motifs left nothing to look at. What worked was one concept's look kept whole, with its gaps filled in its own styles. The build brief allowed exactly two motions, the hem and the ribbon, and named the pages each one runs on.
- **A page of flyers is the content, not decoration.** The old Wellness Programs page was 18 pictures of text. Every class became text, with its own phone number, and a "Class is full!" row replaced the register button when the org's flyer said so.
- **A partner's page needs the partner's phone, not the host's.** The design review's only high was on the Salud health pages: the only call button on a phone was Mt. Carmel's class line. The fix put Salud's own number in gold on the first screen and labeled the dock's number "Classes."
- **Some public files are better served byte for byte, with the problems listed for the org.** Mt. Carmel's Beacon PDFs hold Windows profile paths and Constant Contact editor links. Rewriting them would make the preview's files differ from Mt. Carmel's own, so the site serves them unchanged, records their SHA-256 hashes, and lists the fixes in HANDOFF's suggested edits.
- **A long event archive can be mostly 410.** 3,954 of 4,119 old paths were past events or never-read sitemap rows. Each answers 410 with a reason in the map, and the redirect check ran against every row.
- **Child threads inherit the parent's role in `elf-usage.py`.** The concept threads are subagents of the kickoff thread, so listing the kickoff as `builder` after them relabeled them as builder. List the kickoff thread first, then each child under its own role.

## Day 22 (Bikes Together, December 22, 2026)

Haydn picked Opus's "Plus" concept from the morning gallery and said "Build out the opus one." The build, both reviews, and the fix round ran the same day.

- **Assigning a display face and a ground color per model kept the five first screens apart, but not the layout.** Each concept got its own lead photo, headline, face, and ground, and the five read as different sites. Still, all five opened with the headline on the left and one photo on the right, and three of them used rounded photo frames. Name the split hero under "obvious moves to avoid" next time, or assign one model a layout with no photo column.
- **Check a scroll-drawn mark's in-between states, not just its start and end.** The plus drew its crossbar, then its upright, each scaling along its own length. A plus near the foot of the first screen sat part-drawn on load as a lone pink slab, and it showed on the X card. `check-motion` passed because it tests progress, not shape. The fix scales the whole mark from its center, so every in-between state is a smaller plus. Shoot a first screen at 1440 by 1110 (the card's window) as well as 1440 by 900 before calling motion done.
- **Fix rounds can say "fixed" without changing what you see.** The fix round reported D18 (the detached upright mid-draw) fixed, but the first-screen slab was a different state of the same mark. Look at the X card before calling the after set final.
- **`elf-usage.py` order still matters.** Listing the kickoff thread last as builder relabeled all five concept threads and both reviews as builder (the Day 18 lesson again). List the kickoff first.

## Day 23 (Western Museum of Mining & Industry, December 23, 2026)

Haydn picked Opus's "Post & Beam" concept and said "Go with Opus, add Fable's big Marcellus type." The build, both reviews, and the fix round ran the same day, and he said "Ship it."

- **A blend can be one part of a concept.** Taking only Fable's display face onto Opus's frame kept the site whole. The build brief named exactly what came in (Marcellus SC, set full width the way Fable sized its phrase heads) and listed everything from Fable that didn't. The design review found nothing else from Fable or the other concepts.
- **Big display type needs a height rule, not only a width rule.** Fitting each head to its longest word made the first heading fill the first screen on 22 of 50 pages at 1440 by 900, and Purchase Tickets sat 4.3 screens down. The fix kept the big cap for heads that set in one or two lines, stepped heads of three or more lines down to 7.5rem, and added a check that every inner page's title, lede, and first action fit the first screen. Sentences set as headings became ledes, with a 12-word limit on big heads.
- **Size a first-screen headline by height too.** The home headline was sized by width only, so on a 1280 by 720 laptop only 32 px of the lead photo showed. `clamp()` with a `vh` term, a recrop that puts faces in the photo's top third, and a check at 1366 by 768 and 1280 by 720 fixed it.
- **A private page in the sitemap needs every crawl output cleaned, not just its text.** The kickoff blanked the private volunteer calendar's text but kept its links and index records, which named booked school groups with dates, and the security review filed it as high. The crawl scripts now skip a private path and everything under it in both passes, the inventories keep only a routing record, and a build guard fails on any record beyond it. The pushed branches carried the old commit, so the day was squash-merged and its branches deleted.
- **Don't let a photo caption a role the org never paired it with.** The Volunteer page put children's photos under volunteer jobs the museum limits to adults. The six areas went back to the museum's plain list, with only the photos from the museum's own Volunteer page.
- **Pin each action link to its own destination.** The build checked that booking links were on FareHarbor, but an editor could still point Museum Tickets at the membership item and the build passed. Each action now has one allowed destination, and a test swaps them.

## Day 24 (Colorado Therapeutic Riding Center, December 24, 2026)

- **Test the menu in both directions.** At phone width, CSS moved the links below Donate, but keyboard focus still reached them first. The Menu button now comes last in the header, just before the drawer. At 320 px, check that Menu fits and that both Shift+Tab from the first link and Escape return focus to Menu. See the [design review, D1](../sites/ctrc/docs/design-review.md#findings).
- **Give entries without portraits their own layout.** On [Meet the Herd](https://ctrc.elf.rolln.ai/meettheherd/), short profiles beside tall portraits left about 450 px of blank space. Six horses now appear in the portrait grid, and the other eleven have a compact list underneath.
- **Choose the icon independently of the button color.** The primary green button originally put a donation heart on phone calls and applications. [All in Stride](https://ctrc.elf.rolln.ai/equine-assisted-mental-health/) now gets a phone icon and the partner's name, so visitors can tell which number reaches the counseling provider.

## Day 25 (Manna Soup Kitchen, December 25, 2026)

- **End every dotted leader in a fact from the org.** The "On the Menu" rows ran out of real prices, so the builder filled them with words like "email", "one hour" and "start here". Fable flagged these as decoration. A row now gets dots only when it ends in a cost, a status, an hour or a phone number. See [Contact](https://manna.elf.rolln.ai/contact/).
- **Put the address above the photo on pages people use to find food.** On [Take-Out Meals](https://manna.elf.rolln.ai/take-out-meals/) the photo pushed the address and phone below the first screen at 1280×720. The band now comes first, and the browser check fails if those links fall below the fold at any test size.
- **Use the org's own portraits.** The first build dropped staff and board photos, which Manna already publishes. [Staff](https://manna.elf.rolln.ai/manna-staff/) and [Board](https://manna.elf.rolln.ai/board/) now show 29 faces.
- **Give seasonal sections an end date.** "Garden Volunteer Days are back!" had no dates and conflicted with a paused-enrollment note. The section now ends with the season, and the destination check allows its pinned links to be missing.

## Day 26 (Posada, December 26, 2026)

- **Check that scroll drawings move in the built site, not only in dev.** The CSS minifier merged `animation-timeline` into the `animation` shorthand, which browsers reject, so every drawing on [Posada](https://posada.elf.rolln.ai/) stopped without an error. `cssMinify: false` in `astro.config.mjs` fixes it, and `check-browser.mjs` now fails if a drawing isn't tied to the scroll.
- **Read the signs in a photo before the first commit.** One photo had children's first names on a sign, and two showed the full names of people being remembered. This repository is public, so smoothing the names out later didn't remove them from the history. Zoom in on every sign, sheet, and name tag while choosing photos, and leave the original out of Git.
- **Start from what people came to do.** The first concepts looked good and still left Haydn asking what a visitor should do and how. What worked was one repeated layout: a name, one sentence, and one action on the left, with the details in rows on the right.
- **Give photos four sizes.** With only 900 and 1600 px files, phones loaded too much. Adding 480 and 1200 px cut [Our Programs](https://posada.elf.rolln.ai/programs/) from 703 to 482 KB on a phone.
- **Check the usage tally for resumed sessions.** When a Claude Code session resumes, its new log starts with a copy of the old one. `elf-usage.py` counted both, which put Posada at 121.5 million tokens instead of 96.4 million. It now counts each message once across all sessions. No earlier day showed matching sessions.

## Day 27 (Poudre Wilderness Volunteers, December 27, 2026)

Haydn picked GPT-6.3 Astra's "Crosscut" and said "Build out the astra one completely."

- **Check an org's links one at a time, slowly.** A link check sent 12 requests at once to pwv.org, and after about 90 its server stopped answering this Mac. About 560 PDF links then couldn't be checked live. Use one request at a time with a pause, stop at the first refusal, and check against the saved crawl first.
- **Zoom in on every imported news photo, not only the chosen ones.** Seventy-odd posts came in by script, and one photo showed children's names on their tags. The security review caught it after the push. A bulk import needs the same name check as the main photos, before the first commit.
- **Read PDF text against the picture of the page.** One trail PDF had hidden text left over from another trail, and it contradicted the leash rule people can see. Special characters in seven mileage tables also came out wrong. Compare the extracted text with the rendered page, and keep hand fixes in a data file.
- **Put a safety notice where the decision is made.** North Fork's predator warning first appeared below 62 rows. It now shows on the trail's page, in its row, and above the finder.
- **A page that loads isn't always the right page.** A sponsor's old domain answers normally and sends people to an unrelated site. Check the title and final address, not only the status code.
- **Count every account's sessions.** The build ran on a second Claude account, which `elf-usage.py` couldn't find. It now takes `--session ROLE=PATH`.

## Day 28 (Picketwire Players, December 28, 2026)

Haydn picked Opus's "Curtain call" in the third round and said "work to unslop it -- not enough spacing, too many fonts/sizes/etc."

- **Three rounds came from one shared skeleton.** Haydn said the first set was "all starting to feel the same again." Give each model a different kind of page, not a different style of the same page.
- **Different still has to be easy.** The second set was distinct and "REALLY hard to use." Click through every concept before showing it.
- **Set the type limits first, then check them in the build.** One typeface, four sizes, one spacing scale, and four colors fixed the slop complaint. The browser check fails on a fifth size or a second typeface.
- **Never commit copied page text.** Old posts can name children and private phone numbers. Ignore the crawl folder in Git before the first commit.
- **Don't replace a running or finished entrance animation on hover.** When the pointer leaves, the browser starts the entrance again, and people vanished for up to a second. Use a transition on a separate property, and test the moment the pointer leaves, not only the hover.

## Day 29 (Carousel of Happiness, December 29, 2026)

Haydn picked GPT's "Never carved before" and asked for it to be built out.

- **Keep an organization's private problems out of the public repository.** The first suggested-edits file listed pages the Carousel should hear about privately, and it was pushed before they knew. Write anything like that in a private note, and say only "sent privately" here.
- **An approved list of addresses isn't enough.** It let "Donate now" go to another approved page. Save every outside link as page, words, and address, and stop the build when one moves (`sites/carousel/scripts/check-output.mjs`).
- **Check enlarged text for overlap, not only for sideways scroll.** Absolutely placed words slid over the headline at 150%, and the scroll check passed.
- **Keep login pages out of live security checks.** Requests for WordPress sign-in addresses made Vercel's firewall block this Mac for a while. Test those against the built route rules.

## Day 31 (Rio Grande Headwaters Restoration Project, December 31, 2026)

Haydn picked Fable's "The repair record" and said "I like the fable version. Build it out completely."

- **Read every whiteboard and flip chart, not only signs and shirts.** A classroom photo showed a whiteboard of attendees' full names and a flip chart with what looked like a network password. It was checked for signs and tags but not read, and the security review caught it after the push. Zoom in on every writing surface before the first commit.
- **Every task page needs its task on the first screen, not only the home page.** At 750 and 390 px, the landowner, volunteer, and giving pages opened on a title, a sentence, and a large photo. A "who to contact" field sat in the YAML and nothing rendered it. Check each task page's first screen at both widths, and render every schema field or delete it.
- **Check the heading scale on a phone.** Section headings were 28 px under a 26 px page title at 390 px, so the first section read as the title. Size section headings down below 45em, not just the display size.
- **Measure a scroll-tied motion when its subject is fully in view.** With a `cover` range the wipe was half done before the "Before" photo was fully on screen, so the before was never seen whole. A `contain` range starts it at 0%.
- **Run the cutover build before handoff.** A self-test that checked a sign-in address on the demo also ran on the real domain, so the build for riograndeheadwaters.org failed every time. Build once with the real `SITE_URL` and `INDEXABLE=1`.
- **Split a thread's runs when it did two jobs.** The kickoff and the build ran in one thread. `art-direction=THREAD@1-5` and `builder=THREAD@6-8` keep them apart. The kickoff's own log still had to be passed with `--session`, because the thread's later session took its place.
