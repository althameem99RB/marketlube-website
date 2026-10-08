# IndexNow on launch day (N4)

**Written:** 30 Sep 2026 (Phase B launch packs). **Tool:** `scripts/agent-tools/indexnow-submit.mjs` (dry run by default). **Key:** `07ad96a8e4dfed8de119c2c6bdb31895`.
**Why:** SEO-V2 step 3, EXECUTION-PLAN §7 and PRACTICES §8: Bing Webmaster Tools and IndexNow at launch. IndexNow tells Bing (and the engines that share submissions, such as Yandex, Seznam and Naver) which URLs are new or changed, so they are crawled within hours instead of days. **It does nothing for Google**, which still needs the sitemap in Search Console and the 15 URL requests (runbook §6.4). Copilot answers come from Bing's index, which is why this matters for AI search too.

---

## 1. One-time setup (the lead, in the first src batch after push 3)

**Status, 30 Sep 2026, 21:55:** done. `public/07ad96a8e4dfed8de119c2c6bdb31895.txt` is in the working tree (added 21:28, in checkpoint 8cd0bc5) and ships with push 4; the review link still answers 404 for it until then. The steps below stay as the record.

The key only proves we own the host: search engines fetch `https://marketlube.in/<key>.txt` and compare it with the key in each submission. It is public by design; it is not a secret.

1. Copy the staged key file into the site: `cp docs/launch/indexnow/07ad96a8e4dfed8de119c2c6bdb31895.txt public/`. The file holds the key and nothing else (no newline needed).
2. It rides along with the next push. On the review link it is harmless (that host is noindexed and never submitted).
3. Nothing else changes in the code. The script finds the key in `public/` by itself.

**Why not now:** the gap analysis scheduled the key file "after push 3", because `public/` ships with the site and push 3 is already being checked. It changes nothing a visitor sees.

## 2. T-0 (cutover day), after the §6.1 checks pass

In CUTOVER-RUNBOOK §6.4, right after the Bing sitemap submission:

```bash
# 1. dry run: must say "guards: all pass" and list about 113 URLs, every one on https://marketlube.in/
node scripts/agent-tools/indexnow-submit.mjs --all
# 2. submit
node scripts/agent-tools/indexnow-submit.mjs --all --live
```

The script refuses a live run unless:
- `https://marketlube.in/` answers **200** with **no `X-Robots-Tag`** and no robots `noindex` meta (the live build is really serving, so we never announce the noindexed review copy or the old site);
- `https://marketlube.in/07ad96a8e4dfed8de119c2c6bdb31895.txt` answers 200 with the key;
- every URL is on `https://marketlube.in/` (others are dropped and listed).

**Expected answer:** `200 OK, submitted` or `202 accepted, key check pending` (normal on the first submission). `403` means the key file isn't live; `422` means a URL or key mismatch. Paste the output line into runbook §13.

## 3. After every release

Only URLs that really changed, never the whole site again (resubmitting unchanged URLs wastes the goodwill of the protocol):

```bash
# URLs whose sitemap lastmod is on or after the release date (pages with a real `updated` field)
node scripts/agent-tools/indexnow-submit.mjs --since 2026-10-15 --live
# or an explicit list: new case studies, a changed service page (paths or full URLs, one per line)
printf '/case-studies/new-study\n/services/video-production\n' | node scripts/agent-tools/indexnow-submit.mjs --urls - --live
```

Pages without a `lastmod` (sitemap `lastmod` is omitted unless there is a real date, PRACTICES §5.2) are skipped by `--since`; list them with `--urls`. New pages always go in.

**Lists (since 8 Oct 2026).** Every URL, from the sitemaps, a list file or the command line, is checked before anything is sent: one absolute `https://marketlube.in/…` URL (a `/path` gets the site in front), no whitespace, no second `http(s)://` inside it, no port, login or `#fragment`; duplicates go. An invalid one is printed with the reason and skipped, the rest are sent, and the closing `done` (or `dry run`) line says how many were skipped, so a `grep -E "batch|done"` still shows it. Build lists so that no line can run into the next: pass several `--urls` files (or paths as arguments) instead of joining files in the shell, and end every list file with a line break. The 7 Oct 2026 14:58 IST run sent `https://marketlube.in/blog/whatsapp-ai-chatbot-businesshttps://marketlube.in/blog`: its list was `sed` over a slug file written without a final line break, followed by a `printf` of more URLs, so the last slug and `/blog` became one line (and the shell `while read` check of the posts skipped that last slug). In the 7 Oct run neither URL was announced (push 20's 48-URL list re-sent /blog on 8 Oct, 06:36Z, and the 8 Oct publish tick's window covered the chatbot post); sending both again does no harm with the next release. A URL listed by more than one sitemap now keeps the first real `lastmod` found (the video sitemap dates no page, and it used to erase the date, K15), so `--since` keeps `/case-studies/bosq` and every other page with films and a date.

## 4. Checking it worked

Bing Webmaster Tools → IndexNow shows the submitted URLs and any errors, from a day or two after the first submission. The monthly scorecard's Indexing lens reads Bing's indexed count next to Search Console's.

## 5. Tested (30 Sep 2026)

Dry runs against today's hosts: the guards refuse on `marketlube.in` (it still 308s to the old `www` site and has no key file), a `--live` run exits with code 1 and sends nothing, and with `--from https://marketlube-redesign.vercel.app` the parser reads 106 URLs from the review link's sitemap index, all on `https://marketlube.in/`. Re-run at 21:55 after push 3: 113 URLs (7 sitemaps; ZAJEL and the new studies included), both guards still refusing on the old host, as they should. Nothing has ever been submitted.

**8 Oct 2026 (branch fix/cw2-22):** `node --test scripts/indexnow.test.mjs` (in `npm test`) covers the URL checks, with the 7 Oct list as a fixture, and the sitemap reading, with no network. Dry runs on the live site: the 7 Oct list gives 40 URLs and reports the joined line; `--since 2026-09-30` selects 87 of 165 sitemap URLs (86 before the K15 fix, which lost `/case-studies/bosq`).
