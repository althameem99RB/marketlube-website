#!/bin/bash
# cutover-check.sh: the CUTOVER-RUNBOOK §6.1 checks as one script (saved 30 Sep 2026, Phase B N3).
# Remote curl only; safe to run any time. Prints PASS / FAIL / INFO per check, then a summary.
#   bash scripts/agent-tools/cutover-check.sh                # checks marketlube.in
#   HOST=marketlube.in ALIAS=marketlube-redesign.vercel.app bash scripts/agent-tools/cutover-check.sh
# Exit code: the number of FAILs (0 = all green). Paste the output into runbook §13.
set -u
HOST=${HOST:-marketlube.in}
ALIAS=${ALIAS:-marketlube-redesign.vercel.app}
B="https://$HOST"
UA="marketlube-cutover-check/1.0"
fails=0; passes=0
pass() { passes=$((passes+1)); printf 'PASS  %s\n' "$*"; }
fail() { fails=$((fails+1)); printf 'FAIL  %s\n' "$*"; }
info() { printf 'INFO  %s\n' "$*"; }
# headers of one request (no redirects followed), CR stripped
head1() { curl -sI -m 20 -A "$UA" "$1" | tr -d '\r'; }
status() { printf '%s\n' "$1" | awk 'NR==1{print $2}'; }
header() { printf '%s\n' "$1" | awk -v k="$(printf '%s' "$2" | tr 'A-Z' 'a-z'):" 'tolower($1)==k{ $1=""; sub(/^ /,""); print; exit }'; }
body() { curl -s -m 30 -A "$UA" "$1"; }

echo "cutover-check $(date '+%Y-%m-%d %H:%M:%S %Z') · HOST=$HOST · ALIAS=$ALIAS"

# 1. http://www → apex: every hop 308, ends at https://HOST/ with 200, at most 2 hops
chain=$(curl -sIL -m 30 --max-redirs 5 -A "$UA" "http://www.$HOST/" | tr -d '\r' | awk '/^HTTP\//{print $2}' | paste -sd' ' -)
final=$(curl -sIL -m 30 --max-redirs 5 -A "$UA" -o /dev/null -w '%{url_effective} %{http_code} %{num_redirects}' "http://www.$HOST/")
read -r f_url f_code f_hops <<<"$final"
hops_ok=1; for s in ${chain% *}; do [ "$s" = 308 ] || hops_ok=0; done
if [ "$hops_ok" = 1 ] && [ "$f_url" = "$B/" ] && [ "$f_code" = 200 ] && [ "$f_hops" -le 2 ]; then pass "#1 http://www.$HOST/ → $f_url 200 in $f_hops hop(s) [$chain]"
else fail "#1 http://www.$HOST/ chain [$chain] ends $f_url $f_code in $f_hops hop(s) (want only 308s, ending $B/ 200, ≤2 hops)"; fi

# 2. https://www/about keeps the path
h=$(head1 "https://www.$HOST/about"); s=$(status "$h"); l=$(header "$h" location)
if [ "$s" = 308 ] && [ "$l" = "$B/about" ]; then pass "#2 https://www.$HOST/about → 308 $l"; else fail "#2 https://www.$HOST/about → $s ${l:-no location} (want 308 $B/about)"; fi

# 3. http://apex → https
h=$(head1 "http://$HOST/"); s=$(status "$h"); l=$(header "$h" location)
if [ "$s" = 308 ] && [ "$l" = "$B/" ]; then pass "#3 http://$HOST/ → 308 $l"; else fail "#3 http://$HOST/ → $s ${l:-no location} (want 308 $B/)"; fi

