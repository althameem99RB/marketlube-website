#!/bin/bash
# Deploy through GitHub (Vercel builds from the repo, so there is no 100 MB CLI upload cap).
# The Vercel project marketlube-redesign is connected to github.com/althameem99RB/marketlube-website:
#   push to main  → production deployment (the review link now, marketlube.in after cutover)
#   push to any other branch → a preview deployment with its own URL (noindex)
#
# The GitHub history is kept clean on purpose: each deploy is ONE snapshot commit of a tree,
# parented on the branch's previous deploy commit. The local working history (checkpoints,
# some of which hold private material) is never pushed.
#
# usage:
#   [FORCE=1] scripts/agent-tools/deploy-git.sh <branch> <tree-ish> "<message>"   (FORCE=1 redeploys an unchanged tree)
#     branch    main (production; needs CONFIRM_LIVE=1) or e.g. preview
#     tree-ish  what to deploy: HEAD (the committed working tree), a commit, or a tree id
#               (build partial pushes with a temporary index, see OVERNIGHT-RUNBOOK "push 2")
# examples:
#   scripts/agent-tools/deploy-git.sh preview HEAD "Preview: case studies before final checks"
#   CONFIRM_LIVE=1 scripts/agent-tools/deploy-git.sh main HEAD "Push 3: case studies + sliders"
set -euo pipefail
# Vercel Hobby only builds Git commits whose author is linked to the Vercel account
# (althameem99-3228, the founder's personal GitHub althameem99RB / althameem99@gmail.com),
# so deploy commits are authored as the founder, not as this repo's local "marketLube" identity.
export GIT_AUTHOR_NAME="${DEPLOY_AUTHOR_NAME:-Althameem}" GIT_AUTHOR_EMAIL="${DEPLOY_AUTHOR_EMAIL:-althameem99@gmail.com}"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
BRANCH="${1:?branch}"; TREEISH="${2:?tree-ish}"; MSG="${3:?message}"
if [[ "$BRANCH" == "main" && "${CONFIRM_LIVE:-}" != 1 ]]; then
  echo "main deploys to production (the review link; marketlube.in after cutover). Set CONFIRM_LIVE=1 after the gates pass."; exit 1
fi
cd "$(dirname "$0")/../.."
REMOTE=github
TREE=$(git rev-parse "${TREEISH}^{tree}")
GIT_TERMINAL_PROMPT=0 git fetch -q "$REMOTE" "$BRANCH" 2>/dev/null || true
PARENT=$(git rev-parse -q --verify "refs/remotes/$REMOTE/$BRANCH" || true)
if [[ -z "${FORCE:-}" && -n "$PARENT" && "$(git rev-parse "$PARENT^{tree}")" == "$TREE" ]]; then
  echo "$REMOTE/$BRANCH already has this exact tree; nothing to deploy."; exit 0
fi
if [[ -n "$PARENT" ]]; then C=$(printf '%s\n' "$MSG" | git commit-tree "$TREE" -p "$PARENT"); else C=$(printf '%s\n' "$MSG" | git commit-tree "$TREE"); fi
GIT_TERMINAL_PROMPT=0 git push "$REMOTE" "$C:refs/heads/$BRANCH"
echo "pushed $C to $REMOTE/$BRANCH (tree $TREE). Vercel builds it now: vercel ls marketlube-redesign --scope rb-fc40"
