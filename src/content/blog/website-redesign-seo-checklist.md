---
title: "Website Redesign Without Losing SEO: A Checklist"
description: "A website redesign SEO checklist from our own relaunch: list the old URLs, map 301 or 308 redirects, check canonicals, robots and sitemaps, then watch 30 days."
date: "2026-10-08"
updated: "2026-10-10" # RELEASE_DAY (push 24a): a redesign consultation with Althameem Ali in the closing paragraph
category: "websites-and-ecommerce"
tags: ["seo", "website-redesign", "site-migration", "redirects", "search-console"]
keyword: "website redesign seo checklist"
author: "althameem-ali"
cover: { from: "#0e24a3", to: "#4cc9ff", motif: "orbit" }
services: ["web-development", "seo"]
industries: []
---

> **Quick answer:** A redesign keeps its search traffic when every old URL that earns visits or links either stays the same or sends a permanent redirect (301 or 308) to its closest new page, and the new site's canonical tags, robots.txt and sitemap all point at the live address. Record the old site before you start, test those four things on launch day, then watch Search Console for 30 days. Google's own guide says to expect some temporary movement in rankings during a move.

We redesign websites as part of our [web design and development work](/services/web-development), and on 2 October 2026 we relaunched our own site, marketlube.in, moving it from a single-page app to a server-rendered build. This checklist follows the runbook we worked from, with the launch-day checks and their results. It is about keeping what a site has already earned in search; our month-by-month results will go in a separate log once there are months to report.

When a redesign loses search traffic, look first at three causes rather than the design: addresses that changed without redirects, a staging setting that reached the live site, or a new site telling search engines that its real home is somewhere else. All three are cheap to prevent and slow to fix.

## Does a website redesign hurt SEO?

It can, and it doesn't have to. Google's guide to [site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) (last updated 20 August 2026, read 7 October 2026) is frank about the normal cost: "Expect temporary fluctuation in site ranking during the move", and for medium-sized sites, "it can take a few weeks or more for Google to gradually start showing the new URLs instead of the old ones."

Losses that last come from a short list of mistakes, ranked further down. If the URLs, the content and the technical signals stay the same, a new design is mostly a change of clothes; the risk grows with each of the three you change at once.

## What should you record before you start?

Take a snapshot of what the old site has earned before anyone touches the design. You need it twice: to build the redirect map, and to know whether the relaunch worked.

