#!/bin/sh
# Day 29 usage tally. Run from the repo root: sh sites/carousel/scripts/usage.sh
# Turns 1 to 6 of the thread were the kickoff and the concepts. The build is turn 7 on, in the
# same session log, so the log is split at the time that turn began.
# Muse leaves no session log on this Mac, so its tokens are not in the total.
set -e
T="thread:project:mcp%3Ad720a97e-3b5f-417d-9ae5-4217af7801d7:0915dcf4-7bf7-49cc-b440-17c195279892"
P="thread:delegated-task:command%3Amcp%3A"
A="${P}0b2eca1c-4e57-45d4-8a67-7316780de0eb%3Adelegate-task%3Aday29-carousel-"
B="${P}09f2d903-05e2-4553-aca1-a37a1ad191f4%3Adelegate-task%3A"
L=$(ls "$HOME"/.claude-droplet/projects/*/2d823d8b-9f98-4fa1-bf4d-33c5f1670276.jsonl)
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
python3 - "$L" "$W/build.jsonl" <<'PY'
import json, sys
with open(sys.argv[2], 'w') as out:
    for line in open(sys.argv[1]):
        try: t = json.loads(line).get('timestamp') or ''
        except ValueError: continue
        if t >= '2026-12-29T21:01:00': out.write(line)
PY
python3 elf-usage.py --slug carousel --title "Carousel of Happiness" --role art-direction \
  --claude-root "$HOME/.claude-droplet/projects" \
  --thread-id "$T@1-6" \
  --thread-id "${A}gpt-1" --thread-id "${A}muse-1" \
  --thread-id "${B}day29-carousel-opus-2" --thread-id "${B}day29-carousel-fable-2" \
  --thread-id "design-review=${B}c108d712-a7df-4507-bc16-82c7e3fbc784" \
  --thread-id "security-review=${B}6164e9e0-14bc-466a-ab71-95b36a61afb5" \
  --session "builder=$W/build.jsonl" \
  --allow-missing --out sites/carousel/usage.json $1
