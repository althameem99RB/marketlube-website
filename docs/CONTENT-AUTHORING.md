# Content authoring: how a Marketlube post gets written, checked and published

**Written 30 Sep 2026 (Phase B, item B8).** This is for whoever writes or edits a blog post: a Claude session, a team member or the founder. The rules come from `SEO-PRACTICES.md` §3–4 and `SEO-BLOG-PLAN.md`; if this file and those two ever disagree, **they win**, and this file gets fixed. Query ownership comes from `SEO-KEYWORDS.md`.

The short version:

1. The slug must be in the SEO-BLOG-PLAN registry.
2. Fill in the brief.
3. Get the inputs.
4. Draft.
5. Run the validator and the lint.
6. Get a preview approved.
7. Give it its publish date and merge it, any day before: it goes live by itself at 09:00 IST on that date (§9).
8. Share it.

---

## 1. Before writing: is this post allowed?

- **The slug is in `SEO-BLOG-PLAN.md`** (sections A–C and G). If it is not there, it is not planned. Add it to the plan first, with a reason, in its own change.
- **It targets one informational or comparison intent.** A post **never** targets `[service] agency/company [place]` (for example "branding agency kerala" or "seo company calicut"). Those queries belong to money pages. Before starting, search `SEO-KEYWORDS.md` for the target query. If a money page owns it, the post takes a different angle (cost, how-to-choose, comparison, process) and links to that page.
- **Singular vs plural:** "best seo company in kerala" belongs to the money page; "best seo companies in kerala" (a list) belongs to a buying guide (KEYWORDS §0.1). Buying guides are a **pilot of two** (B4, B5). Nobody writes a third before the pilot's 90-day data.
- **It has a first-party element that needs no client consent** (§4). If there is none, it is not a post yet.

---

## 2. The brief (copy this block into the PR description or a note next to the draft)

```md
### Brief: <slug>
- Registry row: SEO-BLOG-PLAN <A#/B#/C>          Status: planned → briefed → drafted → approved → live
- Title (≤ 60 chars, from the registry's title column): "<title>"   (<n> chars)
- Target query (from the registry): "<query>"   Intent: informational | comparison | cost | how-to-choose | list guide
- Money-page check: SEO-KEYWORDS searched for the query → owner: <none | URL>. The post does not target "[service] agency/company [place]": ✔
- Money page it links to (first link within 150 words): <URL>
- Other internal links (services ↔ projects ↔ industries ↔ posts): <URLs>
- First-party element (no client consent needed): <what it is + where the data comes from>
- Inputs needed from the founder: <price bands / screenshots / approved numbers / none>
  Default if they don't arrive (SEO-BLOG-PLAN §H): <e.g. market ranges with method; "reported">
- Author (who supplies the data and approves the post): althameem-ali | fidal-p
- Numbers and sources: <each number → our anonymised data, or a public source link + date read>
- Client names or metrics used: <none | client + written approval date (consent register)>
- FAQ questions (informational only, §7): <3–6 questions>
- Refresh class: year-in-title (by 15 Jan) | cost (6-monthly) | guide (quarterly) | evergreen   Next check: <date>
- Competitor mentions (buying guides only): method box ✔, disclosure ✔, alphabetical ✔, facts dated ✔, accuracy + legal check by <name>
- Distribution: founder LinkedIn post ✔, YouTube companion: <yes/no>
```

---

## 3. The title column and the page head

