#!/bin/sh
# Day 27 usage tally. Run from the repo root:
# sh sites/pwv/scripts/usage.sh agent-a187c70b5fc630b35 agent-aca9a21a63c064214
# The kickoff ran on one Claude account, and the build and both reviews on another.
# Muse left no session log on this Mac, so its tokens are not in the total.
set -e
T="thread:project:mcp%3Ad720a97e-3b5f-417d-9ae5-4217af7801d7:a152b641-02f6-47cd-9a2b-12a05182c0fc"
P="thread:delegated-task:command%3Amcp%3A143dccd1-964a-4437-b341-7e9c331f1055%3Adelegate-task%3A"
B=$(ls -d "$HOME"/.claude-droplet/projects/*/766abfb7-07fc-42ab-b8f6-bb2c1878b30f)
python3 elf-usage.py --slug pwv --title "Poudre Wilderness Volunteers" --role art-direction \
  --thread-id "$T@1-7" --thread-id "${P}6de31ce4-f421-47b6-8a4f-43b895c69587" --thread-id "${P}cacbf8b2-e45a-4175-aecd-8b818cce7432" \
  --thread-id "${P}7337172d-2846-4d38-99df-66941256bf22" --thread-id "${P}d6bba98e-d19c-42a8-a8e1-32d58c16833b" \
  --session "builder=$B.jsonl" \
  --session "design-review=$B/subagents/$1.jsonl" --session "security-review=$B/subagents/$2.jsonl" \
  --allow-missing --out sites/pwv/usage.json $3
