#!/bin/bash
# Fetch every URL in a list from marketlube.in, one at a time, politely.
# Usage: fetch_live.sh <url-list> <out-dir>
# Writes <out-dir>/<name>.html and appends "status<TAB>x-robots<TAB>bytes<TAB>url<TAB>file" to <out-dir>/index.tsv
case "$1" in -h|--help) sed -n '2,4p' "$0"; exit 0;; esac
[ $# -lt 2 ] && { sed -n '2,4p' "$0"; exit 1; }
list="$1"; out="$2"
mkdir -p "$out"
: > "$out/index.tsv"
UA="Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)"
while IFS= read -r url; do
  [ -z "$url" ] && continue
  path="${url#https://marketlube.in}"
  name=$(printf '%s' "$path" | sed 's#^/##; s#/#_#g')
  [ -z "$name" ] && name="home"
  hdr="$out/$name.headers"
  code=$(curl -s -L --max-time 30 -A "$UA" -D "$hdr" -o "$out/$name.html" -w '%{http_code}' "$url")
  xr=$(grep -i '^x-robots-tag:' "$hdr" | tail -1 | tr -d '\r' | sed 's/^[^:]*: *//')
  bytes=$(wc -c < "$out/$name.html" | tr -d ' ')
  printf '%s\t%s\t%s\t%s\t%s\n' "$code" "${xr:--}" "$bytes" "$url" "$name.html" >> "$out/index.tsv"
  sleep 0.4
done < "$list"
echo "done: $(wc -l < "$out/index.tsv") urls"
