# Day 16 security review task: Rocky Mountain Raptor Program

This is the brief for the security review thread (`Elf Day: rmrp security review`). It's self-contained. You are the reviewer, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of rmrp.org: an Astro site with Decap CMS and GitHub OAuth functions.
- The source is `sites/rmrp/` on branch `t3/day-16-rmrp-build` in your checkout.
- It's deployed, noindexed, to the Vercel project `elf-rmrp` (team rolln, Git-disconnected), at **https://rmrp.elf.rolln.ai/** and **https://elf-rmrp.vercel.app/**.
- The builder's brief is `sites/rmrp/docs/build-task.md`, and the builder's notes are in `sites/rmrp/HANDOFF.md`.
- The concept gallery is a separate project, `elf-rmrp-concepts`. It's out of scope apart from confirming it doesn't share the site's project.

## Read first

1. `BUILD_STANDARD.md`: "Red-team passes, 2. Security review", "Noindex on demo sites", "Tech, CMS, and auth", and "Deploys".
2. `docs/LESSONS_LEARNED.md`, especially Day 11 ("Demo forms must not reach real lists") and Day 14 ("Crawls can carry live credentials").
3. `templates/docs/security-review.md`: the shape of your file.
4. Days 14 and 15's reviews, `sites/durangoadulted/docs/security-review.md` and `sites/lapuente/docs/security-review.md`, and their fixes. This build started from that skeleton, so check that every earlier fix carried over:
   - the OAuth scope rules and the repository reach check
   - PKCE
   - pinned donate links
   - the vendored Decap hash check
   - the clean-tree release script
   - Node version agreement
   - form handling on demo hosts
   - the secrets scan of `docs/`
   - the edge header notes

   Then look for anything new this build added, especially the images downloaded from rmrp.org and the 478-row redirect and 410 config.

## What to check

- **Auth:** the OAuth routes, state and PKCE, cookie flags, scope handling, and that sign-in is off (503) on both demo hosts.
- **CMS:**
  - the admin path
  - the generated config: no `local_backend`, `open_authoring`, or leaky preview settings
  - who could publish after cutover
  - editorial workflow and draft privacy
  - the vendored Decap files
- **Headers and CSP:**
  - CSP, HSTS, frame protection, and referrer and permissions policies
  - `X-Robots-Tag: noindex, nofollow` on every route and both hosts, including redirects, 410s, and the 404
- **Links an editor can set:** the build-time link rules in `src/lib/links.ts` and `link-hosts.json`, with Donate pinned to RMRP's own donate page (see `build-task.md`, "Forms and outside services").
- **Forms and embeds:** nothing on the demo may post to or embed a real list or service. Check the CSP's `form-action` and `frame-src`, and the built HTML. This covers:
  - the Virtuous donation form and donor portal
  - the WordPress forms (education program request, case inquiry, donated items, legacy intention, and the calendar photo contest)
  - the Google Forms (support volunteers and the Eggstravaganza entry)
  - the heyzine flip books
  - the Colorado Gives widget
  - the Square store and OneCause gala tickets
  - the Google Map
  - Google Tag Manager, which must be gone
- **The crawl and images:** no credentials, session tokens, password-protected page content (`/rehabilitation-partners/`), or private data in `docs/`, the build output, or git history. Downloaded images carry no surprising EXIF (GPS especially).
- **Redirects:** no open redirects, no redirect to an outside host unless it's intended and listed, and no chains.
- **Dependencies:** `pnpm audit` from the frozen lockfile, exact pins, and abandoned or risky packages.
- **Secrets:** nothing in git history or the build output, `.env.example` only, and `.vercel/` and `.env*` ignored in both `sites/rmrp/` and `sites/rmrp/gallery/`.
- **Admin and output exposure:** no source maps, debug pages, directory listings, or draft URLs.
- **Release provenance:** the deployment record's commit and dirty flag (`vercel api /v13/deployments/<id> --scope rolln`), and the Node version agreement.

**How to test**
- Install and build the reviewed commit yourself in a temporary directory, with Node 24 (`eval "$(fnm env)"; fnm use`) and pnpm 10.28.2.
- Live checks are small, signed-out GET and HEAD requests with redirects disabled.
- Don't submit forms, don't attempt sign-in on the demo, and keep traffic light.

## Deliverable

`sites/rmrp/docs/security-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: rmrp security review`, the reviewed commit with a link, both hosts, the time in America/Denver, and status open
- the scope
- the findings table: severity, area, the finding with evidence links, and a recommendation, with Resolution left for the builder
- the checklist

## House rules

- Review only. Don't edit anything outside `docs/security-review.md`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't touch rmrp.org.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-16-rmrp-security-review` and push it to origin.

End your final message with the branch, the commit SHA, the reviewed commit, and the count of findings by severity.
