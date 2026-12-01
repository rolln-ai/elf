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
     <id>/**/*.jsonl (subagent sidechains), and ~/.codex/sessions/**/*<id>*.jsonl.
  3. Every usage record in a matched session file is counted. Matching is per
     session file, never per log line: assistant usage lines do not carry the
     thread id, so a per-line filter undercounts.
If the T3 database is missing, a session file is matched when any of its
lines mentions a thread id. --session adds explicit files or directories.

Guards: the script exits without writing if a thread id resolves to no
session log, or if the new dollar total is lower than the file already at
--out (pass --allow-missing or --allow-decrease to override on purpose).

Example:
    python3 elf-usage.py --slug weecycle --title WeeCycle \
      --thread-id mcp:launch:BUILD --thread-id mcp:launch:REVIEW ... \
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
    p.add_argument("--thread-id", action="append", default=[], help="T3 thread id to include (repeatable: build plus design and security reviews)")
    p.add_argument("--session", action="append", default=[], help="Explicit session file or directory (repeatable)")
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
    return p.parse_args()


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
    if "codex" in driver.lower() and codex_root.exists():
        files += sorted(codex_root.rglob(f"*{native}*.jsonl"))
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
    return model, {k: int(v) for k, v in amounts.items()}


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


def collect(
    paths: list[Path],
    since: datetime | None,
    until: datetime | None,
) -> tuple[dict[str, dict[str, int]], list[str], dict[str, dict[str, dict[str, int]]]]:
    tokens: dict[str, dict[str, int]] = defaultdict(lambda: defaultdict(int))
    per_session: dict[str, dict[str, dict[str, int]]] = defaultdict(lambda: defaultdict(lambda: defaultdict(int)))
    session_ids: set[str] = set()
    # For Codex cumulative totals, keep the highest total per session rather
    # than summing every token_count event.
    codex_best: dict[str, tuple[str, dict[str, int]]] = {}
    # Claude Code writes one log line per content block and repeats the same
    # message usage on each, so count each message id once (keep the largest).
    claude_best: dict[tuple[str, str], tuple[str, dict[str, int]]] = {}

    for path, obj in walk_jsonl(paths):
        ts = event_time(obj, path)
        if since and ts and ts < since:
            continue
        if until and ts and ts > until:
            continue

        claude = extract_claude_usage(obj)
        if claude:
            model, amounts = claude
            sid = session_key(path, "claude")
            session_ids.add(sid)
            msg = obj.get("message") if isinstance(obj.get("message"), dict) else {}
            mid = msg.get("id") or obj.get("requestId") or obj.get("uuid")
            if mid:
                key = (sid, str(mid))
                prev = claude_best.get(key)
                if prev is None or amounts.get("output", 0) >= prev[1].get("output", 0):
                    claude_best[key] = (model, amounts)
            else:
                add_tokens(tokens[model], **amounts)
                add_tokens(per_session[sid][model], **amounts)
            continue

        codex = extract_codex_usage(obj)
        if not codex:
            continue
        model, amounts = codex
        # If this looks like a running total (has "total" in surrounding keys),
        # keep the max per file; otherwise add it.
        blob = json.dumps(obj)[:500].lower()
        sid = f"codex:{path.stem}"
        if "total_token_usage" in blob or "total_tokens" in blob:
            prev = codex_best.get(sid)
            prev_sum = sum((prev[1] if prev else {}).values())
            if sum(amounts.values()) >= prev_sum:
                codex_best[sid] = (model, amounts)
        else:
            add_tokens(tokens[model], **amounts)
            add_tokens(per_session[sid][model], **amounts)
            session_ids.add(sid)

    for (sid, _), (model, amounts) in claude_best.items():
        add_tokens(tokens[model], **amounts)
        add_tokens(per_session[sid][model], **amounts)

    for sid, (model, amounts) in codex_best.items():
        add_tokens(tokens[model], **amounts)
        add_tokens(per_session[sid][model], **amounts)
        session_ids.add(sid)

    breakdown = {sid: {m: dict(c) for m, c in models.items()} for sid, models in per_session.items()}
    return {m: dict(c) for m, c in tokens.items()}, sorted(session_ids), breakdown


def main() -> int:
    args = parse_args()
    rates = load_rates(args.rates)
    since = parse_ts(args.since)
    until = parse_ts(args.until)

    paths: list[Path] = [Path(x).expanduser() for x in args.session]
    session_threads: dict[str, dict[str, Any]] = {}
    missing: list[str] = []

    if args.thread_id:
        if args.t3_db.exists():
            threads = resolve_t3_threads(args.t3_db, args.thread_id)
            for app_id, info in threads.items():
                logs: list[Path] = []
                for driver, native in info["natives"]:
                    found = locate_native_logs(driver, native, args.claude_root, args.codex_root)
                    if not found:
                        print(f"warning: no log on disk for {driver} session {native} (thread {app_id})", file=sys.stderr)
                    logs += found
                    provider = "codex" if "codex" in driver.lower() else "claude"
                    session_threads[f"{provider}:{native}"] = {"threadId": app_id, "title": info["title"]}
                if not logs:
                    missing.append(app_id)
                paths += logs
        else:
            print(f"warning: T3 database {args.t3_db} not found; matching session files that mention a thread id", file=sys.stderr)
            roots = [r for r in (args.claude_root, args.codex_root) if r.exists()]
            for tid in args.thread_id:
                logs = files_mentioning(roots, [tid])
                if not logs:
                    missing.append(tid)
                for log in logs:
                    session_threads.setdefault(session_key(log, "codex" if "codex" in str(log) else "claude"), {"threadId": tid, "title": None})
                paths += logs
    elif not paths:
        print("error: pass --thread-id (preferred) or --session.", file=sys.stderr)
        return 2

    # De-duplicate while keeping order.
    paths = list(dict.fromkeys(paths))
    tokens, session_ids, breakdown = collect(paths, since, until)

    usd, unknown = price(tokens, rates)
    sessions = []
    for sid in session_ids:
        s_usd, _ = price(breakdown.get(sid, {}), rates)
        meta = session_threads.get(sid, {})
        sessions.append(
            {
                "id": sid,
                "threadId": meta.get("threadId"),
                "threadTitle": meta.get("title"),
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
        "tokens": tokens,
        "usdEquivalent": usd,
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
        print(f"  {item['id']}  ${item['usdEquivalent']:.2f}  {item['threadTitle'] or ''} {item['threadId'] or ''}".rstrip())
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
