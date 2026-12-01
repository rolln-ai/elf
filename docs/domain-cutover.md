# Domain cutover: elf.rolln.ai → Vercel project `elf-day-hub`

## Status (Dec 1, 2026): attached and live

Haydn completed steps 1–3 below, outside this thread.

| Host | Vercel project | DNS record (Cloudflare, `rolln.ai` zone) | Proxy | State |
| --- | --- | --- | --- | --- |
| https://elf.rolln.ai/ | `elf-day-hub` | `CNAME elf → ef640b7c3ca44b81.vercel-dns-016.com` | DNS only | Verified, HTTPS 200, valid certificate. The hub may be indexed (no `X-Robots-Tag`, robots meta `index, follow`). |
| https://weecycle.elf.rolln.ai/ | `elf-weecycle` | `CNAME weecycle.elf → bc936ce277cc4229.vercel-dns-016.com` | DNS only | Verified, HTTPS 200. A demo, so it must stay noindex (see the note below). |

Future days follow the same pattern: `https://<slug>.elf.rolln.ai/`, a DNS-only CNAME `<slug>.elf` pointing at the project-specific target Vercel shows for that project.

- **Not done, and not approved:** a redirect from `elf-day-hub.vercel.app` to `elf.rolln.ai`. That host keeps serving the hub with 200 (and its own `X-Robots-Tag: noindex`) until Haydn approves a redirect. Step 5's redirect bullet waits on that approval.
- **Noindex header gap (Dec 1):** `weecycle.elf.rolln.ai` sends the robots meta tag (`noindex, nofollow`), but not the `X-Robots-Tag` header. `elf-weecycle.vercel.app` does send it. The WeeCycle site's header rule should match its `*.elf.rolln.ai` host too. That fix belongs to the WeeCycle thread, on `t3/weecycle-custom-site`.

The plan as originally prepared follows.

## The record to create (Cloudflare, rolln.ai zone)

| Host / Name | Type | Value (target) | Proxy status | TTL |
| --- | --- | --- | --- | --- |
| `elf` | `CNAME` | `ef640b7c3ca44b81.vercel-dns-016.com` | **DNS only** (grey cloud, not proxied) | Auto |

- That value is the project-specific target Vercel recommends for `elf.rolln.ai` on `elf-day-hub`. It came from Vercel's read-only domain-config endpoint (`GET /v6/domains/elf.rolln.ai/config?projectIdOrName=elf-day-hub`) on Dec 1, 2026, where it is ranked first. After the domain is added, the project's **Settings → Domains** page shows the same value. **Use whatever that page shows if it differs.**
- If the dashboard isn't available, Vercel's generic CNAME still works: `cname.vercel-dns.com` (ranked second by the same endpoint). Vercel's docs also show `cname.vercel-dns-0.com` as the generic example.
- Don't use A records for a subdomain. Vercel's A values (`216.150.1.1` and `216.150.16.1`, or the legacy `76.76.21.21`) are for apex domains. `vercel domains inspect elf.rolln.ai` prints the generic "`A elf.rolln.ai 76.76.21.21`" advice, but Vercel's docs say to use a CNAME for subdomains. The other `rolln.ai` subdomains on Vercel (`training`, `worldcupbench`) are CNAMEs to `<hash>.vercel-dns-016.com`.
- **The record must be DNS only.** With Cloudflare's proxy on, Cloudflare answers with its own IPs, and Vercel can't verify the domain or issue the certificate. The apex `rolln.ai` and `www` are proxied today (104.21.7.157, 172.67.130.86). Leave those alone; only the new `elf` record must be grey.
- **No TXT verification should be needed.** `rolln.ai` is already registered in the `rolln` Vercel team (added Jun 18, 2025), the same team as `elf-day-hub`. If Vercel ever asks for one, it will be a `TXT` record at `_vercel` with a `vc-domain-verify=elf.rolln.ai,…` value. Add it beside the two existing `_vercel` TXT values (for `training` and `worldcupbench`) without replacing them.
- **No CAA change is needed.** Neither `rolln.ai` nor `elf.rolln.ai` has a CAA record, so Let's Encrypt can issue certificates. If someone adds CAA records later, they must include `0 issue "letsencrypt.org"`.

## DNS today (checked Dec 1, 2026)

Queried via 1.1.1.1, 8.8.8.8, and the authoritative `clara.ns.cloudflare.com`:

