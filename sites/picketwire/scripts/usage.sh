#!/bin/sh
# Day 28 usage tally. Run from the repo root: sh sites/picketwire/scripts/usage.sh
# Turns 1 to 13 of the thread were the kickoff and three rounds of concepts. The build is
# turn 14 on, in the same session log, so the log is split at the time that turn began.
# The session continued in a second log, 3316fb2b, which starts with a copy of the first.
# Muse leaves no session log on this Mac, so its tokens are not in the total.
set -e
P="thread:delegated-task:command%3Amcp%3A"
A="${P}aa4cf3bf-8084-4e3d-afe8-1d05a458ee7c%3Adelegate-task%3A"
B="${P}bf64645e-61cd-4ef0-8019-84b0460aac70%3Adelegate-task%3A"
C="${P}a46548f6-9fd1-4506-867a-1aaf8486df08%3Adelegate-task%3A"
L=$(ls -d "$HOME"/.claude-droplet/projects/*/a8b7526f-e103-4452-afbb-576eae4b6f34)
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
for s in a8b7526f-e103-4452-afbb-576eae4b6f34 3316fb2b-0e2e-4d0d-abe0-1784e6698bd3; do
python3 - "$(dirname "$L")/$s.jsonl" "$W/$s-build.jsonl" <<'PY'
import json, sys
with open(sys.argv[2], 'w') as out:
    for line in open(sys.argv[1]):
        try: t = json.loads(line).get('timestamp') or ''
        except ValueError: continue
        if t >= '2026-12-28T21:13:59': out.write(line)
PY
done
python3 elf-usage.py --slug picketwire --title "Picketwire Players" --role art-direction \
  --claude-root "$HOME/.claude-droplet/projects" \
  --thread-id "thread:project:mcp%3Ad720a97e-3b5f-417d-9ae5-4217af7801d7:a7590d58-8fdb-4a6c-9f02-b4cbaff4320f@1-13" \
  --thread-id "${A}29aa2082-5c89-4218-95b8-a826899d97b4" --thread-id "${A}7a5dfe15-5ac9-41bc-a234-79189ee2b5ed" \
  --thread-id "${A}a5930484-be3d-44fb-b1bc-51770ed2d61e" --thread-id "${A}510e86f0-9964-4e8c-bb37-5a860302ba99" \
  --thread-id "${B}bebc6136-2cd7-4169-ad49-e84e8cca6fe8" --thread-id "${B}bd60e020-e10a-4a15-ac4b-e0386ca6fa9f" \
  --thread-id "${C}e26afa1e-0e1e-4182-a95a-d4ce40103e70" --thread-id "${C}51b1e2ee-3397-40da-85dc-a5921e359930" \
  --session "builder=$W/a8b7526f-e103-4452-afbb-576eae4b6f34-build.jsonl" \
  --session "builder=$W/3316fb2b-0e2e-4d0d-abe0-1784e6698bd3-build.jsonl" \
  --session "design-review=$L/subagents/agent-a9960ebf03be898a1.jsonl" \
  --session "security-review=$L/subagents/agent-a54088245c19f83e6.jsonl" \
  --allow-missing --out sites/picketwire/usage.json $1
