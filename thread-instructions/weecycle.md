# T3 thread instructions — WeeCycle (day one, Tuesday Dec 1, 2026)

Use this as the first message (or the standing brief) for the T3 thread titled `Elf Day: weecycle` in the Elf Day project on mini-2024. Follow `/workspace/elf-day/BUILD_STANDARD.md`. Tuesday Dec 1 is also Giving Tuesday.

## The current site

- Live site: https://weecycle.org/
- Mission: recycle essential baby gear and get diapers, formula, cribs, and strollers to Colorado families who need them.
- Reuse their existing content, photos, and logo. Do not write new marketing copy.
- Known problems to fix: leftover Elementor placeholder text ("Add Your Heading Text Here"), awkward heading run-ons ("Connectingwee onesto baby essentials"), and impact counters that have been seen rendering as zero. The before and after should make those problems obviously gone.
- No official X handle was found on the site; they are active on Instagram and Facebook.

## What to build

A custom site from the ground up. Choose the stack, brand, illustration, and motion that fit WeeCycle — warm, practical, family-facing, and alive — not a generic nonprofit theme. Lead with two clear paths: families who need essentials, and people who want to donate gear or money. Make both obvious on mobile.

If a CMS is appropriate (it almost certainly is, so staff can update holiday campaigns, impact numbers, and stories), pick an open-source option that can ship with the repo: Decap or Tina for a git-based brochure site, or Payload if they truly need roles and a database. Add auth only where the CMS or admin needs it, and keep it open source (Payload auth, Better Auth, or Auth.js). No paid lock-in.

Dial the site for SEO, AEO, titles, custom share imagery, and a strong mobile PageSpeed score (aim for 90 or above). The **demo** must be noindexed with both a robots meta tag and an `X-Robots-Tag` header.

## Red teams before ship (required)

Do not ship the first preview.

1. After a playable preview exists, a **separate** T3 thread titled `Elf Day: weecycle design review` critiques visuals, UX, CTAs, accessibility, and motion against the live weecycle.org and the preview. It writes `docs/design-review.md`. You then fix the findings.
2. A **separate** T3 thread titled `Elf Day: weecycle security review` covers auth, CMS, headers and CSP, dependencies, secrets, forms and spam, and admin exposure. It writes `docs/security-review.md`. You then fix the findings.
3. Finish `HANDOFF.md` so WeeCycle gets a complete project: how to run, edit content, deploy, own the CMS and auth, maintain the site, and remove noindex if they cut over to their own domain.
4. Write `usage.json` for the build thread plus both review threads (see `elf-usage.py` and `token-tracking.md`).

Do not email WeeCycle or post on X. Haydn sends the package and any post. Do not ship with open high-severity design or security issues.

## Constraints

- Custom build, no shared visual template.
- Work only in this T3 project on mini-2024, not as a cloud agent.
- Public repo in `rolln-ai` once that repo exists. Keep secrets out of git.