| Query | Answer |
| --- | --- |
| `NS rolln.ai` | `clara.ns.cloudflare.com`, `garrett.ns.cloudflare.com`: the zone is hosted on **Cloudflare** |
| Registrar (whois) | GoDaddy.com, LLC |
| `A rolln.ai` | 104.21.7.157, 172.67.130.86 (Cloudflare proxy); AAAA likewise |
| `MX rolln.ai` | Google Workspace (`aspmx.l.google.com` and alternates) |
| `CAA rolln.ai` | none |
| `A`/`AAAA`/`CNAME`/`TXT`/`CAA elf.rolln.ai` | none: **NXDOMAIN** at the authoritative server |
| `*.rolln.ai` wildcard | none |
| `TXT _vercel.rolln.ai` | `vc-domain-verify=training.rolln.ai,…` and `vc-domain-verify=worldcupbench.rolln.ai,…` |
| `elf-day-hub` project domains | only `elf-day-hub.vercel.app` |

Check again before the cutover. Run the `dig` commands below against `clara.ns.cloudflare.com` so no cache is involved.

## Cutover steps (Haydn, later, in order)

1. **Add the domain in Vercel.** Open Project `elf-day-hub` (team `rolln`) → Settings → Domains → Add, and enter `elf.rolln.ai`. Don't redirect it anywhere. Vercel then shows "Invalid Configuration" and the CNAME target. Confirm it matches the table above.
   - CLI equivalent: `vercel domains add elf.rolln.ai elf-day-hub --scope rolln`
2. **Create the DNS record in Cloudflare.** In the `rolln.ai` zone → DNS → Records → Add record, set Type `CNAME`, Name `elf`, Target as shown in Vercel, Proxy status **DNS only**, TTL Auto.
3. **Wait for the domain to verify and for HTTPS.** It usually takes a few minutes. Check with:
   ```sh
   dig @clara.ns.cloudflare.com CNAME elf.rolln.ai +short   # → ef640b7c3ca44b81.vercel-dns-016.com.
   dig @1.1.1.1 A elf.rolln.ai +short                      # → Vercel IPs, not 104.21.x / 172.67.x
   vercel domains inspect elf.rolln.ai --scope rolln        # no "not configured properly" warning
   curl -sI https://elf.rolln.ai/ | head -1                 # → HTTP/2 200 with a valid certificate
   ```
   Settings → Domains should show "Valid Configuration" and an issued certificate.
4. **Check the hub on the real domain before announcing it.**
   - `curl -sI https://elf.rolln.ai/ | grep -i x-robots-tag` should print **nothing**. The hub may be indexed there. The `noindex` header in `vercel.json` matches only `*.vercel.app` hosts.
   - `pnpm check:links https://elf.rolln.ai` should report every URL as a direct 200, with no redirects. Record the run in `docs/redirect-check.md`.
   - Open https://elf.rolln.ai/ and https://elf.rolln.ai/days/weecycle/ in a browser, and paste a day URL into a social-card preview tool. Canonical URLs, the sitemap, and the `og:image` already point at `https://elf.rolln.ai`, so the share cards start working at this step.
5. **Only after Haydn says so, make elf.rolln.ai the public hub.**
   - *(Not approved yet; don't do this without Haydn's explicit go-ahead.)* Redirect the preview host: Settings → Domains → `elf-day-hub.vercel.app` → Redirect to `elf.rolln.ai`. This would close security review S9.
   - Submit `https://elf.rolln.ai/sitemap-index.xml` in Google Search Console, after verifying `elf.rolln.ai` there (a DNS TXT record or the HTML tag method).
   - Then share the link.

To roll back, delete the `elf` CNAME in Cloudflare and remove the domain from the project. The hub keeps serving at `elf-day-hub.vercel.app`.

## Nonprofit demos stay noindex

Moving the hub to `elf.rolln.ai` changes nothing for the rebuilds. Every nonprofit demo, such as https://weecycle.elf.rolln.ai/ (also served at https://elf-weecycle.vercel.app/), keeps both its `noindex, nofollow` robots meta tag and its `X-Robots-Tag: noindex, nofollow` header, and stays on its own Vercel project and URL. The hub links to the demos; it doesn't proxy them, and its indexability doesn't pass to them. A demo comes out of `noindex` only if its nonprofit adopts the rebuild on its own domain, following that site's `HANDOFF.md`.
