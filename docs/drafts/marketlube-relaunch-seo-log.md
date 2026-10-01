---
title: "What We Changed on Our Own Site, and What Happened"
description: "Our website relaunch SEO log: what we changed on marketlube.in, the before numbers, and what Search Console, rankings and leads showed each month after."
date: "2026-11-15" # DRAFT: set to the day it goes live (after the month 1 entry is filled in)
category: "seo-and-ai-search"
tags: ["seo", "website-relaunch", "case-study", "search-console", "core-web-vitals"]
keyword: "website relaunch seo"
author: "althameem-ali"
cover: { from: "#0a1873", to: "#4cc9ff", motif: "wave" }
services: ["seo", "web-development"]
---

> **Quick answer:** In 2026 we replaced our old website, a JavaScript app that sent search engines an empty page, with a server-rendered site built for Google and AI search. This log records what we changed, the numbers before the switch, and what happened each month after it, with dates. It is updated monthly, and bad months stay in.

Most "SEO case study" pages show only the good months and none of the method. This one is our own site, so we can show all of it: what the old site looked like to a search engine, every change we made, and the numbers each month, including the ones that don't move. If you're planning a relaunch yourself, it's the kind of [SEO work we do for clients](/services/seo), done on ourselves first.

Everything below is measured on marketlube.in or on the old version of it. Where a number comes from a tool with limits, the entry says which tool and what it can't see.

## What was wrong with the old site?

Our previous site was a single-page React app. It looked fine in a browser, but a search engine that read the first HTML got an almost empty page. We measured it on 30 September 2026, before the switch:

| What we checked | What we found |
|---|---|
| HTML sent to crawlers | 898 bytes: an empty container, with no text, no heading, no description, no canonical tag and no structured data |
| Page title | "Market Lube", not our name as we write it |
| robots.txt and sitemap.xml | both returned the same HTML page, so there were no crawl rules and no sitemap |
| Text after JavaScript ran | about 294 words, some of it leftover template text |
| Page weight on a phone | about 48 MB over 97 requests, almost all of it full-size photos |
| Lighthouse on a phone | performance 61, SEO 83 (median of three lab runs) |
| Links to our work | every "case study" link went to Instagram |

*Measured with `curl`, a headless browser and Lighthouse 13.5, 30 Sep 2026.*

Search showed the result. In two checks on 29 and 30 September 2026, with different tools, marketlube.in ranked eighth at best for our own brand name, under the title "Market Lube", below our Facebook page, a founder's LinkedIn profile, job listings and a parked marketlube.com. For every service search we care about, such as web design, branding and video production in Calicut and Kerala, we were nowhere.

## What did we change?

We rebuilt the site from scratch in Next.js and changed how it presents the business to search engines and AI assistants:

1. **Every page arrives as finished HTML.** The text, headings, title and description are in the first response, so a crawler that doesn't run JavaScript still reads the page.
2. **One name, one address, everywhere.** "Marketlube", one address at HiLITE Business Park in Kozhikode, and one email, the same on every page and in the structured data.
3. **One page for each intent.** Each service, industry and market page targets one search intent, with the place named in its title and its main heading, and no two pages chase the same query.
4. **Proof before pages.** A page for an industry or a city goes into search only when real work backs it: two real projects or one published case study for an industry, three local projects for a city. Pages below that are kept out of the index.
5. **Real authors.** Every article names the person who wrote and approved it, links to their profile and says how AI tools were used.
6. **Case studies with the work on them.** Real screens, films and results, each labelled as checked by us, reported by the team, or read from a public page on a date.
7. **Clean technical signals.** A sitemap per section, a robots file, redirects from the old addresses, `www` sent to one canonical address, structured data for the business and its founders, and a plain-text summary for AI crawlers.
8. **Measured speed.** A JavaScript budget for each type of page, and images resized when the site is built.

## How are we measuring it?

Each month we record the same things, from the same sources:

| Measure | Source |
|---|---|
| Pages indexed out of pages submitted | Google Search Console, Bing Webmaster Tools |
| Clicks and impressions, brand and non-brand | Search Console |
| Positions for our tracked queries, from Kozhikode | a geo-located rank tracker |
| Enquiries from search, AI assistants and maps | our lead register, which records each lead's source |
| Core Web Vitals from real visitors | Search Console |
| What AI assistants say about us | ten fixed questions asked every month in ChatGPT, Gemini, Perplexity, Copilot and Google's AI Mode |
| Reviews on our Business Profile | Google Business Profile |

We'll add a screenshot of Search Console's performance report to each monthly entry. A month where nothing improves gets an entry too. Each entry is written and signed off by [Althameem Ali](/people/althameem-ali), our co-founder.

## Month 0: before the switch (30 September 2026)

- **Indexing:** the old site had one real page. Every address answered with the same empty shell, so there was nothing but the home page on `www.marketlube.in` to index.
- **Brand search:** eighth at best for "marketlube" under the wrong title, in two tool checks; profiles and job boards ahead of us.
- **Service searches:** absent from the results we checked for every target query.
- **Speed (lab):** performance 61 on a phone and 86 on a desktop; 48 MB per visit to the home page.
- **The new site before launch:** 113 URLs in its sitemaps, about 3,000 words on the home page in the first HTML, and a median Lighthouse performance score of 90.5 on phones across 14 page types in our lab test on 29 September 2026.
- **Search Console for the old site:** TO FILL before the switch: indexed pages, and clicks and impressions for the last 16 months (the export needs the domain property's access).
- **AI assistants:** TO FILL before the switch: answers to the ten questions, recorded by hand.

## Month 1

TO FILL at 30 days after the switch: the switch date, indexed pages out of submitted, brand position, first non-brand impressions, Core Web Vitals status, enquiries from search, what changed on the site this month, and what we'd do differently.

## Frequently asked questions

### Does relaunching a website hurt SEO?

It can. Rankings drop when old URLs disappear without redirects, when the new site hides its text behind JavaScript, or when titles and headings change what a page is about. Our old site had almost nothing in search to lose, which made our switch low-risk. A site with years of rankings needs a full redirect map and a before-and-after comparison in Search Console.

### How long does it take for a new site to show up in Google?

The brand name usually comes first, once Google recrawls the home page. Pages for competitive searches take months, and depend on links and reviews as much as on the site. This log records how long each step took for us.

### What should you measure after a relaunch?

Indexed pages, impressions and clicks from Search Console, positions for a fixed list of queries from your own city, enquiries by source, and Core Web Vitals from real visitors. Rankings on their own mislead; enquiries are what pay.

## Follow the log

We'll add an entry every month. If you're planning a relaunch and want the same measurement set up from day one, [tell us about your site](/contact), or read how we approach [website design and development](/services/web-development).