| Record | Where it comes from | Why it matters |
|---|---|---|
| Every URL search engines know | The old sitemaps, the CMS, server logs or analytics (the sources Google's guide names), plus Search Console's Pages report | The redirect map starts from this list |
| Clicks and impressions by page and query | Search Console's Performance report, exported for the longest range it offers | Shows which pages carry the traffic |
| Landing pages that bring enquiries | Analytics key events, the CRM | The pages that pay deserve the most care |
| Pages other sites link to | Search Console's Links report, a backlink tool | Each needs a working redirect |
| Titles, descriptions, headings, structured data | A crawl of the old site | So a new page doesn't change what it is about by accident |
| Speed and page weight | PageSpeed Insights or Lighthouse | The "before" for your "after" |

We saved our own snapshot on 30 September 2026, two days before launch: the old site's speed, page weight, rendered text and search results.

## How do you map old URLs to new ones?

Build one table with a row for every old URL: the old address, the new address and how it gets there. Then apply five rules.

1. **Keep URLs that work.** The cheapest redirect is the one you never need.
2. **One to one wherever you can.** Each old page redirects to the new page that answers the same question. The closest equivalent beats a section page, and a section page beats the home page.
3. **Never send everything to the home page.** Google's guide: "Don't redirect many old URLs to one irrelevant single URL destination, such as the home page of the new site. This can confuse users and might be treated as a soft 404 error."
4. **Let content that is really gone return 404 or 410.** Google again: "make sure those URLs correctly return an HTTP 404 or 410 error response code on the new site."
5. **Redirect straight to the final address.** Googlebot follows up to 10 hops, but Google advises "redirecting to the final destination directly."

Our map for marketlube.in was short, for an unusual reason: the old site was a single-page app with one real route. Every path, including `/robots.txt` and `/about`, answered 200 with the same empty shell, so beyond the home page on `www` there were no individual pages to carry over, only old build files. This is the whole map, as our runbook records it, including a few redirects we added for addresses people might type and two URLs from the new site's own pre-launch drafts:

| Old address | New address | How |
|---|---|---|
| `https://www.marketlube.in/` and any path on it | `https://marketlube.in/` and the same path | Permanent 308 redirect, path kept |
| `http://` on either host | `https://marketlube.in/` and the same path | Permanent 308 redirect |
| `/#portfolio`, `/#service` and other `#` links | `/` | Nothing to do: browsers never send the part after `#` |
| Old build files such as `/assets/index-….js` | none | 404 on purpose: files, not pages |
| `/portfolio`, `/works`, `/projects`, `/results`: words people use for a portfolio | `/work` | Permanent redirect in the site's code |
| `/blogs` | `/blog` | Permanent redirect in the site's code |
| `/services/lead-management-software`, a draft URL retired before launch | `/services/crm-development` | Permanent redirect in the site's code |
| A Calicut agency page from the drafts, also retired before launch | `/` | Permanent redirect: the home page now answers that search |

The Calicut row is the one fair exception to rule 3: our home page is now the page that answers that search. A week after launch, our runbook has us export the old `www` property's indexed pages, so any URL Google still knows gets a row.

## 301 or 308: which redirect should you use?

Either, as long as it is permanent and happens on the server. Google's page on [redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects) (last updated 14 April 2026, read 7 October 2026) lists 301 and 308 as permanent redirects, for which "Googlebot follows the redirect, and the indexing pipeline uses the redirect as a signal that the redirect target should be canonical." Temporary redirects (302, 303 and 307) don't carry that signal, and JavaScript redirects are a last resort.

We used 308 because our framework sends it for permanent redirects, and we set the host's `www` redirect to match. Next.js's [redirects documentation](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) says `permanent: true` "will use the 308 status code", which, unlike 301, keeps the original request method. For a search engine the two mean the same thing. Keep them for a long time: Google's site-move guide says "generally at least 1 year."

## What must be right on launch day?

Run these checks on the live address, not the test copy, within minutes of the switch. Most need only a browser and `curl`.

| Check | Pass when |
|---|---|
| Indexing is on | Live pages carry no `noindex`, in a meta tag or an `X-Robots-Tag` header. Google's [noindex guide](https://developers.google.com/search/docs/crawling-indexing/block-indexing) notes it can sit in either |
| The test copy stays hidden | The staging or preview address still answers with `noindex` |
| robots.txt | Answers 200 as plain text, blocks only what you mean to block, and names the live sitemap. It "is not a mechanism for keeping a web page out of Google" ([Google's robots.txt guide](https://developers.google.com/search/docs/crawling-indexing/robots/intro)) |
| Canonical tags | Every page points at its own live, absolute URL, as Google's [canonical guide](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) asks |
| Sitemap | Lists only live, indexable URLs on the live host, each answering 200, as "fully-qualified, absolute URLs" ([Google's sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)) |
| Redirects | A sample of the map lands on the right page in as few hops as possible, each a 301 or 308 |
| One host, one protocol | `http` and the other host (`www` or the bare domain) redirect to the address you chose, path kept |
| Missing pages | A made-up URL answers 404, not 200 |
| Internal links | Menus, footers and body links point at final URLs, not at redirects |
| Analytics and forms | Analytics records visits on the live host, and one real test enquiry arrives |

One mistake in those rows deserves its own paragraph, because nothing on screen gives it away: a build where the production site URL was never set, so every canonical tag, sitemap entry and robots.txt line still names a development address such as `localhost`. The site looks perfect in a browser while search engines are told its home is somewhere they can't reach. A look at the page source catches it; one setting and a rebuild fix it.

## What did we check on launch day for marketlube.in?

The new site went live at 11:32 IST on 2 October 2026. We wrote the launch checks as a script, so they run the same way after every release; on launch day it reported 24 of 24 passing. What it confirms:

- `http` and `www` addresses reach `https://marketlube.in` through 308 redirects, in at most two hops, with the path kept.
- The home page answers 200 with no `X-Robots-Tag`, and its canonical points at itself.
- robots.txt answers 200 as plain text, blocks only `/api/` and `/admin`, and names the sitemap.
- The sitemap index lists every sitemap (7 on launch day), each answers 200, and every URL in them sits on `https://marketlube.in`: 113 URLs on launch day.
- Pages we hold back from search answer with `noindex` and stay out of the sitemaps.
- The preview copy still answers with `noindex`, old build files answer 404, and the IndexNow key file is live.

Then the search engines. We submitted all 113 URLs through [IndexNow](https://www.indexnow.org/documentation), and it was accepted with a 202 response: received, with the ownership key still being checked. IndexNow shares one submission with every participating engine; its list, read on 7 October 2026, names Bing, Yandex, Seznam, Naver, Yep, the Internet Archive and Amazon, and not Google. For Google, the sitemap went into Search Console, which read it successfully, and we requested indexing for 20 key URLs. Bing Webmaster Tools imported the site from Search Console and took the same sitemap and 20 URLs. GA4 and Microsoft Clarity went live at 11:36, loading only after a visitor accepts cookies (our [GA4 guide](/blog/track-ai-traffic-ga4) shows the channel set-up). Our own crawl of all 113 URLs that afternoon found every one answering 200, open to indexing and pointing its canonical at itself, with no internal link to a redirect or a 404.

Two things hadn't moved when we looked on launch day, as expected: Search Console had read the sitemap index but not yet the 7 sitemaps inside it, and the home page still showed "Page with redirect" from a crawl made before the switch. We re-ran the script on 7 October 2026: 24 pass, 0 fail, with 154 URLs in the sitemaps now that the blog has grown.

## What do you watch in the first 30 days?

| When | Look at | Act when |
|---|---|---|
| Day 1 | Search Console's Sitemaps report; URL Inspection on the home page and the top ten pages | A sitemap shows errors, or a key page can't be fetched |
| Week 1 | The Pages report: "Excluded by noindex", "Not found (404)", "Soft 404", "Google chose different canonical" and server errors | A page you want indexed appears there, or a 404 has an old-site equivalent that needs a redirect |
| Weekly | Performance by page against your baseline; Bing Webmaster Tools; analytics landing pages | A top page keeps falling for two weeks |
| Day 30 | Indexed pages against submitted; pages "Crawled, currently not indexed" | Thin pages need more substance, not more requests |

Old addresses showing "Page with redirect" are normal while Google recrawls them. And if only the host changes, skip Search Console's [Change of Address tool](https://support.google.com/webmasters/answer/9370220): it is for moving to a different domain, and Google lists "Moving between www and non-www in the same domain" among the moves it doesn't cover. We are keeping the old `www` property in Search Console for 90 days instead, to watch the old URLs drop out.

## Which mistakes cost the most?

In rough order of damage:

1. **Old URLs left to 404, or all sent to the home page.** The pages that earned links and rankings lose them.
2. **A staging `noindex` or a blocking robots.txt on the live site.** Search engines drop what they are told to drop, and Google notes that `noindex` only works if robots.txt lets the crawler see it.
3. **Canonicals, sitemaps or robots.txt naming the wrong host,** often a development address.
4. **Temporary redirects used for a permanent move,** or chains of several hops.
5. **Cutting content that ranked,** or rewriting a top page's title and headings so it is about something else.
6. **Removing redirects after a few months.** Old links can keep sending visitors for years.
7. **Moving text behind JavaScript.** Our old site was exactly this case, as our [guide to generative engine optimisation](/blog/generative-engine-optimization-guide) describes.

## The checklist

| Stage | Check |
|---|---|
| Before | Export every known URL, the performance data, linked pages and top landing pages |
| Before | Crawl the old site for titles, descriptions, headings and structured data; save speed and page weight |
| Before | Build the redirect map: keep what works, one to one, 404 or 410 for what is gone, no home page dumping |
| Before | Set the production site URL in the build; check canonicals and the sitemap on a production build |
| Launch day | Remove `noindex` from the live site only; confirm the test copy still has it |
| Launch day | Test redirects, robots.txt, canonicals, the sitemap, the 404 page, `http` and the other host |
| Launch day | Submit the sitemap in Search Console and Bing; request indexing for key pages; ping IndexNow |
| Launch day | Check analytics on the live host and send one real test enquiry |
| First 30 days | Watch the Pages and Performance reports weekly; redirect any old URL that turns up |
| After | Keep redirects for at least a year, and the old host's Search Console property while old URLs drop out |

If the redesign changes the platform, our [guide to website development costs in Kerala](/blog/website-development-cost-kerala) covers what the build involves, and our post on [website maintenance costs in India](/blog/website-maintenance-cost-india) covers what keeping it healthy costs afterwards. If the new site takes ad traffic from day one, run its pages through our [landing page checklist](/blog/landing-page-checklist) too.

## Frequently asked questions

### Will changing my website affect my Google ranking?

It can for a few weeks, even when everything is done right: Google says to expect temporary fluctuation during a move. Lasting losses usually trace back to missing redirects, removed content or a `noindex` left on.

### Do I need 301 or 308 redirects?

Either works for a permanent move: Google lists both as permanent redirects that make the target the canonical page. Next.js sends 308 because it keeps the original request method. Avoid temporary redirects (302 and 307) and JavaScript redirects for pages that have moved for good.

### How long does Google take to settle after a redesign?

For a medium-sized site, Google's guide says a few weeks or more for new URLs to start replacing old ones. Check the Pages and Performance reports weekly for the first month, against the numbers you recorded before launch.

### Should I change URLs in a redesign?

Only when the old ones are genuinely poor, such as long query strings or addresses that no longer describe the page. Every changed URL needs a permanent redirect kept for at least a year, so the cheapest redesign keeps every address that already works.

### Do I need Search Console's Change of Address tool?

Only when you move to a different domain, such as example.com to example.org. Google says not to use it between www and non-www versions of the same domain, for http to https, or for path changes inside a site; redirects and canonical tags handle those.

## Relaunching soon?

The work that protects a site's search traffic happens mostly before launch day, in the URL list and the redirect map. If you're planning a redesign and want it mapped and checked the way we did ours, [tell us about your site](/contact), or see how a [website redesign fits into our web development work](/services/web-development) and our [SEO programme](/services/seo). Or book [a redesign consultation with Althameem Ali](/people/althameem-ali#topic-seo) before you migrate.

## Changelog

- 2026-10-10: The closing paragraph now offers a redesign consultation with Althameem Ali before you migrate.