| Field | Rule | Enforced by |
|---|---|---|
| **Title** (`title:`) | **≤ 60 characters.** Copy it from the registry's title column (SEO-BLOG-PLAN B-wave rows have one; add one for older rows before drafting). Keyword near the front. No "best", "#1" or "top" in our own titles (PRACTICES §2.5). A year in the title commits us to the January refresh. Qualifiers go in the description or the first H2 | lint (≤ 60) |
| **How it renders** | The page adds " \| Marketlube" only while the whole string stays ≤ 60, i.e. when the title is ≤ 47 characters. Longer titles render on their own. Never shorten a good title just to fit the suffix | `src/app/blog/[slug]/page.tsx` |
| **H1** | The title *is* the H1: the template prints it. **Never write a `#` heading in the body.** Start at `##` | validator |
| **Description** (`description:`) | **140–160 characters**: the query, one concrete proof point or number, and a soft next step. No clickbait, and no promise the post does not keep | lint (140–160). The validator's own range is looser (110–170); the lint is the one that counts |
| **H2s** | Phrased as the buyer's questions ("How much does a Shopify store cost in Kerala?"), in order, no skipped levels. H3s only inside an H2 | review |
| **Opening** | A `> **Quick answer:**` block of 2–3 sentences, then a disclosure line whenever we sell the thing discussed ("We build custom CRMs, and we still point some teams to Zoho"). The facts an AI engine would quote go in the first 100 words (PRACTICES §8) | review |
| **First money-page link** | Within the first **150 words**, to the money page named in the brief. Across the post, **≤ 30% exact-match** anchors; use descriptive anchors instead | review |
| **Length** | 1,500–2,500 words (PRACTICES §3). The validator's floor is 1,200 | validator (floor) |
| **Format** | Plain Markdown, no HTML or JSX. Tables are fine. Internal links must point at routes in `scripts/routes.json`, otherwise the validator fails | validator |

### Frontmatter template (example values)

```yaml
---
title: "Zoho CRM vs Custom CRM: Which Should SMBs Pick?"
description: "An honest three-year cost and adoption comparison of Zoho CRM and a custom-built CRM for Indian and Gulf SMBs, including where Zoho is the smarter choice."
date: "2026-10-14"            # the day it goes public on marketlube.in, at 09:00 IST (§6, §9)
# publishAt: "2026-10-14T18:30:00+05:30"   # optional: another time that same day (§9)
# updated: "2027-01-15"       # only with a changelog line (§6)
category: "crm-and-automation" # performance-marketing | social-and-video | seo-and-ai-search | branding-and-design | websites-and-ecommerce | crm-and-automation | playbooks
tags: ["crm", "zoho", "custom-crm"]
keyword: "zoho crm vs custom crm"   # the registry's target query, verbatim
author: "althameem-ali"             # or "fidal-p" (§4)
cover: { from: "#280cf2", to: "#8fa8ff", motif: "bars" }  # motif: rings | grid | bars | orbit | wave | prism
services: ["crm-development"]       # slugs from src/content/services.ts
industries: ["education"]           # slugs from src/content/industries.ts
---
```

---

## 4. Authors, byline and provenance

- **Author keys:** `althameem-ali` (Althameem Ali, known as Thameem) and `fidal-p` (Fidal P). Both are "Co-founder, Marketlube". The registry is `authors` in `src/content/site.ts`; the post validator and the blog loader accept only `AUTHOR_KEYS`. An unknown key fails the build. There is **no team or house byline**, ever (PRACTICES §5.4: no invented author persona).
- **The byline belongs to the person who supplied the data and approved the post.** It does not go to whoever typed it or to whoever is "better known". If Fidal ran the campaign the numbers come from, Fidal is the author. If the author did not approve the final text, it does not publish.
- **Adding a person:** they must be real and agree to it. Add them to `authors` (name, jobTitle, url, `id`) and to `AUTHOR_KEYS`, and give them an author box. Both co-founders have person pages: `/people/althameem-ali` (AI consultant and SEO expert) and `/people/fidal-p` (digital marketing consultant). Photos (`image`) and LinkedIn (`sameAs`) are added only when the person has supplied or confirmed them.
- **Fidal P's byline (the founder, 7 Oct 2026, about 18:40 IST: 'Add his name, you do the guessing, and execution'):** the founder approves Fidal's byline on his 3 live posts, the 5 packaging posts of wave 3 and the consultant posts CP6 and CP7. For these posts the founder's approval stands for the author's (§4, §9); Fidal gets each preview link before its day and can still ask for a change, applied within 48 hours. No years, campaigns or clients are named as Fidal's own unless a public first-party page says so (his LinkedIn, xale.in's author page, our pages). Write 'Fidal P, Marketlube' wherever the bare name could be ambiguous.
- **Consultation links:** a post's closing paragraph (never its FAQ) may link the consultation that fits its topic, with a fragment that ticks the form: `/people/fidal-p#topic-<slug>` (marketing, ads-audit, social, branding), `/people/althameem-ali#topic-<slug>` (systems, leads, crm-erp, ai, projects, tech, seo, scaling) or `/business-consultation#topic-<slug>` (sales, ecommerce, or any of the others). Fragments only, never `?topic=`; the validator checks the slug. Never write 'free consultation': the hour is paid, and free for Marketlube clients.
- **Provenance line:** every post prints "Drafted with AI tools; researched, edited and approved by <author>." under the byline, linked to **`/editorial-policy`**. The template adds it from the author key (`provenanceLine` in `src/components/blog/meta.ts`), so **do not type it in the body**. It has to be true: the named author really did research, edit and approve.

