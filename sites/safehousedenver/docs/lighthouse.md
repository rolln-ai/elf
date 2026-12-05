# Lighthouse: SafeHouse Denver preview

Run Thursday, Dec 3, 2026, about 2:50 AM America/Denver, against https://elf-safehousedenver.vercel.app (production deployment, before DNS for safehousedenver.elf.rolln.ai existed), Lighthouse 12.6.0 in headless Chrome, mobile (Moto G Power emulation, simulated slow 4G).

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |
| `/im-experiencing-abuse/` | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| `/donate/` | 100 | 100 | 100 | 69 | 1.6 s | 0 | 0 ms |
| `/es/` | 100 | 100 | 100 | 69 | 1.1 s | 0.001 | 0 ms |

SEO is 69 on purpose: every page is `noindex` (robots meta and `X-Robots-Tag`), which Lighthouse counts against the page. At cutover (`PUBLIC_INDEXABLE=true`) that audit passes.

Re-run against https://safehousedenver.elf.rolln.ai/ after DNS and the review fixes.

## After the design-review fixes

Run Thursday, Dec 3, 2026, about 3:32 AM America/Denver, against https://safehousedenver.elf.rolln.ai (Chromium given `--host-resolver-rules` to the address public DNS returns, because the local DNS cache still had the new hostname as missing; requests still went to Vercel's edge with the real hostname and certificate). Lighthouse 12.6.0, mobile.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 100 | 69 | 1.2 s | 0 | 0 ms |
| `/im-experiencing-abuse/` | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| `/donate/` | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| `/es/` | 100 | 100 | 100 | 69 | 1.4 s | 0 | 0 ms |

## Final, after the design and security fixes

Run Thursday, Dec 3, 2026, about 3:50 AM America/Denver, against https://safehousedenver.elf.rolln.ai (same resolver note as above). Lighthouse 12.6.0, mobile.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |
| `/im-experiencing-abuse/` | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| `/donate/` | 100 | 100 | 100 | 69 | 1.5 s | 0 | 10 ms |
| `/es/` | 100 | 100 | 100 | 69 | 0.9 s | 0 | 0 ms |

## v2 redesign, after the v2 design-review fixes

Run Thursday, Dec 3, 2026, about 7:15 AM America/Denver, against https://safehousedenver.elf.rolln.ai (deployment `elf-safehousedenver-5pyttkjcu-rolln.vercel.app`), Lighthouse 12.6.0 in headless Chrome, mobile. Reports: [v2/lighthouse/](v2/lighthouse/).

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Weight |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 100 | 69 | 1.5 s | 0.002 | 0 ms | 92 KiB |
| `/im-experiencing-abuse/` | 100 | 100 | 100 | 69 | 1.2 s | 0 | 0 ms | 73 KiB |
| `/donate/` | 100 | 100 | 100 | 69 | 1.4 s | 0 | 0 ms | 73 KiB |
| `/es/` | 100 | 100 | 100 | 69 | 1.4 s | 0.028 | 0 ms | 70 KiB |

SEO is 69 because the preview is `noindex`, as before. The home page now carries the hero photograph and is still 92 KiB on a phone (the phone crop is an 11 to 22 KB AVIF).

## v3 (Dec 3, 2026, about 8:20 AM America/Denver)

Lighthouse 12.8.2, mobile, against https://safehousedenver.elf.rolln.ai. JSON reports in [v3/lighthouse/](v3/lighthouse/).

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Weight |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms | 60 KiB |
| `/help/in-danger/` | 100 | 100 | 100 | 69 | 1.0 s | 0.013 | 0 ms | 61 KiB |
| `/donate/` | 100 | 100 | 100 | 69 | 1.4 s | 0 | 0 ms | 64 KiB |
| `/es/` | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms | 61 KiB |

SEO is 69 only because the preview is noindexed (`is-crawlable`).
