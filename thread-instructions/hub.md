# T3 thread instructions — Elf Day hub (`elf.rolln.ai`)

Use this as the first message (or the standing brief) for the T3 thread titled `Elf Day: hub` in the Elf Day project on mini-2024. Follow `/workspace/elf-day/BUILD_STANDARD.md`. This is not a nonprofit rebuild; it is the calendar of those rebuilds. It still must feel as magical as the sites, and it still must go through design and security red teams before it ships.

## What to build

A custom hub at `elf.rolln.ai` — an advent-style workshop or gift calendar, not a table of links. Each published day unwraps that nonprofit: name, before and after, noindexed demo, public repo, tokens spent, and the dollar equivalent. Custom typography, illustration, and motion throughout. Honor `prefers-reduced-motion`. Keep it fast.

The hub may be indexed. It should be dialed for SEO, AEO, titles, share imagery, and a strong mobile PageSpeed score. If a CMS is useful for adding days, use an open-source git-based CMS (Decap or Tina) so Haydn can add a day without a code edit if that stays simple; a committed data file is also fine. No paid auth lock-in.

Do not invent nonprofit copy. Pull names and facts from each site's repo and `usage.json`.

## Red teams before ship (required)

Do not treat the first preview as done.

1. After a playable preview exists, a **separate** T3 thread titled `Elf Day: hub design review` critiques visuals, UX, CTAs (here the CTA is "see this rebuild" / "open the repo," not donate), accessibility, motion, and share imagery. It writes `docs/design-review.md`. You then fix the findings.
2. A **separate** T3 thread titled `Elf Day: hub security review` covers auth (if any), CMS, headers and CSP, dependencies, secrets, forms and spam, and admin exposure. It writes `docs/security-review.md`. You then fix the findings.
3. Finish `HANDOFF.md` (how to run, edit, deploy, own the CMS, and maintain the hub, including how a new day is added).
4. Write `usage.json` for the hub thread plus both review threads.

Do not email or post. Do not ship with open high-severity design or security issues.

## Constraints

- Custom build, no generic template look.
- Work only in this T3 project on mini-2024, not as a cloud agent.
- Repos belong in `rolln-ai`. Keep secrets out of the repo.
