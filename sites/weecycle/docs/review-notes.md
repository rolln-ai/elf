# Notes for the red-team reviewers

> Both reviews are done and their fixes are applied. See `design-review.md` and `security-review.md`. These notes are kept as the brief the reviewers worked from.

Status as of Monday, Nov 30, 2026, evening (America/Denver). The build thread has paused here for the two reviews. The preview was redeployed after the AI-slop design audit (see the "Design rationale" and "Slop audit" sections of `docs/brief.md`). Screenshots taken before that redeploy are stale.

## Where things are

- Preview: https://elf-weecycle.vercel.app/ (Vercel project `elf-weecycle`, rolln team, production alias only, no custom domain)
- Code: `sites/weecycle/` on `main` of https://github.com/rolln-ai/elf: https://github.com/rolln-ai/elf/tree/main/sites/weecycle
- Live site to compare against: https://weecycle.org/
- Write findings to `sites/weecycle/docs/design-review.md` and `sites/weecycle/docs/security-review.md`, using the templates in `templates/docs/`.

## Pages

| Page | Preview |
| --- | --- |
| Home | https://elf-weecycle.vercel.app/ |
| Get Help | https://elf-weecycle.vercel.app/get-help/ |
| Distribution calendar | https://elf-weecycle.vercel.app/get-help/distribution-calendar/ |
| Partner directory (filterable) | https://elf-weecycle.vercel.app/get-help/partners/ |
| Get Involved | https://elf-weecycle.vercel.app/get-involved/ |
| Gear donations | https://elf-weecycle.vercel.app/get-involved/gear-donations/ |
| Volunteer | https://elf-weecycle.vercel.app/get-involved/volunteer/ |
| Donate | https://elf-weecycle.vercel.app/donate/ |
| About Us | https://elf-weecycle.vercel.app/about-us/ |
| Programs | https://elf-weecycle.vercel.app/programs/ |
| Contact | https://elf-weecycle.vercel.app/contact/ |
| 404 | https://elf-weecycle.vercel.app/nope/ |
| Used car seat notice (kept old URL) | https://elf-weecycle.vercel.app/weecycle-used-car-seat/ |
| Partner login (kept old URL) | https://elf-weecycle.vercel.app/partner-login/ |
| An old partner URL (301) | https://elf-weecycle.vercel.app/partner/glass-hearts/ |
| A retired URL (410) | https://elf-weecycle.vercel.app/official-rules/ |
| CMS admin | https://elf-weecycle.vercel.app/admin/ |
| Generated CMS config | https://elf-weecycle.vercel.app/admin/config.yml |
| OAuth start (returns 503 on purpose) | https://elf-weecycle.vercel.app/api/auth/ |

## For the design review

- Direction and motion are described in `docs/brief.md`. Before/after evidence is in `docs/before-after.md`.
- Things I'm unsure about and would like a second opinion on:
  - The partner filter panel is long on phones (it sits above the list at full height).
  - The logo-heart hero on phones sits below the two path cards. On desktop it's beside them.
  - Gear tags are slightly rotated. Check that the text on them still reads easily at 200% zoom.
  - Whether the slim sticky "Get help / Give" bar on phones is helpful or in the way.
  - A few section headings and UI labels are mine where WeeCycle had none (for example "What you need to know" groupings, "Who to contact", the 404 page). Everything else is their copy.
- Motion to check with reduced motion on and off: the gear tags riding the logo-heart line in the hero, the seam that stitches in under "Our Process", the gear tags that swing on hover or focus, and button presses. Fade-in reveals and the count-up were removed in the audit.

## For the security review

Choices worth poking at:

- Static Astro output on Vercel. The server code is `src/pages/api/auth.ts` and `src/pages/api/callback.ts` (GitHub OAuth for Decap), with helpers in `src/lib/oauth.ts`, plus five generated 410 endpoints (`src/pages/feed/index.ts` and others, all re-exporting `src/lib/gone.ts`). The callback checks a `__Host-` state cookie and posts the token only to the site's own origin.
- On the preview, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` are deliberately unset, so nobody can sign in to `/admin/`. The demo build points `CMS_REPO` at `rolln-ai/elf` with `CMS_PATH_PREFIX=sites/weecycle/`.
- Decap loads from unpkg at a pinned version (3.17.3) with an SRI hash. The `/admin/` CSP allows `'unsafe-eval'` because Decap's config validator (ajv) compiles schemas with `new Function`. Without it the admin fails to load. The public pages' CSP doesn't allow eval.
- The public CSP is `script-src 'self'` plus one hash for the one-line inline snippet that adds a `js` class. Styles allow `'unsafe-inline'` because Astro inlines component CSS and the pages use `style="--delay:…"` attributes.
- Headers and the 691 redirect rules are set in `vercel.json` (redirects generated from `docs/url-map.csv` by `scripts/redirects.mjs`) and merged into the Build Output config. All redirect destinations are same-site paths; the generator refuses homepage targets.
- The 15 PDFs under `public/wp-content/uploads/` are WeeCycle's own annual reports and sponsorship packets, re-hosted at their old paths. Run `curl -sI https://elf-weecycle.vercel.app/` to see them.
- `publish_mode: editorial_workflow` means CMS saves open pull requests instead of committing to `main` directly.
- `local_backend: true` is in the CMS config. Decap only uses it on localhost.
- No forms on the site. Donations, volunteering, reservations and the newsletter link out to Bloomerang, Google Forms and food-bank reservation pages.
- Dependencies are pinned exactly. `pnpm-lock.yaml` is committed.
- `.vercel/` and `.env.*` are gitignored. Only `.env.example` is tracked.

## URL map

`docs/url-map.csv` covers 708 old weecycle.org paths. `docs/redirect-check.md` shows all 1,400 requests passing (each path with and without its trailing slash).

## What's left after the reviews

1. Fix the design and security findings and note what changed in each review doc.
2. Finish HANDOFF.md where it says "after review".
3. Write `usage.json` covering this thread and both review threads (`elf-usage.py`).
