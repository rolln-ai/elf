# Elf Day — per-build token tracking and T3 project plan

Prepared Monday, Nov 30, 2026 (America/Denver). Nothing in this plan has been installed on mini-2024. No GitHub repo was created (see the org finding below). A draft pricing script lives beside this file as `elf-usage.py`.

## Goal

Each December rebuild, including the `elf.rolln.ai` hub, runs in its own T3 Code thread on mini-2024. Haydn will also be doing other agent work at the same time, so account-level Refill totals cannot be used. Usage must be attributed to one thread (or a small set of tagged sessions for that nonprofit), then priced at public API rates and written to `usage.json` in that site's repo. The hub reads those files to show tokens spent and the dollar equivalent.

## T3 per-thread attribution (primary design)

1. Create a dedicated T3 project on mini-2024, "Elf Day," bound to a local workspace such as `/Users/hstrauss/Documents/Github/elf` (and later one workspace or worktree per nonprofit repo, or a monorepo — see "T3 project setup").
2. Launch **one T3 thread per build**, titled with a stable slug, for example `Elf Day: hub` and `Elf Day: weecycle`. Do not reuse those threads for unrelated work. After the first preview, run two more threads for the same slug — `Elf Day: {slug} design review` and `Elf Day: {slug} security review` — and attribute their usage to the same `usage.json`. See `BUILD_STANDARD.md`.
3. When the build is handed off, run `elf-usage.py` with **every** thread that worked on the build, each with its role: `art-direction` (every art-direction pass), `builder` (the build thread and any thread it replaced), `design-review` (every design-review pass), `security-review`, and `hub` (only the hub turns that were for this day; see "Attributing hub work to a day"). The script sums only those sessions, prices them, and writes `usage.json`, including a per-role, per-model `ledger`. Then run `pnpm days:sync <slug>` so the day page shows it. Other hub work goes in the hub's own `usage.json`.

## Roles, the ledger, and the day page

Each `--thread-id` takes a role, either as a prefix (`builder=mcp:launch:<hex>`) or from the `--role` flag before it. Append `@RUNS` (for example `@5,7-11`) to count only those runs (turns) of a thread. The script reads each run's start and completion time from `orchestration_v2_projection_runs` and counts only usage logged between them. Child threads inherit their parent's role and windows, so a builder's subagents count as builder. Run windows work for Claude Code sessions. Codex logs running totals, so the script refuses `@RUNS` on a Codex session.

`usage.json` keeps `tokens`, `sessions`, `usdEquivalent`, `pricing`, and `unknownModels`, and adds:

- `threads`: each counted T3 thread with its title, role, runs (or `null` for all), and parent for child threads.
- `ledger`: one row per (role, model), with `role`, `roleLabel`, `model` (the id from the log), `modelName`, `harness`, `input`, `output`, `cacheRead`, `cacheWrite`, `cached` (reads plus writes), `totalTokens`, the raw `tokens` buckets, `priced`, and `usdEquivalent`. The rows add up to the top-level totals.

Model names come only from each usage record's own model field (`message.model` for Claude Code; `model`, `model_name`, or `executedModel` for Codex). The explicit `MODEL_NAMES` table in `elf-usage.py` turns known ids into display names (`claude-opus-5-5` → Claude Opus 5.5). An id missing from the table stays raw. A record with no model, or a placeholder such as Claude Code's `<synthetic>`, is "unknown". Placeholder turns with all-zero usage are skipped. The harness is "T3 Code" for every thread resolved through the T3 database.

`pnpm days:sync` copies the ledger into the day file. Display text with `<` or `>` becomes "unknown", and the hub's content schema rejects it. The day page renders the ledger as a table with a total row and a one-line counting note, whenever `usage` exists, even while the day is `building`.

## Attributing hub work to a day

Count a hub-thread turn toward a day only when it was clearly for that day's hub content: its before or after captures and recaptures, its day file and alt text, its share card regenerated from its own captures, or a deploy that only shipped that day's page. Leave out:

