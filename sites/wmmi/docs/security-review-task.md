# Day 23 security review task: Western Museum of Mining & Industry

This is the brief for the security review thread (`Elf Day 23: wmmi security review`). It's self-contained. You are the reviewer, not the builder: review the site, write findings, and don't change the site. Work alone, with no subagents and no questions.

## What you're reviewing

The full rebuild of wmmi.org, an Astro site with Decap CMS and GitHub OAuth functions.
- The source is `sites/wmmi/` on branch `t3/day-23-wmmi` (the build landed there at commit b0ae421c from `t3/day-23-wmmi-build`). Fetch it and work on a new branch from `origin/t3/day-23-wmmi`.
- It's deployed, noindexed, to the Vercel project `elf-wmmi` (team rolln, Git-disconnected), at **https://wmmi.elf.rolln.ai/** and **https://elf-wmmi.vercel.app/**.
- The builder's brief is `sites/wmmi/docs/build-task.md`, and the builder's notes are in `sites/wmmi/HANDOFF.md`.
- The concept gallery is a separate project, `elf-wmmi-concepts`. It's out of scope apart from confirming it doesn't share the site's project or output.

## Read first

1. `BUILD_STANDARD.md`: "Red-team passes, 2. Security review", "Noindex on demo sites", "Tech, CMS, and auth", and "Deploys".
2. `docs/LESSONS_LEARNED.md`, especially Day 11 ("Demo forms must not reach real lists"), Day 14 ("Crawls can carry live credentials"), and Days 16 to 22.
3. `templates/docs/security-review.md`: the shape of your file.
4. Day 22's review, `sites/bikestogether/docs/security-review.md`, and its fixes (`sites/bikestogether/docs/fix-task.md`). This build started from that skeleton, so check that every earlier fix carried over:
   - the OAuth scope rules and the repository reach check
   - PKCE
   - pinned donate and booking links and pinned outside-form links, with mailto header limits
   - the vendored Decap hash check
   - the clean-tree release script
   - Node version agreement between `engines` and the `elf-wmmi` project settings
   - form handling on demo hosts
   - the secrets scan of `docs/`
   - the PDF gate and guard tests that use made-up addresses (Day 21: real withheld addresses leaked into `main` through a test file)
   - the edge header notes
5. Then look for anything new this build added:
   - **The crawl** (`docs/crawl/`, including `_links.json`, `_images.json`, and `full-text/`, from a Firespring site): the Bloomerang hosted-donation URL carries an `ApiKey` parameter, which the crawl redacts. Confirm no key value, token, session parameter, or signed URL survived anywhere: in `docs/`, the build output, the CMS data, or git history on these branches.
   - **The private volunteer page** (`/education/education-volunteer.html`): it lists booked school groups by name. Confirm the crawl keeps only a "Not kept" note, the page answers 410, and none of its contents appear in the repo, the output, or git history on these branches.
   - **The images downloaded** from cdn.firespring.com and wmmi.org, and the fonts downloaded from Google Fonts (license files present).
   - **Documents:** no PDF is re-hosted, no tax filing (the Form 990) is linked or served, and the gift shop's `file:///C:/Users/... (a staff profile folder)` link appears nowhere.
   - **The links out:** FareHarbor (tickets, the donation item, membership, the Reynolds House tour, Homeschool Days, STEAM Camp, lectures, and the pumpkin patch), Emma (newsletter), the museum's own form pages on wmmi.org, the library catalogue, YouTube, Google Maps, the eMembership apps, and the social accounts. Bloomerang must not be linked.
   - **The phone link** and how the CMS sets it (one source, validated so an editor can't swap it for a non-phone link).
   - **The CMS collections:** dates (49 rows), exhibits, people (team and board, with emails), press links, and the settings files: uploads, image handling, link fields, and price fields.
   - **The date handling** for holiday hours, closures, camps, Homeschool Days, lectures, Super Saturdays, and the pumpkin patch, and the `?date=` override.
   - **The redirect and 410 config:** 79 rows, `.html` paths kept with no redirect, calendar event paths, the `/title/` sub-paths, and the 410s.

## What to check

- **Auth:** the OAuth routes, state and PKCE, cookie flags, scope handling, and that sign-in is off (503) on both demo hosts.
- **CMS:** the admin path; the generated config (no `local_backend`, no `open_authoring`, no leaky preview settings); who could publish after cutover; the editorial workflow and draft privacy; the vendored Decap files.
- **Headers and CSP:** CSP, HSTS, frame protection, and referrer and permissions policies; `X-Robots-Tag: noindex, nofollow` on every route and both hosts, including redirects, 410s, and the 404.
- **Links an editor can set:** the build-time link rules in `src/lib/` and the link hosts list, with Donate pinned to the site's Donate page and FareHarbor item links pinned, and the phone validated as a `tel:` link.
- **Forms and embeds:** nothing on the demo may post to or embed a real list or service. Check the CSP's `form-action` and `frame-src`, and the built HTML. This covers the Emma newsletter form, FareHarbor's embed script and lightbox, the contact and inquiry forms, the board application (it takes file uploads on the live site), the pumpkin patch survey, YouTube, and the mailto and tel links. None of Firespring's scripts or trackers may be present.
- **Any date override:** it must work on preview hosts only, and must not change what the museum's own domain shows.
- **The crawl, images, and documents:** no credentials, session tokens, API keys, or private data in `docs/`, the build output, or git history (staff emails published on the live site are expected). Downloaded images carry no surprising EXIF, GPS especially.
- **Redirects:** no open redirects, no redirect to an outside host unless it's intended and listed, and no chains.
- **Dependencies:** `pnpm audit` from the frozen lockfile, exact pins, and abandoned or risky packages.
- **Secrets:** nothing in git history or the build output; `.env.example` only; `.vercel/` and `.env*` ignored in both `sites/wmmi/` and `sites/wmmi/gallery/`.
- **Admin and output exposure:** no source maps, debug pages, directory listings, or draft URLs; `concepts/`, `gallery/`, `docs/`, and `usage-concepts.json` kept out of the site's output.
- **Release provenance:** the deployment record's commit and dirty flag (`vercel api /v13/deployments/<id> --scope rolln`), and the Node version agreement.

**How to test**
- Install and build the reviewed commit yourself in a temporary directory, with Node 24 (`eval "$(fnm env)"; fnm use`) and pnpm 10.28.2.
- Live checks are small, signed-out GET and HEAD requests with redirects disabled. The map has 79 rows; check them all, gently.
- Don't submit forms, don't attempt sign-in on the demo, don't call any number, and keep traffic light.

## Deliverable

`sites/wmmi/docs/security-review.md`, in the template's shape:
- the header: reviewer thread `Elf Day 23: wmmi security review`, the reviewed commit with a link, both hosts, the time in America/Denver, and status open
- the scope
- the findings table: severity, area, the finding with evidence links, and a recommendation, with Resolution left for the builder
- the checklist

## House rules

- Review only. Don't edit anything outside `docs/security-review.md`.
- No outreach, no form submissions, no sign-in attempts, no merging, no PRs, no deploys, and no hub changes. Don't touch wmmi.org.
- Never print, copy, or commit any token or credential you come across; describe where it is instead.
- Use Oxford commas and no em dashes in what you write.
- Commit on a new branch, `t3/day-23-wmmi-security-review`, started from `origin/t3/day-23-wmmi`, and push it to origin.

End your final message with the branch, the commit SHA, the reviewed commit, and the count of findings by severity.
