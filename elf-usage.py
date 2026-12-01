#!/usr/bin/env python3
"""Sum token usage for one Elf Day build and write usage.json.

This is a draft. It has not been installed on mini-2024. Log locations and
field names should be re-verified there before pricing a real build. See
token-tracking.md.

Example:
    python3 elf-usage.py --slug weecycle --thread-id BUILD_ID --thread-id DESIGN_REVIEW_ID --thread-id SECURITY_REVIEW_ID --out usage.json
"""

from __future__ import annotations

import argparse
import json
import os
import re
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


def looks_like_match(path: Path, obj: dict[str, Any], slug: str, thread_ids: list[str]) -> bool:
    hay = " ".join(
        [
            str(path),
            json.dumps(obj, default=str)[:4000],
        ]
    ).lower()
    if any(tid.lower() in hay for tid in thread_ids if tid):
        return True
    # Conservative path/slug match for Elf Day worktrees and titles.
    slug_l = slug.lower()
    markers = (f"elf-day-{slug_l}", f"elf_day_{slug_l}", f"elf/{slug_l}", f"elf-day/{slug_l}", f"elf day: {slug_l}")
    return any(m in hay for m in markers)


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


def collect(
    paths: list[Path],
    slug: str,
    thread_ids: list[str],
    since: datetime | None,
    until: datetime | None,
    restrict_to_tag: bool,
) -> tuple[dict[str, dict[str, int]], list[str]]:
    tokens: dict[str, dict[str, int]] = defaultdict(lambda: defaultdict(int))
    session_ids: set[str] = set()
    # For Codex cumulative totals, keep the highest total per session rather
    # than summing every token_count event.
    codex_best: dict[str, tuple[str, dict[str, int]]] = {}
    # Claude Code writes one log line per content block and repeats the same
    # message usage on each, so count each message id once (keep the largest).
    claude_best: dict[tuple[str, str], tuple[str, dict[str, int]]] = {}

    for path, obj in walk_jsonl(paths):
        if restrict_to_tag and not looks_like_match(path, obj, slug, thread_ids):
            continue
        ts = event_time(obj, path)
        if since and ts and ts < since:
            continue
        if until and ts and ts > until:
            continue

        claude = extract_claude_usage(obj)
        if claude:
            model, amounts = claude
            session_ids.add(f"claude:{path.stem}")
            msg = obj.get("message") if isinstance(obj.get("message"), dict) else {}
            mid = msg.get("id") or obj.get("requestId") or obj.get("uuid")
            if mid:
                key = (path.stem, str(mid))
                prev = claude_best.get(key)
                if prev is None or amounts.get("output", 0) >= prev[1].get("output", 0):
                    claude_best[key] = (model, amounts)
            else:
                add_tokens(tokens[model], **amounts)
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
            session_ids.add(sid)

    for (_, _), (model, amounts) in claude_best.items():
        add_tokens(tokens[model], **amounts)

    for sid, (model, amounts) in codex_best.items():
        add_tokens(tokens[model], **amounts)
        session_ids.add(sid)

    return {m: dict(c) for m, c in tokens.items()}, sorted(session_ids)


def main() -> int:
    args = parse_args()
    rates = load_rates(args.rates)
    since = parse_ts(args.since)
    until = parse_ts(args.until)

    paths: list[Path] = [Path(s).expanduser() for s in args.session]
    auto_roots = []
    if args.claude_root.exists():
        auto_roots.append(args.claude_root)
    if args.codex_root.exists():
        auto_roots.append(args.codex_root)

    restrict = True
    if paths:
        # Explicit sessions are trusted as belonging to this build.
        tokens, session_ids = collect(paths, args.slug, args.thread_id, since, until, restrict_to_tag=False)
    else:
        if not auto_roots:
            print(
                "error: no --session paths given, and default Claude/Codex log roots do not exist on this machine.",
                file=sys.stderr,
            )
            return 2
        if not args.thread_id:
            print(
                "warning: no --thread-id and no --session; matching only on slug in file paths/metadata.",
                file=sys.stderr,
            )
        tokens, session_ids = collect(auto_roots, args.slug, args.thread_id, since, until, restrict_to_tag=True)

    usd, unknown = price(tokens, rates)
    generated = now_denver().isoformat(timespec="seconds")
    report = {
        "slug": args.slug,
        "title": args.title or args.slug,
        "threadId": args.thread_id[0] if len(args.thread_id) == 1 else None,
        "threadIds": args.thread_id,
        "sessionIds": session_ids,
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
    if unknown:
        print(
            "warning: no public list rate for: " + ", ".join(unknown) + " (counted in tokens, omitted from USD)",
            file=sys.stderr,
        )
    if not session_ids:
        print("warning: no matching sessions found.", file=sys.stderr)

    if not args.dry_run:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(json.dumps(report, indent=2) + "\n")
        print(f"wrote {args.out}")
    else:
        json.dump(report, sys.stdout, indent=2)
        sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