- hub-wide features every day uses, even when that day was the first to need them (the capture pipeline, the slider, the share-card layout, the open-source note component, this ledger)
- hub design passes, domains, hosting, and standards work
- turns that mixed hub-wide and day work and can't be split by turn

Record each included or left-out turn below, so the next day is counted the same way. The hub's own `usage.json` should leave out the turns a day claims. Pass the hub thread with `@RUNS` listing the remaining turns the next time it is regenerated.

### WeeCycle (day 1), generated Dec 1, 2026

| Role | Threads |
| --- | --- |
| Art direction | `fdd2a1d6…` weecycle art direction; `52d25c69…` type and balance (art direction); `ecded276…` modernization (art direction) |
| Builder | `06133923…` Elf Day: weecycle (with its three subagents: DNS records, a form-endpoint security check, Vercel transfer docs); `4024a21b…` the earlier, interrupted builder |
| Design review | `c922ef80…`, `7a4efa87…`, `bfd191cc…`, `1613aa5b…` (modernization) |
| Security review | `cfe937f2…` |
| Hub work for this day | `04a3e55c…` Elf Day: hub, runs 5, 7, 8, 9, 10, 11; `22d44e3b…` Elf Day: merge to main, runs 3 and 4 |

Hub turns included ($18.13 at list rates): `04a3e55c…` run 5 (first WeeCycle after set, wired into its day page and share card), runs 7 to 11 (WeeCycle after-set recaptures and share-card refreshes after each preview change), and `22d44e3b…` runs 3 and 4 (hub-only deploys that pointed the WeeCycle day page at `tree/main/sites/weecycle` and shipped the "wee ones" after-set recapture).

Hub turns left out:

- `04a3e55c…` runs 1 to 3 and 12 to 18: the hub build, review fixes, standards, domains, the slider drag fix, the homepage design passes, science-led docs, and hosting.
- Run 4 ($4.39): built the capture pipeline, slider wiring, and share-card hookup for every day. WeeCycle's before set was its first input, but the turn was mostly hub-wide.
- Run 6 ($5.14): mixed a share-card layout redesign used by every day with regenerating the hub's `usage.json`.
- Run 17 ($6.75): mixed hosting, standards, the reusable compare image, and the open-source note component with one WeeCycle recapture, and can't be split by turn.
- `22d44e3b…` runs 1 and 2 ($1.84): merged both the hub and WeeCycle branches into `main`. That's shared repo work.
- `Elf Day: hub usage ledger` (`29aadb21…`): built this ledger and the Front Range copy for every day.
- The `Elf Day: read-only session log inspection` threads in the rolln project: token-tracking tooling, not the build.

Command (run on mini-2024, where the T3 database and session logs live):

```sh
python3 elf-usage.py --slug weecycle --title WeeCycle --out sites/weecycle/usage.json \
  --role art-direction --thread-id mcp:launch:fdd2a1d6eb0a7c92f59e68ba90b7615f9492eae6c0ab9d6537b2138491ae1c50 \
    --thread-id mcp:launch:52d25c69efb2207cbac78fe1f33b8a688d5d9360ae2b579466c7d96e88d44c90 \
    --thread-id mcp:launch:ecded276cc74e9eb9ffd32c4f12b6ef44f5d5a9f7dc14061fae2914aac1a8e40 \
  --role builder --thread-id mcp:launch:06133923da6985e30239c41be6b8c64f7d696254e1e452974ec081d1d39754e4 \
    --thread-id mcp:launch:4024a21bd6cdffe89e4dd7c34e8a711037d7c3b502f88e090cca101d2f881877 \
  --role design-review --thread-id mcp:launch:c922ef80938470da898b1284bfa2a5b634c8cec9098f18b52d3cdac68b5bdf6c \
    --thread-id mcp:launch:7a4efa8791643794ddb8722da001feb9e598f26c71dbbb318c975d0a13550e55 \
    --thread-id mcp:launch:bfd191ccbb8dbc3fb8c0e124696b9be61f617c8306cefd946843473cd8f87e5c \
    --thread-id mcp:launch:1613aa5b2aa0a4c64a6fc701fa37a2745f8afe5a55b326b82363b6495c738d5d \
  --role security-review --thread-id mcp:launch:cfe937f2ad25f81964b22aca7277e0521b6f3da50e0e067a74b2f616d64c7cc7 \
  --thread-id hub=mcp:launch:04a3e55ce3aa9f9ec9a4334d9b89985bd1b0b4b79ca76d1d18b7c5cbabe60d2e@5,7-11 \
  --thread-id hub=mcp:launch:22d44e3be83c639ca919d6bd75499ebec0499df0d7ec1b954760d064bad81e8b@3-4
pnpm days:sync weecycle
```

