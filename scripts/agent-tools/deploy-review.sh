#!/bin/bash
# Deploy the current working tree to the Vercel review project (marketlube-redesign, team rb-fc40).
# Uses a clean snapshot (no node_modules/.next/.git/PDFs; of docs/ only the two files the SEO lint
# reads, SEO-KEYWORDS.md and SEO-BLOG-PLAN.md: `npm run build` ends with scripts/seo-lint.mjs, which
# fails without them) so local junk never uploads.
# The project must have NOINDEX=1 set (review copy stays out of search indexes).
# usage: scripts/agent-tools/deploy-review.sh [--prod]
set -e
# From cutover day, --prod deploys marketlube.in (SEO-BUILD-STATUS §7 patch 7)
[[ " $* " == *" --prod "* && "$CONFIRM_LIVE" != 1 ]] && { echo "--prod now deploys marketlube.in; set CONFIRM_LIVE=1 after the gates pass"; exit 1; }
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SNAP="${TMPDIR:-/tmp}/marketlube-deploy"
mkdir -p "$SNAP/.vercel"
rsync -a --delete --exclude node_modules --exclude .next --exclude .git \
  --include 'docs/' --include 'docs/SEO-KEYWORDS.md' --include 'docs/SEO-BLOG-PLAN.md' --exclude 'docs/**' \
  --exclude '*.pdf' --exclude 'Screenshot*' --exclude '.vercel' "$ROOT/" "$SNAP/"
cat > "$SNAP/.vercel/project.json" <<'JSON'
{"projectId":"prj_qySa97HvU7y7wSPEfGux4qqOSCQb","orgId":"team_E1viLhyhQxqvVdWcx9ZAFkvQ","projectName":"marketlube-redesign"}
JSON
cd "$SNAP"
vercel deploy "$@" --yes --scope rb-fc40
