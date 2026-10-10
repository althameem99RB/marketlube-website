#!/bin/zsh
# One GET per site home page; 2 s between requests; never follows mailto/tel/WhatsApp (home pages only).
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
OUT="$2"
mkdir -p "$OUT"
LOG="$OUT/fetch-log.tsv"
: > "$LOG"
while IFS=$'\t' read -r key url qids; do
  [ -z "$key" ] && continue
  fn=$(echo "$key" | tr '/.' '__')
  ts=$(date "+%Y-%m-%d %H:%M:%S IST")
  res=$(curl -sS -L --max-redirs 5 --max-time 30 -A "$UA" -H "Accept-Language: en-US,en;q=0.9" -o "$OUT/$fn.html" -w "%{http_code}\t%{size_download}\t%{time_total}\t%{url_effective}" "$url" 2>&1)
  echo "$key\t$url\t$qids\t$ts\t$res" >> "$LOG"
  echo "$key $res"
  sleep 2
done < "$1"
