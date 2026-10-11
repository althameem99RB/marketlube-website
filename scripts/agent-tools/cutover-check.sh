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

# The dental proposal, Odanta, and its four wave A posts (released with feat/dental, 11 Oct 2026;
# docs/research/dental-2026-10-11/plan.md §9.5 item 8 and §10.4, the build manifest §6.N): the page 200, indexable, its
# canonical itself, linking the four posts and no held one; its JSON-LD one Service with seven "from" Offers (each a
# priceSpecification.minPrice, never price) and the tour's VideoObject; the PDF 200 as application/pdf; the film's four
# files 200 (HEAD requests: the MP4s are never downloaded); /pricing shows "Odanta Core" and links the page; the page in
# sitemap-proposals.xml and its tour in sitemap-videos.xml; the four posts 200, indexable, in sitemap-blog.xml, each
# linking the page. One release with the narrated film (decision C16): DENTAL_FILM=0 turns the film's checks into INFO
# lines, only for a release the founder sends without it.
DP=/proposals/dental-clinic-management-software
DENTAL_FILM=${DENTAL_FILM:-1}
DN_POSTS="custom-vs-monthly-dental-software dental-clinic-software-kerala dental-software-dubai-uae dental-software-cost-india"
DN_HELD="dental-clinic-software-qatar dental-clinic-software-kuwait dental-software-rules-india-gcc dental-clinic-software-features-checklist whatsapp-reminders-dental-clinic dental-recall-follow-up-automation"
film_fail() { if [ "$DENTAL_FILM" = 0 ]; then info "film not checked as required (DENTAL_FILM=0): $*"; else fail "$*"; fi; }
blogsm=$(body "$B/sitemap-blog.xml")
h=$(head1 "$B$DP"); s=$(status "$h"); x=$(header "$h" x-robots-tag); dp=$(body "$B$DP")
meta=$(printf '%s' "$dp" | grep -o '<meta name="robots"[^>]*>' | head -1)
canon=$(printf '%s' "$dp" | grep -o '<link rel="canonical"[^>]*>' | head -1)
if [ "$s" = 200 ] && [ -z "$x" ] && [[ "$meta" != *noindex* ]] && [[ "$canon" == *"href=\"$B$DP\""* ]]; then pass "dental $DP → 200, indexable, canonical itself"
else fail "dental $DP → $s ${x:+X-Robots-Tag: $x }${meta:-no robots meta}, canonical '${canon:-missing}' (want 200, no noindex, href=\"$B$DP\")"; fi
miss=""; for p in $DN_POSTS; do printf '%s' "$dp" | grep -q "href=\"/blog/$p\"" || miss="$miss $p"; done
held=""; for p in $DN_HELD; do printf '%s' "$dp" | grep -q "/blog/$p" && ! grep -q "<loc>$B/blog/$p</loc>" <<<"$blogsm" && held="$held $p"; done
[ -z "$miss$held" ] && pass "dental page links the four wave A posts and no held post" || fail "dental page:${miss:+ no link to$miss;}${held:+ names held post(s) not in the blog sitemap:$held}"
ld=$(printf '%s' "$dp" | tr -d '\n' | grep -o '<script type="application/ld+json">[^<]*</script>')
svc=$(printf '%s\n' "$ld" | grep -c '"@type":"Service"')
mins=$(printf '%s' "$ld" | grep -o '"minPrice":[0-9.]*' | wc -l | tr -d ' ')
curs=$(printf '%s' "$ld" | grep -o '"priceSpecification":{[^}]*}' | grep -o '"priceCurrency":"[A-Z]*"' | sed 's/.*:"//;s/"$//' | sort | paste -sd' ' -)
priced=$(printf '%s' "$ld" | grep -o '"price":' | wc -l | tr -d ' ')
if [ "$svc" = 1 ] && [ "$mins" = 7 ] && [ "$curs" = "AED BHD INR KWD OMR QAR SAR" ] && [ "$priced" = 0 ]; then pass "dental JSON-LD: one Service, 7 minPrice Offers ($curs), no price"
else fail "dental JSON-LD: $svc Service, $mins minPrice, currencies [$curs], $priced \"price\" (want 1, 7, AED BHD INR KWD OMR QAR SAR, 0)"; fi
vo=$(printf '%s\n' "$ld" | grep '"@type":"VideoObject"' | grep -o '"uploadDate":"[^"]*"' | head -1)
if [[ "$vo" =~ \"uploadDate\":\"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9:]+\+05:30\" ]]; then pass "dental VideoObject with a dated uploadDate ($vo)"
else film_fail "dental page has no VideoObject with a dated uploadDate (${vo:-none})"; fi
h=$(head1 "$B$DP.pdf"); s=$(status "$h"); t=$(header "$h" content-type)
[ "$s" = 200 ] && [[ "$t" == application/pdf* ]] && pass "dental PDF → 200 $t" || fail "dental PDF $DP.pdf → $s ${t:-no type} (want 200 application/pdf)"
bad=""; for f in -tour-16x9.mp4 -tour-16x9-720.mp4 -tour-16x9.jpg -tour.en.vtt; do s=$(curl -sI -m 20 -A "$UA" -o /dev/null -w '%{http_code}' "$B$DP$f"); [ "$s" = 200 ] || bad="$bad ${DP}${f} → ${s}"; done
[ -z "$bad" ] && pass "dental film files: 1080p, 720p, poster and captions 200" || film_fail "dental film files not 200:$bad"
pr=$(body "$B/pricing"); c=$(printf '%s' "$pr" | grep -c 'Odanta Core'); l=$(printf '%s' "$pr" | grep -c "href=\"$DP\"")
[ "$c" -ge 1 ] && [ "$l" -ge 1 ] && pass "/pricing shows Odanta Core and links $DP" || fail "/pricing: 'Odanta Core' $c time(s), links to $DP: $l (want at least 1 each)"
c=$(body "$B/sitemap-proposals.xml" | grep -c "<loc>$B$DP</loc>")
[ "$c" = 1 ] && pass "dental page in sitemap-proposals.xml" || fail "dental page in sitemap-proposals.xml $c time(s) (want 1)"
c=$(body "$B/sitemap-videos.xml" | grep -c "<video:content_loc>$B$DP-tour-16x9.mp4</video:content_loc>")
[ "$c" = 1 ] && pass "dental tour in sitemap-videos.xml" || film_fail "dental tour in sitemap-videos.xml $c time(s) (want 1)"
for p in $DN_POSTS; do
  s=$(curl -s -m 30 -A "$UA" -o /tmp/cutover-pg.$$ -w '%{http_code}' "$B/blog/$p")
  meta=$(grep -o '<meta name="robots"[^>]*>' /tmp/cutover-pg.$$ | head -1); lk=$(grep -c "href=\"$DP\"" /tmp/cutover-pg.$$); rm -f /tmp/cutover-pg.$$
  insm=$(grep -c "<loc>$B/blog/$p</loc>" <<<"$blogsm")
  if [ "$s" = 200 ] && [[ "$meta" != *noindex* ]] && [ "$insm" = 1 ] && [ "$lk" -ge 1 ]; then pass "dental post /blog/$p → 200, indexable, in sitemap-blog.xml, links the page"
  else fail "dental post /blog/$p → $s ${meta:-no robots meta}, in sitemap-blog.xml: $insm, links to the page: $lk (want 200, index, 1, at least 1)"; fi
done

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
