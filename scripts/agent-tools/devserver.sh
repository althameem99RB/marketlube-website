#!/bin/bash
# Supervised Next dev server on :3111 for long unattended agent runs.
# Restarts automatically if it crashes (e.g. heap OOM). Turbopack's native
# cache is capped in next.config.ts (experimental.turbopackMemoryLimit).
# Start: nohup scripts/agent-tools/devserver.sh > /tmp/ml-devserver.log 2>&1 &
# Stop:  pkill -f agent-tools/devserver.sh; lsof -ti tcp:3111 -sTCP:LISTEN | xargs kill
#
# Before every (re)start it also keeps the disk and the dev state healthy (30 Sep 2026: the
# persistent Turbopack cache had grown to 23 GB and filled the disk, and a self-restart then
# left .next/dev/prerender-manifest.json truncated, so every route answered 500):
#   - the dev cache (.next/dev/cache) is deleted when it is over DEV_CACHE_MAX_MB (default 6000);
#     Turbopack rebuilds it, the first page loads are just slower;
#   - all other generated dev state is removed, so Next regenerates it cleanly.
# Next also restarts its own server process when the heap nears its limit ("approaching the used
# memory threshold"), without `next dev` exiting, so the step above doesn't run; those restarts
# can leave a generated JSON file half-written (1 Oct 00:03: every route 500 for ten minutes).
# A health check therefore watches /robots.txt and a real page (/about): three bad answers in a
# row (/robots.txt 500 or 404, or a 404 from /about or the dynamic /work/hiline-website; never a
# timeout during a compile) stop `next dev`, and the loop restarts it from fresh generated state.
# /about was added on 1 Oct 11:24, when a restart left the route table broken (every page but /
# answered 404 while /robots.txt was fine); the dynamic route on 1 Oct 17:2x, when only /work/<slug>
# pages answered 404 for minutes.
cd "$(dirname "$0")/../.." || exit 1
export NODE_OPTIONS="--max-old-space-size=${DEV_HEAP_MB:-3072}"
export NEXT_TELEMETRY_DISABLED=1
CACHE_DIR=".next/dev/cache"

tidy() {
  if [ -d "$CACHE_DIR" ]; then
    local mb
    mb=$(du -sm "$CACHE_DIR" 2>/dev/null | awk '{print $1}')
    if [ "${mb:-0}" -gt "${DEV_CACHE_MAX_MB:-6000}" ]; then
      echo "$(date '+%H:%M:%S') dev cache is ${mb} MB (over ${DEV_CACHE_MAX_MB:-6000}); clearing it"
      rm -rf "./${CACHE_DIR:?}"
    fi
  fi
  # A memory-threshold self-restart can kill the server mid-write and leave any generated
  # file truncated (30 Sep: prerender-manifest.json → every route 500; types/routes.d.ts →
  # 45 tsc errors; route manifests → every route 404). So every (re)start begins from fresh
  # generated state: everything under .next/dev except the size-capped cache is removed,
  # and Next regenerates it.
  if [ -d ".next/dev" ]; then
    find ".next/dev" -mindepth 1 -maxdepth 1 ! -name "cache" -exec rm -rf {} + 2>/dev/null
    echo "$(date '+%H:%M:%S') cleared generated dev state (kept the cache)"
  fi
}

health() {
  local fails=0 code page
  sleep 60
  while kill -0 "$1" 2>/dev/null; do
    code=$(curl -s -o /dev/null -m 20 -w '%{http_code}' http://localhost:3111/robots.txt)
    page=$(curl -s -o /dev/null -m 60 -w '%{http_code}' http://localhost:3111/about)
    dyn=$(curl -s -o /dev/null -m 60 -w '%{http_code}' http://localhost:3111/work/hiline-website)
    if [ "$code" = 500 ] || [ "$code" = 404 ] || [ "$page" = 404 ] || [ "$dyn" = 404 ]; then fails=$((fails + 1)); else fails=0; fi
    if [ "$fails" -ge 3 ]; then
      echo "$(date '+%H:%M:%S') health: /robots.txt $code, /about $page, /work/hiline-website $dyn, three times in a row; restarting from fresh dev state"
      pkill -f "next dev -p 3111" 2>/dev/null
      lsof -ti tcp:3111 -sTCP:LISTEN | xargs kill 2>/dev/null
      return
    fi
    sleep 20
  done
}

while true; do
  tidy
  echo "$(date '+%H:%M:%S') starting next dev on :3111"
  npx next dev -p 3111 &
  dev=$!
  health "$dev" &
  watcher=$!
  wait "$dev"
  code=$?
  kill "$watcher" 2>/dev/null
  echo "$(date '+%H:%M:%S') next dev exited ($code), restarting in 3s"
  sleep 3
done