---

## 5. Numbers, names and sources

- **Every number is either our own anonymised data or a cited public source.** A public source gets a link and the date it was read. Our own data says what it covers (for example: "across N of our Meta lead campaigns, Jan–Aug 2026", with the real N).
- **Ranges are labelled as ranges** (for example: "₹X–₹Y, typical for a 10-page site in Kerala in 2026"), never shown as a single precise-looking figure. Cost posts state their method.
- **Client names and client metrics** appear only with **written approval recorded in the consent register** (PRACTICES §4). Until that register exists as a file, store the approval (an email or WhatsApp screenshot) with the brief and mention it in the PR. Without approval, use sector and city only ("a Calicut furniture brand").
- **Ranking claims** name the query, the engine and the date checked. Otherwise they are labelled "reported" (the founder's ranking screenshots are still pending).
- **Never** use invented quotes, testimonials, "studies show" without a study, stock photos captioned as client work, or self-ratings. Marketlube is a **growth partner**, never a "studio" (PRACTICES §1.11).
- **Competitors** (buying guides only): public, sourced, dated facts. No verdicts, a method box, disclosure in the first paragraph, alphabetical order, a quarterly re-check, and an accuracy and legal check before publishing (PRACTICES §2.5, SEO-BLOG-PLAN §F).
- **The Healthy Sugar Company:** its figures appear only in the consent register's wording (CONSENT-REGISTER §1), as two things in the same 30 days, never divided, and every page that prints one carries the partner disclosure (the lint enforces it). About HSC's store, only two facts: our first store, on Shopify, and our inputs on the WooCommerce store it runs today.
- **ReelsBuddy's output:** '3,000+ videos so far (our count, October 2026)'.

---

## 6. Dates, updates and refreshes

- **`date` = the first day the post is publicly visible on marketlube.in.** Not the day it was drafted, not a backdate. Posts are scheduled (§9): a post with `date: "2026-10-14"` can be merged days earlier and stays hidden until 09:00 IST on 14 October, so its date is always the day it really went public. Real dates only (PRACTICES §3). The 24 launch posts are the one exception: they carry 29 Sep 2026, the day the public review link first showed them.
- **`updated` changes only with a described change.** When you set it, add a changelog line at the end of the post under a `## Changelog` heading, dated and specific:

  ```md
  ## Changelog
  - 2027-01-15: Re-checked every price range against three new public rate cards; updated the 2026 figures and the year in the title.
  ```

  Fixing typos, links or formatting does **not** change `updated`. The sitemap `lastmod` and the article's `dateModified` read this field, so an empty edit becomes a false claim of freshness.
- **Refresh rules** (SEO-BLOG-PLAN):

| Post type | Refresh | If missed |
|---|---|---|
| Year in the title | Re-verified by **15 January** | The year comes out of the title |
| Cost posts | Every **6 months** | Mark the ranges with their "checked on" date |
| Guides (including buying guides) | **Quarterly**, with a "checked on" date | A buying guide not in the top 10 for its list query within 6 months is merged into the matching how-to-choose post |
| Seasonal (Ramadan, Diwali, Onam, admissions) | 8–10 weeks before the season (SEO-BLOG-PLAN §E) | — |
| Everything | "Top 10" = the top 10 posts by Search Console clicks over the trailing 90 days get looked at first. A post with near-zero impressions after 9–12 months is merged, redirected or refreshed | — |

  A redirect after a merge goes in `next.config.ts`. A live URL is never renamed without one (PRACTICES §2.2).

---

## 7. FAQs and FAQ markup

- FAQs are **real buyer questions**, visible in the page (never hidden), and they stay in the DOM.
- **`FAQPage` markup only for informational answers**: ranges, timelines, regulations, neutral comparisons. Never for pitch ("Why choose Marketlube?", "Do you offer…?").
- **In a blog post:** every question under an H2 containing "FAQ" or "Frequently asked" is marked up once there are at least two (`faqJsonLd(…, { all: true })`). So **the FAQ section of a post holds informational questions only.** A "Can Marketlube help with this?" line belongs in the closing paragraph, not in the FAQ section. Questions are `###` headings or bold-only lines ending in `?`, each followed by its answer.
- **In content files** (services, industries, locations): the `FAQ` type has `informational?: true`. Set it **only** on answers that give a range, a timeline, a regulation or a neutral comparison. Leave it off pitch answers: they still show on the page but get no markup. Markup appears only when at least two tagged items remain.
- Google shows FAQ rich results for very few sites, so the reason for the markup is clean, quotable answers for search and AI engines. That reason disappears the moment an answer turns into a pitch.

---

## 8. Checks before asking for approval

**The post validator** runs anywhere, in seconds:

```bash
node scripts/validate-posts.mjs <slug>   # frontmatter, author key, ≥ 1,200 words, no H1, no HTML, internal links resolve
```

**The SEO lint** (`scripts/seo-lint.mjs`) reads what a production build produced (the prerendered HTML, sitemaps and `llms.txt`), so it runs **after a build**. `npm run build` runs, in order: the post validator, `next build`, then the lint. **Any failure fails the deploy** (PRACTICES §13); never bypass it. For a post, the checks that matter are:
- title ≤ 60 including the suffix;
- description 140–160;
- exactly one H1;
- no "best" in the title or H1;
- no "studio" for Marketlube;
- no `@gmail`;
- every JSON-LD block parses;
- the slug has a row in `SEO-BLOG-PLAN.md`;
- the sitemap and the robots meta agree.

On the 8 GB Mac, never build in the repo root. Build a snapshot in the background, as described in `SEO-BUILD-STATUS.md` §6, then run `npm run seo-lint -- --dir <snapshot>/.next` again after any fix. On Vercel, the deploy's own build runs it.

Then read the post on the dev server at `http://localhost:3111/blog/<slug>` (a post dated ahead stays hidden there until its day: see "Preview scheduled posts" in §9) and check:
- [ ] One H1 (the title); H2s are buyer questions
- [ ] Quick answer and disclosure at the top; first money-page link within 150 words
- [ ] Byline shows the right author; the provenance line links to `/editorial-policy`
- [ ] Every number has a source or is labelled as our own data or a range
- [ ] No client name or metric without recorded approval
- [ ] The first-party element is there and is actually ours
- [ ] Nothing reads as a "[service] agency [place]" pitch; nothing calls Marketlube a studio
- [ ] Readable at 390 px (tables scroll inside themselves, not the page)

---

## 9. Approval and publishing: the D10 flow

**D10:** Claude session → pull request → founder preview approval (48-hour SLA) → merge. Cadence: **the pace rule** (IT plan §2b.4; D61, revised 9 Oct 2026, push 25), which replaces "2 posts a month, firm" from the week of 19 Oct 2026 because indexing, not drafting, is now the limit (34 of our 118 known URLs indexed on 4 Oct 2026): one weekly budget for every stream (IT, consultant, education, other posts, category pages): below 70% of known URLs indexed, new indexable URLs next week ≤ max(2, half of the URLs Google newly indexed this week); at 70% or more, ≤ max(4, the number newly indexed), read every Monday from Search Console's Pages report. IT goes first (D68); a post that doesn't fit moves a week. New money pages (service, city, market) wait for 80% indexed, the scorecard's line, except push 25's ERP page, app page and `/pricing` (D67, to the 1 Dec review). A freeze (no new URLs for two weeks, posts included) only on a falling trend: the indexed count down two weeks running, or "Crawled, currently not indexed" doubling in a month. Set each `date` inside that week's budget (`scripts/reslot-posts.mjs`). Keep a **buffer of four fact-checked, unpublished posts** so a usage limit never breaks the rhythm.

1. **Branch** per post: `post/<slug>`. One post per pull request.
2. **Preview:** a preview deployment of the branch. Previews run in review mode, so they never index and carry the noindex header.
   - Now (the repository has no remote yet): `scripts/agent-tools/deploy-review.sh` **without `--prod`** prints a preview URL.
   - Later (repository on GitHub, connected to Vercel): every pull request gets its preview URL automatically. On Vercel Hobby the repository must be under a personal GitHub account, not an organisation (CUTOVER-RUNBOOK §8.2).
   - Vercel may ask viewers of a preview to log in (Deployment Protection). The founder is logged in; anyone else needs a share link from the Vercel dashboard.
3. **Ask for approval:** send the author the preview link and the brief. **The author approves in writing** (a WhatsApp or email reply "approved <slug>"). Paste that into the pull request. The SLA is 48 hours. With no reply, the post waits in the buffer: it is **never** published unapproved.
4. **Schedule:** set `date` to the day it should go public, merge, and deploy production whenever convenient (the same deploy can carry many posts, each with its own day). The post goes live by itself at 09:00 IST on its date: see "Scheduled publishing" below. It appears in `sitemap-blog.xml` and `llms.txt` by itself on that day.
5. **After publishing:** IndexNow (Bing) is pinged automatically on the day. Request indexing for the URL in Search Console. The founder posts it on LinkedIn the same week, plus a YouTube companion where it fits (PRACTICES §4: distribution is part of publishing).

### Scheduled publishing

The founder's rule (4 Oct 2026): prepare posts ahead, publish them one by one, daily. A batch of posts is merged and deployed once; each goes live on its own day with **no deploy on the day**.

- **The rule** (`src/lib/publish.ts`, applied by the blog loader `src/lib/blog.ts`): a post is published once the time is past **its `date` at 09:00 IST**. For another time that same day, add `publishAt` with an offset, for example `publishAt: "2026-10-14T18:30:00+05:30"`. It must fall on the post's `date` in India time: `publishAt` sets the hour, `date` sets the day.
- **Before its time a post exists nowhere:** its URL answers 404 (not indexable), and it is left out of `/blog` and its pages, the topic pages, related posts, the hand-picked reading lists, the person pages, the sitemaps, `llms.txt` and every page's markup. A published post that links to it shows the link text as plain text until its day, then as a link; so does page copy (a `link` on a market page's notes or an industry page's challenges, rendered by `LinkedText`, and `CopyLink` in a page's JSX), and so does any link to a planned post that has no file yet. Case-study and brand-study link rows to such a post are left out until its day. A page-copy link to a `/blog/` slug that is neither a post nor a planned one (in `scripts/routes.json`) fails the build, so a typo can't silently drop the link.
- **Reading lists** (`src/content/reading.ts`): each page has its `picks` (the end state, three or four posts) and `fallbacks` (the older posts it listed before). The page shows its public picks in order, then public fallbacks, never more posts than it has picks: a scheduled pick takes its place on its day and the last fallback steps out. A slug that is not a post fails the build.
- **On the day:** the blog pages and every page that lists posts revalidate hourly (ISR), so the post is on the lists within about an hour of 09:00 IST even with nothing else running. A daily Vercel cron (`vercel.json`, `/api/publish-tick`, `0 4 * * *` = 04:00 UTC; on the Hobby plan it fires between 09:30 and 10:29 IST) refreshes those pages at once, plus the pages whose copy can link a post (the market pages, the industry pages and `/ai-videos`, `COPY_PATHS` in the route: add a page there when you give it a `CopyLink` to a post), and submits the new URL to IndexNow. It handles every post that went public in the previous 26 hours, so a missed run is caught the next morning. Set `CRON_SECRET` in the Vercel project (Production) so only Vercel's cron can run it; without it, the route still works and is safe, but anyone can trigger it.
- **Check the schedule:** `node scripts/validate-posts.mjs` validates every post, published or scheduled, marks each scheduled one with its go-live time, prints the upcoming schedule and notes any day with two posts and any link to a post that goes live later. The build's SEO lint fails if a scheduled post's URL shows up in any built page, sitemap or `llms.txt`.
- **Re-slot the whole schedule** (approval comes on a later day, a post is held back, a new post joins): `node scripts/reslot-posts.mjs <first day> --dry-run` prints the schedule from that day (YYYY-MM-DD, India time), one post a day; the same command without `--dry-run` writes it. **Which posts move:** every post that is not public on the live site, whatever its date. A post is public only if it is on the deployed branch (`github/main`, where every deploy is pushed; `--deployed <ref>` names another, and `git fetch github main` first if a deploy went out from another machine) and its time there has passed; those never move. A post that isn't deployed isn't public, even on or after its date, so until a release deploys all its posts move, and a re-slot belongs **before** the deploy: a deploy publishes at once every post dated up to that day. A post dated `2099-01-01` or later is held and never moves (below). **Order:** E1 (`education-marketing-case-studies`) first, then the others by their current date, then any E-wave post after E1 (rows E2 onwards in `SEO-BLOG-PLAN.md`) after the last of them, so a late E post always lands at the end of the posts planned before it; posts whose registry rows sit below the E-wave's rows (waves planned after it, such as release 16's V1 and N3) follow the E-wave, by date. `--first <slug>` puts another post first; `--first none` drops the E1-first rule and moves E1 to the E-wave at the end, where it still goes live by itself, so it is not a hold (the script refuses it when E1 would still go live on or before the first day). **What it writes:** each post's `date` line (any comment on it stays, and a "Day N" in the comment gets the new number; a `publishAt` keeps its time of day in India), the matching rows in `docs/SEO-BLOG-PLAN.md` ("held" on a held post's row; E rows with no post yet get provisional days after the last post) and the wave 2 plan's §8.2 only if that table ever gets a Date column. A first day before today is refused. **By hand afterwards** (it prints the list): dates written in prose, that is the "Goes live" column of `CONSENT-REGISTER.md` §7 and §8, the dates in FOUNDER-CHECKLIST "Release 15: approve to publish", the status note in `SEO-BLOG-PLAN.md` §C, the release note at the end of this bullet and the wave 2 plan's §8.2 release note. Then run the validator and commit. Release 15 was slotted from 5 Oct 2026: E1 on 5 Oct, E5 on 6 Oct, B13 on 7 Oct, then one a day to C27 on 7 Nov and E2 to E4 on 8 to 10 Nov. Release 16 adds V1 `saas-explainer-video-examples` on 11 Nov and N3 `ai-automation-cost-india` on 12 Nov, after E4.
- **Pause or move a post:** change its `date` (and `publishAt`, if it has one) to a later day and deploy. To hold it indefinitely, set `date: "2099-01-01"` (`reslot-posts` leaves a post dated then or later alone and marks its registry row "held") or take the file out of the branch. To bring it back, give it a real date and re-slot. Only move posts that are **not yet public**: a published post's date is its real first day (§6).
- **Preview scheduled posts:** set `BLOG_NOW`, the server's "now" for publishing, to an instant with an offset. Everything due by then shows; `2099-01-01T00:00:00+05:30` shows every post except held ones (a post dated `2099-01-01` goes public at 09:00 that day).
  - Local production build: `BLOG_NOW=2026-10-20T10:00:00+05:30 npm run build`, then `BLOG_NOW=2026-10-20T10:00:00+05:30 npx next start`. The tick can be tried there too: add `INDEXNOW_DRY_RUN=1` and open `/api/publish-tick` (with `BLOG_NOW` set it never submits anything).
  - Dev server: `BLOG_NOW=2099-01-01T00:00:00+05:30` in `.env.development.local` (git-ignored; `next dev` only).
  - Vercel preview for an approval: set `BLOG_NOW` under Settings → Environment Variables for **Preview** only, then redeploy the preview.
  - **Never set `BLOG_NOW` for Production.** The live site ignores it anyway (Vercel production without `NOINDEX=1`), so a stray value can't publish posts early.

---

## 10. Languages

English by default. Malayalam phrasing where buyers search that way. Arabic only with a named native reviewer (still to be named, see PENDING-FROM-FOUNDER). No machine-translated pages.
