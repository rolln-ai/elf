# Day 24 security review for Colorado Therapeutic Riding Center

| Review record | Value |
| --- | --- |
| Date | December 24, 2026. Live header checks began at 12:56 p.m. MST. |
| Source | [f130e80bf6eee0d495ee024fcf063c592ab91178](https://github.com/rolln-ai/elf/tree/f130e80bf6eee0d495ee024fcf063c592ab91178/sites/ctrc) |
| Preview | [ctrc.elf.rolln.ai](https://ctrc.elf.rolln.ai/) and [elf-ctrc.vercel.app](https://elf-ctrc.vercel.app/) |
| Vercel | [Production deployment](https://vercel.com/rolln/elf-ctrc/Eu9YtaFgdunQJVvG9hPXoPRnY9Sg) from a working tree with uncommitted changes. See S11. |
| Findings | **0 high, 4 medium, and 8 low. All 12 remain open.** |

**Keep OAuth disabled on the demo.** Both hosts passed the requested header checks. I found no exposed credential, protected portal content, or direct submission from the demo. The [handoff](../HANDOFF.md#own-the-cms-and-auth) overstates what setting credentials will enable. Resolve S1 and S2 before anyone signs in, and resolve S3 before attaching CTRC's domain.

## Scope and method

I reviewed the [build standard](../../../BUILD_STANDARD.md#red-team-passes-required-before-ship), [lessons from earlier sites](../../../docs/LESSONS_LEARNED.md), the [handoff](../HANDOFF.md), source, content, crawl, site history through the reviewed commit, dependency lock, generated deployment, and read-only Vercel metadata. I sent signed-out HTTPS GETs with redirects disabled on both previews, compared each first response to [routing.json](../routing.json#L1-L36), and checked the homepages with HEAD. I checked the nine published service links with HTTPS-only GETs. I submitted no form, attempted no live sign-in, and changed no deployment or site setting.

I used an isolated export for the preview build, an offline cutover build, and local handler checks with a stubbed GitHub response. No real credential was used in those checks. Configured login, repository permissions, and production indexing remain unverified live. Severity reflects the site's current exposure and the documented steps to enable editing or indexing.

## Findings

| ID | Severity | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| S1 | Medium | GitHub authorization | [Auth](../src/pages/api/auth.ts#L6-L31) requests `repo,user`. The [callback](../src/pages/api/callback.ts#L20-L60) only checks that `CMS_REPO` is nonempty. It returns the user's token without verifying its repository reach or the user's write permission. [GitHub scopes](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps) can cover unrelated private repositories. Both handlers accept any deployment host once configured. | Require CTRC's exact HTTPS origin and a separate CTRC repository. Use a GitHub App installed only there, request minimum permissions, verify repository reach and the editor's role before releasing a token, protect the publish branch, and keep all demo hosts disabled. | Open |
| S2 | Medium | Editor and CSP | [Admin](../public/admin/index.html) is a static explanation with no Decap client. [Config](../src/pages/admin/config.yml.ts) omits team editing and models the stories array as a single title. The [callback](../src/pages/api/callback.ts#L59-L71) needs inline JavaScript, which [`script-src 'self'`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src) blocks. `connect-src 'self'` also excludes the GitHub API. Credentials alone cannot make this workflow work. | Correct the handoff. Before activation, supply a pinned client and matching schemas, use a same-origin callback script or a response-specific nonce, allow only the required admin connections, and test login, editing, review, and publication in an isolated repository. Keep the public CSP strict. | Open |
| S3 | Medium | Cutover isolation | The [cutover instructions](../HANDOFF.md#cutover-to-ctrcincorg) reuse the demo project. [Routing](../scripts/redirects.mjs#L144-L156), [layout](../src/layouts/Base.astro#L14-L47), and [robots.txt](../src/pages/robots.txt.ts) switch globally. An offline `INDEXABLE=1` build for CTRC removed the robots header, left only admin with a noindex meta tag, and allowed public crawling. Attached demo aliases would inherit the same output. | Keep a separate noindexed demo deployment and isolate production credentials. Restrict indexable builds to approved CTRC origins, protect or redirect other production aliases, and recheck both demo hosts and the organization host separately. | Open |
| S4 | Medium | Donation and intake links | Today's [service links](../src/content/site.json#L25-L40) are correct. The [build](../package.json#L9-L17) never verifies each action against an independent approved destination. An incorrect file edit could redirect donations or participant information, even to a different form on the same service. The current editor exposes no link fields. | Pin each action's HTTPS host, path, form identifier, and required query values outside editable copy. Check rendered links and reject swaps between donation, application, screening, and mailing-list destinations. | Open |
| S5 | Low | Script serialization | [JSON-LD](../src/layouts/Base.astro#L21-L39) enters [raw HTML](../src/layouts/Base.astro#L65) through `JSON.stringify`. The [callback](../src/pages/api/callback.ts#L59-L71) embeds serialized origin and token data. JSON quoting leaves a literal `</script>` meaningful to the [HTML parser](https://html.spec.whatwg.org/multipage/scripting.html#restrictions-for-contents-of-script-elements). Current inputs come from site data, configuration, and GitHub. I found no visitor-controlled script execution. | Escape every `<` as `\u003c` in the final serialized text before embedding, or keep the data out of executable script entirely. Test both serializers with a literal closing tag and retain strict CSP. | Open |
| S6 | Low | OAuth state and popup | [State comparison](../src/pages/api/callback.ts#L15-L43) compares character counts before [Node's byte comparison](https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b), which can throw on unequal byte lengths. Errors leave the cookie until expiry. The [message handler](../src/pages/api/callback.ts#L62-L69) checks origin but accepts any message from it repeatedly. Responses always target the opener. | Validate exactly 48 hexadecimal characters, expire state on terminal errors, handle provider errors safely, and add [PKCE](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps). Require the expected [message source](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage#security_concerns) and handshake, respond once, and remove the listener. | Open |
| S7 | Low | CMS configuration | [Generated YAML](../src/pages/admin/config.yml.ts#L5-L25) interpolates repository, branch, origin, and path prefix without YAML encoding or path validation. Bad deployment values can change the document structure or file targets. No public query parameter controls these settings. The [handoff](../HANDOFF.md#own-the-cms-and-auth) references an absent `.env.example` that the [ignore rules](../.gitignore) exclude. | Validate owner, repository, branch, fixed HTTPS origin, and relative directory. Serialize the config with a YAML library, fail closed on invalid settings, and supply a tracked example with placeholders only. | Open |
| S8 | Low | Crawl retention | The [link inventory](crawl/_links.json#L1609), [index](crawl/_index.json#L555), [page copy](crawl/page--2025--11--12--ctrc--on--9--news.md#L12), and [full text](crawl/full-text/page--2025--11--12--ctrc--on--9--news.txt#L219) retain click, email campaign, or sharing identifiers such as `fbclid`, `gclid`, `_hsenc`, `_hsmi`, and `si`. I found no evidence they grant access. They were absent from the static output. | Strip tracking fields across every saved representation. Keep necessary public form parameters, exclude protected content before capture, and add a build check for session, login, and tracking values in decoded URLs. | Open |
| S9 | Low | Build dependencies | Both audits reported 31 advisories across three transitive packages. See [dependency evidence](#dependency-evidence). I found no visitor path to the affected build operations or copies of those packages in the generated function. | Upgrade the affected parent chains to compatible patched versions, repeat the frozen install and audit, and regression-test asset processing, routing, and server functions. Keep untrusted archives and SVG out of the build. | Open |
| S10 | Low | Crawler visibility | Both [custom](https://ctrc.elf.rolln.ai/robots.txt) and [Vercel](https://elf-ctrc.vercel.app/robots.txt) robots files disallow all crawling. [Google explains](https://developers.google.com/search/docs/crawling-indexing/block-indexing) that this can prevent discovery of the noindex directives and leave a linked URL visible in search. No indexed result was established. | Let crawlers read the noindexed public pages while excluding private routes, or require authentication for a private preview. Retain both robots directives on every public demo response. | Open |
| S11 | Low | Release provenance | [Vercel](https://vercel.com/rolln/elf-ctrc/Eu9YtaFgdunQJVvG9hPXoPRnY9Sg) recorded `gitDirty=1` at [507faa15](https://github.com/rolln-ai/elf/commit/507faa15e4d63c846b13f2816624c5d94c0bff30), before the [reviewed build commit](https://github.com/rolln-ai/elf/commit/f130e80bf6eee0d495ee024fcf063c592ab91178). Six matching live files cannot establish full deployment identity. Project default Node 26 also differs from the actual Node 24 build. | Deploy a clean, committed export from the site directory, align the project runtime, and record the exact revision and deployment ID. Verify those values and the aliases after release. | Open |
| S12 | Low | Cutover links | The offline cutover build retained the preview [contact form link](../src/pages/contact.astro#L43) and [careers application link](../src/pages/careers.astro#L44). Both would return visitors to the very same page on CTRC's domain. No submission currently occurs. | Before cutover, replace both with owner-approved contact or application instructions and reject self-referential form actions during the production build. | Open |

## Live header verification

All 30 responses in the matrix matched every value below. The 12 additional service pages on the custom host also matched. Each row shows the first response with redirect following off. A browser follows the 308 automatically. The slashless OAuth endpoints therefore reach a 503 after one hop. Neither server set a cookie during these checks.

| Custom host | Vercel host | Signed-out result on each | Headers |
| --- | --- | --- | --- |
| [/](https://ctrc.elf.rolln.ai/) | [/](https://elf-ctrc.vercel.app/) | 200, homepage | 7/7 on each |
| [/rider/](https://ctrc.elf.rolln.ai/rider/) | [/rider/](https://elf-ctrc.vercel.app/rider/) | 200, participant information | 7/7 on each |
| [/donate](https://ctrc.elf.rolln.ai/donate) | [/donate](https://elf-ctrc.vercel.app/donate) | 301 to `/becomeasupporter/` | 7/7 on each |
| [/4070-2/](https://ctrc.elf.rolln.ai/4070-2/) | [/4070-2/](https://elf-ctrc.vercel.app/4070-2/) | 410, retired page | 7/7 on each |
| [/404](https://ctrc.elf.rolln.ai/404) | [/404](https://elf-ctrc.vercel.app/404) | 308 to `/404/` | 7/7 on each |
| [/404/](https://ctrc.elf.rolln.ai/404/) | [/404/](https://elf-ctrc.vercel.app/404/) | 404, custom error page | 7/7 on each |
| [/security-review-missing-page/](https://ctrc.elf.rolln.ai/security-review-missing-page/) | [/security-review-missing-page/](https://elf-ctrc.vercel.app/security-review-missing-page/) | 404, custom error page | 7/7 on each |
| [/admin/](https://ctrc.elf.rolln.ai/admin/) | [/admin/](https://elf-ctrc.vercel.app/admin/) | 200, static notice | 7/7 on each |
| [/admin/config.yml](https://ctrc.elf.rolln.ai/admin/config.yml) | [/admin/config.yml](https://elf-ctrc.vercel.app/admin/config.yml) | 200, `test-repo`, no-store | 7/7 on each |
| [/api/auth](https://ctrc.elf.rolln.ai/api/auth) | [/api/auth](https://elf-ctrc.vercel.app/api/auth) | 308 to `/api/auth/` | 7/7 on each |
| [/api/auth/](https://ctrc.elf.rolln.ai/api/auth/) | [/api/auth/](https://elf-ctrc.vercel.app/api/auth/) | 503, disabled, no-store | 7/7 on each |
| [/api/callback](https://ctrc.elf.rolln.ai/api/callback) | [/api/callback](https://elf-ctrc.vercel.app/api/callback) | 308 to `/api/callback/` | 7/7 on each |
| [/api/callback/](https://ctrc.elf.rolln.ai/api/callback/) | [/api/callback/](https://elf-ctrc.vercel.app/api/callback/) | 503, disabled, no-store | 7/7 on each |
| [/robots.txt](https://ctrc.elf.rolln.ai/robots.txt) | [/robots.txt](https://elf-ctrc.vercel.app/robots.txt) | 200, `Disallow: /` | 7/7 on each |
| [/sitemap-0.xml](https://ctrc.elf.rolln.ai/sitemap-0.xml) | [/sitemap-0.xml](https://elf-ctrc.vercel.app/sitemap-0.xml) | 200, public sitemap | 7/7 on each |

```http
X-Robots-Tag: noindex, nofollow
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
```

All 41 preview HTML files included `noindex, nofollow`. The 38 sitemap entries excluded admin, API, gone, and error routes. Before moving HSTS to CTRC's apex, confirm HTTPS support across its subdomains as required by the [handoff](../HANDOFF.md#cutover-to-ctrcincorg).

## Verified controls and limits

### Authentication and editing

- [Admin](https://ctrc.elf.rolln.ai/admin/) showed no editor, draft, or sign-in control. [Public YAML](https://ctrc.elf.rolln.ai/admin/config.yml) exposed collection paths and field names, with no GitHub repository, secret, or access token. Config chooses GitHub when only `CMS_REPO` is present. [Auth](https://ctrc.elf.rolln.ai/api/auth/) and [callback](https://ctrc.elf.rolln.ai/api/callback/) require all three settings and returned a generic plain-text 503. The source contains no local password, reset, account lookup, session store, publish webhook, or preview-token route.
- With synthetic settings in memory, the [start handler](../src/pages/api/auth.ts) issued a 302 with 24 random bytes encoded as 48 hex characters. The matching host-only cookie had `Path=/api/callback`, `HttpOnly`, `Secure`, `SameSite=Lax`, and a 600-second lifetime. Missing state returned 400 before any exchange. A matching state and stubbed provider response produced a no-store 200 and expired the cookie. Both outgoing messages explicitly target the configured origin or the request origin. No wildcard appeared. This tests handler behavior only. S1, S2, S5, and S6 cover the remaining gaps.

### Forms and destinations

[Contact](https://ctrc.elf.rolln.ai/contact/) offers telephone, email, and an external contact link. I found no form, input, frame, external script, or remote image in the 41 preview HTML files. [Site JavaScript](../public/js/site.js) handles menu state and calendar visibility. It sends no data. There is no public mail or submission endpoint requiring spam controls. The services listed below are real. Inspect the links while signed out and stop before entering information.

| Preview pages | Verified external result |
| --- | --- |
| [Giving](https://ctrc.elf.rolln.ai/becomeasupporter/), [Horse Hero](https://ctrc.elf.rolln.ai/horsehero/), [Paint the Pony](https://ctrc.elf.rolln.ai/2026-paint-the-pony/), and [Legacy Giving](https://ctrc.elf.rolln.ai/legacy-giving/) | CTRC NeonCRM [general gift](https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/donate), [campaign](https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/paintthepony), and [questionnaire](https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/planning-giving-questionnaire) each returned 200. |
| [Volunteer](https://ctrc.elf.rolln.ai/become-a-volunteer/), [opportunities](https://ctrc.elf.rolln.ai/volunteeropportunities/), [FAQs](https://ctrc.elf.rolln.ai/volunteer-faqs/), and [schedule](https://ctrc.elf.rolln.ai/session-schedule/) | NeonCRM [interest form](https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/createaccount) and [portal](https://coloradotherapeuticridingcenter.app.neoncrm.com/login), and the [Sterling Volunteers login](https://app.sterlingvolunteers.com/en), each returned 200. Sterling displayed the provider's generic login. |
| [Rider](https://ctrc.elf.rolln.ai/rider/), [horsemanship](https://ctrc.elf.rolln.ai/therapeuticriding/), [therapy](https://ctrc.elf.rolln.ai/hippotherapy/), and [instructor training](https://ctrc.elf.rolln.ai/instructortraining/) | The JotForm [participant](https://form.jotform.com/202873944303961) and [instructor](https://form.jotform.com/223186601343046) forms each returned 200 with distinct CTRC titles. |
| [Contact](https://ctrc.elf.rolln.ai/contact/) and the [homepage footer](https://ctrc.elf.rolln.ai/) | [Constant Contact signup](https://visitor.r20.constantcontact.com/d.jsp?llr=ldq9d5cab&p=oi&m=1102669758571&sit=wwdkjlmeb&f=98222e71-0a24-480b-ac0a-1173b8c0e322) redirected once on the same HTTPS host to a CTRC signup page, then returned 200. |

Eight URLs matched the [source inventory](crawl/_links.json) exactly. The newsletter preserved all five parameters and upgraded HTTP to HTTPS. The other eight required no redirects. Landing pages establish destination identity only. No payment, list membership, recipient account, or provider-side access control was tested.

### Secrets, crawl, and privacy

- I scanned 561 site files, including all 347 crawl files, concepts, the gallery, and the [190-row URL map](url-map.csv). The 552 distinct current blobs plus an older URL map account for 553 site blobs through the reviewed commit. I checked credential patterns, decoded URLs, query fields, private paths, and password prompts. No environment file, private key, confirmed API credential, automatic sign-in URL, session credential, or filled application surfaced. I found no EXIF in 114 raster images and no archived PDF files.
- I checked [Markdown](crawl/page--volunteer--portal.md), [full text](crawl/full-text/page--volunteer--portal.txt), the [index](crawl/_index.json#L2312-L2329), and the link and [image inventories](crawl/_images.json) for the protected volunteer portal. They record the password gate, no portal-specific links, and three shared images also associated with 170 other pages each. [Registration](crawl/page--riderregistration.md#L12-L22) refers to a separately supplied password. Neither password nor private registration records appeared.
- The [stories](https://ctrc.elf.rolln.ai/stories-from-the-saddle/) include identifiable riders, children, photos, and health or disability narratives. All nine story paths appear in the public source index. These are sensitive public accounts. Confirm permission for redistribution with CTRC and avoid duplicating unnecessary personal details in archives. This review could not establish consent from public availability.

### Dependency evidence

Node 24.22.1 and [pnpm 10.28.2](../package.json) installed the [lockfile](../pnpm-lock.yaml) offline with `--frozen-lockfile --ignore-scripts`. All six direct dependencies are exactly pinned. All 414 package resolution entries use SHA-512 integrity, with no Git source, custom tarball, or deprecation marker found. Both `pnpm audit` and `pnpm audit --prod` returned **23 high and 8 moderate advisories**, with no critical advisories. These are registry ratings for transitive packages. S9 rates the site's exposure separately.

| Locked package | Dependency path | High | Moderate | Audit fix floor and example advisory |
| --- | --- | ---: | ---: | --- |
| [tar 7.5.24](../pnpm-lock.yaml#L1798) | @astrojs/vercel → @vercel/nft → @mapbox/node-pre-gyp | 21 | 1 | [8.0.2, archive processing](https://github.com/advisories/GHSA-7c32-79xj-j3jp) |
| [domutils 3.2.2](../pnpm-lock.yaml#L1263) | Astro → SVGO → css-select | 2 | 4 | [4.1.0, document processing](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) |
| [css-what 7.0.0](../pnpm-lock.yaml#L1211) | Astro → SVGO | 0 | 3 | [8.1.0, selector serialization](https://github.com/advisories/GHSA-4x64-245j-54h4) |

### Build and deployment

Both isolated `pnpm build` runs passed. The [finalizer](../scripts/finalize-output.mjs) placed the preview header rule ahead of 35 redirects, 119 gone routes, and 11 Astro routes. The [map](url-map.csv) also lists 36 kept paths. The builder's [full redirect check](redirect-check.md) covers the 190 rows. This review independently checked the live sample above.

I found 84 static files, no source maps, directory dumps, crawl data, gallery, usage records, or debug pages, and a Node 24 render function. [Home](https://ctrc.elf.rolln.ai/), [Rider](https://ctrc.elf.rolln.ai/rider/), [admin](https://ctrc.elf.rolln.ai/admin/), [JavaScript](https://ctrc.elf.rolln.ai/js/site.js), [robots.txt](https://ctrc.elf.rolln.ai/robots.txt), and [the sitemap](https://ctrc.elf.rolln.ai/sitemap-0.xml) matched the local preview byte for byte. The [Vercel project](https://vercel.com/rolln/elf-ctrc/settings/git) had no Git connection. Its active deployment came from the CLI. Pushing this report does not redeploy the site.