The WeeCycle builder thread is still open. Re-run both commands after it does more work. The guard refuses to write a lower total.

### What T3 itself exposes

Checked through the T3 connector against a project on the build machine:

- `t3_thread_list` and `t3_thread_read` (both `messages` and `activity`) return thread id, title, provider, model, run timestamps, and item text. A completed run looks like `{ runId, ordinal, status, providerInstanceId, model, executedModel, requestedAt, startedAt, completedAt }`.
- Those objects do **not** include input, output, cache-read, cache-write, or dollar fields.
- There is no usage, billing, or token tool in the T3 connector catalog.

So T3 is the right *unit of attribution* (one thread = one build), but the actual token counts have to come from the provider session logs that Claude Code and Codex already write on the Mac, or from a future T3 API if they add usage later. The script should prefer a T3 thread id, then locate the matching local provider sessions.

### Mapping a T3 thread to local sessions

Verified on this Mac on Nov 30, 2026, while pricing WeeCycle. The provider logs never contain the T3 thread id (`mcp:launch:<hex>`), so a thread can't be matched by searching log lines. T3 keeps the mapping in its own state database:

- Database: `~/.t3/userdata/statev2.sqlite`. The older `state.sqlite` beside it stopped updating on Oct 9, 2026.
- `orchestration_v2_projection_threads`: `thread_id` (the `mcp:launch:` id) and `title`.
- `orchestration_v2_projection_provider_threads`: one row per provider thread of an app thread. `payload_json.nativeThreadRef` holds `{ driver, nativeId }`. For `claudeAgent` the `nativeId` is the Claude Code session uuid. The log is `~/.claude/projects/<encoded cwd>/<nativeId>.jsonl`, plus `<nativeId>/**/*.jsonl` for subagent sidechains. For `codex` it is the rollout id in `~/.codex/sessions/YYYY/MM/DD/rollout-*-<nativeId>.jsonl`.
- `orchestration_v2_projection_subagents.child_thread_id`: child threads, which the script follows.

A thread that was stopped and relaunched gets a new `mcp:launch:` id and a new session. Pass both ids. Compaction keeps the same Claude session file.

`elf-usage.py` resolves each `--thread-id` this way and counts every usage record in each matched session file. Full ids or unique hex prefixes of at least 8 characters both work. It refuses to write when a thread resolves to no log, or when the new total is lower than the existing `usage.json`. Pass `--allow-missing` or `--allow-decrease` only on purpose. The output lists every counted session with its thread, title, tokens and dollar figure.

Two more traps the script now handles:

- **Repeated usage lines.** Claude Code writes one log line per content block of a response and repeats the same `message.usage` on each. The hub's build session had 517 usage lines for 237 responses. Summing every line overcounts about 2×. The script counts each `message.id` once per session. (The hub's first `usage.json`, $54.41 on Nov 30, had this overcount. The deduped figure is $35.75.)
- **Native session changes.** Each run attempt (`orchestration_v2_projection_run_attempts.payload_json.nativeThreadId`) records the native session it ran in. The provider-thread row keeps only the latest, so the script reads the attempts too.

The first draft filtered log *lines* for the thread id or slug. Assistant usage lines carry neither, so a run without `--session` counted only stray lines: WeeCycle came out at $2.53 against about $86 of real usage. That filter is gone.

