# Elf Day — per-build token tracking and T3 project plan

Prepared Monday, Nov 30, 2026 (America/Denver). Nothing in this plan has been installed on mini-2024. No GitHub repo was created (see the org finding below). A draft pricing script lives beside this file as `elf-usage.py`.

## Goal

Each December rebuild, including the `elf.rolln.ai` hub, runs in its own T3 Code thread on mini-2024. Haydn will also be doing other agent work at the same time, so account-level Refill totals cannot be used. Usage must be attributed to one thread (or a small set of tagged sessions for that nonprofit), then priced at public API rates and written to `usage.json` in that site's repo. The hub reads those files to show tokens spent and the dollar equivalent.

## T3 per-thread attribution (primary design)

1. Create a dedicated T3 project on mini-2024, "Elf Day," bound to a local workspace such as `/Users/hstrauss/Documents/Github/elf` (and later one workspace or worktree per nonprofit repo, or a monorepo — see "T3 project setup").
2. Launch **one T3 thread per build**, titled with a stable slug, for example `Elf Day: hub` and `Elf Day: weecycle`. Do not reuse those threads for unrelated work. After the first preview, run two more threads for the same slug — `Elf Day: {slug} design review` and `Elf Day: {slug} security review` — and attribute their usage to the same `usage.json`. See `BUILD_STANDARD.md`.
3. When the build is handed off, run `elf-usage.py --slug weecycle --title WeeCycle --thread-id <id> ... --out sites/weecycle/usage.json` with **every** thread that worked on the build: the build thread and any thread it replaced, art direction, and every design and security review pass. The script sums only those sessions, prices them, and writes `usage.json`. Hub threads go in the hub's own `usage.json`, even when they mention a nonprofit.

### What T3 itself exposes

Checked through the `user-t3code` connector against the rolln project (`51bc02cb-b4c9-4ace-8c0c-e708eaf10533`) on mini-2024 (`f75b6fb5-a1c9-4743-bb43-47df3b5b53e9`):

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

The first draft filtered log *lines* for the thread id or slug. Assistant usage lines carry neither, so a run without `--session` counted only stray lines: WeeCycle came out at $2.53 against about $86 of real usage. That filter is gone.

## Local log locations (pending on-machine confirmation)

A read-only T3 inspection thread was started on mini-2024 to verify these paths and field names. The first attempt, on Claude Fable 5.2, failed immediately: the 7-day Fable limit is already exhausted and resets Wednesday, Dec 2, 2026 at 12:00 AM America/Denver. The second attempt, on Codex `gpt-6.2-sol`, is waiting for Haydn to approve a read-only `ls` of `~/.claude`, `~/.codex`, and `~/.t3` because it was launched in `approval-required` mode.

Thread: [Elf Day: read-only session log inspection](t3-thread://v2/f75b6fb5-a1c9-4743-bb43-47df3b5b53e9/mcp:launch:a2e6f1535bf58f6c5118affb7915945f18abb1e97ead6c9b07130d8c48d96985)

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
  --thread-id <build-thread-id> \
  --thread-id <design-review-thread-id> \
  --thread-id <security-review-thread-id> \
  --out usage.json
```

Optional flags: `--claude-root`, `--codex-root`, `--session PATH` (repeatable), `--since` / `--until` (ISO timestamps), `--rates rates.json`. `--thread-id` is repeatable so the build plus both red-team threads land in one `usage.json`. `threadIds` lists all of them; `threadId` is kept when exactly one id is passed.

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
3. Register it: `t3_project_create` with `environmentId=f75b6fb5-a1c9-4743-bb43-47df3b5b53e9`, `title=Elf Day`, `workspaceRoot=/Users/hstrauss/Documents/Github/elf`. Set the default model to `claude-opus-5-5` or `gpt-6.2-sol` until Fable resets on Dec 2.
4. Launch one thread for the hub (`Elf Day: hub`) and one thread per nonprofit (`Elf Day: weecycle`, …), all on this project, on mini-2024, not as cloud agents.
5. Each nonprofit can later get its own public repo in the same GitHub org, with its own workspace or a T3 worktree. The hub repo stays the calendar; each site repo holds the custom build plus `usage.json`.

Do not attach Elf Day work to the existing `rolln` T3 project (`/Users/hstrauss/Documents/Github/rolln`, repo `10-01/rolln`). That project is for LLC operations and should stay separate.

## Hub site (`elf.rolln.ai`)

The hub is not a plain list. It should feel as custom and alive as the nonprofit sites: its own typography, illustration, and motion system. Direction for the hub thread:

- An advent-style workshop or gift calendar, not a table of links. Each published day reveals a "gift" — the nonprofit's name, a before/after, the noindexed demo, the public repo, tokens spent, and the dollar equivalent, with motion that fits a handmade December workshop rather than a dashboard.
- Custom animation and graphics throughout (falling light or paper, unfolding cards, counting tokens as a physical tally, hover and scroll micro-interactions). Keep it fast and accessible: honor `prefers-reduced-motion`, do not block the page on a heavy WebGL load, and keep donate-style CTAs out of the hub (the CTA is "see this rebuild" / "take the repo").
- The hub may be indexed. Every **demo** site must be noindexed with both a robots meta tag (`noindex, nofollow`) and an `X-Robots-Tag: noindex, nofollow` response header, so the rebuilds never compete with the nonprofit's own SEO.
- The hub reads each repo's `usage.json` (or a committed data file the hub thread updates when a day ships).

## GitHub org finding

Haydn's authenticated GitHub user is `10-01`. There is **no** GitHub organization literally named `rolln` that he owns. `https://github.com/rolln` is an unrelated user account (Udacity student projects, joined 2018). No `elf` repo was created.

Where he can create repositories:

- **`rolln-ai`** (organization). This is Haydn's rolln org: it lists https://www.rolln.ai/ and haydn@rolln.ai, and already hosts `axel`, `axel-internal`, `binding-thread`, `housestyle`, `nfl-2026`, and `rolln-sports-workspace`. This is the best match for "the rolln GitHub org."
- **`10-01`** (personal account). He is admin on these repos. The LLC repo `10-01/rolln` already lives here. A workable fallback, but it is not an org.
- **`ClearFracture`** (organization). Day-job org; he can push to many repos, but this is the wrong place for Elf Day.

Cursor's GitHub App can see `10-01` and `ClearFracture`, but it cannot currently see private `rolln-ai` repos (for example `rolln-ai/axel`). Creating `rolln-ai/elf` may need the `rolln-ai` org granted to Cursor's GitHub App, or creation through the `user-GitHub-xai` connector / `gh` on mini-2024.

## Blockers

- GitHub owner is ambiguous until Haydn confirms `rolln-ai` vs `10-01`. No repo was created.
- Fable 5.2 is at its weekly limit until Dec 2, 12:00 AM America/Denver. Use Opus 5.5 or Codex for Dec 1.
- On-machine Claude/Codex/T3 log field names are not yet verified: the Codex inspection thread is waiting for approval of a read-only `ls`. Approve that request (or rerun the same prompt in `full-access`) before pricing the first build.
- T3 does not currently expose per-thread token usage over its API.
- mini-2024 is reachable through T3 but is not in the Cursor machine list, so this computer cannot `ls` those paths directly.
- Do not install the usage script on mini-2024 until the log paths are confirmed and the GitHub repo exists.