# 4. the home page: 200, no X-Robots-Tag, canonical on the apex
h=$(head1 "$B/"); s=$(status "$h"); x=$(header "$h" x-robots-tag)
if [ "$s" = 200 ] && [ -z "$x" ]; then pass "#4 $B/ → 200, no X-Robots-Tag"; else fail "#4 $B/ → $s ${x:+X-Robots-Tag: $x} (want 200 and no X-Robots-Tag)"; fi
home=$(body "$B/")
canon=$(printf '%s' "$home" | grep -o '<link rel="canonical"[^>]*>' | head -1)
# the homepage keeps its trailing slash (src/lib/page-url.ts): Google chose $B/ as its canonical (GSC, 7 Oct 2026)
case "$canon" in *"href=\"$B/\""*) pass "#4b canonical $canon";; *) fail "#4b canonical is '${canon:-missing}' (want href=\"$B/\")";; esac
og=$(printf '%s' "$home" | grep -o '<meta property="og:url" content="[^"]*"' | head -1)
case "$og" in *"content=\"$B/\""*) pass "#4c og:url $og";; *) fail "#4c og:url is '${og:-missing}' (want content=\"$B/\")";; esac

# 5. robots.txt
h=$(head1 "$B/robots.txt"); s=$(status "$h"); t=$(header "$h" content-type); r=$(body "$B/robots.txt")
if [ "$s" = 200 ] && [[ "$t" == text/plain* ]] && grep -q 'Disallow: /api/' <<<"$r" && grep -q 'Disallow: /admin' <<<"$r" && ! grep -q 'Disallow: /dev' <<<"$r" && grep -q "Sitemap: $B/sitemap.xml" <<<"$r"; then
  pass "#5 robots.txt: 200 text/plain, disallows /api/ and /admin only, sitemap line present"
else fail "#5 robots.txt: $s ${t:-no type}; want text/plain, Disallow /api/ and /admin (no /dev), Sitemap: $B/sitemap.xml"; fi