## Local log locations (pending on-machine confirmation)

A read-only T3 inspection thread was started on mini-2024 to verify these paths and field names. The first attempt, on Claude Fable 5.2, failed immediately: the 7-day Fable limit is already exhausted and resets Wednesday, Dec 2, 2026 at 12:00 AM America/Denver. The second attempt, on Codex `gpt-6.2-sol`, is waiting for Haydn to approve a read-only `ls` of `~/.claude`, `~/.codex`, and `~/.t3` because it was launched in `approval-required` mode.

Until that approval lands, treat the following as the standard layouts the script already parses. Paths should be re-verified on mini-2024 before the Dec 1 build is priced.

### Claude Code (claudeAgent: Fable, Opus, Sonnet, Haiku)

Typical location:

- `/Users/hstrauss/.claude/projects/<cwd-encoded>/*.jsonl`

Each line is a JSON event. Token fields appear on assistant messages as:

- `message.model`
- `message.usage.input_tokens`
- `message.usage.output_tokens`
- `message.usage.cache_read_input_tokens`
- `message.usage.cache_creation_input_tokens` (older combined write count)
- `message.usage.cache_creation.ephemeral_5m_input_tokens`
- `message.usage.cache_creation.ephemeral_1h_input_tokens`

Sum every assistant usage object in the session. Do not double-count a combined `cache_creation_input_tokens` field when the split `cache_creation` object is also present; prefer the split 5-minute / 1-hour writes.

### Codex (gpt-6.2-sol, gpt-6.2-astra, gpt-6-astra, and other Codex models)

Typical locations:

- `/Users/hstrauss/.codex/sessions/**/*.jsonl`
- `/Users/hstrauss/.codex/session_index.json` (if present)

Usage often shows up on `token_count` or turn-completed events with some mix of:

- `input_tokens` or `input`
- `output_tokens` or `output`
- `cached_input_tokens` or `cache_read` / `cache_read_input_tokens`
- `cache_creation_input_tokens` or 30-minute / 12-hour write fields (`short_context_30m_write`, `short_context_12h_write`, and long-context equivalents)
- `model` or `model_name`

Prefer end-of-turn or cumulative totals over per-step deltas when both exist, so a session is not summed twice.

### T3 local data

Also inspect, once the approval is granted:

- `/Users/hstrauss/.t3`
- `~/Library/Application Support` entries matching `t3` / `T3`

If T3 stores its own per-run token totals, those should become the preferred source. As of the connector check, they are not exposed over the API.

## Pricing (public API list rates)

Dollar equivalents are list prices, not Haydn's subscription or discounted contract rates. Cite these sources when the hub displays a dollar figure.

### Anthropic Claude — [platform.claude.com pricing](https://platform.claude.com/docs/en/about-claude/pricing), fetched Nov 30, 2026; list card effective Nov 9, 2026 ([Anthropic list prices PDF](https://assets.claude.com/a04aca860a54b7323e33f449706e9b43680e1346.pdf))

USD per million tokens, standard global, short/default context:

| Model | Input | Output | 5m cache write | 1h cache write | Cache read |
| --- | ---: | ---: | ---: | ---: | ---: |
| Claude Fable 5.2 | $8 | $40 | $10 | $16 | $0.20 |
| Claude Mythos 5.2 | $8 | $40 | $10 | $16 | $0.20 |
| Claude Fable 5.1 | $10 | $50 | $12.50 | $20 | $0.25 |
| Claude Opus 5.5 | $4 | $20 | $5 | $8 | $0.20 |
| Claude Opus 5 | $5 | $25 | $6.25 | $10 | $0.50 |
| Claude Sonnet 5.5 | $2 | $10 | $2.50 | $4 | $0.10 |
| Claude Sonnet 5 | $2 | $10 | $2.50 | $4 | $0.20 |
| Claude Haiku 5.5 (prompts ≤100K) | $0.10 | $0.50 | $0.125 | $0.20 | $0.01 |
| Claude Haiku 5.5 (prompts >100K) | $0.50 | $2.50 | $0.625 | $1 | $0.05 |

