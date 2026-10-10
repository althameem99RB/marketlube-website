#!/bin/zsh
# usage: fetch.sh OUTDIR BASEURL path1 path2 ...   (3.2 s between requests, one host)
OUT="$1"; BASE="$2"; shift 2
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0 Safari/537.36"
for p in "$@"; do
  name=$(echo "$p" | sed 's#^/##; s#/#_#g'); [ -z "$name" ] && name="home"
  code=$(curl -s -L -A "$UA" -o "$OUT/$name.html" -w "%{http_code} %{size_download}" "$BASE$p")
  echo "$(date '+%Y-%m-%d %H:%M:%S %Z') $BASE$p $code" >> "$OUT/reads.log"
  echo "$p $code"
  sleep 3.2
done
