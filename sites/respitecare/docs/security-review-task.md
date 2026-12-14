# Day 12 security review task: Respite Care

This is the brief for the security review thread (`Elf Day: respitecare security review`). It is self-contained. You are the reviewer, not the builder: review and write findings, and don't change the site. Work alone, with no subagents and no questions.

## Your checkout

Your checkout starts on another day's branch. First run `git fetch origin && git checkout -b t3/day-12-respitecare-security-review origin/t3/day-12-respitecare`.

## What you're reviewing

The full rebuild of respitecareinc.org: an Astro site with Decap CMS and GitHub OAuth functions, in `sites/respitecare/` on branch `t3/day-12-respitecare` in your checkout. It is deployed, noindexed, to the Vercel project `elf-respitecare` (team rolln, Git-disconnected), at **https://respitecare.elf.rolln.ai/** and **https://elf-respitecare.vercel.app/**. The builder's brief is `sites/respitecare/docs/build-task.md`, and its notes are in `sites/respitecare/HANDOFF.md`.

## Read first

1. `BUILD_STANDARD.md`: "Red-team passes, 2. Security review", "Noindex on demo sites", "Tech, CMS, and auth", and "Deploys".
2. `docs/LESSONS_LEARNED.md`, especially Day 11 ("Demo forms must not reach real lists").
3. `templates/docs/security-review.md`: the shape of your file.
4. The Day 11 site's review, `sites/stfrancis/docs/security-review.md`, and Day 13's (`git show origin/t3/day-13-mowboulder:sites/mowboulder/docs/security-review.md`), and their fixes. This build started from those skeletons, so check that every Day 11 fix carried over (OAuth scope rules and the repository reach check, PKCE, pinned donate and application links, the vendored Decap hash check, the clean-tree release script, Node version agreement, form handling on demo hosts, and the edge header notes), and look for anything new this build added.

## What to check

- **Auth:** the OAuth routes (`/api/auth/`, `/api/callback/`), state and PKCE, cookie flags, scope handling, and that sign-in is off (503) on both demo hosts.
- **CMS:** the admin path, the generated config (no `local_backend`, `open_authoring`, or leaky preview settings), who could publish after cutover, editorial workflow and draft privacy, and the vendored Decap files.
- **Headers and CSP:** CSP, HSTS, frame protection, referrer and permissions policies, and `X-Robots-Tag: noindex, nofollow` on every route and both hosts, including redirects, the 410s, and the 404.
- **Links an editor can set:** the build-time link rules in `src/lib/links.ts` and `link-hosts.json`, with Donate and every other money, application, or sign-in link (Bloomerang, Venmo, Colorado Gives, Qgiv, Calendly, Gusto, ChildPilot, MyProCare, Bloomerang Volunteer) pinned to one exact address each.
- **Forms and embeds:** every row of the brief's section 10 inventory (contact form, the Google Forms for families, volunteers, testimonials, feedback, and nominations, the newsletter, HelloSign, Adobe Sign, and YouTube) and what the build did with each. Nothing on the demo may post to a real list or service. Check the CSP's `form-action` and the built HTML.
- **Dependencies:** `pnpm audit` from the frozen lockfile, exact pins, and abandoned or risky packages.
- **Secrets:** nothing in git history or the build output (scan the crawl and `docs/` too), `.env.example` only, `.vercel/` ignored.
- **Admin and output exposure:** no source maps, debug pages, directory listings, or draft URLs.
- **Release provenance:** the deployment record's commit and dirty flag (`vercel api /v13/deployments/<id> --scope rolln`), and the Node version agreement.

Install and build the reviewed commit yourself in a temporary directory (Node 24, the pinned pnpm). Live checks are small, signed-out GET and HEAD requests with redirects disabled. Don't submit forms, don't attempt sign-in on the demo, and keep traffic light.

## Deliverable

`sites/respitecare/docs/security-review.md`, in the template's shape: header (reviewer thread `Elf Day: respitecare security review`, the reviewed commit with a link, both hosts, time in America/Denver, status open), scope, findings table (severity, area, finding with evidence links, recommendation; leave Resolution for the builder), and the checklist.

## House rules

- Review only. Don't edit anything outside `docs/security-review.md`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, no hub changes, and don't touch respitecareinc.org.
- Oxford commas and no em dashes in what you write.
- Commit on that branch, `t3/day-12-respitecare-security-review`, and push it to origin.

End your final message with the branch, the commit SHA, the reviewed commit, and the count of findings by severity.