T3's current default on most mini-2024 projects, including rolln, is `claude-fable-5-2`. That model is already at its weekly limit until Dec 2 at 12:00 AM America/Denver, so early December threads should start on Opus 5.5 or Codex until Fable resets.

### OpenAI — [developers.openai.com/api/docs/pricing](https://developers.openai.com/api/docs/pricing), fetched Nov 30, 2026; also [GPT-6.2 Astra and Sol announcement](https://openai.com/index/introducing-gpt-6-2-astra-sol/)

USD per million tokens, standard short-context rates (the rates T3 Codex threads on this machine have been using: `gpt-6.2-sol` and `gpt-6-astra`):

| Model | Input | Output | Cached input | 30m cache write | 12h cache write |
| --- | ---: | ---: | ---: | ---: | ---: |
| gpt-6.2-astra | $8 | $40 | $0.40 | $10 | $20 |
| gpt-6.2-sol | $2 | $10 | $0.10 | $2.50 | $5 |
| gpt-6-astra | $10 | $50 | $1.00 | $12.50 | $25 |
| gpt-6-sol / gpt-6.1-sol | $2 | $10 | $0.10–$0.20 | $2.50 | $5 |
| gpt-6-luna | $0.10 | $0.50 | $0.01 | $0.125 | $0.25 |

Long-context OpenAI rates (typically 2x input / 1.5x output) should be used only when the session log marks the request as long context. Fast / Ultrafast multipliers are 2x or 3x standard and should be applied only when the log says so.

Gemini / Antigravity (`gemini-4-neon`) is available on mini-2024 but is not the planned Elf Day builder. If a thread uses it, add the current Google list rate before counting that session.

## `usage.json` shape

```json
{
  "slug": "weecycle",
  "title": "WeeCycle",
  "threadId": "t3-build-thread-id",
  "threadIds": ["t3-build-thread-id", "t3-design-review-thread-id", "t3-security-review-thread-id"],
  "sessionIds": ["claude:...", "codex:..."],
  "tokens": {
    "claude-fable-5-2": {
      "input": 0,
      "output": 0,
      "cacheRead": 0,
      "cacheWrite5m": 0,
      "cacheWrite1h": 0
    }
  },
  "usdEquivalent": 0.0,
  "pricing": {
    "source": [
      "https://platform.claude.com/docs/en/about-claude/pricing",
      "https://developers.openai.com/api/docs/pricing"
    ],
    "asOf": "2026-11-30",
    "basis": "public API list rates, USD per million tokens"
  },
  "generatedAt": "2026-12-01T18:00:00-07:00"
}
```

`usdEquivalent` is rounded to cents. Unknown models are listed in `tokens` but excluded from the dollar total unless the operator passes a rate override, and a warning is printed.

## Script spec (`elf-usage.py`)

Draft only. Do not install a LaunchAgent or cron job on mini-2024 yet.

```
python3 elf-usage.py --slug weecycle \
  --role art-direction --thread-id <art-direction-thread-id> \
  --role builder --thread-id <build-thread-id> \
  --role design-review --thread-id <design-review-thread-id> \
  --role security-review --thread-id <security-review-thread-id> \
  --thread-id hub=<hub-thread-id>@<runs> \
  --out usage.json
```

`--role` sets the role for the `--thread-id` values after it. `ROLE=ID` and `ID@RUNS` work on any `--thread-id`. Optional flags: `--claude-root`, `--codex-root`, `--session PATH` (repeatable), `--since` / `--until` (ISO timestamps), `--rates rates.json`. `--thread-id` is repeatable so the build plus both red-team threads land in one `usage.json`. `threadIds` lists all of them; `threadId` is kept when exactly one id is passed.

Behavior:

1. Resolve sessions from the thread ids and/or explicit `--session` paths.
2. Parse Claude and Codex logs for model, input, output, cache read, and cache write (5m/1h or 30m/12h).
3. Price with the embedded public rate table (overridable).
4. Write `usage.json` as above, with `generatedAt` in America/Denver.
5. Print a one-line summary: slug, total tokens, USD, session count.

