# Elf Day build standard

This is the shared quality bar for every December rebuild, including the hub at `elf.rolln.ai` and day one, WeeCycle. It is not a visual template. Each site is custom: stack, brand, illustration, animation, and motion are chosen to fit that organization so the site feels alive. The only shared pieces are this standard, the review process, and the handoff docs.

**Scope:** Elf Day serves nonprofits along Colorado's Front Range, from Fort Collins and Boulder through Denver to Colorado Springs and Pueblo, not only Denver. The candidate pool is in [docs/upcoming-days.md](docs/upcoming-days.md). It is a list of candidates, not a schedule. Practical lessons from day one are in [docs/LESSONS_LEARNED.md](docs/LESSONS_LEARNED.md). Read both before starting a day.

A build is not shipped until the design red team and the security red team have run, their findings have been fixed, and the repo contains `docs/design-review.md`, `docs/security-review.md`, and `HANDOFF.md`.

## What every site must do

- Reuse the nonprofit's own content, photos, logo, and stories. Do not invent new copy. Rearrange, tighten, and design around what they already published.
- Lead with clear calls to action (usually "I need help," "Donate," and "Volunteer") that are obvious on mobile and desktop.
- Be modern, usable, fast, and accessible. Feel custom and alive: original graphics, typography, and motion (scroll, hover, and micro-interactions) that fit the brand. Honor `prefers-reduced-motion` and do not block first paint on heavy animation.
- **Inventory before the first preview.** List every form, embed (donation widget, calendar, map, video, newsletter signup), and outside link (shop, store, registration, payment) on the live site before design starts, and record what each becomes in `HANDOFF.md`. A preview is not done while any of them is missing or silently dropped.
- Ship as a complete, maintainable project, not a demo mock. Include local run instructions, deployment, CMS and auth ownership, and a maintenance path.

## No AI-slop design

This applies to every Elf Day build, including the hub. A site that looks like it came out of a generator has failed the brief, however clean it is.

### Banned patterns

