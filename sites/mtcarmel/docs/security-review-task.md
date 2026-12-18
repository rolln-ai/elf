# Day 18 security review task: Mt. Carmel Wellness & Community Center

This is the brief for the security review thread (`Elf Day: mtcarmel security review`). It's self-contained. You are the reviewer, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of mtcarmelcenter.org: an Astro site with Decap CMS and GitHub OAuth functions.
- The source is `sites/mtcarmel/` on branch `t3/day-18-mtcarmel-build`. Fetch it and work on a new branch from `origin/t3/day-18-mtcarmel-build`.
- It's deployed, noindexed, to the Vercel project `elf-mtcarmel` (team rolln, Git-disconnected), at **https://mtcarmel.elf.rolln.ai/** and **https://elf-mtcarmel.vercel.app/**.
- The builder's brief is `sites/mtcarmel/docs/build-task.md`, and the builder's notes are in `sites/mtcarmel/HANDOFF.md`.
- The concept gallery is a separate project, `elf-mtcarmel-concepts`. It's out of scope apart from confirming it doesn't share the site's project.

## Read first

1. `BUILD_STANDARD.md`: "Red-team passes, 2. Security review", "Noindex on demo sites", "Tech, CMS, and auth", and "Deploys".
2. `docs/LESSONS_LEARNED.md`, especially Day 11 ("Demo forms must not reach real lists"), Day 14 ("Crawls can carry live credentials"), Day 16, and Day 17.
3. `templates/docs/security-review.md`: the shape of your file.
4. Day 17's review, `sites/elsistema/docs/security-review.md`, and its fixes (`sites/elsistema/docs/fix-task.md`). This build started from that skeleton, so check that every earlier fix carried over:
   - the OAuth scope rules and the repository reach check
   - PKCE
   - pinned donate links
   - the vendored Decap hash check
   - the clean-tree release script
   - Node version agreement (the builder changed `elf-mtcarmel` from Node 26 to Node 24)
   - form handling on demo hosts
   - the secrets scan of `docs/`
   - the edge header notes

   Then look for anything new this build added: the images downloaded from images.squarespace-cdn.com, the 21 PDFs served at their old `/s/` paths (fetch log in `docs/pdf-fetch-log.txt`), the `?date=` override, and the 4,119-row redirect and 410 config.

## What to check

- **Auth:** the OAuth routes, state and PKCE, cookie flags, scope handling, and that sign-in is off (503) on both demo hosts.
- **CMS:** the admin path; the generated config (no `local_backend`, `open_authoring`, or leaky preview settings); who could publish after cutover; editorial workflow and draft privacy; the vendored Decap files.
- **Headers and CSP:** CSP, HSTS, frame protection, and referrer and permissions policies; `X-Robots-Tag: noindex, nofollow` on every route and both hosts, including redirects, 410s, PDFs, and the 404.
- **Links an editor can set:** the build-time link rules in `src/lib/` and the link hosts list, with Donate pinned to the DonorSnap form.
- **Forms and embeds:** nothing on the demo may post to or embed a real list or service. Check the CSP's `form-action` and `frame-src`, and the built HTML. This covers DonorSnap, thatsmybrick.com, the Squarespace contact, newsletter, and sponsorship forms on the live site, Google Maps, Salud, the Veterans Service Center, and Facebook.
- **The `?date=` override:** it must work on preview hosts only and must not change what the org's own domain shows.
- **The crawl, images, and PDFs:**
  - No credentials, session tokens, or private data in `docs/`, the build output, or git history (staff emails and phones published on the live site are expected).
  - Downloaded images carry no surprising EXIF (GPS especially).
  - The 21 PDFs carry no surprising metadata, embedded JavaScript, or links to private documents (some Beacon issues were also on a Phil Long SharePoint).
- **Redirects:** no open redirects, no redirect to an outside host unless intended and listed, and no chains.
- **Dependencies:** `pnpm audit` from the frozen lockfile, exact pins, and abandoned or risky packages.
- **Secrets:** nothing in git history or the build output; `.env.example` only; `.vercel/` and `.env*` ignored in both `sites/mtcarmel/` and `sites/mtcarmel/gallery/`.
- **Admin and output exposure:** no source maps, debug pages, directory listings, or draft URLs.
- **Release provenance:** the deployment record's commit and dirty flag (`vercel api /v13/deployments/<id> --scope rolln`), and the Node version agreement.

**How to test**
- Install and build the reviewed commit yourself in a temporary directory, with Node 24 (`eval "$(fnm env)"; fnm use`) and pnpm 10.28.2.
- Live checks are small, signed-out GET and HEAD requests with redirects disabled. With 4,119 map rows, sample rather than sweep; the builder's full sweep is in `docs/redirect-check.md`.
- Don't submit forms, don't attempt sign-in on the demo, and keep traffic light.

## Deliverable

`sites/mtcarmel/docs/security-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: mtcarmel security review`, the reviewed commit with a link, both hosts, the time in America/Denver, and status open
- the scope
- the findings table: severity, area, the finding with evidence links, and a recommendation, with Resolution left for the builder
- the checklist

## House rules

- Review only. Don't edit anything outside `docs/security-review.md`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't touch mtcarmelcenter.org.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-18-mtcarmel-security-review`, started from `origin/t3/day-18-mtcarmel-build`, and push it to origin.

End your final message with the branch, the commit SHA, the reviewed commit, and the count of findings by severity.
