# Day 21 security review task: The Matthews House

This is the brief for the security review thread (`Elf Day: matthewshouse security review`). It's self-contained. You are the reviewer, not the builder: review the site, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of thematthewshouse.org, an Astro site with Decap CMS and GitHub OAuth functions.
- The source is `sites/matthewshouse/` on branch `t3/day-21-matthewshouse-build`. Fetch it and work on a new branch from `origin/t3/day-21-matthewshouse-build`.
- It's deployed, noindexed, to the Vercel project `elf-matthewshouse` (team rolln, Git-disconnected), at **https://matthewshouse.elf.rolln.ai/** and **https://elf-matthewshouse.vercel.app/**.
- The builder's brief is `sites/matthewshouse/docs/build-task.md`, and the builder's notes are in `sites/matthewshouse/HANDOFF.md`.
- The concept gallery is a separate project, `elf-matthewshouse-concepts`. It's out of scope apart from confirming it doesn't share the site's project or output.

## Read first

1. `BUILD_STANDARD.md`: "Red-team passes, 2. Security review", "Noindex on demo sites", "Tech, CMS, and auth", and "Deploys".
2. `docs/LESSONS_LEARNED.md`, especially:
   - Day 11, "Demo forms must not reach real lists";
   - Day 14, "Crawls can carry live credentials";
   - Days 16 to 18.
3. `templates/docs/security-review.md`: the shape of your file.
4. Day 20's review, `sites/farmtotable/docs/security-review.md`, and its fixes (`sites/farmtotable/docs/fix-task.md`). This build started from that skeleton, so check that every earlier fix carried over:
   - the OAuth scope rules and the repository reach check
   - PKCE
   - pinned donate links and pinned outside-form links, with mailto header limits
   - the vendored Decap hash check
   - the clean-tree release script
   - Node version agreement between `engines` and the `elf-matthewshouse` project settings
   - form handling on demo hosts
   - the secrets scan of `docs/`
   - the edge header notes
5. Then look for anything new this build added:
   - **The crawl and media list** (`docs/crawl/`, including `_links.json` and `_media.json`): no tokens, session parameters, or private links. The kickoff filtered token and session parameters from `_links.json`. Confirm nothing survived there, in the build output, or in git history on these branches.
   - **The images downloaded** from thematthewshouse.org/wp-content/uploads/.
   - **Tax filings:** no Form 990 or tax filing is linked or served (the media list includes two). Day 20's public 990s held e-file PINs and donor addresses.
   - **PDFs** stay links to the org's live URLs and are not re-hosted.
   - **The links out:**
     - Qgiv donate, Community Care Link referral (via the live `/program-referral/`), and the SafeCare state form
     - the tax credit and board application Google Forms
     - InitLive, Indeed, and the online store
     - YouTube and Google Maps
   - **The emergency phone and text links,** and how the CMS sets them (one source, pinned or validated so an editor can't swap a crisis number for a non-phone link).
   - **The campaign and events date handling,** and any `?date=` override.
   - **The redirect and 410 config,** including the `/program-referral/?*` query variants.

## What to check

- **Auth:** the OAuth routes, state and PKCE, cookie flags, scope handling, and that sign-in is off (503) on both demo hosts.
- **CMS:**
  - the admin path
  - the generated config: no `local_backend`, no `open_authoring`, and no leaky preview settings
  - who could publish after cutover
  - the editorial workflow and draft privacy
  - the vendored Decap files
- **Headers and CSP:**
  - CSP, HSTS, frame protection, and referrer and permissions policies
  - `X-Robots-Tag: noindex, nofollow` on every route and both hosts, including redirects, 410s, and the 404
- **Links an editor can set:** the build-time link rules in `src/lib/` and the link hosts list, with Donate pinned to Qgiv and the crisis numbers validated as `tel:` and `sms:` links.
- **Forms and embeds:** nothing on the demo may post to or embed a real list or service. Check the CSP's `form-action` and `frame-src`, and the built HTML. This covers:
  - the Mailchimp newsletter and the Elementor email, contact, and "Let's Talk!" forms
  - the Community Care Link referral embed and the Qgiv form
  - the Google Map and the YouTube video
  - the mailto, tel, and sms links
  - none of the live site's trackers (Google Analytics, Google Ads, Meta pixel, Bloomerang) present
- **Any date override:** it must work on preview hosts only, and must not change what the org's own domain shows.
- **The crawl, images, and documents:**
  - No credentials, session tokens, API keys, or private data in `docs/`, the build output, or git history. Staff emails and phones published on the live site are expected.
  - Downloaded images carry no surprising EXIF, GPS especially.
- **Redirects:** no open redirects, no redirect to an outside host unless it's intended and listed, and no chains.
- **Dependencies:** `pnpm audit` from the frozen lockfile, exact pins, and abandoned or risky packages.
- **Secrets:**
  - nothing in git history or the build output
  - `.env.example` only
  - `.vercel/` and `.env*` ignored in both `sites/matthewshouse/` and `sites/matthewshouse/gallery/`
- **Admin and output exposure:**
  - no source maps, debug pages, directory listings, or draft URLs
  - `concepts/`, `gallery/`, `docs/`, and `usage-concepts.json` kept out of the site's output
- **Release provenance:** the deployment record's commit and dirty flag (`vercel api /v13/deployments/<id> --scope rolln`), and the Node version agreement.

**How to test**
- Install and build the reviewed commit yourself in a temporary directory, with Node 24 (`eval "$(fnm env)"; fnm use`) and pnpm 10.28.2.
- Live checks are small, signed-out GET and HEAD requests with redirects disabled. The map has about 80 rows, so you may check them all, gently.
- Don't submit forms, don't attempt sign-in on the demo, don't call or text any number, and keep traffic light.

## Deliverable

`sites/matthewshouse/docs/security-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day: matthewshouse security review`, the reviewed commit with a link, both hosts, the time in America/Denver, and status open
- the scope
- the findings table: severity, area, the finding with evidence links, and a recommendation, with Resolution left for the builder
- the checklist

## House rules

- Review only. Don't edit anything outside `docs/security-review.md`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't touch thematthewshouse.org.
- Use Oxford commas and no em dashes in what you write.
- Commit on a new branch, `t3/day-21-matthewshouse-security-review`, started from `origin/t3/day-21-matthewshouse-build`, and push it to origin.

End your final message with the branch, the commit SHA, the reviewed commit, and the count of findings by severity.
