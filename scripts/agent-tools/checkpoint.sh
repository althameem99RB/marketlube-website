#!/bin/bash
# Local safety checkpoints for long unattended agent runs: commits every
# INTERVAL seconds when the working tree changed. Never pushes.
# Start:  nohup scripts/agent-tools/checkpoint.sh > /tmp/ml-checkpoint.log 2>&1 &
# Stop:   pkill -f agent-tools/checkpoint.sh
cd "$(dirname "$0")/../.." || exit 1
INTERVAL=${INTERVAL:-1200}
while true; do
  sleep "$INTERVAL"
  if [ -n "$(git status --porcelain 2>/dev/null)" ]; then
    for try in 1 2 3 4; do
      if git add -A 2>/dev/null && git commit -q -m "wip: overnight checkpoint $(date '+%Y-%m-%d %H:%M')

Automatic safety checkpoint (agents still working). Not a release.

Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>" 2>/dev/null; then
        echo "$(date '+%H:%M') checkpoint $(git rev-parse --short HEAD)"; break
      fi
      sleep 20
    done
  fi
done
