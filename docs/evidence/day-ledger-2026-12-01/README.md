# Day-page token ledger, live check (Dec 1, 2026)

Captured with headless Chrome (Playwright) from https://elf.rolln.ai/days/weecycle/ after hub deploy `dpl_9rdWKKApj4jzsLWv7N8ZCaUihsDK` (main at `f00a0f8`, PR #4).

- `weecycle-day-1440-first-screen.png`: the first screen at 1440×900. The ledger is further down the page, so it isn't in this shot.
- `weecycle-day-1440-ledger-screen.png`: 1440×900, scrolled to the "What it took" receipt.
- `weecycle-day-1440-ledger-crop.png`: the receipt only.
- `weecycle-day-390-ledger-screen.png`: 390×844 phone emulation (not a physical device). The table scrolls sideways inside its own box, and the page itself doesn't scroll sideways.

Lighthouse 12.8.2 on the live page after the deploy: performance, accessibility, best practices, and SEO were all 100, on mobile and desktop, for both `/days/weecycle/` and `/`.
