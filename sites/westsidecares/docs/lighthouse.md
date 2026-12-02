# Lighthouse: Westside CARES preview

Run Wednesday, Dec 2, 2026, about 3:50 AM America/Denver, against the live custom host https://westsidecares.elf.rolln.ai/ (deployment `dpl_2YtZ67KDeZXetQjNRLct6ToVWnnr`), Lighthouse 13.6.0 in headless Chrome. Mobile is Lighthouse's default (Moto G Power emulation, simulated slow 4G); desktop uses `--preset=desktop`.

| Page | Mobile perf | Mobile LCP | Desktop perf | Desktop LCP | Accessibility | Best practices | SEO | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 99 | 2.0 s | 100 | 0.4 s | 100 | 100 | 69 | 0–0.001 |
| `/get-help/food/` | 100 | 0.8 s | 100 | 0.3 s | 100 | 100 | 69 | 0 |
| `/donate/financial/` | 100 | 0.8 s | 100 | 0.3 s | 100 | 100 | 69 | 0 |
| `/about/service-area-hours/` | 99 | 2.0 s | 100 | 0.5 s | 100 | 100 | 69 | 0.001 |

Total blocking time was 0 ms on every run. SEO is 69 on purpose: every page is `noindex` (robots meta and `X-Robots-Tag`), which Lighthouse counts against the page. At cutover (`PUBLIC_INDEXABLE=true`) that audit passes.

The local DNS resolver on the test machine still cached the new hostname as missing, so Chrome was given `--host-resolver-rules` mapping `westsidecares.elf.rolln.ai` to the address public DNS returns (216.150.1.129). Requests still went to Vercel's edge with the real hostname and certificate.

## After the home page trail (climb v3)

Run Wednesday, Dec 2, 2026, about 2:45 PM America/Denver, against https://westsidecares.elf.rolln.ai/ (deployment `dpl_MhFyVyEwSBpghADQRdRAsjZTaaQT`), Lighthouse 13.6.0, three runs each. Only the home page changed.

| Page | Mobile perf | Mobile LCP | Desktop perf | Desktop LCP | Accessibility | Best practices | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100, 100, 100 | 1.74, 1.57, 1.57 s | 100, 100, 100 | 0.40, 0.36, 0.36 s | 100 | 100 | 0 to 0.002 | 0 ms |

The same host twenty minutes earlier, before the redeploy: mobile 100 with LCP 1.55, 1.54, 1.58 s; desktop 100 with LCP 0.44, 0.30, 0.35 s. Details in [climb/perf.md](climb/perf.md).

## After the review fixes to the trail (climb v3b)

Run Wednesday, Dec 2, 2026, about 3:25 PM America/Denver, against https://westsidecares.elf.rolln.ai/ (deployment `dpl_79ooxEKEKuaWaBUcES3ww6jTE7rx`), Lighthouse 13.6.0, three runs each. Only the home page changed.

| Page | Mobile perf | Mobile LCP | Desktop perf | Desktop LCP | Accessibility | Best practices | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100, 100, 100 | 1.57, 1.57, 1.54 s | 100, 100, 100 | 0.36, 0.36, 0.36 s | 100 | 100 | 0 to 0.002 | 0 ms |
