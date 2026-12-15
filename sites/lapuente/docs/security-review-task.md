# Day 15 security review task: La Puente

This is the brief for the security review thread (`Elf Day: lapuente security review`). It's self-contained. You are the reviewer, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of lapuentehome.org: an Astro site with Decap CMS and GitHub OAuth functions.
- The source is `sites/lapuente/` on branch `t3/day-15-lapuente-build` in your checkout.
- It's deployed, noindexed, to the Vercel project `elf-lapuente` (team rolln, Git-disconnected), at **https://lapuente.elf.rolln.ai/** and **https://elf-lapuente.vercel.app/**.
- The builder's brief is `sites/lapuente/docs/build-task.md`, and the builder's notes are in `sites/lapuente/HANDOFF.md`.
- The concept gallery is a separate project, `elf-lapuente-concepts`. It's out of scope apart from confirming it doesn't share the site's project.

## Read first

1. `BUILD_STANDARD.md`: "Red-team passes, 2. Security review", "Noindex on demo sites", "Tech, CMS, and auth", and "Deploys".
2. `docs/LESSONS_LEARNED.md`, especially Day 11 ("Demo forms must not reach real lists") and Day 14 ("Crawls can carry live credentials").
3. `templates/docs/security-review.md`: the shape of your file.
4. Day 14's review, `sites/durangoadulted/docs/security-review.md`, and its fixes. This build started from that skeleton, so check that every earlier fix carried over:
   - the OAuth scope rules and the repository reach check
   - PKCE
   - pinned donate and application links
   - the vendored Decap hash check
   - the clean-tree release script
   - Node version agreement
   - form handling on demo hosts
   - the secrets scan of `docs/`
   - the edge header notes

   Then look for anything new this build added.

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
  - `X-Robots-Tag: noindex, nofollow` on every route and both hosts, including redirects and the 404
- **Links an editor can set:** the build-time link rules in `src/lib/links.ts` and `link-hosts.json`, with Donate pinned to La Puente's own LGL form or donate page and Colorado Gives (see `build-task.md`, "Forms and outside services").
- **Forms and embeds:** nothing on the demo may post to or embed a real list or service. Check the CSP's `form-action` and `frame-src`, and the built HTML. This covers:
  - LGL (Little Green Light) donation and gift-fund forms
  - the JotForm embeds (Book a Tour, Presentations, the AmeriCorps applications, and the newsletter)
  - the Webflow forms (the Crisis Prevention request for assistance, and Voice of La Puente)
  - the Google Forms
  - the Google Drive newsletter PDFs
  - the Amazon wish lists
  - the RAD YouTube video, which must be click-to-load on `youtube-nocookie.com`
- **Dependencies:** `pnpm audit` from the frozen lockfile, exact pins, and abandoned or risky packages.
- **Secrets:** nothing in git history or the build output (scan the crawl and `docs/` too), `.env.example` only, and `.vercel/` ignored in both `sites/lapuente/` and `sites/lapuente/gallery/`.
- **Admin and output exposure:** no source maps, debug pages, directory listings, or draft URLs.
- **Release provenance:** the deployment record's commit and dirty flag (`vercel api /v13/deployments/<id> --scope rolln`), and the Node version agreement.

**How to test**
- Install and build the reviewed commit yourself in a temporary directory, with Node 24 and pnpm 10.28.2.
- Live checks are small, signed-out GET and HEAD requests with redirects disabled.
- Don't submit forms, don't attempt sign-in on the demo, and keep traffic light.

## Deliverable

`sites/lapuente/docs/security-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: lapuente security review`, the reviewed commit with a link, both hosts, the time in America/Denver, and status open
- the scope
- the findings table: severity, area, the finding with evidence links, and a recommendation, with Resolution left for the builder
- the checklist

## House rules

- Review only. Don't edit anything outside `docs/security-review.md`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't touch lapuentehome.org.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-15-lapuente-security-review` and push it to origin.

End your final message with the branch, the commit SHA, the reviewed commit, and the count of findings by severity.
