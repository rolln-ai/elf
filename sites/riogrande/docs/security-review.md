# Security and privacy review: Rio Grande Headwaters Restoration Project

- **Reviewer:** Claude Opus 5.6 (`claude-opus-5-6`), working independently. I did not build the site.
- **Date:** December 31, 2026 (America/Denver)
- **Reviewed:** commit `9bbf1d15`. The builder was editing during the review, so later changes are not covered.
- **Hosts:** [riogrande.elf.rolln.ai](https://riogrande.elf.rolln.ai/), [elf-riogrande.vercel.app](https://elf-riogrande.vercel.app/), and the [concept gallery](https://elf-riogrande-concepts.vercel.app/)

## Verdict

**Not ready to merge or send. Fix S1 first, then S2 before handoff.** There are 1 high, 1 medium, 4 low, and 4 info findings.

S1 is a photo with text that should not be public. It is on the live site and in the public repository. The rest is in good shape: I found no open redirects, trackers, forms, or third-party scripts, and no keys or tokens in the text files.

| ID | Severity | What to do | Before |
| --- | --- | --- | --- |
| S1 | High | Withdraw one photo from the site, the repository, and its public history | Merge |
| S2 | Medium | Fix the self-test that makes every cutover build fail | Handoff |
| S3 | Low | Make the link check catch missing pages when the last slash is left off | Merge |
| S4 | Low | Refuse encoded line breaks in email subjects | Merge |
| S5 | Low | Close small gaps in the style, metadata, and Donate checks | Handoff |
| S6 | Low | Move `glob` to a fixed version | Handoff |
| S7 to S10 | Info | See below | |

## Findings

### S1. High: one photo shows text that should not be public

- **Evidence:** I enlarged one published photo and could read private text in it at the 1600 px size, and part of it at 1200 px. All four sizes return 200 on the live site. The file name and what it shows are left out here because this report is public. They went to the builder privately.
- **Also:** the photo is in `docs/photos/` on the day branch and all four concept branches on GitHub. `docs/photos.md` line 5 says no photo carries a readable name, which is wrong.
- **Fix:**
  1. Remove the photo from `docs/photos/`, `docs/photos/_sources.json`, `public/photos/`, `src/content/photos.json`, and the pages that use it. Use a different photo. Don't blur this one, because the original would stay in the history.
  2. In `docs/photos.md`, correct line 5 and replace the entry with "withdrawn for privacy."
  3. Rebuild, redeploy, and confirm that all four old image addresses return 404. Delete the older Vercel deployments that contain it.
  4. Clean the public history. A squash merge is not enough: [pull request 97](https://github.com/rolln-ai/elf/pull/97) keeps its original commits, and the concept branches keep theirs. That means a new single-commit branch and pull request, deleting the old branches, and asking GitHub Support to purge the old commits. **This step needs Haydn's approval.**
  5. Tell the organization privately, because the same photo is on its own site.

### S2. Medium: the cutover build always fails

- **Evidence:** in a temporary copy, `SITE_URL=https://riograndeheadwaters.org INDEXABLE=1 pnpm build` ended with:

  ```text
  check-output FAILED:
  self-test: not caught: <a href="https://riograndeheadwaters.org/wp-admin/">x</a>
  ```

- **Cause:** `scripts/check-output.mjs` line 112 expects that address to be an outside link. At cutover it is the site's own address, so `checkHtml` leaves it for the later page check.
- **Why it matters:** it fails safely, but whoever does the cutover will be stuck, and may skip the check to get past it.
- **Fix:** include that self-test only when `origin !== PINNED.official`. With the line removed in my copy, the cutover build passed. Add a cutover build to the pre-handoff checks.

### S3. Low: links to missing pages pass when the last slash is missing

- **Evidence:** I changed one link in a temporary copy to `/no-such-page`, and the full build passed. With `/no-such-page/`, it failed correctly.
- **Cause:** `scripts/check-output.mjs` line 160 accepts any address that matches a redirect. That includes Astro's general rule that adds a slash to every address.
- **Fix:** count only 301 rules as redirects there. For an address with no slash, check that the version with a slash exists. Add `/no-such-page` as a test of the page check.

### S4. Low: an email link can carry a hidden line break

- **Evidence:** `checkHtml` accepted `mailto:Info@RioGrandeHeadwaters.org?subject=x%0D%0ABcc%3Asomeone%40evil.example`. Line 34 allows any `%` code in a subject. Some mail apps could read this as a Bcc line. No current link does this, and `links.json` would flag a new one until someone approved it.
- **Fix:** refuse `%0A`, `%0D`, and other control codes in `mailTo`, and add this address to `SELF_TEST`.

### S5. Low: smaller gaps in the build check

None of these is used on the site today. The security policy blocks the style cases in a browser, and `links.json` flags any new `<a>` link.

| What passed the check | Fix |
| --- | --- |
| Outside addresses in CSS written as `url(/\/evil.example/x)`, `u\72l(https://evil.example/x)`, or `image-set("https://evil.example/x" 1x)` | Allow only the one font address in `url()`, and refuse backslashes and `image-set` in styles |
| An outside `og:image`, or an outside address in the search engine data | Check `og:url`, `og:image`, and every address in the JSON-LD |
| "Donate now" or "Give" linking to a different approved site, and any `<area>` link | Match any link text that starts with Donate or Give, and refuse `<area>` |
| Script such as `a['href'] = x`, `window['open'](x)`, or `navigation.navigate(x)` | Keep the file hash as the real control. Say in a comment that the word list is only a backstop |

### S6. Low: `glob` has two open advisories

- **Evidence:** `pnpm audit` reports `glob` 14.0.9, through `@astrojs/vercel` and `@vercel/nft`: [GHSA-ph72-6qx5-m2gq](https://github.com/advisories/GHSA-ph72-6qx5-m2gq) (moderate) and [GHSA-w4g8-mp59-hhc3](https://github.com/advisories/GHSA-w4g8-mp59-hhc3) (low). It runs only during a build, on our own files, and nothing from it ships.
- **Fix:** add `glob@14: 15.0.14` to `overrides` in `pnpm-workspace.yaml`, then run the build and `pnpm audit` again. This is a major version change, so if the build breaks, leave it and note the accepted risk.

### S7. Info: some platform errors carry no site headers

`/concepts/%2e%2e` returned 403 and `/concepts/..%2f..%2fx` returned 400, both without our headers. Vercel answers these before the site's rules run, and they show none of our content. No fix needed.

### S8. Info: personal details in staff bios

The About page repeats a staff member's country of residence and another's partner's first name. Both are on the organization's own page, so they are within scope. Consider leaving them out, or ask the organization at handoff.

### S9. Info: children in a group photo

`volunteer-day-group` shows several young children, some with their faces visible. The organization published it, and no one is named. Ask it to confirm permission at handoff.

### S10. Info: comments point to the wrong findings

`scripts/finalize-output.mjs` line 41 cites "security review S6" and `pnpm-workspace.yaml` cites "S7." Those numbers come from an earlier day's review. Remove the references.

## Checked and found fine

- **Headers:** the content security policy, HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, and `X-Robots-Tag: noindex, nofollow` were on the 200, 301, and 308 responses I read in full. For the 404 page I confirmed the policy, frame, and noindex headers. The rule covers every path. HSTS is 30 days without subdomains, a careful choice for a domain we don't own.
- **Gallery:** it sends noindex and a security policy. It has no COOP header, which doesn't matter for a static review page.
- **Noindex at cutover:** `INDEXABLE=1` was refused with five wrong `SITE_URL` values: empty, the demo, `http`, `www`, and a lookalike. It was also refused when set only in `.env`. The cutover output keeps the noindex rule for `*.elf.rolln.ai` and `*.vercel.app`. I checked that rule in the output, not on a live cutover deployment.
- **Redirects:** about 45 path tricks (double and encoded slashes, backslashes, control codes, `@`, dots, and letter case) never left our two hosts. Each 301 lands in one hop. Extra slashes can add a harmless 308 first.
- **Links:** every outside address is on the approved list. The addresses match the copied pages, except the map link and five video links, which were rewritten from embeds. All 205 GoDaddy links use the organization's own account. The donation link is pinned, the only phone number is the office, and emails go to the organization, except ours in the preview footer.
- **Page code:** no forms, iframes, inline scripts, analytics, or third-party files. `site.js` only changes classes, focus, and one ARIA value. The live home page and script match the local build.
- **Server code:** the output has no functions, and the image and server-island routes are gone. `/_image/` returns 404.
- **Secrets:** pattern searches of the current files and this branch's commits found no keys or tokens. `.vercel`, `.env*`, the copied pages, and the original photos are ignored by Git and were never committed.
- **Documents:** no PDFs, tax filings, or home addresses are hosted here.
- **Photo metadata:** 666 image files, including the built copies, have no EXIF, XMP, or IPTC data.
- **Dependencies:** direct versions are exact, and the lockfile has no Git or plain HTTP sources.

## How it was tested, and what was not

I made about 75 light requests to our own hosts. Builds with deliberate mistakes ran in a temporary copy. I viewed all 55 photos: the 24 with people prominent at about 1000 px, with closer crops of possible text, and the 31 landscapes, machines, and maps as 500 px thumbnails.

I did not open the outside links, the linked PDFs, or the Google Drive files. I did not view every concept screenshot or "before" capture, or test a real phone.