# 6. sitemaps: index 200, every child 200, every <loc> on the apex
idx=$(body "$B/sitemap.xml"); children=$(printf '%s' "$idx" | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g')
allurls=""; bad=0; n=0
if [ -z "$children" ]; then fail "#6 $B/sitemap.xml has no <loc> (not a sitemap index?)"; else
  for c in $children; do
    n=$((n+1)); cs=$(curl -s -m 30 -A "$UA" -o /tmp/cutover-sm.$$ -w '%{http_code}' "$c")
    [ "$cs" = 200 ] || { bad=$((bad+1)); info "#6 child $c → $cs"; }
    allurls="$allurls
$(grep -o '<loc>[^<]*</loc>' /tmp/cutover-sm.$$ | sed 's/<[^>]*>//g')"
  done; rm -f /tmp/cutover-sm.$$
  total=$(printf '%s\n' "$allurls" | grep -c .); off=$(printf '%s\n' "$allurls" | grep . | grep -vc "^$B/")
  if [ "$bad" = 0 ] && [ "$off" = 0 ]; then pass "#6 sitemaps: $n children all 200, $total URLs, all on $B"; else fail "#6 sitemaps: $bad child(ren) not 200, $off of $total URLs not on $B"; fi
fi

# 7. llms.txt lists no gated URL (ZAJEL is published since 30 Sep 2026, H9, so it may be listed;
#    /services/app-development opened in push 25, 9 Oct 2026, D22, so it may be listed too)
l=$(body "$B/llms.txt"); ls=$(curl -s -m 20 -A "$UA" -o /dev/null -w '%{http_code}' "$B/llms.txt")
leak=$(printf '%s' "$l" | grep -oE '/(industries/(healthcare|jewellery|beauty-wellness|fashion-textiles)|case-studies/branding/welt-international)' | sort -u | paste -sd' ' -)
if [ "$ls" = 200 ] && [ -z "$leak" ]; then pass "#7 llms.txt: 200, no gated URL"; else fail "#7 llms.txt: $ls ${leak:+lists gated: $leak}"; fi

# 8-10. 404 and redirects in code
s=$(curl -s -m 20 -A "$UA" -o /dev/null -w '%{http_code}' "$B/dev/wall"); [ "$s" = 404 ] && pass "#8 /dev/wall → 404" || fail "#8 /dev/wall → $s (want 404)"
h=$(head1 "$B/blog/page/1"); s=$(status "$h"); l=$(header "$h" location)
[[ "$s" = 308 && "$l" =~ /blog$ ]] && pass "#9 /blog/page/1 → 308 $l" || fail "#9 /blog/page/1 → $s ${l:-} (want 308 /blog)"
h=$(head1 "$B/portfolio"); s=$(status "$h"); l=$(header "$h" location)
[[ "$s" = 308 && "$l" =~ /work$ ]] && pass "#10 /portfolio → 308 $l" || fail "#10 /portfolio → $s ${l:-} (want 308 /work)"

# 11-12 (+ the Welt proposal). gated pages: 200 with robots noindex, absent from the sitemaps
# (/services/app-development left this list in push 25, 9 Oct 2026: it opened, D22; checked as published below)
for p in /industries/healthcare /case-studies/branding/welt-international; do
  s=$(curl -s -m 30 -A "$UA" -o /tmp/cutover-pg.$$ -w '%{http_code}' "$B$p")
  meta=$(grep -o '<meta name="robots"[^>]*>' /tmp/cutover-pg.$$ | head -1); rm -f /tmp/cutover-pg.$$
  insm=$(printf '%s\n' "$allurls" | grep -c "^$B$p\$")
  if [ "$s" = 200 ] && [[ "$meta" == *noindex* ]] && [ "$insm" = 0 ]; then pass "gated $p → 200, noindex, not in sitemaps"
  else fail "gated $p → $s ${meta:-no robots meta}, in sitemaps: $insm (want 200, noindex, 0)"; fi
done

# ZAJEL: published with the founder's approval on 30 Sep 2026 (H9): 200, indexable, in the sitemaps
s=$(curl -s -m 30 -A "$UA" -o /tmp/cutover-pg.$$ -w '%{http_code}' "$B/case-studies/zajel")
meta=$(grep -o '<meta name="robots"[^>]*>' /tmp/cutover-pg.$$ | head -1); rm -f /tmp/cutover-pg.$$
insm=$(printf '%s\n' "$allurls" | grep -c "^$B/case-studies/zajel\$")
if [ "$s" = 200 ] && [[ "$meta" != *noindex* ]] && [ "$insm" = 1 ]; then pass "published /case-studies/zajel → 200, indexable, in sitemaps"
else fail "published /case-studies/zajel → $s ${meta:-no robots meta}, in sitemaps: $insm (want 200, index, 1)"; fi

# Push 25 (9 Oct 2026): the app page opened (D22), the custom ERP page and /pricing are new: 200, indexable, in the sitemaps
for p in /services/app-development /services/erp-development /pricing; do
  s=$(curl -s -m 30 -A "$UA" -o /tmp/cutover-pg.$$ -w '%{http_code}' "$B$p")
  meta=$(grep -o '<meta name="robots"[^>]*>' /tmp/cutover-pg.$$ | head -1); rm -f /tmp/cutover-pg.$$
  insm=$(printf '%s\n' "$allurls" | grep -c "^$B$p\$")
  if [ "$s" = 200 ] && [[ "$meta" != *noindex* ]] && [ "$insm" = 1 ]; then pass "published $p → 200, indexable, in sitemaps"
  else fail "published $p → $s ${meta:-no robots meta}, in sitemaps: $insm (want 200, index, 1)"; fi
done

# No project is held back (founder, 1 Oct 2026: "dont hold from launch for furnix, no projects need hold back"):
# Furnixr's page is 200, indexable and in the sitemaps, llms.txt lists the store, and the lounge-chair film is on /ai-videos
s=$(curl -s -m 30 -A "$UA" -o /tmp/cutover-pg.$$ -w '%{http_code}' "$B/work/furnixr-ecommerce")
meta=$(grep -o '<meta name="robots"[^>]*>' /tmp/cutover-pg.$$ | head -1); rm -f /tmp/cutover-pg.$$
insm=$(printf '%s\n' "$allurls" | grep -c "^$B/work/furnixr-ecommerce\$"); c=$(body "$B/llms.txt" | grep -ci furnixr)
if [ "$s" = 200 ] && [[ "$meta" != *noindex* ]] && [ "$insm" = 1 ] && [ "$c" -ge 1 ]; then pass "Furnixr live: /work/furnixr-ecommerce → 200, indexable, in sitemaps; llms.txt lists it"
else fail "Furnixr: /work/furnixr-ecommerce → $s ${meta:-no robots meta}, in sitemaps: $insm, llms.txt mentions: $c (want 200, index, 1, at least 1)"; fi
c=$(body "$B/ai-videos" | grep -c 'lounge-chair-in-the-round'); [ "$c" -ge 1 ] && pass "lounge-chair film on /ai-videos" || fail "/ai-videos has no lounge-chair film (no film is held back)"

# 13. contact route for the uptime monitor
s=$(curl -sI -m 20 -A "$UA" -o /dev/null -w '%{http_code}' "$B/api/contact")
case "$s" in 204) pass "#13 HEAD /api/contact → 204";; 405) info "#13 HEAD /api/contact → 405 (the function ran; add the HEAD handler)";; *) fail "#13 HEAD /api/contact → $s (want 204)";; esac

