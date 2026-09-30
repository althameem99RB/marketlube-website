#!/bin/bash
# Supervised Next dev server on :3111 for long unattended agent runs.
# Restarts automatically if it crashes (e.g. heap OOM). Turbopack's native
# cache is capped in next.config.ts (experimental.turbopackMemoryLimit).
# Start: nohup scripts/agent-tools/devserver.sh > /tmp/ml-devserver.log 2>&1 &
# Stop:  pkill -f agent-tools/devserver.sh; lsof -ti tcp:3111 -sTCP:LISTEN | xargs kill
cd "$(dirname "$0")/../.." || exit 1
export NODE_OPTIONS="--max-old-space-size=${DEV_HEAP_MB:-3072}"
export NEXT_TELEMETRY_DISABLED=1
while true; do
  echo "$(date '+%H:%M:%S') starting next dev on :3111"
  npx next dev -p 3111
  echo "$(date '+%H:%M:%S') next dev exited ($?) — restarting in 3s"
  sleep 3
done
