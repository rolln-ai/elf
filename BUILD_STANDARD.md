# Elf Day build standard

This is the shared quality bar for every December rebuild, including the hub at `elf.rolln.ai` and day one, WeeCycle. It is not a visual template. Each site is custom: stack, brand, illustration, animation, and motion are chosen to fit that organization so the site feels alive. The only shared pieces are this standard, the review process, and the handoff docs.

A build is not shipped until the design red team and the security red team have run, their findings have been fixed, and the repo contains `docs/design-review.md`, `docs/security-review.md`, and `HANDOFF.md`.

## What every site must do

- Reuse the nonprofit's own content, photos, logo, and stories. Do not invent new copy. Rearrange, tighten, and design around what they already published.
- Lead with clear calls to action (usually "I need help," "Donate," and "Volunteer") that are obvious on mobile and desktop.
- Be modern, usable, fast, and accessible. Feel custom and alive: original graphics, typography, and motion (scroll, hover, and micro-interactions) that fit the brand. Honor `prefers-reduced-motion` and do not block first paint on heavy animation.
- Ship as a complete, maintainable project, not a demo mock. Include local run instructions, deployment, CMS and auth ownership, and a maintenance path.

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
- an `X-Robots-Tag: noindex, nofollow` response header

The hub at `elf.rolln.ai` may be indexed. `HANDOFF.md` must tell the nonprofit how to remove the noindex tags if they cut the rebuild over to their own domain.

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
- `usage.json` — tokens and dollar equivalent for this build, including review threads

Use the templates in `templates/` as the starting shape. The result should feel like a complete project the nonprofit can take over, not a throwaway preview.

## Build thread shape

On mini-2024, in the Elf Day T3 project, not as a cloud agent:

1. `Elf Day: {slug}` — research, brief (stack, brand, motion), custom build, preview deploy, noindex, SEO/AEO/share/PageSpeed work, CMS/auth when appropriate.
2. `Elf Day: {slug} design review` — critique, write `docs/design-review.md`. Then the build thread (or a fix turn) applies the fixes.
3. `Elf Day: {slug} security review` — review, write `docs/security-review.md`. Then fixes.
4. Finish `HANDOFF.md`, write `usage.json`, add the day to the hub, and stop. Do not email or post; Haydn sends the package and the X post.

Thread prompts for the hub and for WeeCycle live in `thread-instructions/`.
