# Day 17 security review task: El Sistema Colorado

This is the brief for the security review thread (`Elf Day: elsistema security review`). It's self-contained. You are the reviewer, not the builder: review, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of elsistemacolorado.org: an Astro site with Decap CMS and GitHub OAuth functions.
- The source is `sites/elsistema/` on branch `t3/day-17-elsistema-build`. Fetch it and work on a new branch from `origin/t3/day-17-elsistema-build`.
- It's deployed, noindexed, to the Vercel project `elf-elsistema` (team rolln, Git-disconnected), at **https://elsistema.elf.rolln.ai/** and **https://elf-elsistema.vercel.app/**.
- The builder's brief is `sites/elsistema/docs/build-task.md`, and the builder's notes are in `sites/elsistema/HANDOFF.md`.
- The concept gallery is a separate project, `elf-elsistema-concepts`. It's out of scope apart from confirming it doesn't share the site's project.

## Read first

1. `BUILD_STANDARD.md`: "Red-team passes, 2. Security review", "Noindex on demo sites", "Tech, CMS, and auth", and "Deploys".
2. `docs/LESSONS_LEARNED.md`, especially Day 11 ("Demo forms must not reach real lists"), Day 14 ("Crawls can carry live credentials"), and Day 16.
3. `templates/docs/security-review.md`: the shape of your file.
4. Day 16's review, `sites/rmrp/docs/security-review.md`, and its fixes (`sites/rmrp/docs/fix-task.md`). This build started from that skeleton, so check that every earlier fix carried over:
   - the OAuth scope rules and the repository reach check
   - PKCE
   - pinned donate links
   - the vendored Decap hash check
   - the clean-tree release script
   - Node version agreement (the builder changed `elf-elsistema` from Node 26 to Node 24)
   - form handling on demo hosts
   - the secrets scan of `docs/`
   - the edge header notes

   Then look for anything new this build added: the images downloaded from images.squarespace-cdn.com, the board PDF served at `/s/ESC-Annual-Board-Commitment.pdf`, the `?date=` override on the Calendar, and the 281-row redirect and 410 config.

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
- **Links an editor can set:** the build-time link rules in `src/lib/` and the link hosts list, with Donate pinned to the Zeffy annual giving form.
- **Forms and embeds:** nothing on the demo may post to or embed a real list or service. Check the CSP's `form-action` and `frame-src`, and the built HTML. This covers:
  - the Zeffy donation form, org page, and newsletter form
  - Colorado Gives
  - the Google Forms (after-school interest in English and Spanish, preschool partner interest, and family class registration)
  - the Squarespace forms on the live site (volunteer, instrument donation, contact, and board application)
  - YouTube
  - the FlipHTML5 annual reports
  - the Squarespace store and Eventbrite
- **The `?date=` override:** it must work on preview hosts only, as Day 16's did, and must not change what the org's own domain shows.
- **The crawl and images:**
  - No credentials, session tokens, or private data in `docs/`, the build output, or git history. `/esc-board-portal-copy` was a board portal page, and the crawl redacted session and auto-login links.
  - Downloaded images carry no surprising EXIF (GPS especially).
  - The board PDF carries no surprising metadata.
- **Redirects:** no open redirects, no redirect to an outside host unless it's intended and listed, and no chains.
- **Dependencies:** `pnpm audit` from the frozen lockfile, exact pins, and abandoned or risky packages.
- **Secrets:**
  - nothing in git history or the build output
  - `.env.example` only
  - `.vercel/` and `.env*` ignored in both `sites/elsistema/` and `sites/elsistema/gallery/`
- **Admin and output exposure:** no source maps, debug pages, directory listings, or draft URLs.
- **Release provenance:** the deployment record's commit and dirty flag (`vercel api /v13/deployments/<id> --scope rolln`), and the Node version agreement.

**How to test**
- Install and build the reviewed commit yourself in a temporary directory, with Node 24 (`eval "$(fnm env)"; fnm use`) and pnpm 10.28.2.
- Live checks are small, signed-out GET and HEAD requests with redirects disabled.
- Don't submit forms, don't attempt sign-in on the demo, and keep traffic light.

## Deliverable

`sites/elsistema/docs/security-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: elsistema security review`, the reviewed commit with a link, both hosts, the time in America/Denver, and status open
- the scope
- the findings table: severity, area, the finding with evidence links, and a recommendation, with Resolution left for the builder
- the checklist

## House rules

- Review only. Don't edit anything outside `docs/security-review.md`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't touch elsistemacolorado.org.
- Oxford commas and no em dashes in what you write.
- Commit on a new branch `t3/day-17-elsistema-security-review`, started from `origin/t3/day-17-elsistema-build`, and push it to origin.

End your final message with the branch, the commit SHA, the reviewed commit, and the count of findings by severity.
