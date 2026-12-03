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