Each pattern that shows up is a design-review finding. It is **high** severity if it defines the page (the first screen, a page's main element, or a system used everywhere). It is **medium** if it shows up in one section.

- Generic purple, blue, or indigo gradients and glowing blobs.
- Glassmorphism used as the default layout: frosted panels, backdrop blur, translucent cards stacked everywhere.
- The stock landing-page skeleton: a centered hero, then three icon feature cards, then a CTA band.
- Emoji or checkmark bullet lists.
- Inter, or system fonts only, with no typographic point of view.
- Gratuitous sparkles or stars, and floating-orb backgrounds.
- Stock marketing copy ("Empower", "Unlock", "Seamless", "Elevate", "Revolutionize") and marketing prose heavy with em dashes. Sites reuse the organization's own content and never invent copy.
- Default shadcn or Tailwind template looks: uniform `rounded-2xl` cards with soft shadows, identical card grids, interchangeable SaaS-starter chrome.
- Fake testimonials or stats, and meaningless abstract 3D illustrations.
- Animation that has nothing to do with the organization: generic fades, orbiting rings, particle fields, or any motion that could be dropped onto another site unchanged.
- Uppercase, letter-spaced eyebrow labels over every section.
- Numbered 01–04 circles or rings marking steps or paths.
- Rows of equal-width text cards, and paired pill buttons repeated in every section.
- Ledes or intros wrapped in quote marks.
- Wordy pages. A home page over about 450 words, or one whose purpose isn't clear in five seconds, reads as slop even when every word is the organization's own (Day 8).

### Required instead

Lead with imagery, scrolling, and clear calls to action. These are the principles Haydn approved on Day 8 (see `docs/LESSONS_LEARNED.md`, "Day 8"). They are not a template. **Every site must look and feel different** from every earlier day: its own layout, type, palette, and motion, drawn from that organization's people, place, and brand. If a new site could pass for Full Circle with the photos swapped, it has failed the brief.

- **The headline says what the organization does,** in its own words. Don't lead with the organization's name or its vision statement.
- **Real photography carries the page:** full-bleed photos of the organization's own people and places. On phones, keep text off faces by showing the photo first and the copy below it on a solid brand color.
- **Scroll-driven motion invented for this site's content.** Day 8's hero zoom, word light-up, stacking cards, drifting rows, and parallax were right for Full Circle. They are examples, not a kit to reuse. Keep it CSS-only and behind `prefers-reduced-motion`.
- **One solid button per block,** plus one or two text links. The header and phone dock hold only the top one or two actions.
- **Keep the brand's display face and colors.** A neutral, hairline editorial look read as "boring."

Every build writes a short, brand-specific rationale for its type, color, layout, and motion, tied to that organization's identity, audience, and its own content and imagery. Put it in the design review (`docs/design-review.md`, "Brand rationale").

### Checks every design review runs

These came from Haydn's WeeCycle review rounds (see `docs/LESSONS_LEARNED.md`). Check each on desktop and on a phone:

- Nothing left over that reads as generic or "AI future": a stock hero, generator gradients, or type with no point of view.
- Balance and modern type: no dead gaps in a column, and a typeface pairing that feels current for the organization.
- Every step in a process or journey has its own visible heading. No step is a photo or a caption alone.
- No drifting or auto-scrolling marquees (partner logos, sponsors, quotes). Use a static, readable list or grid.
- Generous spacing, especially between the header and the first heading.
- The phone first screen isn't jammed: the headline is small enough to breathe, the gaps are clear, and side-by-side path cards stack below about 1100 px (tablet width).
- Captions, crossfades, and scroll-linked photos never overlap or stack. Only one caption is visible at a time.
- Accent marks such as underlines and scribbles never recolor the type they decorate. Scroll-tied color is fine, and with `prefers-reduced-motion` the accent is static.

Apply the swap test to each choice. If it could move onto a generic SaaS site or another nonprofit's site and nobody would notice, it isn't specific enough. Change the choice, or write down why it stays.

## Writing rules (every site)

Haydn's rules for all copy we write: page text, headings, buttons, alt text, meta and share text, data files, PR descriptions, HANDOFF and docs.

- **Always use the Oxford (serial) comma.** Write "food, clothing, and showers", not "food, clothing and showers". This applies to "or" lists too.
- **No em dashes.** Don't use "—", or a spaced en dash (" – ") in its place. Use a comma, period, colon, or parentheses instead. Number ranges may use an unspaced en dash ("9am–1pm") or "to".
- **The organization's own words stay as they wrote them.** Don't silently correct quotes or verbatim copy. List each one in the site's HANDOFF.md under "Suggested edits" so the organization can decide.

## Design and art-direction process (required)

Every Elf Day design critique, art-direction pass, and visual rebuild — the hub, WeeCycle, and later days — must be done by **Claude Opus 5.5** or **Fable 5.2** (use Fable when it is not at its weekly cap; otherwise Opus). Do not use Grok or Codex for design, art direction, or visual review.

Before choosing or approving a visual direction, run a **Firecrawl reference scan** of current best-in-class sites (about 15–25). Pull from current Awwwards Sites of the Day or Year, Godly, Siteinspire, Minimal Gallery, and Lapa.ninja picks, plus standout work from studios such as Locomotive, Studio Freight, Basement, Resn, Active Theory, and Pentagram, and from Apple, Linear, Stripe, Teenage Engineering, and Nothing. Save screenshots and a short pattern analysis under `design-references/` (or the site's `docs/` folder) and give them to the Opus or Fable thread as inputs. Use the references to aim, not to copy. The direction still has to fit that organization's brand, content, and audience, and must pass the AI-slop audit.

### Style board

Each build's art direction pulls at least one idea from the shared style board in [`/style-board/`](style-board/) (see `style-board/README.md`) when it fits the organization, and never in a way that breaks the AI-slop rules above. Name the borrowed idea, and why it suits this organization, in the design review's brand rationale. If nothing on the board fits, say so there.

## Science-led design (required input)

Every day's design, and every design review, uses [docs/science-led-design.md](docs/science-led-design.md) as a standing input next to the art direction and the AI-slop rules. Those principles come from Science Says (tested, published findings), and Haydn asked that Elf Day designs lead with them.

- **Lead with people.** First screens show identifiable people (families, volunteers, staff) with genuine smiles, not logos, warehouses, or abstract graphics. WeeCycle set the standard; every later day and the hub follow it.
- Apply the brief's rules where they fit the organization's own content: gift framing, the concrete impact of one gift, precise numbers, three related claims, statement headlines, rounded buttons and photo frames, honest eligibility, and words that match the picture.
- Never invent statistics, stories, or quotes to satisfy a rule. If the organization hasn't published the number or the story, leave the rule unapplied and note it in the review.
- The design review includes a "Science-led check" table (see `templates/docs/design-review.md`): each rule that applies, where it's met, and what's deferred.

## Demo hosting, open source, and the series (required)

### Where things live

- **Hub:** https://elf.rolln.ai/ (Vercel project `elf-day-hub`). The hub may be indexed.
- **Each demo:** `https://<slug>.elf.rolln.ai/`, for example https://weecycle.elf.rolln.ai/. Each lives in its own Vercel project, attached with a DNS-only CNAME `<slug>.elf` in the `rolln.ai` Cloudflare zone, pointing at the project-specific target Vercel shows (see `docs/domain-cutover.md`).
- **Demos stay noindex on every demo host,** both `*.vercel.app` and `*.elf.rolln.ai`, with both the robots meta tag (`noindex, nofollow`) and an `X-Robots-Tag: noindex, nofollow` response header. Match the header on every host the project serves, not only `*.vercel.app`. Never set noindex on the nonprofit's own domain, and never redirect it.
- **Links:** the hub's day file points `demoUrl` at the `*.elf.rolln.ai` host, not the `*.vercel.app` one.
- **Analytics:** the hub at https://elf.rolln.ai/ is tracked with [Umami Cloud](https://umami.is/) for visitor counts. Umami sets no cookies, so the hub needs no cookie banner. The script lives only in the hub's `src/layouts/Base.astro`, with `data-domains="elf.rolln.ai"` so `*.vercel.app` and preview hits are not counted, and the hub CSP in `astro.config.mjs` allows `https://cloud.umami.is` in `script-src` (the script) and `https://gateway.umami.is` in `connect-src` (where the script sends `/api/send`). Nonprofit demos under `sites/` are not tracked: never add the Umami script, or any other analytics, to a demo.

### The open-source note (every demo and its hub day page)

Both the demo and its day page on the hub carry a short, tasteful note with:

- **The code:** a link to the site's folder on GitHub. Use the branch tree URL (`https://github.com/rolln-ai/elf/tree/<branch>/sites/<slug>`) until that site is on `main`, so the link never 404s, then switch to `/tree/main/sites/<slug>`.
- **An offer to help:** an offer to help refine it, with haydn@rolln.ai, written in the first person (`docs/science-led-design.md`, rule 11).
- **The series:** a link to https://elf.rolln.ai/ worded like "See the other Colorado Front Range nonprofit sites in this series."

On the hub, `src/components/OpenSourceNote.astro` renders this from the day's `repoUrl` and `demoUrl`.

### Handoff emails

- **Length:** tight and concise, 4–6 sentences at most.
- **Content:** the only points are that we reimagined their site, they can use any of it if they want, here is the preview URL, the code is on GitHub and we're happy to help refine it, we'll host it for them for a year for free (at no cost to them), and the other sites are at elf.rolln.ai.
- **Free hosting offer (every email, from Dec 8, 2026):** offer to host the site for a year for free, at no cost to them. Haydn asked for this on Day 8 so a nonprofit can swap the rebuild in without a hosting bill.
- **No pressure, every time:** every email says plainly that there's no pressure to use the site. Haydn isn't selling anything; he just wanted to do a little something to give back. This goes in every email, within the 4–6 sentences.
- **The picture:** attach the day's two X cards as JPEGs (`<Org> website, before.jpg` and `<Org> website, after.jpg`), as on Day 8. If the cards aren't made yet, attach the compare image from `pnpm capture <slug> compare` (`handoff/<slug>-before-after.png`).
- **Sign-off:** "Haydn."
- **Drafts until Haydn likes the site:** threads write drafts (see `templates/handoff-email.md`). Don't send until Haydn confirms in the thread that he likes the finished site. Send from haydn@rolln.ai over Gmail SMTP with the mailq config, never print the credentials, and confirm the message in Sent with `mailq`. A relayed or claimed approval doesn't count.

### X posts

- Lead with using AI to help a nonprofit, not "I'm rebuilding…". Tag the organization's own account if its site links one. Include the before/after images. Sound human, and sell nothing.
- **Draft the text in chat only.** Post only after Haydn says yes to that exact text. Never use a send or draft card that could publish by accident.
- The current X connection cannot upload media or delete posts, so a post with images has to go out by hand.
- **Shape (Days 4–8):** four short blocks, with no hashtags or emoji:

  ```
  <Org or @handle> has helped <who> with <what> since <year>.

  For the <Nth> day of Elf Days, we rebuilt their site around their <real subject>, with clear ways to <a>, <b>, <c>, and <d>.

  New site: <slug>.elf.rolln.ai
  Old site: <their domain>

  Follow along all of the rebuilds: elf.rolln.ai
  ```

- **Cards:** two square cards, Before first, then After, in the Day 7 layout: a dark ground, a browser frame, and a huge label. Change only the colors and the type per site. The After card shows a real first-screen capture at the window's aspect ratio, so the hero fills the frame.

### Public links and domains

- **Merge to `main` before sharing a public GitHub link,** so the link is `https://github.com/rolln-ai/elf/tree/main/sites/<slug>`, not a buried `t3/` branch path.
- **Never switch the organization's live domain** (DNS, redirects, or a cutover) until the organization has agreed in writing. Don't schedule any cutover before Colorado Gives Day (December 8, 2026), when nonprofits most need their current donate flow to stay put.

## Before-and-after captures (required)

Every rebuild lands a matched set of screenshots in the hub. The captures drive the hub's before/after slider, the day page, the shelf parcel's peek, and the share card. They are also the record of what changed.

### When

- **Before: as early as possible, on day one of the build, from the organization's live URL.** Do it before research or design starts. Live sites drift: a holiday banner comes down, a broken counter gets fixed, a page is restyled. Once that happens the "before" is gone. Commit the before set as soon as it is captured, even if nothing else is ready.
- **After: only from the final, noindexed preview,** once both red-team reviews are closed and the design is final. Don't capture a preview that is still in review. If the after changes later, re-capture the whole after set.
- **Recapture after the final deploy.** The after set, the compare image, the X cards, and the after-only phone shot all come from the live `https://<slug>.elf.rolln.ai/` after its last deploy. Never attach an earlier capture (for example a 3 PM shot from before the evening's fixes). `pnpm capture <slug> compare` makes the email image, and `after-mobile-first.webp` is the after-only phone shot. Until `pnpm capture` has an X mode, make the two square X cards (`handoff/<slug>-x-before.png` and `handoff/<slug>-x-after.png`, 1600×1600) from the same fresh captures. See "X posts" for the layout.

### How

From the hub repo root:

```sh
pnpm install
pnpm capture <slug> before https://<org-live-site>/
pnpm capture <slug> after  https://<slug>.elf.rolln.ai/
pnpm capture <slug> compare        # handoff-email image → handoff/<slug>-before-after.png
```

`compare` puts the old homepage's desktop first screen (1440×900) on the left and the rebuild's on the right, on a quiet off-white card with small "Before" and "After" captions (and each site's host) above the screenshots. The PNG is 1600 px wide and kept under 1 MB. Run it whenever the after set changes, and attach it to the handoff email.

`scripts/capture.mjs` drives headless Chrome through Playwright and captures four images per phase:

| Device | Viewport | First screen (`first`) | Full page (`full`) |
| --- | --- | --- | --- |
| `desktop` | 1440×900 | viewport only, at 2× pixels | whole scrolled page, at 1× |
| `mobile` | 390×844, touch, mobile UA | viewport only, at 2× pixels | whole scrolled page, at 1× |

First screens are taken untouched, the way a visitor first sees the page. Full pages are taken after scrolling top to bottom, so lazy images and scroll-triggered sections (counters, reveals) load. Smooth scrolling is turned off so nothing is caught mid-scroll. Pages taller than 16,000 px are cut at that height and the manifest records the original height.

Files land in `src/content/days/<slug>/captures/`:

```
before-desktop-first.webp   before-desktop-full.webp
before-mobile-first.webp    before-mobile-full.webp
after-desktop-first.webp    after-desktop-full.webp
after-mobile-first.webp     after-mobile-full.webp
captures.json               (URL, final URL, page title, time, viewport, DPR, size, SHA-256 per file)
```

Name pattern: `<phase>-<device>-<frame>.webp`, where phase is `before` or `after`, device is `desktop` or `mobile`, and frame is `first` or `full`. Files are WebP at quality 82. The hub build serves them as AVIF with WebP fallback at responsive sizes. Commit the WebP files and `captures.json`, not raw PNGs.

If a site blocks headless Chrome or Playwright can't get a faithful first screen (bot walls, consent overlays that only clear in a real browser), Firecrawl's screenshot API is the fallback. Save its output under the same names and note it in `captures.json` or the day's `HANDOFF.md`. Never retouch a capture, and keep consent banners and broken widgets in the before: they are part of what the rebuild fixes.

### What the hub does with them

- **Day page:** a desktop/phone switch over a draggable slider of the first screens, plus a "whole page" view of the full captures. Until the after set exists, it shows the before alone with a "still on the workbench" tag. The after is only captured from the final preview, so the slider appears as soon as it lands, even before the day is `published`.
- **Wall and hero:** a published parcel shows the after's desktop first screen peeking out of the box.
- **Share card:** the phone first screens side by side in wooden frames, labeled Before and After, once the after set exists, and the before with a "still on the workbench" tag until then. Phone first screens are used because they show each site's whole headline; don't crop a desktop shot through its type. The card's file name changes when the captures or the card layout change.

## No lost paths: URL map and redirects

A rebuild replaces a site people have linked to for years: search results, flyers, partner pages, PDFs in grant files, bookmarked donation forms. Every old path has to keep working or go somewhere specific. This applies to every nonprofit rebuild. The hub is a new site with no old URLs, so it skips the map but still runs the link check (see below).

### Crawl the live site first

Before building pages, collect every public URL the current site serves:

- Every `sitemap.xml` and sitemap index (also check `robots.txt` for `Sitemap:` lines).
- Every link in the header, footer, and mobile navigation, followed one level deep.
- PDFs and other documents (annual reports, forms, flyers), images linked as pages, and anything under `/wp-content/uploads/` or the CMS's media path that is linked from a page.
- Blog posts, news, events, and campaign pages, including paginated archives, category and tag pages, and date-based slugs.
- Donation, volunteer, and sign-up pages, including third-party embeds that have their own on-site path.
- Variants people actually use: with and without a trailing slash, upper and lower case, `www` and apex, `index.html` and `.php` forms, and old query-string URLs (`?page_id=12`, `?p=345`).

### Write `docs/url-map.csv`

One row per old path, using the template in `templates/docs/url-map.csv`. Each row gets exactly one status:

- `kept`: the same path exists on the rebuild and returns 200.
- `301`: a permanent redirect to one **specific** new page with the same content or purpose. Put the target in `new_path`.
- `410`: the content is truly gone (an event that ended years ago with no archive, a retired program). Say why in `notes`.

Never blanket-redirect old paths to the homepage. A redirect to `/` for content that moved is treated like a 404. If nothing on the new site matches, either keep the page, add it, or mark it `410` with a reason.

### Implement and prove it

- Implement every `301` and `410` in `vercel.json` (`redirects`, or `routes` with a status) or in the framework's redirect config (Astro `redirects`). Prefer exact paths over wide regex rules, and keep the map and the config in sync.
- Each redirect is one hop. Old path → final 200 page. No chains (old → interim → final), no redirect to a page that itself redirects, and no trailing-slash bounce on top of a 301.
- Run a script against the preview (template: `templates/docs/redirect-check.md`) that requests every old path in the map with redirects disabled and proves each one is either a 200, a single-hop 301 whose target returns 200, or an intentional 410. Zero 404s, zero chains.
- Commit the script output (or a summary with the run date and preview URL) as `docs/redirect-check.md`.
- `HANDOFF.md` points to the map and explains how to re-run the check after the domain is cut over.

### The hub

The hub has no old site, so it needs no `url-map.csv`. It still has to prove that its own internal links, share-card URLs, sitemap URLs, and day routes return 200 with no redirects. The hub's `pnpm check:links <base-url>` does this. Record the result in `docs/redirect-check.md`.

## Tech, CMS, and auth

Pick the stack that fits the organization. Do not default to one framework for every site.

When the site needs a CMS or accounts, use open-source tools the nonprofit can take with them at no license fee:

- **What the CMS must cover:** every piece of content staff change during the year, at least events and distribution dates, news, partners, and the home page's own copy. Past events hide automatically by date, so nobody has to delete them.
- **Default for brochure and program sites:** a static or hybrid site (Astro is a strong default) with a git-based CMS such as [Decap CMS](https://decapcms.org/) or [Tina CMS](https://tina.io/). Content stays in the repo, hosting can stay free, and staff edit through a simple admin UI. Prefer this unless the site truly needs a database.
- **When the site needs roles, member or volunteer accounts, or structured operational data:** [Payload CMS](https://payloadcms.com/) (open source, TypeScript) with a database the nonprofit can own (for example Postgres on Neon or SQLite for very small installs). Use Payload's auth, or another open-source auth library such as Better Auth or Auth.js, not a paid lock-in the org would lose when the gift is handed over.
- Record the CMS and auth choice, why it was picked, and how to own it in `HANDOFF.md`.
- The hub may be simpler (a data file or git-based CMS is enough) but still follows this standard, including the red-team passes.

## SEO, AEO, social, and speed

Dial every page, including the hub and every demo, for search, AI search, sharing, and PageSpeed:

- Unique titles and meta descriptions; logical heading structure; canonical URLs; an XML sitemap; `robots.txt`.
- Open Graph and Twitter/X share images (custom, not a generic screenshot crop), with correct dimensions and alt text.
- Structured data that matches visible content (Organization, WebSite, and other types only when the content supports them). For AEO, put key facts in clear prose and headings, and add FAQ or HowTo schema only when that content already exists.
- Images compressed and correctly sized; modern formats; fonts and JavaScript that do not wreck mobile performance.
- Target a strong mobile PageSpeed / Lighthouse performance score (aim for 90 or above on the production or preview URL). Fix anything that would make the page feel slow or jumpy (layout shift, blocking scripts, huge heroes).

## Noindex on demo sites

Every nonprofit demo must be noindexed so it never competes with the organization's own SEO. Use both:

- a robots meta tag, `noindex, nofollow`
- an `X-Robots-Tag: noindex, nofollow` response header, on every host the demo answers on: `*.vercel.app` **and** `<slug>.elf.rolln.ai`

Check both hosts with `curl -sI https://<slug>.elf.rolln.ai/ | grep -i x-robots-tag`. Never noindex or redirect the nonprofit's own domain. The hub at `elf.rolln.ai` may be indexed. `HANDOFF.md` must tell the nonprofit how to remove the noindex tags if they cut the rebuild over to their own domain.

## Red-team passes (required before ship)

Run these on the hub and on every nonprofit site, including WeeCycle. Prefer a **separate T3 thread** for each pass so the critic is not marking its own homework. If a full second thread is impractical, a distinct critic pass in the build thread is the fallback, but it must still produce the same written review and a fix round.

Count design-review and security-review thread usage toward that site's `usage.json` with their roles (`--role design-review`, `--role security-review`). See "Token ledger" below and `token-tracking.md`.

### 1. Design critique, then fixes

A separate T3 thread (title like `Elf Day: weecycle design review`) reviews the running preview, not just the code. It must cover:

- Visuals and brand fit (typography, color, imagery, custom graphics)
- UX and information architecture, especially on mobile
- Calls to action (clarity, placement, contrast, language taken from their content)
- Accessibility (contrast, keyboard, focus, headings, forms, alt text, `prefers-reduced-motion`, zoom)
- Motion and "aliveness" (does it feel custom and alive, or generic and noisy? is it fast and safe?)
- SEO/AEO and share imagery as they appear in the design (titles, social cards, heading structure)
- An AI-slop audit against every banned pattern in "No AI-slop design", plus a check of the written brand rationale against the swap test
- A science-led check against `docs/science-led-design.md`, starting with "lead with people"

The reviewer files findings in `docs/design-review.md` (severity, evidence, recommendation). The build thread then fixes them. Do not ship with open high-severity design issues. If something is deferred, say why in the review doc.

### 2. Security review, then fixes

A separate T3 thread (title like `Elf Day: weecycle security review`) reviews the repo, config, preview, and deploy path. It must cover:

- Auth (sessions, cookies, CSRF, password reset, OAuth, role checks, account enumeration)
- CMS (admin URL, who can publish, preview tokens, webhooks, editorial roles)
- Headers and CSP (Content-Security-Policy, HSTS, frame protection, referrer and permissions policies, `X-Robots-Tag` on demos)
- Dependencies (known vulnerabilities, unpinned or abandoned packages, supply chain basics)
- Secrets (nothing committed, env examples only, keys rotated if they ever leaked)
- Forms and spam (validation, rate limits, captcha or equivalent, no open mail relays, no data leaked in errors)
- Admin exposure (admin not public without auth, no debug or directory listing in production, no preview or draft URLs that leak)

Findings go in `docs/security-review.md`. The build thread fixes them. Do not ship with open high-severity security issues.

## Token ledger on every day page (required)

Every day page on the hub shows what the build took, as a per-role, per-model ledger. It shows as soon as the day has usage data, even while the day is still `building`.

- **Source:** the day's `usage.json`, written by `elf-usage.py` and copied into `src/content/days/NN-<slug>.json` by `pnpm days:sync <slug>`. The hub never reads `usage.json` at build time, and nobody edits the numbers by hand.
- **Five roles.** Pass every thread with its role: `art-direction` (every art-direction pass), `builder` (the build thread, any thread it replaced, and its subagents), `design-review` (every design-review pass), `security-review`, and `hub` (hub turns attributable to this day; see the rule below). Example: `python3 elf-usage.py --slug <slug> --title <Name> --role builder --thread-id <id> --role design-review --thread-id <id> … --thread-id hub=<hub-thread-id>@<runs> --out sites/<slug>/usage.json`.
- **Each row** is one (role, model) pair: model display name, harness (T3 Code for these builds), input, output, cached (cache reads plus cache writes), and the dollar equivalent at the public API list rates in `elf-usage.py`. A total row closes the table.
- **Model names come from session metadata** (`message.model`, `model`, `executedModel` in the Claude Code and Codex logs), mapped through the explicit `MODEL_NAMES` table in `elf-usage.py`. Never guess a model. An id missing from the table is shown raw, a missing model shows as "unknown", and a model with no public list rate is listed in `unknownModels` and left out of the dollars.
- **Hub work for a day:** count only hub-thread turns that were clearly for that day's hub content: its before or after captures and recaptures, its day file, its share card regenerated from its captures, and deploys that shipped only that day's page. Leave out hub-wide work (features every day uses, hub design passes, domains, standards), even when the day was the first to use it. Leave out turns that mixed hub-wide and day work and can't be split. Pick the turns with `@<runs>` and list which turns were included and which left out in `token-tracking.md`.
- **One counting note** under the table: the threads come from `usage.json`, the rates are public API list rates (with links to the pricing pages), and the figure is a cost equivalent, not the amount paid.

## Handoff documentation (required)

Every repo, including the hub, must include:

- `docs/design-review.md` — the critique, fixes made, and anything deferred
- `docs/security-review.md` — the review, fixes made, and anything deferred
- `HANDOFF.md` — how to run the site locally, how to edit content, how to deploy, how to own the CMS and auth, and how to maintain it (updates, backups, domains, removing noindex at cutover)
- `README.md` — short public intro plus pointers to the handoff
- `docs/url-map.csv` — every old path and its status (`kept`, `301` to a specific page, or `410`); rebuilds only, see "No lost paths"
- `docs/redirect-check.md` — the redirect and link check run against the preview, with its date and result
- Before and after captures in the hub repo, under `src/content/days/<slug>/captures/` (see "Before-and-after captures")
- `usage.json` — tokens and dollar equivalent for this build, with every thread's role (art direction, builder, design review, security review, hub work for the day), synced to the day page's ledger

Use the templates in `templates/` as the starting shape. The result should feel like a complete project the nonprofit can take over, not a throwaway preview.

## Build thread shape

On mini-2024, in the Elf Day T3 project, not as a cloud agent. **Every T3 Code thread starts in full access.** Threads launched in approval-required mode stall on the first shell command and have to be relaunched, which also splits their usage across thread ids.

1. `Elf Day: {slug}` — capture the before set from the live site first (`pnpm capture <slug> before <url>` in the hub repo, committed right away), research, crawl the live site into `docs/url-map.csv`, brief (stack, brand, motion), custom build, redirects, preview deploy, redirect check, noindex, SEO/AEO/share/PageSpeed work, CMS/auth when appropriate.
2. `Elf Day: {slug} design review` — critique, write `docs/design-review.md`. Then the build thread (or a fix turn) applies the fixes.
3. `Elf Day: {slug} security review` — review, write `docs/security-review.md`. Then fixes.
4. Capture the after set from `https://<slug>.elf.rolln.ai/` (`pnpm capture <slug> after <url>`), make the compare image (`pnpm capture <slug> compare`) and the two X cards, draft the handoff email from `templates/handoff-email.md`, finish `HANDOFF.md`, write `usage.json`, add the day to the hub, and stop. Send the email only after Haydn confirms in the thread that he likes the site. Never post on X; Haydn posts it himself.

**Demo host on day one.** As soon as the site's Vercel project exists, attach `<slug>.elf.rolln.ai` and add its DNS-only CNAME yourself. There's no wildcard. A Cloudflare token with DNS edit on `rolln.ai` is in this Mac's login Keychain (service `elf-cloudflare-dns`); read it inside the command that uses it and never print it. If it's missing or rejected, ask Haydn for a new one. Without the record, the preview link in the email is dead.

Thread prompts for the hub and for WeeCycle live in `thread-instructions/`.

### Overnight kickoffs

A day started overnight (for example at 2:00 AM America/Denver so Haydn can see it when he wakes) picks its organization from `docs/upcoming-days.md`, captures the before set, and builds as far as a **noindexed preview** at `https://<slug>.elf.rolln.ai/` (or the project's `*.vercel.app` URL until that host is attached). Then it stops. It does not publish the day on the hub, draft or send the handoff email, post on X, or touch the organization's domain.

### Deploys

The hub (`elf-day-hub`) and each site project (for example `elf-weecycle`) are Vercel projects with no Git connection, so pushing to GitHub deploys nothing. Deploy by hand from the right folder, linked to the right project: `vercel build --prod`, then `vercel deploy --prebuilt --prod`. A hub deploy runs from the repo root and its output holds only hub pages. Check that nothing from `sites/` is in it. A site deploy runs from `sites/<slug>/`. Never deploy one project's output to another. Keep every project Git-disconnected.
