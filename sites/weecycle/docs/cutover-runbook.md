# Cutover runbook: weecycle.org

How to move weecycle.org from WordPress to this site. Nothing in this document has been done yet. As of Dec 1, 2026:

- weecycle.org and www still point at WordPress through Cloudflare.
- No custom domain is attached to the preview project.
- The preview (https://weecycle.elf.rolln.ai/, with https://elf-weecycle.vercel.app/ redirecting to it) is noindex.

Do the steps in order. Every step before "Switch DNS" can be done days ahead without visitors noticing.

## 1. Where things stand

### Registrar and DNS

Read with `whois weecycle.org` and `dig` on Dec 1, 2026:

| | |
| --- | --- |
| Registrar | Blue Razor Domains, LLC (`whois.bluerazor.com`) |
| Created / expires | 2010-05-03 / 2027-05-03 |
| DNSSEC | unsigned |
| Nameservers | `ernest.ns.cloudflare.com`, `grace.ns.cloudflare.com` (TTL 21600) |
| SOA | `ernest.ns.cloudflare.com. dns.cloudflare.com.` |

DNS is hosted at **Cloudflare**, so every change below happens in WeeCycle's Cloudflare dashboard. Nothing changes at Blue Razor. The domain expires on May 3, 2027; make sure auto-renew is on there.

Current records:

| Name | Type | Value | TTL | Notes |
| --- | --- | --- | --- | --- |
| `weecycle.org` | A | `104.21.70.196`, `172.67.138.236` | 300 | Cloudflare proxy addresses (orange cloud). WordPress sits behind them. |
| `weecycle.org` | AAAA | `2606:4700:3031::6815:46c4`, `2606:4700:3035::ac43:8aec` | 300 | Cloudflare proxy |
| `www.weecycle.org` | A / AAAA | same as the apex | 300 | Cloudflare proxy |
| `weecycle.org` | MX | `1 aspmx.l.google.com`, `5 alt1.aspmx.l.google.com`, `5 alt2.aspmx.l.google.com`, `10 alt3.aspmx.l.google.com`, `10 alt4.aspmx.l.google.com` | | Google Workspace mail. **Do not touch.** |
| `weecycle.org` | TXT | `v=spf1 include:sendgrid.net include:_spf.google.com ~all` | 60 | **Do not touch.** |
| `weecycle.org` | TXT | `google-site-verification=ngXmmkEXnqY0jcPp1ayLQEVUvrph6XjP4-q2mOwevKM` | 60 | Search Console ownership. **Keep it.** |
| `weecycle.org` | TXT | `atlassian-domain-verification=JOcgpnm4…` | 60 | Keep |
| `_dmarc.weecycle.org` | TXT | `v=DMARC1; p=none;` | | Keep |
| `s1._domainkey`, `s2._domainkey` | CNAME | `s1.domainkey.u33091555.wl056.sendgrid.net.`, `s2.domainkey.u33091555.wl056.sendgrid.net.` | | SendGrid domain authentication. **Keep**; the forms use it. |

There is no CAA record, so Vercel can issue certificates without a change. If one is added later, it must include `0 issue "letsencrypt.org"`.

The old site's form posts go to `wp-login.php?action=postpass&wpe-login=true`, so WordPress is hosted on **WP Engine**. That matters for the partner portal and for rollback.

### The preview project

- Vercel project `elf-weecycle` (`prj_5Xpbt41nYCFZl6iTFJDiWwTB3O3Q`) on the rolln team.
- Served at https://weecycle.elf.rolln.ai/: a DNS-only CNAME `weecycle.elf` → `bc936ce277cc4229.vercel-dns-016.com` in rolln.ai's Cloudflare zone, not WeeCycle's. `elf-weecycle.vercel.app` 301s there.
- **Not** connected to Git. It is deployed by hand with `vercel build --prod` then `vercel deploy --prebuilt --prod` from `sites/weecycle`.
- Its environment variables: `SITE_URL`, `NOINDEX=true`, `CMS_REPO`, `CMS_BRANCH`. No OAuth or form email secrets are set.

## 2. Decide first

| Decision | Recommendation | Why |
| --- | --- | --- |
| Which Vercel project serves weecycle.org | **A new project in WeeCycle's own Vercel account**, imported from WeeCycle's own GitHub repository | WeeCycle owns the billing, the domain and the deploys. Nothing in the shared `rolln-ai/elf` repository can rebuild it. |
| Primary host | **`weecycle.org`** (apex), with `www` redirecting to it | Every indexed URL, printed flyer and email link today uses `https://weecycle.org/…`. Vercel's docs recommend `www` as primary ("We recommend using the www subdomain as your primary domain"), mainly for CDN routing. Either works. If you choose `www`, swap the two hosts in steps 5 and 7 and set `SITE_URL=https://www.weecycle.org`. |
| Vercel plan | Confirm with Vercel before launch | The Hobby plan is free. I could not find Vercel's wording on organizational use or a nonprofit program in its docs, so ask Vercel support or read https://vercel.com/pricing. Pro is $20 per member per month. |
| Form email provider | **SendGrid** | weecycle.org is already authenticated in WeeCycle's SendGrid account (the `s1`/`s2._domainkey` records and the SPF include). Resend would mean new DNS records, and it keeps message bodies, including tax-credit SSN/FEIN digits, in its dashboard. |
| Partner ordering portal | Keep it on WP Engine at a subdomain such as `partners.weecycle.org` | It is a password-protected WordPress page, and partners order through it. See step 9. |
| The four WordPress-era tools | See "Open WordPress gaps" at the end | |
| When | A weekday morning, not during a campaign push such as Colorado Gives Day (Dec 8, 2026) or the year-end appeal | DNS changes take effect within about 5 minutes, but there should be people around to check forms and email. |

### Transfer the preview project, or start a new one?

- **New project (recommended).** WeeCycle imports its own repository into its own Vercel account. You re-enter the environment variables in section 4, which is the safest way to know exactly what is set. The preview stays as it is and can be deleted after cutover.
- **Transfer `elf-weecycle`.** Vercel's dashboard can transfer a project to another team (Project Settings → General). I could not find a Vercel docs page that lists what moves with a transferred project. After a transfer, check the environment variables, domains and Git connection one by one. The project is not Git-connected today, so you would still connect it to WeeCycle's repository.
- **Keep it on the rolln team.** Not recommended. WeeCycle would depend on someone else's account for its main website.

### Git: this site only

Whichever project serves weecycle.org must build **only** from the WeeCycle repository, so nothing else can deploy over it:

1. Copy `sites/weecycle/` into a repository WeeCycle owns (HANDOFF.md, "Move it to your own GitHub").
2. Import that repository in Vercel. Root Directory: the repository root. Framework: Astro (detected).
3. Never connect the weecycle.org project to `rolln-ai/elf`. That repository also holds the Elf Day hub and other nonprofits' sites. If someone ever has to build from it, set Root Directory to `sites/weecycle`. Also set Settings → Git → Ignored Build Step to `git diff --quiet HEAD^ HEAD -- .`, so commits outside that folder don't trigger a build.
4. Attach `weecycle.org` and `www.weecycle.org` to this one project and no other. A domain can belong to only one Vercel account or team at a time. Don't add it to the Elf Day hub project (`elf.rolln.ai`) or to the preview.
5. In GitHub, protect `main` against force pushes and deletion.

## 3. The index switch

One environment variable turns search indexing on.

| `PUBLIC_INDEXABLE` | Pages | `robots.txt` | Preview banner |
| --- | --- | --- | --- |
| unset or anything except `true` (default) | `<meta name="robots" content="noindex, nofollow">` on every page | Comment says preview; `Sitemap:` uses `SITE_URL` | Shown |
| `true` | No robots meta | `Sitemap: <SITE_URL>/sitemap-index.xml` | Gone |

`NOINDEX=false` is the older spelling and does the same thing. The preview project has `NOINDEX=true`, which keeps it noindex.

The `X-Robots-Tag: noindex, nofollow` header in `vercel.json` has two host conditions: `^.+\.vercel\.app$` and a pattern that matches `<slug>.elf.rolln.ai` demo hosts but never the hub `elf.rolln.ai` or `www.elf.rolln.ai`. Vercel sends it on `weecycle.elf.rolln.ai`, `elf-weecycle.vercel.app` and every deployment URL, but never on weecycle.org or www.weecycle.org, whatever the switch says. Leave it in: it keeps per-deployment URLs out of search after cutover too. The demo note (the banner's "About this preview" and the footer note with the GitHub link, offer to help and series link) also disappears when `PUBLIC_INDEXABLE=true`.

Form result pages (`/forms/…`) stay noindex in both modes, and the sitemap leaves them out.

Verified on Dec 1, 2026 with two builds of this commit:

- **`PUBLIC_INDEXABLE=true SITE_URL=https://www.weecycle.org`:** no robots meta on `/` or `/donate/`, no banner, canonical `https://www.weecycle.org/`, `robots.txt` ends `Sitemap: https://www.weecycle.org/sitemap-index.xml`, sitemap URLs on the same host, and `/forms/contact/sent/` still noindex.
- **No flag:** `noindex, nofollow` on every page, banner shown, sitemap at the preview host (`weecycle.elf.rolln.ai` since Dec 1).

## 4. Environment variables

Set these on the production project (Settings → Environment Variables → Production). Mark the secrets as Sensitive.

| Variable | Production value | Secret | Notes |
| --- | --- | --- | --- |
| `SITE_URL` | `https://weecycle.org` | no | Canonical links, sitemap, share images, CMS base URL. Must match the primary host. |
| `PUBLIC_INDEXABLE` | leave **unset** until step 7, then `true` | no | Section 3 |
| `CMS_REPO` | `weecycle/weecycle-site` (WeeCycle's real repo) | no | The repository Decap commits to |
| `CMS_BRANCH` | `main` | no | |
| `CMS_PATH_PREFIX` | empty | no | Only if the site sits in a subfolder of the repo |
| `GITHUB_CLIENT_ID` | from WeeCycle's GitHub OAuth app | yes | Step 8 |
| `GITHUB_CLIENT_SECRET` | from WeeCycle's GitHub OAuth app | yes | Step 8 |
| `GITHUB_OAUTH_SCOPE` | unset (`public_repo`) | no | `repo` only for a private content repo |
| `SENDGRID_API_KEY` | a key with only "Mail Send" permission | yes | Step 6. No key means the forms show WeeCycle's email and phone instead. |
| `FORMS_FROM` | `WeeCycle website <forms@weecycle.org>` | no | Any address on the SendGrid-authenticated domain |
| `FORMS_TO` | `info@weecycle.org` | no | Where every form submission goes |
| `RESEND_API_KEY` | unset | yes | Alternative provider; not recommended for the tax form |

Do not set `NOINDEX` on the production project. Preview environments in the new project should leave `PUBLIC_INDEXABLE` unset.

## 5. Before the switch (any day ahead)

1. **Export the Cloudflare zone.** DNS → Records → Import and Export → Export. Keep the file; it is the rollback.
2. **Check Cloudflare rules.** Look under Rules (Redirect Rules, Page Rules, Transform Rules) and Security. Once the web records are "DNS only", Cloudflare's proxy no longer runs for weecycle.org, so any redirect or firewall rule there stops applying. Every old URL is already handled by this site's redirects ([url-map.csv](url-map.csv)).
3. **Check subdomains for HTTPS.** The site sends `Strict-Transport-Security: max-age=63072000; includeSubDomains`. List every `*.weecycle.org` name in the zone export and confirm each serves HTTPS. If one can't, remove `; includeSubDomains` from `vercel.json` first.
4. **Create the production project** (section 2), set the variables in section 4 without `PUBLIC_INDEXABLE`, and deploy. Test it on its `*.vercel.app` address:
   - Pages load. Donate goes to `secure.qgiv.com/for/v5thab/` while the campaign is on.
   - `/shop/` → Bonfire.
   - The forms send (step 6).
   - Run `pnpm check:redirects https://<project>.vercel.app` and expect 0 failures.
5. **Add the domains in Vercel** (Project Settings → Domains): `weecycle.org`, then `www.weecycle.org` set to "Redirect to `weecycle.org`" (permanent). Vercel will say both are misconfigured until DNS changes. That is expected. Read the exact record values from that screen, because they are project-specific. If Vercel asks for a `_vercel` TXT record, add it in Cloudflare. It only does this when the domain is in use in another Vercel account.
6. **Form email and rate limit.**
   - In Vercel → Firewall, add a rate-limit rule. Path starts with `/api/`, method POST, 5 requests per 10 minutes per IP, action Deny (or 429). This must exist before the key goes in ([security-review.md](security-review.md), F8).
   - In SendGrid (WeeCycle's account, where weecycle.org is authenticated), create an API key with **Mail Send** only. Set `SENDGRID_API_KEY` and `FORMS_FROM`, then redeploy.
   - Submit each form once on the `*.vercel.app` address:
     - `/contact/#contact-form`
     - `/get-involved/gear-donations/#donation-forms`
     - `/get-involved/gear-donations/car-seat-donations/`
     - `/get-involved/ezcp-tax-credit-form/`
     - the footer newsletter
   - Confirm each arrives at `info@weecycle.org`, and that the receipt and car seat copies arrive at the test address. Each form lands on `/forms/<form>/sent/`.
7. **GitHub OAuth app** (step 8) can be created now with the final URLs.

## 6. Switch DNS (about 15 minutes)

In Cloudflare → DNS → Records:

1. **Apex.** Delete both `A` and both `AAAA` records for `weecycle.org`. Add:
   - Type `A`, name `@`, content **`216.150.1.1`**, proxy status **DNS only** (grey cloud), TTL **1 min**.

   Vercel showed this as the recommended value for this domain on Dec 1, 2026 (`vercel api /v6/domains/weecycle.org/config`, rank 1, alongside `216.150.16.1`). The older shared value `76.76.21.21` still works. Use whatever the new project's Domains screen shows on the day. Vercel does not serve IPv6 on custom domains ("we do not support IPv6 yet"), so **do not** add AAAA records.
2. **www.** Delete the `A` and `AAAA` records for `www`. Add:
   - Type `CNAME`, name `www`, target **`bc936ce277cc4229.vercel-dns-016.com`**, proxy status **DNS only**, TTL **1 min**.

   This is the project-specific value Vercel gave for this domain on Dec 1, 2026. The generic `cname.vercel-dns.com` also works. A new project may show a different value; use the one on its Domains screen.
3. Leave every other record alone: MX, SPF, DMARC, Google and Atlassian verification, SendGrid DKIM, and any other subdomains.
4. Wait for Vercel's Domains screen to show both domains as valid with certificates issued. This usually takes a few minutes.
5. Check from a terminal:

   ```sh
   dig +short A weecycle.org                 # 216.150.1.1 (or the value you used)
   dig +short AAAA weecycle.org              # nothing
   dig +short CNAME www.weecycle.org         # bc936ce277cc4229.vercel-dns-016.com.
   curl -sI https://weecycle.org/ | grep -iE '^(HTTP|server|x-robots)'   # 200, server: Vercel, no x-robots-tag
   curl -sI https://www.weecycle.org/about-us/ | grep -i '^location'      # https://weecycle.org/about-us/
   ```

## 7. Turn indexing on

1. Set `PUBLIC_INDEXABLE=true` (Production only) and redeploy.
2. Check:
   - `curl -s https://weecycle.org/ | grep -c 'name="robots"'` prints `0`.
   - `curl -s https://weecycle.org/robots.txt` ends with `Sitemap: https://weecycle.org/sitemap-index.xml`.
   - The preview banner is gone.
3. Run `pnpm check:redirects https://weecycle.org` from the repo. Expect 0 failures across all 709 paths and their slash variants. Commit the updated `docs/redirect-check.md`.

## 8. CMS sign-in (Decap + GitHub OAuth)

1. In WeeCycle's GitHub organization: Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL: `https://weecycle.org`
   - Authorization callback URL: `https://weecycle.org/api/callback/` (with the trailing slash)
2. Copy the Client ID, generate a secret, and set `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in Vercel. Redeploy.
3. Open `https://weecycle.org/admin/` (on the primary host, since the CMS config uses `SITE_URL`) and sign in with a GitHub account that has write access to WeeCycle's repository. Make a small draft, publish it, and confirm the site rebuilds.
4. The `/api/` rate limit from step 5.6 also covers `/api/auth/` and `/api/callback/`.

## 9. Search Console

The `google-site-verification` TXT record shows weecycle.org is already verified in Google Search Console. Keep that record.

1. Sign in to https://search.google.com/search-console with the Google account that owns the property, or ask its owner to add you. If there is only a URL-prefix property, add a Domain property for `weecycle.org`; the existing TXT record verifies it.
2. Sitemaps → submit `https://weecycle.org/sitemap-index.xml`.
3. URL Inspection → test live and request indexing for `/`, `/get-help/`, `/donate/`, `/get-involved/gear-donations/` and `/get-help/distribution-calendar/`.
4. Do **not** use the Change of Address tool. The domain is not changing.
5. Over the next two weeks, watch Indexing → Pages for new 404s and for "Excluded by noindex" on anything outside `/forms/`. Add any missing old URL to `url-map.csv`, run `pnpm redirects`, and deploy.

## 10. Rollback

WordPress keeps running on WP Engine throughout, so rolling back is a DNS change:

1. In Cloudflare, delete the Vercel `A` (apex) and `CNAME` (www) records.
2. Recreate the apex and www records from the zone export in step 5.1, with **Proxied** (orange cloud) on, as they were. The exported file holds the WP Engine origin values; the public `104.21.x`/`172.67.x` addresses are Cloudflare's own.
3. Re-enable any Cloudflare rules you paused.
4. With TTL at 1 minute, most visitors are back on WordPress within about 5 minutes.
5. Leave the domains attached in Vercel, or remove them. Either is harmless.

If only the forms misbehave, remove `SENDGRID_API_KEY` and redeploy instead. The forms then show WeeCycle's email and phone number, and nothing else changes.

## 11. TTL guidance

- The web records are proxied today, so resolvers see a 300-second TTL. You don't need to lower anything in advance.
- Create the new records with TTL **1 min** (60 s), as above, so a rollback takes effect quickly.
- After a week with no problems, set them to Auto, or 1 hour.
- Nameservers (TTL 21600) and the registrar do not change, so there is no slow-moving part.

## 12. After cutover

- Keep WordPress on WP Engine, at least read-only, for 30 days: for rollback, and for the partner portal until it moves.
- **Partner portal.** Keep WordPress at a subdomain, for example `partners.weecycle.org`. In WP Engine, add the domain and change the WordPress site URL. In Cloudflare, add the record WP Engine gives you. Then set Site settings → Contact details and links → "Partner login" in the CMS to `https://partners.weecycle.org/partner-login/`. Until then, the "Go to the partner portal" button on `/partner-login/` points at `https://weecycle.org/partner-login/`, which after cutover is this site's own page, so the button hides itself.
- Delete the preview project (`elf-weecycle`) or keep it as a staging copy at weecycle.elf.rolln.ai. It stays noindex either way. If it is deleted, remove the `weecycle.elf` CNAME from rolln.ai's Cloudflare zone and tell the Elf Day hub so its link can change.
- Rotate the GitHub OAuth secret and the SendGrid key once a year, or right away if either may have leaked.

## Open WordPress gaps

| Tool | Old site | New site | Needs |
| --- | --- | --- | --- |
| EZ tax credit form | Bloomerang form at `/get-involved/ezcp-tax-credit-form/` | Rebuilt at the same URL; emails `info@weecycle.org` | `SENDGRID_API_KEY` and `FORMS_FROM`. Decide who at WeeCycle reads these emails (they include the last 4 of SSN/FEIN) and how long to keep them. |
| Car seat donation form | Bloomerang form at `/get-involved/gear-donations/car-seat-donations/` | Rebuilt at the same URL; the donor gets a plain-text copy to print | The same key. Confirm the plain copy is enough to attach to a seat. |
| Gear donation receipt | Gravity Form at `/get-involved/gear-donations/#donation-forms` | Rebuilt at the same anchor; the donor gets a copy | The same key |
| Partner portal | Password-protected WordPress page at `/partner-login/` | `/partner-login/` page kept; its button points at `partnerLoginUrl` | A decision and a WP Engine subdomain (section 12) |

The contact form and the newsletter sign-up need the same key. Newsletter sign-ups arrive by email, so someone must add them to Bloomerang by hand unless Bloomerang's widget is brought back ([forms-inventory.md](forms-inventory.md)).

## Sources

- Vercel, adding a domain: https://vercel.com/docs/domains/working-with-domains/add-a-domain
- Vercel, managing DNS records: https://vercel.com/docs/domains/managing-dns-records
- Vercel, troubleshooting (remove other A/AAAA records, IPv6 not supported, CAA): https://vercel.com/docs/domains/troubleshooting
- Vercel, redirecting www and apex: https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting
- Record values for this domain: `vercel api "/v6/domains/weecycle.org/config?projectIdOrName=prj_5Xpbt41nYCFZl6iTFJDiWwTB3O3Q&teamId=team_vkagLDwxSJVlequw5q9LnFbB"`, read on Dec 1, 2026
