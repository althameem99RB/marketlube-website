#!/bin/bash
# competitor-sitemaps.sh: the monthly competitor watch (docs/launch/scorecard.md §5; PRACTICES §11).
# Saves each P1 competitor's sitemap URL list to docs/research/competitors/<YYYY-MM-DD>/<domain>.txt
# and prints what is new or gone since the previous run. Remote curl only, a few dozen requests.
#   bash scripts/agent-tools/competitor-sitemaps.sh
set -u
cd "$(dirname "$0")/../.." || exit 1
OUT="docs/research/competitors/$(date +%F)"
mkdir -p "$OUT"
UA="Mozilla/5.0 (compatible; marketlube-competitor-watch/1.0)"
# domain|first sitemap URL (from each site's robots.txt or the usual path; checked 30 Sep 2026)
SITES="quadcubes.com|https://quadcubes.com/sitemap_index.xml
www.spiderworks.in|https://www.spiderworks.in/sitemap
dostudio.co.in|https://dostudio.co.in/sitemap.xml
www.mentegoz.com|https://www.mentegoz.com/sitemap.xml
ivoniz.com|https://ivoniz.com/sitemap.xml"

locs() { grep -o '<loc>[^<]*</loc>' | sed -e 's/<[^>]*>//g' -e 's/&amp;/\&/g'; }

fetch_all() { # $1 = first sitemap; prints page URLs (follows sitemap indexes two levels deep)
  local queue="$1" next body sm depth=0
  while [ -n "$queue" ] && [ $depth -lt 3 ]; do
    next=""
    for sm in $queue; do
      body=$(curl -s -L -m 30 -A "$UA" "$sm")
      if printf '%s' "$body" | grep -q '<sitemapindex'; then next="$next $(printf '%s' "$body" | locs)"
      else printf '%s' "$body" | locs; fi
    done
    queue="$next"; depth=$((depth+1))
  done
}

prev=$(ls -d docs/research/competitors/*/ 2>/dev/null | grep -v "$OUT/" | sort | tail -1)
echo "competitor watch $(date '+%Y-%m-%d %H:%M') · saving to $OUT${prev:+ · comparing with $prev}"
printf '%s\n' "$SITES" | while IFS='|' read -r domain first; do
  fetch_all "$first" | grep -viE '\.(jpe?g|png|webp|gif|svg|pdf)$' | sort -u > "$OUT/$domain.txt"
  n=$(wc -l < "$OUT/$domain.txt" | tr -d ' ')
  if [ "$n" = 0 ]; then echo "$domain: no URLs (sitemap unreachable today; check by hand)"; continue; fi
  if [ -n "$prev" ] && [ -s "$prev$domain.txt" ]; then
    new=$(comm -13 "$prev$domain.txt" "$OUT/$domain.txt"); gone=$(comm -23 "$prev$domain.txt" "$OUT/$domain.txt")
    echo "$domain: $n URLs · new $(printf '%s' "$new" | grep -c .) · gone $(printf '%s' "$gone" | grep -c .)"
    printf '%s\n' "$new" | grep . | sed 's/^/  + /' | head -40
  else
    echo "$domain: $n URLs (baseline)"
  fi
done
echo "Flag any new Calicut service, industry or case-study URL in the monthly scorecard (30-day counter-move rule)."