## T3 project setup (do not create yet)

`t3_project_create` can register an existing folder, or create a new folder and a first git commit if `workspaceRoot` is omitted. `t3_project_clone` can clone a GitHub repo into a new destination, after which `t3_project_create` registers it. `t3_project_delete` removes the T3 project record but leaves the folder on disk, so registration is reversible; creating a folder or a GitHub repo is a separate step.

Recommended sequence, once the GitHub owner is chosen:

1. Create the public hub repo (recommended: `rolln-ai/elf`) with a short README. This was **not** done tonight; see the org finding.
2. On mini-2024, clone it to `/Users/hstrauss/Documents/Github/elf` (`t3_project_clone` or a manual `git clone`).
3. Register it: `t3_project_create` with the build machine's `environmentId`, `title=Elf Day`, `workspaceRoot=/Users/hstrauss/Documents/Github/elf`. Set the default model to `claude-opus-5-5` or `gpt-6.2-sol` until Fable resets on Dec 2.
4. Launch one thread for the hub (`Elf Day: hub`) and one thread per nonprofit (`Elf Day: weecycle`, …), all on this project, on mini-2024, not as cloud agents.
5. Each nonprofit can later get its own public repo in the same GitHub org, with its own workspace or a T3 worktree. The hub repo stays the calendar; each site repo holds the custom build plus `usage.json`.

Do not attach Elf Day work to the existing `rolln` operations project in T3. That project is for LLC operations and should stay separate.

## Hub site (`elf.rolln.ai`)

The hub is not a plain list. It should feel as custom and alive as the nonprofit sites: its own typography, illustration, and motion system. Direction for the hub thread:

- An advent-style workshop or gift calendar, not a table of links. Each published day reveals a "gift" — the nonprofit's name, a before/after, the noindexed demo, the public repo, tokens spent, and the dollar equivalent, with motion that fits a handmade December workshop rather than a dashboard.
- Custom animation and graphics throughout (falling light or paper, unfolding cards, counting tokens as a physical tally, hover and scroll micro-interactions). Keep it fast and accessible: honor `prefers-reduced-motion`, do not block the page on a heavy WebGL load, and keep donate-style CTAs out of the hub (the CTA is "see this rebuild" / "take the repo").
- The hub may be indexed. Every **demo** site must be noindexed with both a robots meta tag (`noindex, nofollow`) and an `X-Robots-Tag: noindex, nofollow` response header, so the rebuilds never compete with the nonprofit's own SEO.
- The hub reads each repo's `usage.json` (or a committed data file the hub thread updates when a day ships).

## Planning notes kept private

The nonprofit shortlist, GitHub account notes, and machine-specific blockers that used to live in this repo were moved out of the public tree on Nov 30, 2026 (security review S2). They remain in git history before that date. Builders on the Elf Day machine can find the private copies outside the repo; ask Haydn for access.

## Day 2, Westside CARES (Dec 2, 2026)

`sites/westsidecares/usage.json`, from four T3 threads, counted from 2026-12-02T09:05Z (2:05 AM Denver):

- art-direction: `Elf Day: westsidecares art direction` (Claude Fable 5.2), `mcp:launch:f7f0bdd9…`
- builder: `Elf Day: westsidecares` (Claude Opus 5.5), `mcp:launch:56b2f7cb…` (no subagents)
- security-review: `Elf Day: westsidecares security review` (Claude Opus 5.5), `mcp:launch:b09c3e6c…`
- design-review: `Elf Day: westsidecares design review` (Claude Fable 5.2), `mcp:launch:5bec3039…`

Hub turns: none included. The day's hub content (day file, captures, compare and handoff images) was made by the builder thread on its own branch and is counted under builder. The builder thread was still running when the ledger was written, so its last few turns (this push and PR update) are not in the total; re-run `elf-usage.py` with the same arguments and `pnpm days:sync westsidecares` to top it up.
