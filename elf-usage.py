#!/usr/bin/env python3
"""Sum token usage for one Elf Day build and write usage.json.

Pass every T3 thread that worked on the build: the build thread (and any
earlier thread it replaced), art direction, and each design and security
review. See token-tracking.md.

How sessions are found:
  1. Each --thread-id (full "mcp:launch:<hex>" or a unique hex prefix of at
     least 8 characters) is looked up in T3's local state database
     (~/.t3/userdata/statev2.sqlite). Every provider thread T3 recorded for it
     gives a native session id (Claude Code session uuid or Codex rollout id),
     and so does every run attempt (a relaunch or resume can change it).
     Child threads T3 recorded as subagents are followed too.
  2. Those ids are found on disk: ~/.claude/projects/*/<id>.jsonl plus any
     <id>/**/*.jsonl (subagent sidechains), and ~/.codex/sessions/**/*<id>*.jsonl (or ~/.codex/archived_sessions/).
  3. Every usage record in a matched session file is counted. Matching is per
     session file, never per log line: assistant usage lines do not carry the
     thread id, so a per-line filter undercounts.
--session ROLE=PATH counts one log file under a role, such as a session on
another Claude account (~/.claude-droplet) that the lookup above can't reach.
If the T3 database is missing, a session file is matched when any of its
lines mentions a thread id. --session adds explicit files or directories.

Roles and the ledger: give each thread a role so usage.json carries a
per-role, per-model "ledger". Either prefix the id (ROLE=THREAD_ID) or put
--role ROLE before the --thread-id values it covers. Roles: art-direction,
builder, design-review, security-review, hub. Append @RUNS to count only some
runs (turns) of a thread, e.g. hub=mcp:launch:<hex>@5,7-11: only usage logged
between those runs' start and completion times is counted. Use it for hub
threads that did a day's work in some turns and hub-wide work in others
(token-tracking.md, "Attributing hub work to a day"). Child threads inherit
their parent's role and run windows.

Model names in the ledger come from each usage record's own model field
(message.model, model, executedModel, ...), mapped to a display name through
MODEL_NAMES. An id that is not in that table is shown as its raw id; a record
with no model is "unknown". Nothing is guessed.

Guards: the script exits without writing if a thread id resolves to no
session log, or if the new dollar total is lower than the file already at
--out (pass --allow-missing or --allow-decrease to override on purpose).

Example:
    python3 elf-usage.py --slug weecycle --title WeeCycle \
      --role builder --thread-id mcp:launch:BUILD \
      --role design-review --thread-id mcp:launch:REVIEW ... \
      --thread-id hub=mcp:launch:HUB@5,7-11 \
      --out sites/weecycle/usage.json
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sqlite3
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Iterable
from zoneinfo import ZoneInfo

DENVER = ZoneInfo("America/Denver")

# Public API list rates, USD per million tokens. Sources fetched 2026-11-30.
# Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
#            list card effective 2026-11-09
# OpenAI:    https://developers.openai.com/api/docs/pricing
#
# Each entry: input, output, cache_read, and optional write buckets.
# Claude writes: cache_write_5m, cache_write_1h
# OpenAI writes: cache_write_30m, cache_write_12h
RATES_AS_OF = "2026-11-30"
RATE_SOURCES = [
    "https://platform.claude.com/docs/en/about-claude/pricing",
    "https://developers.openai.com/api/docs/pricing",
]
RATES: dict[str, dict[str, float]] = {
    # Anthropic
    "claude-fable-5-2": {"input": 8, "output": 40, "cache_read": 0.20, "cache_write_5m": 10, "cache_write_1h": 16},
    "claude-mythos-5-2": {"input": 8, "output": 40, "cache_read": 0.20, "cache_write_5m": 10, "cache_write_1h": 16},
    "claude-fable-5-1": {"input": 10, "output": 50, "cache_read": 0.25, "cache_write_5m": 12.50, "cache_write_1h": 20},
    "claude-opus-5-5": {"input": 4, "output": 20, "cache_read": 0.20, "cache_write_5m": 5, "cache_write_1h": 8},
    "claude-opus-5": {"input": 5, "output": 25, "cache_read": 0.50, "cache_write_5m": 6.25, "cache_write_1h": 10},
    "claude-sonnet-5-5": {"input": 2, "output": 10, "cache_read": 0.10, "cache_write_5m": 2.50, "cache_write_1h": 4},
    "claude-sonnet-5": {"input": 2, "output": 10, "cache_read": 0.20, "cache_write_5m": 2.50, "cache_write_1h": 4},
    "claude-haiku-5-5": {"input": 0.10, "output": 0.50, "cache_read": 0.01, "cache_write_5m": 0.125, "cache_write_1h": 0.20},
    "claude-haiku-5-5-long": {"input": 0.50, "output": 2.50, "cache_read": 0.05, "cache_write_5m": 0.625, "cache_write_1h": 1},
    # OpenAI short-context standard
    "gpt-6.2-astra": {"input": 8, "output": 40, "cache_read": 0.40, "cache_write_30m": 10, "cache_write_12h": 20},
    "gpt-6.2-sol": {"input": 2, "output": 10, "cache_read": 0.10, "cache_write_30m": 2.50, "cache_write_12h": 5},
    "gpt-6-astra": {"input": 10, "output": 50, "cache_read": 1.00, "cache_write_30m": 12.50, "cache_write_12h": 25},
    "gpt-6.1-sol": {"input": 2, "output": 10, "cache_read": 0.10, "cache_write_30m": 2.50, "cache_write_12h": 5},
    "gpt-6-sol": {"input": 2, "output": 10, "cache_read": 0.20, "cache_write_30m": 2.50, "cache_write_12h": 5},
    "gpt-6-luna": {"input": 0.10, "output": 0.50, "cache_read": 0.01, "cache_write_30m": 0.125, "cache_write_12h": 0.25},
}

# Display names for model ids that appear in session metadata. Explicit only:
# an id missing from this table is shown raw (never prettified by guesswork).
MODEL_NAMES: dict[str, str] = {
    "claude-fable-5-2": "Claude Fable 5.2",
    "claude-mythos-5-2": "Claude Mythos 5.2",
    "claude-fable-5-1": "Claude Fable 5.1",
    "claude-opus-5-5": "Claude Opus 5.5",
    "claude-opus-5": "Claude Opus 5",
    "claude-sonnet-5-5": "Claude Sonnet 5.5",
    "claude-sonnet-5": "Claude Sonnet 5",
    "claude-haiku-5-5": "Claude Haiku 5.5",
    "gpt-6.2-astra": "GPT-6.2 Astra",
    "gpt-6.2-sol": "GPT-6.2 Sol",
    "gpt-6-astra": "GPT-6 Astra",
    "gpt-6.1-sol": "GPT-6.1 Sol",
    "gpt-6-sol": "GPT-6 Sol",
    "gpt-6-luna": "GPT-6 Luna",
    "unknown": "unknown",
}

# Thread roles, in ledger order.
ROLES: dict[str, str] = {
    "art-direction": "Art direction",
    "builder": "Builder",
    "design-review": "Design review",
    "security-review": "Security review",
    "hub": "Hub work for this day",
    "unassigned": "Unassigned",
}

T3_HARNESS = "T3 Code"


def model_display_name(model: str) -> str:
    """Friendly name from the explicit table, else the raw id. Display text never carries < or >."""
    name = MODEL_NAMES.get(model, model)
    return name if not re.search(r"[<>]", name) else "unknown"


TOKEN_KEYS = (
    "input",
    "output",
    "cache_read",
    "cache_write_5m",
    "cache_write_1h",
    "cache_write_30m",
    "cache_write_12h",
)

HOME = Path.home()
DEFAULT_CLAUDE_ROOT = HOME / ".claude" / "projects"
DEFAULT_CODEX_ROOT = HOME / ".codex" / "sessions"
DEFAULT_T3_DB = HOME / ".t3" / "userdata" / "statev2.sqlite"


def now_denver() -> datetime:
    return datetime.now(DENVER)


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--slug", required=True, help="Nonprofit or hub slug, e.g. weecycle or hub")
    p.add_argument("--title", help="Display title (defaults to the slug)")
    p.add_argument(
        "--role",
        action=_RoleAction,
        choices=[r for r in ROLES if r != "unassigned"],
        help="Role for the --thread-id values that follow (art-direction, builder, design-review, security-review, hub)",
    )
    p.add_argument(
        "--thread-id",
        action=_ThreadAction,
        dest="threads",
        default=[],
        help="T3 thread id to include, optionally ROLE=ID and/or ID@RUNS (repeatable)",
    )
    p.add_argument("--session", action="append", default=[], help="Explicit session file or directory, optionally ROLE=PATH for one file (repeatable)")
    p.add_argument("--claude-root", type=Path, default=DEFAULT_CLAUDE_ROOT)
    p.add_argument("--codex-root", type=Path, default=DEFAULT_CODEX_ROOT)
    p.add_argument("--t3-db", type=Path, default=DEFAULT_T3_DB, help="T3 state database used to map thread ids to provider sessions")
    p.add_argument("--allow-missing", action="store_true", help="Write even if a thread id resolves to no session log")
    p.add_argument("--allow-decrease", action="store_true", help="Write even if the new total is lower than the existing --out file")
    p.add_argument("--since", help="ISO timestamp; only count sessions at or after this time")
    p.add_argument("--until", help="ISO timestamp; only count sessions at or before this time")
    p.add_argument("--rates", type=Path, help="Optional JSON file that overrides the embedded rate table")
    p.add_argument("--out", type=Path, default=Path("usage.json"))
    p.add_argument("--dry-run", action="store_true", help="Print the report and do not write the file")
    args = p.parse_args()
    args.thread_id = [t["id"] for t in args.threads]
    return args


def parse_runs(text: str) -> list[int]:
    """'5,7-11' -> [5, 7, 8, 9, 10, 11]."""
    out: list[int] = []
    for part in text.split(","):
        part = part.strip()
        if not part:
            continue
        if "-" in part:
            lo, hi = (int(x) for x in part.split("-", 1))
            out += list(range(lo, hi + 1))
        else:
            out.append(int(part))
    return sorted(set(out))


def parse_thread_spec(value: str, default_role: str | None) -> dict[str, Any]:
    """[ROLE=]THREAD_ID[@RUNS] -> {id, role, runs}. Thread ids contain colons, so the role separator is '='."""
    role = default_role or "unassigned"
    runs: list[int] | None = None
    if "=" in value:
        role, value = value.split("=", 1)
        role = role.strip().lower().replace(" ", "-").replace("_", "-")
    if "@" in value:
        value, run_text = value.rsplit("@", 1)
        runs = parse_runs(run_text)
    if role not in ROLES:
        raise SystemExit(f"error: unknown role {role!r}; use one of {', '.join(r for r in ROLES if r != 'unassigned')}")
    return {"id": value.strip(), "role": role, "runs": runs}


class _RoleAction(argparse.Action):
    def __call__(self, parser, namespace, values, option_string=None):  # type: ignore[override]
        namespace._current_role = values


class _ThreadAction(argparse.Action):
    def __call__(self, parser, namespace, values, option_string=None):  # type: ignore[override]
        threads = list(getattr(namespace, self.dest, None) or [])
        threads.append(parse_thread_spec(values, getattr(namespace, "_current_role", None)))
        setattr(namespace, self.dest, threads)


def load_rates(path: Path | None) -> dict[str, dict[str, float]]:
    rates = {k: dict(v) for k, v in RATES.items()}
    if path:
        extra = json.loads(path.read_text())
        for model, vals in extra.items():
            rates[normalize_model(model)] = {k: float(v) for k, v in vals.items()}
    return rates


def normalize_model(name: str | None) -> str:
    if not name:
        return "unknown"
    name = name.strip().lower()
    if re.search(r"[<>]", name):
        # e.g. Claude Code's "<synthetic>" placeholder: not a real model.
        return "unknown"
    name = name.replace("anthropic.", "").replace("openai/", "")
    # T3 sometimes uses underscores; logs sometimes use dated snapshots.
    name = name.replace("_", "-")
    name = re.sub(r"-\d{8}$", "", name)
    aliases = {
        "claude-fable-5.2": "claude-fable-5-2",
        "fable-5-2": "claude-fable-5-2",
        "opus-5-5": "claude-opus-5-5",
        "claude-opus-4.5": "claude-opus-4-5",
        "sol": "gpt-6.2-sol",
        "gpt-6.2-sol": "gpt-6.2-sol",
        "gpt-6-2-sol": "gpt-6.2-sol",
        "gpt-6.2-astra": "gpt-6.2-astra",
        "gpt-6-2-astra": "gpt-6.2-astra",
    }
    return aliases.get(name, name)


def parse_ts(value: str | None) -> datetime | None:
    if not value:
        return None
    text = value.replace("Z", "+00:00")
    dt = datetime.fromisoformat(text)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=DENVER)
    return dt


def walk_jsonl(paths: Iterable[Path]) -> Iterable[tuple[Path, dict[str, Any]]]:
    for path in paths:
        if path.is_dir():
            yield from walk_jsonl(sorted(path.rglob("*.jsonl")))
            continue
        if path.suffix != ".jsonl" or not path.is_file():
            continue
        try:
            with path.open(encoding="utf-8") as fh:
                for line in fh:
                    line = line.strip()
                    if not line:
                        continue
                    try:
                        yield path, json.loads(line)
                    except json.JSONDecodeError:
                        continue
        except OSError as exc:
            print(f"warning: could not read {path}: {exc}", file=sys.stderr)


THREAD_PREFIX = "mcp:launch:"


def _thread_where(tid: str) -> tuple[str, list[str]]:
    """Full ids match exactly; bare hex matches as a prefix after mcp:launch:."""
    tid = tid.strip()
    if ":" in tid:
        return "thread_id = ?", [tid]
    if len(tid) < 8:
        raise SystemExit(f"error: thread id {tid!r} is too short; pass at least 8 characters or the full id")
    return "(thread_id LIKE ? OR thread_id LIKE ?)", [THREAD_PREFIX + tid + "%", tid + "%"]


def resolve_t3_threads(db: Path, thread_ids: list[str]) -> dict[str, dict[str, Any]]:
    """Map each requested T3 thread (plus recorded child threads) to native
    provider session ids. Returns {app_thread_id: {title, requested, natives:[(driver, id)]}}."""
    uri = f"file:{db}?mode=ro"
    con = sqlite3.connect(uri, uri=True)
    con.row_factory = sqlite3.Row
    found: dict[str, dict[str, Any]] = {}
    try:
        queue: list[tuple[str, str]] = []
        for tid in thread_ids:
            where, params = _thread_where(tid)
            rows = con.execute(f"SELECT thread_id, title FROM orchestration_v2_projection_threads WHERE {where}", params).fetchall()
            if len(rows) > 1:
                raise SystemExit(f"error: thread id {tid!r} is ambiguous ({len(rows)} threads); pass the full id")
            if not rows:
                print(f"warning: thread id {tid} is not in the T3 database {db}", file=sys.stderr)
                found.setdefault(tid, {"title": None, "requested": tid, "natives": []})
                continue
            queue.append((rows[0]["thread_id"], tid))
        seen: set[str] = set()
        while queue:
            app_id, requested = queue.pop()
            if app_id in seen:
                continue
            seen.add(app_id)
            row = con.execute("SELECT title FROM orchestration_v2_projection_threads WHERE thread_id = ?", [app_id]).fetchone()
            entry = found.setdefault(app_id, {"title": row["title"] if row else None, "requested": requested, "natives": []})
            for pt in con.execute(
                "SELECT driver, payload_json FROM orchestration_v2_projection_provider_threads WHERE thread_id = ?", [app_id]
            ):
                try:
                    ref = (json.loads(pt["payload_json"] or "{}").get("nativeThreadRef") or {})
                except json.JSONDecodeError:
                    ref = {}
                native = ref.get("nativeId")
                driver = ref.get("driver") or pt["driver"]
                if native and (driver, native) not in entry["natives"]:
                    entry["natives"].append((driver, native))
            # Every run attempt also records the native session it ran in. A
            # relaunch, resume, or provider restart can move a thread to a new
            # native session while the provider-thread row keeps only the
            # latest, so read the attempts too.
            try:
                for ra in con.execute(
                    "SELECT provider, payload_json FROM orchestration_v2_projection_run_attempts WHERE thread_id = ?", [app_id]
                ):
                    try:
                        payload = json.loads(ra["payload_json"] or "{}")
                    except json.JSONDecodeError:
                        continue
                    native = payload.get("nativeThreadId")
                    driver = payload.get("providerInstanceId") or ra["provider"] or ""
                    if native and not any(n == native for _, n in entry["natives"]):
                        entry["natives"].append((driver, native))
            except sqlite3.OperationalError:
                pass
            # Child threads T3 recorded as subagents of this thread.
            try:
                for child in con.execute(
                    "SELECT DISTINCT child_thread_id FROM orchestration_v2_projection_subagents WHERE thread_id = ? AND child_thread_id IS NOT NULL",
                    [app_id],
                ):
                    queue.append((child[0], f"{requested} (child)"))
            except sqlite3.OperationalError:
                pass
    finally:
        con.close()
    return found


def locate_native_logs(driver: str, native: str, claude_root: Path, codex_root: Path) -> list[Path]:
    files: list[Path] = []
    if "claude" in driver.lower() and claude_root.exists():
        files += sorted(claude_root.glob(f"*/{native}.jsonl"))
        files += sorted(claude_root.glob(f"*/{native}/**/*.jsonl"))
    if "codex" in driver.lower():
        # Codex moves finished rollouts from sessions/ to archived_sessions/.
        for root in (codex_root, codex_root.parent / "archived_sessions"):
            if root.exists():
                files += sorted(root.rglob(f"*{native}*.jsonl"))
    return files


def files_mentioning(roots: list[Path], needles: list[str]) -> list[Path]:
    """Fallback without the T3 database: whole session files that mention a thread id anywhere."""
    needles = [n.lower() for n in needles if n]
    out: list[Path] = []
    for root in roots:
        for path in sorted(root.rglob("*.jsonl")):
            try:
                with path.open(encoding="utf-8", errors="replace") as fh:
                    if any(n in line.lower() for line in fh for n in needles):
                        out.append(path)
            except OSError:
                continue
    return out


def add_tokens(bucket: dict[str, int], **amounts: int) -> None:
    for key, value in amounts.items():
        if value:
            bucket[key] = bucket.get(key, 0) + int(value)


def extract_claude_usage(obj: dict[str, Any]) -> tuple[str, dict[str, int]] | None:
    msg = obj.get("message") if isinstance(obj.get("message"), dict) else obj
    if not isinstance(msg, dict):
        return None
    usage = msg.get("usage") or obj.get("usage")
    if not isinstance(usage, dict):
        return None
    if not any(k in usage for k in ("input_tokens", "output_tokens", "cache_read_input_tokens")):
        return None
    model = normalize_model(msg.get("model") or obj.get("model"))
    amounts = {
        "input": usage.get("input_tokens") or 0,
        "output": usage.get("output_tokens") or 0,
        "cache_read": usage.get("cache_read_input_tokens") or 0,
    }
    creation = usage.get("cache_creation")
    if isinstance(creation, dict) and (
        "ephemeral_5m_input_tokens" in creation or "ephemeral_1h_input_tokens" in creation
    ):
        amounts["cache_write_5m"] = creation.get("ephemeral_5m_input_tokens") or 0
        amounts["cache_write_1h"] = creation.get("ephemeral_1h_input_tokens") or 0
    else:
        amounts["cache_write_5m"] = usage.get("cache_creation_input_tokens") or 0
    amounts = {k: int(v) for k, v in amounts.items()}
    if not any(amounts.values()):
        # Claude Code's "<synthetic>" placeholder turns carry all-zero usage.
        return None
    return model, amounts


def _first_int(obj: dict[str, Any], *keys: str) -> int:
    for key in keys:
        if key in obj and obj[key] is not None:
            try:
                return int(obj[key])
            except (TypeError, ValueError):
                continue
    return 0


def extract_codex_usage(obj: dict[str, Any]) -> tuple[str, dict[str, int]] | None:
    # Walk a few common Codex event shapes for a usage object plus a model name.
    candidates: list[dict[str, Any]] = []
    payload = obj.get("payload") if isinstance(obj.get("payload"), dict) else {}
    info = payload.get("info") if isinstance(payload.get("info"), dict) else {}
    for block in (
        obj,
        payload,
        info,
        info.get("last_token_usage") if isinstance(info.get("last_token_usage"), dict) else None,
        info.get("total_token_usage") if isinstance(info.get("total_token_usage"), dict) else None,
        obj.get("usage") if isinstance(obj.get("usage"), dict) else None,
        payload.get("usage") if isinstance(payload.get("usage"), dict) else None,
        obj.get("token_usage") if isinstance(obj.get("token_usage"), dict) else None,
    ):
        if isinstance(block, dict):
            candidates.append(block)

    usage = None
    for block in candidates:
        if any(
            k in block
            for k in (
                "input_tokens",
                "output_tokens",
                "cached_input_tokens",
                "cache_read_input_tokens",
                "input",
                "output",
            )
        ):
            usage = block
            break
    if usage is None:
        return None

    # Skip events that are clearly not usage (no numeric token field).
    if not any(isinstance(usage.get(k), (int, float)) for k in usage):
        return None

    model = None
    for block in (obj, payload, info, usage):
        for key in ("model", "model_name", "executedModel", "slug"):
            if isinstance(block, dict) and block.get(key):
                model = block[key]
                break
        if model:
            break

    amounts = {
        "input": _first_int(usage, "input_tokens", "input", "uncached_input_tokens"),
        "output": _first_int(usage, "output_tokens", "output"),
        "cache_read": _first_int(usage, "cached_input_tokens", "cache_read_input_tokens", "cache_read"),
        "cache_write_30m": _first_int(
            usage, "cache_creation_input_tokens_30m", "short_context_30m_write", "cache_write_30m"
        ),
        "cache_write_12h": _first_int(
            usage, "cache_creation_input_tokens_12h", "short_context_12h_write", "cache_write_12h"
        ),
        "cache_write_5m": _first_int(usage, "cache_creation_input_tokens", "cache_write_5m"),
    }
    if not any(amounts.values()):
        return None
    return normalize_model(model), amounts


def event_time(obj: dict[str, Any], path: Path) -> datetime | None:
    for key in ("timestamp", "created_at", "createdAt", "time"):
        value = obj.get(key)
        if isinstance(value, (int, float)):
            # Heuristic: ns / ms / s
            if value > 1e14:
                value = value / 1e9
            elif value > 1e11:
                value = value / 1e3
            return datetime.fromtimestamp(value, tz=timezone.utc)
        if isinstance(value, str):
            try:
                return parse_ts(value)
            except ValueError:
                pass
    try:
        return datetime.fromtimestamp(path.stat().st_mtime, tz=timezone.utc)
    except OSError:
        return None


def price(tokens_by_model: dict[str, dict[str, int]], rates: dict[str, dict[str, float]]) -> tuple[float, list[str]]:
    total = 0.0
    unknown: list[str] = []
    for model, counts in tokens_by_model.items():
        table = rates.get(model)
        if not table:
            unknown.append(model)
            continue
        for key, amount in counts.items():
            rate = table.get(key)
            if rate is None or not amount:
                continue
            total += (amount / 1_000_000) * rate
    return round(total + 1e-12, 2), unknown


def session_key(path: Path, provider: str) -> str:
    # Subagent sidechain logs roll up into their parent session.
    for parent in path.parents:
        if parent.name and re.fullmatch(r"[0-9a-f]{8}-[0-9a-f-]{27}", parent.name) and (parent.parent / f"{parent.name}.jsonl").exists():
            return f"{provider}:{parent.name}"
    return f"{provider}:{path.stem}"


Window = tuple[datetime, datetime]
DEFAULT_CTX: dict[str, Any] = {"role": "unassigned", "windows": None, "harness": None}


def in_windows(ts: datetime | None, windows: list[Window] | None) -> bool:
    if windows is None:
        return True
    if ts is None:
        return False
    return any(lo <= ts <= hi for lo, hi in windows)


def collect(
    paths: list[Path],
    since: datetime | None,
    until: datetime | None,
    path_ctx: dict[Path, dict[str, Any]] | None = None,
) -> tuple[dict[str, dict[str, int]], list[str], dict[str, dict[str, dict[str, int]]], dict[tuple[str, str, str], dict[str, int]]]:
    """Returns (tokens by model, session ids, per-session tokens by model,
    tokens by (role, model, harness))."""
    path_ctx = path_ctx or {}
    tokens: dict[str, dict[str, int]] = defaultdict(lambda: defaultdict(int))
    per_session: dict[str, dict[str, dict[str, int]]] = defaultdict(lambda: defaultdict(lambda: defaultdict(int)))
    per_role: dict[tuple[str, str, str], dict[str, int]] = defaultdict(lambda: defaultdict(int))
    session_ids: set[str] = set()
    # For Codex cumulative totals, keep the highest total per session rather
    # than summing every token_count event.
    codex_best: dict[str, tuple[str, dict[str, int], dict[str, Any]]] = {}
    # Claude Code writes one log line per content block and repeats the same
    # message usage on each, so count each message id once (keep the largest).
    # A resumed session gets a new file that starts with a copy of the old one,
    # so the id is matched across sessions too, not only within one.
    claude_best: dict[str, tuple[str, str, dict[str, int], dict[str, Any]]] = {}

    def add(sid: str, model: str, amounts: dict[str, int], ctx: dict[str, Any]) -> None:
        add_tokens(tokens[model], **amounts)
        add_tokens(per_session[sid][model], **amounts)
        add_tokens(per_role[(ctx["role"], model, ctx["harness"] or "")], **amounts)

    for path, obj in walk_jsonl(paths):
        ctx = path_ctx.get(path, DEFAULT_CTX)
        ts = event_time(obj, path)
        if since and ts and ts < since:
            continue
        if until and ts and ts > until:
            continue

        claude = extract_claude_usage(obj)
        if claude:
            if not in_windows(ts, ctx["windows"]):
                continue
            model, amounts = claude
            sid = session_key(path, "claude")
            session_ids.add(sid)
            msg = obj.get("message") if isinstance(obj.get("message"), dict) else {}
            mid = msg.get("id") or obj.get("requestId") or obj.get("uuid")
            if mid:
                key = str(mid)
                prev = claude_best.get(key)
                if prev is None:
                    claude_best[key] = (sid, model, amounts, ctx)
                elif amounts.get("output", 0) >= prev[2].get("output", 0):
                    # Stay with the session and role that logged it first.
                    claude_best[key] = (prev[0], model, amounts, prev[3])
            else:
                add(sid, model, amounts, ctx)
            continue

        codex = extract_codex_usage(obj)
        if not codex:
            continue
        if ctx["windows"] is not None:
            raise SystemExit(
                f"error: run windows (@RUNS) are not supported for Codex session {path}; "
                "Codex logs running totals, so pass the whole thread or split it by hand"
            )
        model, amounts = codex
        # If this looks like a running total (has "total" in surrounding keys),
        # keep the max per file; otherwise add it.
        blob = json.dumps(obj)[:500].lower()
        sid = f"codex:{path.stem}"
        if "total_token_usage" in blob or "total_tokens" in blob:
            prev = codex_best.get(sid)
            prev_sum = sum((prev[1] if prev else {}).values())
            if sum(amounts.values()) >= prev_sum:
                codex_best[sid] = (model, amounts, ctx)
        else:
            add(sid, model, amounts, ctx)
            session_ids.add(sid)

    for sid, model, amounts, ctx in claude_best.values():
        add(sid, model, amounts, ctx)

    for sid, (model, amounts, ctx) in codex_best.items():
        add(sid, model, amounts, ctx)
        session_ids.add(sid)

    breakdown = {sid: {m: dict(c) for m, c in models.items()} for sid, models in per_session.items()}
    roles = {k: dict(v) for k, v in per_role.items()}
    return {m: dict(c) for m, c in tokens.items()}, sorted(session_ids), breakdown, roles


def build_ledger(
    per_role: dict[tuple[str, str, str], dict[str, int]], rates: dict[str, dict[str, float]]
) -> list[dict[str, Any]]:
    """One row per (role, model): token buckets plus the list-price equivalent."""
    order = list(ROLES)
    rows = []
    for (role, model, harness), counts in sorted(
        per_role.items(), key=lambda kv: (order.index(kv[0][0]) if kv[0][0] in order else 99, -sum(kv[1].values()), kv[0][1])
    ):
        usd, _ = price({model: counts}, rates)
        cache_read = counts.get("cache_read", 0)
        cache_write = sum(v for k, v in counts.items() if k.startswith("cache_write"))
        rows.append(
            {
                "role": role,
                "roleLabel": ROLES.get(role, role),
                "model": model,
                "modelName": model_display_name(model),
                "harness": harness or "unknown",
                "input": counts.get("input", 0),
                "output": counts.get("output", 0),
                "cacheRead": cache_read,
                "cacheWrite": cache_write,
                "cached": cache_read + cache_write,
                "totalTokens": sum(counts.values()),
                "tokens": counts,
                "priced": model in rates,
                "usdEquivalent": usd,
            }
        )
    return rows


def run_windows(db: Path, app_id: str, runs: list[int]) -> list[Window]:
    """Start/finish times of the chosen runs (turns) of a T3 thread."""
    con = sqlite3.connect(f"file:{db}?mode=ro", uri=True)
    try:
        rows = con.execute(
            "SELECT ordinal, payload_json, requested_at, completed_at FROM orchestration_v2_projection_runs WHERE thread_id = ?",
            [app_id],
        ).fetchall()
    finally:
        con.close()
    windows: list[Window] = []
    seen: set[int] = set()
    for ordinal, payload_json, requested_at, completed_at in rows:
        if ordinal not in runs:
            continue
        seen.add(ordinal)
        try:
            payload = json.loads(payload_json or "{}")
        except json.JSONDecodeError:
            payload = {}
        start = parse_ts(payload.get("startedAt") or requested_at)
        end = parse_ts(payload.get("completedAt") or completed_at)
        if not start or not end:
            raise SystemExit(f"error: run {ordinal} of {app_id} has no start or completion time; it may still be running")
        windows.append((start, end))
    missing = sorted(set(runs) - seen)
    if missing:
        raise SystemExit(f"error: thread {app_id} has no run(s) {missing}")
    return sorted(windows)


def main() -> int:
    args = parse_args()
    rates = load_rates(args.rates)
    since = parse_ts(args.since)
    until = parse_ts(args.until)

    paths: list[Path] = []
    session_threads: dict[str, dict[str, Any]] = {}
    path_ctx: dict[Path, dict[str, Any]] = {}
    # --session ROLE=PATH: a log the threads can't reach (another Claude account, a review inside the build session).
    # Its role wins over a thread's.
    for item in args.session:
        role, sep, rest = item.partition("=")
        path = Path(rest if sep and role in ROLES else item).expanduser()
        paths.append(path)
        if sep and role in ROLES:
            path_ctx[path] = {"role": role, "windows": None, "harness": T3_HARNESS}
            session_threads.setdefault(session_key(path, "codex" if "codex" in str(path) else "claude"), {"threadId": None, "title": None, "role": role})
    missing: list[str] = []
    spec_by_id = {t["id"]: t for t in args.threads}
    thread_rows: list[dict[str, Any]] = []

    def ctx_for(spec: dict[str, Any], windows: list[Window] | None, harness: str | None) -> dict[str, Any]:
        return {"role": spec["role"], "windows": windows, "harness": harness}

    if args.thread_id:
        if args.t3_db.exists():
            threads = resolve_t3_threads(args.t3_db, args.thread_id)
            # Run windows are per requested thread; children inherit them.
            windows_by_req: dict[str, list[Window] | None] = {}
            for app_id, info in threads.items():
                spec = spec_by_id.get(info["requested"])
                if spec is not None:
                    windows_by_req[info["requested"]] = run_windows(args.t3_db, app_id, spec["runs"]) if spec.get("runs") else None
            for app_id, info in threads.items():
                requested = info["requested"].split(" (child)")[0]
                spec = spec_by_id.get(requested, {"id": requested, "role": "unassigned", "runs": None})
                ctx = ctx_for(spec, windows_by_req.get(requested), T3_HARNESS)
                thread_rows.append(
                    {
                        "threadId": app_id,
                        "title": info["title"],
                        "role": spec["role"],
                        "runs": spec.get("runs"),
                        "childOf": None if requested == info["requested"] else requested,
                    }
                )
                logs: list[Path] = []
                for driver, native in info["natives"]:
                    found = locate_native_logs(driver, native, args.claude_root, args.codex_root)
                    if not found:
                        print(f"warning: no log on disk for {driver} session {native} (thread {app_id})", file=sys.stderr)
                    provider = "codex" if "codex" in driver.lower() else "claude"
                    for log in found:
                        if log in path_ctx and path_ctx[log]["role"] != ctx["role"]:
                            print(f"warning: {log} is claimed by two roles; keeping {path_ctx[log]['role']}", file=sys.stderr)
                            continue
                        path_ctx.setdefault(log, ctx)
                        session_threads.setdefault(
                            session_key(log, provider), {"threadId": app_id, "title": info["title"], "role": spec["role"]}
                        )
                    logs += found
                # A child thread with no session of its own ran inside its parent's session.
                if not logs and requested == info["requested"]:
                    missing.append(app_id)
                paths += logs
        else:
            print(f"warning: T3 database {args.t3_db} not found; matching session files that mention a thread id", file=sys.stderr)
            roots = [r for r in (args.claude_root, args.codex_root) if r.exists()]
            for spec in args.threads:
                if spec.get("runs"):
                    raise SystemExit("error: @RUNS needs the T3 database to find run times")
                tid = spec["id"]
                logs = files_mentioning(roots, [tid])
                if not logs:
                    missing.append(tid)
                for log in logs:
                    provider = "codex" if "codex" in str(log) else "claude"
                    path_ctx.setdefault(log, ctx_for(spec, None, None))
                    session_threads.setdefault(session_key(log, provider), {"threadId": tid, "title": None, "role": spec["role"]})
                thread_rows.append({"threadId": tid, "title": None, "role": spec["role"], "runs": None, "childOf": None})
                paths += logs
    elif not paths:
        print("error: pass --thread-id (preferred) or --session.", file=sys.stderr)
        return 2

    # De-duplicate while keeping order.
    paths = list(dict.fromkeys(paths))
    tokens, session_ids, breakdown, per_role = collect(paths, since, until, path_ctx)

    usd, unknown = price(tokens, rates)
    ledger = build_ledger(per_role, rates)
    sessions = []
    for sid in session_ids:
        s_usd, _ = price(breakdown.get(sid, {}), rates)
        meta = session_threads.get(sid, {})
        sessions.append(
            {
                "id": sid,
                "threadId": meta.get("threadId"),
                "threadTitle": meta.get("title"),
                "role": meta.get("role", "unassigned"),
                "tokens": breakdown.get(sid, {}),
                "usdEquivalent": s_usd,
            }
        )
    generated = now_denver().isoformat(timespec="seconds")
    report = {
        "slug": args.slug,
        "title": args.title or args.slug,
        "threadId": args.thread_id[0] if len(args.thread_id) == 1 else None,
        "threadIds": args.thread_id,
        "sessionIds": session_ids,
        "sessions": sessions,
        "threads": thread_rows,
        "tokens": tokens,
        "usdEquivalent": usd,
        "ledger": ledger,
        "pricing": {
            "source": RATE_SOURCES,
            "asOf": RATES_AS_OF,
            "basis": "public API list rates, USD per million tokens",
        },
        "generatedAt": generated,
        "unknownModels": unknown,
    }

    print(
        f"{args.slug}: {sum(sum(v.values()) for v in tokens.values())} tokens, "
        f"${usd:.2f}, {len(session_ids)} session(s), generated {generated}"
    )
    for item in sessions:
        print(f"  {item['id']}  ${item['usdEquivalent']:.2f}  [{item['role']}] {item['threadTitle'] or ''} {item['threadId'] or ''}".rstrip())
    print("  ledger (role, model, harness: input / output / cache read / cache write, USD):")
    for row in ledger:
        print(
            f"    {row['roleLabel']:<22} {row['modelName']:<18} {row['harness']:<8} "
            f"{row['input']:>10,} {row['output']:>11,} {row['cacheRead']:>13,} {row['cacheWrite']:>11,}  ${row['usdEquivalent']:.2f}"
        )
    if unknown:
        print(
            "warning: no public list rate for: " + ", ".join(unknown) + " (counted in tokens, omitted from USD)",
            file=sys.stderr,
        )

    if args.dry_run:
        json.dump(report, sys.stdout, indent=2)
        sys.stdout.write("\n")
        return 0

    if missing and not args.allow_missing:
        print(
            "error: no session log found for: " + ", ".join(missing) + ". Not writing (pass --allow-missing to override).",
            file=sys.stderr,
        )
        return 3
    if not session_ids:
        print("error: no matching sessions found. Not writing.", file=sys.stderr)
        return 3
    if args.out.exists() and not args.allow_decrease:
        try:
            previous = float(json.loads(args.out.read_text()).get("usdEquivalent") or 0)
        except (ValueError, json.JSONDecodeError):
            previous = 0.0
        if usd < previous:
            print(
                f"error: new total ${usd:.2f} is lower than ${previous:.2f} in {args.out}; this usually means sessions "
                "were missed. Not writing (pass --allow-decrease if the drop is real).",
                file=sys.stderr,
            )
            return 4

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, indent=2) + "\n")
    print(f"wrote {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