# 14. the review alias stays noindex
h=$(head1 "https://$ALIAS/"); s=$(status "$h"); x=$(header "$h" x-robots-tag)
[[ "$s" = 200 && "$x" == *noindex* ]] && pass "#14 https://$ALIAS/ → 200 with X-Robots-Tag: $x" || fail "#14 https://$ALIAS/ → $s ${x:-no X-Robots-Tag} (want noindex)"

# extras: no concept content, old build files gone, IndexNow key live if one is in public/
c=$(body "$B/work" | grep -c 'threadloom-ethnic-ecommerce'); s=$(curl -s -m 20 -A "$UA" -o /dev/null -w '%{http_code}' "$B/work/threadloom-ethnic-ecommerce")
[ "$c" = 0 ] && [ "$s" = 404 ] && pass "concepts: none on /work, concept slug 404" || fail "concepts: $c mention(s) on /work, concept slug → $s (want 0 and 404)"
s=$(curl -s -m 20 -A "$UA" -o /dev/null -w '%{http_code}' "$B/assets/index-DL22DC1d.js"); [ "$s" = 404 ] && pass "old build file → 404" || fail "old build file /assets/index-DL22DC1d.js → $s (want 404)"
# share cards: JPEG, because LinkedIn shows no WebP og:image (Phase B N5); and the renamed Evergreen page
og=$(body "$B/case-studies/vona-school-of-design" | grep -o '<meta property="og:image" content="[^"]*"' | head -1 | sed 's/.*content="//;s/"$//')
[[ "$og" == *.jpg ]] && pass "share card is a JPEG ($og)" || fail "share card on /case-studies/vona-school-of-design: ${og:-none} (want a .jpg)"
h=$(head1 "$B/work/evergreen-brand-print"); s=$(status "$h"); l=$(header "$h" location)
[[ "$s" = 308 && "$l" =~ /work/evergreen-video-ads-print$ ]] && pass "/work/evergreen-brand-print → 308 $l" || fail "/work/evergreen-brand-print → $s ${l:-} (want 308 /work/evergreen-video-ads-print)"
key=$(ls "$(dirname "$0")/../../public" 2>/dev/null | grep -E '^[A-Za-z0-9-]{8,128}\.txt$' | while read -r f; do k=${f%.txt}; [ "$(cat "$(dirname "$0")/../../public/$f")" = "$k" ] && echo "$k"; done | head -1)
if [ -n "$key" ]; then kb=$(body "$B/$key.txt"); [ "$kb" = "$key" ] && pass "IndexNow key file live ($key.txt)" || fail "IndexNow key file $B/$key.txt not serving the key"; else info "IndexNow key file not in public/ yet (docs/launch/indexnow.md §1)"; fi

echo "summary: $passes pass, $fails fail"
exit $(( fails > 125 ? 125 : fails ))
