# Elf Day build standard

This is the shared quality bar for every December rebuild, including the hub at `elf.rolln.ai` and day one, WeeCycle. It is not a visual template. Each site is custom: stack, brand, illustration, animation, and motion are chosen to fit that organization so the site feels alive. The only shared pieces are this standard, the review process, and the handoff docs.

A build is not shipped until the design red team and the security red team have run, their findings have been fixed, and the repo contains `docs/design-review.md`, `docs/security-review.md`, and `HANDOFF.md`.

## What every site must do

- Reuse the nonprofit's own content, photos, logo, and stories. Do not invent new copy. Rearrange, tighten, and design around what they already published.
- Lead with clear calls to action (usually "I need help," "Donate," and "Volunteer") that are obvious on mobile and desktop.
- Be modern, usable, fast, and accessible. Feel custom and alive: original graphics, typography, and motion (scroll, hover, and micro-interactions) that fit the brand. Honor `prefers-reduced-motion` and do not block first paint on heavy animation.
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

### Required instead

Every build writes a short, brand-specific rationale for its type, color, layout, and motion, tied to that organization's identity, audience, and its own content and imagery. Put it in the design review (`docs/design-review.md`, "Brand rationale").

Apply the swap test to each choice. If it could move onto a generic SaaS site or another nonprofit's site and nobody would notice, it isn't specific enough. Change the choice, or write down why it stays.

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

### The open-source note (every demo and its hub day page)

Both the demo and its day page on the hub carry a short, tasteful note with:

- **The code:** a link to the site's folder on GitHub. Use the branch tree URL (`https://github.com/rolln-ai/elf/tree/<branch>/sites/<slug>`) until that site is on `main`, so the link never 404s, then switch to `/tree/main/sites/<slug>`.
- **An offer to help:** an offer to help refine it, with haydn@rolln.ai, written in the first person (`docs/science-led-design.md`, rule 11).
- **The series:** a link to https://elf.rolln.ai/ worded like "See the other Denver nonprofit sites in this series."

On the hub, `src/components/OpenSourceNote.astro` renders this from the day's `repoUrl` and `demoUrl`.

### Handoff emails

- **Length:** tight and concise, 4–6 sentences at most.
- **Content:** the only points are that we reimagined their site, they can use any of it if they want, here is the preview URL, the code is on GitHub and we're happy to help refine it, and the other sites are at elf.rolln.ai.
- **No pressure, every time:** every email says plainly that there's no pressure to use the site. Haydn isn't selling anything; he just wanted to do a little something to give back. This goes in every email, within the 4–6 sentences.
- **The picture:** always attach or include the desktop first-screen before/after image from `pnpm capture <slug> compare` (`handoff/<slug>-before-after.png`).
- **Sign-off:** "Haydn."
- **Drafts only:** threads write drafts. Haydn sends them. See `templates/handoff-email.md`.

## Before-and-after captures (required)

Every rebuild lands a matched set of screenshots in the hub. The captures drive the hub's before/after slider, the day page, the shelf parcel's peek, and the share card. They are also the record of what changed.

### When

- **Before: as early as possible, on day one of the build, from the organization's live URL.** Do it before research or design starts. Live sites drift: a holiday banner comes down, a broken counter gets fixed, a page is restyled. Once that happens the "before" is gone. Commit the before set as soon as it is captured, even if nothing else is ready.
- **After: only from the final, noindexed preview,** once both red-team reviews are closed and the design is final. Don't capture a preview that is still in review. If the after changes later, re-capture the whole after set.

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

Count design-review and security-review thread usage toward that site's `usage.json` (same slug, additional `--thread-id` or `--session` paths). See `token-tracking.md`.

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

## Handoff documentation (required)

Every repo, including the hub, must include:

- `docs/design-review.md` — the critique, fixes made, and anything deferred
- `docs/security-review.md` — the review, fixes made, and anything deferred
- `HANDOFF.md` — how to run the site locally, how to edit content, how to deploy, how to own the CMS and auth, and how to maintain it (updates, backups, domains, removing noindex at cutover)
- `README.md` — short public intro plus pointers to the handoff
- `docs/url-map.csv` — every old path and its status (`kept`, `301` to a specific page, or `410`); rebuilds only, see "No lost paths"
- `docs/redirect-check.md` — the redirect and link check run against the preview, with its date and result
- Before and after captures in the hub repo, under `src/content/days/<slug>/captures/` (see "Before-and-after captures")
- `usage.json` — tokens and dollar equivalent for this build, including review threads

Use the templates in `templates/` as the starting shape. The result should feel like a complete project the nonprofit can take over, not a throwaway preview.

## Build thread shape

On mini-2024, in the Elf Day T3 project, not as a cloud agent:

1. `Elf Day: {slug}` — capture the before set from the live site first (`pnpm capture <slug> before <url>` in the hub repo, committed right away), research, crawl the live site into `docs/url-map.csv`, brief (stack, brand, motion), custom build, redirects, preview deploy, redirect check, noindex, SEO/AEO/share/PageSpeed work, CMS/auth when appropriate.
2. `Elf Day: {slug} design review` — critique, write `docs/design-review.md`. Then the build thread (or a fix turn) applies the fixes.
3. `Elf Day: {slug} security review` — review, write `docs/security-review.md`. Then fixes.
4. Capture the after set from `https://<slug>.elf.rolln.ai/` (`pnpm capture <slug> after <url>`), make the compare image (`pnpm capture <slug> compare`), draft the handoff email from `templates/handoff-email.md`, finish `HANDOFF.md`, write `usage.json`, add the day to the hub, and stop. Do not email or post; Haydn sends the package and the X post.

Thread prompts for the hub and for WeeCycle live in `thread-instructions/`.
