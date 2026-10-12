---
title: "Meta Ads Audit Checklist for Indian Advertisers"
description: "A Meta ads audit checklist in 30 checks: account ownership, tracking, structure, creatives, landing pages, lead follow-up and budget, with what to fix first."
date: "2026-10-11" # published with the whole queue on 11 Oct 2026 at 09:00 IST (founder, 11 Oct: "need not schedule anything for future, just publish all")
# 12 Oct 2026 (Xale platform release): the lead follow-up check links Xale's Meta lead ads page (a link sentence: no date change, CONTENT-AUTHORING §6)
category: "performance-marketing"
tags: ["meta-ads", "audit", "tracking", "conversions-api", "lead-ads", "india"]
keyword: "meta ads audit checklist"
author: "fidal-p"
cover: { from: "#1f48ff", to: "#8fa8ff", motif: "grid" }
services: ["performance-marketing"]
---

> **Quick answer:** A Meta ads audit checks, in order: who owns the ad account, pixel and Page; whether tracking counts real results; whether the structure lets Meta learn; audiences and placements; tired creatives; the page or chat after the click; lead follow-up; and whether the budget can pay for learning. Fix ownership and tracking first, because every later number depends on them.

We run [Meta ads for businesses in Kerala and the Gulf](/services/performance-marketing) and review ad accounts in paid consultations, so we have a stake in this topic. Every Meta rule below links to Meta's own help page or documentation, read on 8 October 2026.

Every engagement on our performance marketing page opens with an audit: "We tear down your ad accounts, tracking and last 90 days of spend, then hand you a written verdict." This is our checklist for it, written so you can run it yourself. All 30 checks sit in one table near the end: copy it into a sheet as your audit template.

## Who owns the account, the pixel and the page?

Start here, because a mistake here can't be undone. Meta's page on [adding an ad account to a business portfolio](https://www.facebook.com/business/help/915885887059947) says an account created in a portfolio "will permanently be a part of that portfolio" and "can't be deleted or transferred". So an ad account your agency created in its own portfolio stays there. The right set-up keeps the account in the client's portfolio, with the agency given access.

Check that the ad account, the pixel or dataset, the Facebook Page and the Instagram account all sit in the portfolio of the business that pays. That's our own rule too: ad spend is billed to the client directly, and the ad accounts, pixels and data stay in the client's own business manager.

Then check who can get in. Meta's [security recommendations](https://www.facebook.com/business/help/608572510632070) make a ready audit: remove people who haven't logged in within 90 days or have no passkey or two-factor authentication, limit full control to those who need it, and keep two active people with full control (recommended, not required). Finally, check account quality in [Business Support Home](https://www.facebook.com/business/help/254088759757736), which shows any advertising restrictions.

## Is your tracking telling the truth?

Open Events Manager and check four things.

1. **Events arrive.** Meta's [guide to verifying a set-up](https://developers.facebook.com/documentation/ads-commerce/conversions-api/verifying-setup) says events should show within 20 minutes, and the Event Freshness tab shows how late they arrive.
2. **Nothing is counted twice.** When the pixel and the Conversions API both send an event, Meta [matches them by event ID and event name](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); without that, one enquiry can count as two.
3. **Events match people.** [Event match quality](https://www.facebook.com/business/help/765081237991954) scores server events out of 10, and Meta's developer guide typically recommends 6.0 or higher. Email and the click ID carry the most weight.
4. **Your domain is verified.** [Domain verification](https://www.facebook.com/business/help/286768115176155) is free and controls which Pages can edit your link previews and ads.

Then check what Events Manager can't: whether Meta's count matches your CRM, and whether the CRM's stages go back to Meta, as our guide to [offline conversion tracking](/blog/offline-conversion-tracking) shows. Check what each campaign optimises for, too: Meta finds people likely to do what you choose, so a lead business optimising for link clicks gets clickers.

## Is the structure fighting Meta's delivery?

An ad set needs about 50 results in the week after its last significant edit to leave the [learning phase](https://www.facebook.com/business/help/112167992830700). Sort your ad sets by delivery status: each one marked "Learning limited" is, in Meta's words, [unlikely to receive about 50 optimization events](https://www.facebook.com/business/help/269269737396981) that week.

The usual cause is too many ad sets. When two of yours compete for the same person, Meta enters only the stronger one, and this [auction overlap](https://www.facebook.com/business/help/537699989762051) can stop an ad set spending its budget or leaving learning, even across separate ad accounts. Meta's fix is to [combine similar ad sets](https://www.facebook.com/business/help/2419480091640105) and use breakdowns, not extra ad sets, to see results by age, gender or region.

Then read the change history. Changes to targeting, creative or the optimisation event, a new ad, a new bid strategy and a pause of 7 days or more are [significant edits](https://www.facebook.com/business/help/316478108955072) that restart learning, so an ad set edited every few days keeps restarting the week it needs.

## Are your audiences and placements doing what you think?

- **Location, language and hours.** Keep only the limits your business really has: a Kozhikode clinic gains nothing from Kollam enquiries, and a Gulf NRI campaign needs replies in Gulf hours, as our [guide to targeting Gulf NRIs](/blog/how-to-target-nris-facebook-ads) explains. Every other limit shrinks the audience, and Meta's [pricing page](https://www.facebook.com/business/ads/pricing) says ad sets with an audience of at least 2 million "often see better performance".
- **Exclusions.** Meta [removed detailed targeting exclusions](https://developers.facebook.com/blog/post/2025/01/21/removal-of-detailed-targeting-exclusions/) in 2025, so exclusions now work mainly through custom audiences, such as your customer list, uploaded with consent.
- **Placements.** Read the placement breakdown before switching any off, and compare cost per qualified lead, not cost per click.

For instant forms, check the type. Meta's page on [instant form types](https://www.facebook.com/business/help/252352181957512) says the higher-intent form adds a review screen to "prevent receiving submissions from those people who are only marginally interested", though it runs only in mobile feeds. Add one qualifying question, such as budget, course or location.

## Are the creatives tired?

Meta tells you, if you look. On an ad set with one creative, the delivery column shows [Creative limited](https://www.facebook.com/business/help/1346816142327858) when cost per result is above your past ads but under twice theirs, and Creative fatigue at twice or more. For ads with 500 or more impressions, [ad relevance diagnostics](https://www.facebook.com/business/help/403110480493160) rank quality, engagement and conversion rate against competing ads.

Then judge ideas, not single ads, because Meta [groups look-alike ads](https://www.facebook.com/business/news/demystifying-creative-diversification) as variations of one creative. In the Meta ads our team ran for [Clarix Education](/case-studies/clarix) in its 2026 admission season, one idea, "Build your career", ran as eight ads and brought in 742 of the season's 1,466 lead-form enquiries, at ₹215 each against ₹262 across the 87 ads that brought enquiries in (Meta's count). If every live ad is a variation of one idea, the fix is new ideas, not new captions; our guide to [selling FMCG products online](/blog/how-to-sell-fmcg-products-online) covers testing 10 to 20 creatives.

## Do clicks land somewhere that converts?

Open each ad on a phone and follow it to the end. The page should repeat the ad's promise, load fast on mobile data and offer one clear action. Our [landing page checklist](/blog/landing-page-checklist) has 25 points, and 2.5 seconds for the largest element to load is the maximum we target on our own money pages.

If the ad opens WhatsApp, "messaging conversations started" includes every single "Hi": count two-way conversations and qualified leads instead, as our [click-to-WhatsApp guide](/blog/click-to-whatsapp-ads-guide) explains.

## Are the leads followed up?

This is where much of the money leaks, and Ads Manager can't see it.

- **Where leads go.** Instant-form leads can be downloaded for up to 90 days, Meta's page on [expired leads](https://www.facebook.com/business/help/1526849577619206) says, and its [advice on responding to leads](https://www.facebook.com/business/help/2246428158756947) is to capture them immediately through a connected CRM or Leads Center.
- **When ads run.** The same page recommends running lead ads "during your business hours" when leads need a quick reply. In our experience, an enquiry left overnight has usually spoken to a competitor by morning.
- **What happens next.** Trace 20 recent leads: reached or not, how fast, with what result. Our guide to [converting enquiries into admissions](/blog/convert-enquiries-into-admissions) sets out a WhatsApp-first routine and the connect rate to track.

Add [tracking parameters](https://www.facebook.com/business/help/357992214682464) to every instant form, so each lead reaches your CRM with its campaign attached. Xale, the CRM built by the team behind Marketlube, collects every submission from a connected form by itself, with its campaign, form, ad set and ad attached, as [xale.in describes it](https://www.xale.in/meta-lead-ads-crm).

## Is the budget paced to learn?

Each ad set needs a daily budget of about your cost per result × 50 ÷ 7, as our guide to [Meta ads budgets per day](/blog/meta-ads-budget-per-day) explains; compare that with what each one gets. With a cost per result goal, Meta's [minimum budget page](https://www.facebook.com/business/help/203183363050448) says the daily budget should be at least 5 times the goal. Then test the goal against what a lead is worth: our [cost per lead guide](/blog/cost-per-lead-benchmarks-india-uae) works out a break-even cost per lead from margin and close rate.

## What do Meta's reports hide?

1. **The counting rules.** A result is Meta's count under the ad set's [attribution setting](https://www.facebook.com/business/help/460276478298895): for website conversions, a link click within 1 or 7 days, a view within 1 day or another engagement within 1 day. Meta warns that results can't be compared across ad sets with different attribution models.
2. **The spread behind an average.** Clarix's lead-form ads launched in February cost ₹120 an enquiry, and those launched in May ₹374 (Meta's count, on the ads that brought enquiries in; the months come from each ad's name, so they're approximate). The season's ₹262 describes neither, so compare like with like.
3. **Results that aren't the same thing.** For [Drillshore Academy](/case-studies/drillshore-academy), a training institute in Kochi, course enquiries from its Meta ads cost ₹47 each and its own placement-drive job applications ₹5.67 each (Meta's count, on the campaigns that brought each in, to 4 Oct 2026). Added together they would describe neither, so keep each result in its own column.
4. **A lead isn't a buyer.** Cost per qualified lead and cost per sale come from your CRM, which is the referee.
5. **Opportunity score isn't performance.** Meta's [opportunity score](https://www.facebook.com/business/help/804913634782260) reflects the recommendations you've applied; Meta says to "judge performance based on your business goals".

## The 30-point checklist

Note a fix beside each failed check, then fix in this order: ownership and access (1 to 5), tracking (6 to 11), follow-up (24 to 27), structure and budget, then creatives and audiences.

| # | Check | Why it matters | The fix | More |
|---|---|---|---|---|
| 1 | The ad account is in your own business portfolio | An account created in another portfolio stays there | Open one in yours; give partners access | [Meta](https://www.facebook.com/business/help/915885887059947) |
| 2 | The pixel or dataset, Page and Instagram account are in your portfolio | They hold your data and audiences | Bring them into your portfolio, then share access | [Meta](https://www.facebook.com/business/help/1242256693745272) |
| 3 | Every user has a passkey or two-factor login, and none is inactive for 90 days | Bad actors target inactive and unprotected logins | Remove them until secured | [Meta](https://www.facebook.com/business/help/608572510632070) |
| 4 | Two people have full control; partners have only what they need | One locked-out admin stalls everything | Add a second admin | [Meta](https://www.facebook.com/business/help/442345745885606) |
| 5 | Billing carries the business's name and GSTIN; no restrictions showing | Invoices and tax credit follow the account | Update payment settings; clear restrictions | [Budgets and GST](/blog/meta-ads-budget-per-day) |
| 6 | Events reach Events Manager within 20 minutes | Missing events teach Meta nothing | Fix the tag or server connection | [Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/verifying-setup) |
| 7 | Pixel and Conversions API events are deduplicated | Double counting flatters results | Send one event ID and name from both | [Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events) |
| 8 | Event match quality is 6.0 or higher where possible | Unmatched events can't be credited | Send the click ID, plus hashed email and phone | [Meta](https://www.facebook.com/business/help/765081237991954) |
| 9 | Your domain is verified | It controls who edits your link previews and ads | Add the meta tag, file or DNS record | [Meta](https://www.facebook.com/business/help/286768115176155) |
| 10 | Each campaign optimises for the result you want | Meta finds whoever does the chosen event | Optimise for enquiries or sales, not clicks | [Offline conversions](/blog/offline-conversion-tracking) |
| 11 | CRM stages go back to Meta | Meta learns which leads bought | Upload stages daily | [Offline conversions](/blog/offline-conversion-tracking) |
| 12 | No ad set is stuck in "Learning limited" | It can't reach 50 results a week | Combine, widen or fund it | [Meta](https://www.facebook.com/business/help/269269737396981) |
| 13 | Your ad sets don't overlap | Overlap blocks spend and learning | Merge them; report with breakdowns | [Meta](https://www.facebook.com/business/help/537699989762051) |
| 14 | Significant edits are batched | Each one restarts learning | Plan changes weekly | [Meta](https://www.facebook.com/business/help/316478108955072) |
| 15 | Advantage+ settings are chosen on purpose | Defaults steer budget, audience and placements | Keep only the limits you need | [Meta ads in 2026](/blog/meta-ads-updates) |
| 16 | Ad sets you compare share one attribution setting | Models count results differently | Align them, or compare in your CRM | [Meta](https://www.facebook.com/business/help/460276478298895) |
| 17 | Location, language and hours match where you sell | Enquiries you can't serve still cost money | Set real limits | [Gulf NRIs](/blog/how-to-target-nris-facebook-ads) |
| 18 | Exclusions use custom audiences, with consent | Detailed targeting exclusions were removed | Exclude customer lists and past enquirers | [Meta](https://developers.facebook.com/blog/post/2025/01/21/removal-of-detailed-targeting-exclusions/) |
| 19 | Placements are judged on cost per qualified lead | A cheap click can be a poor lead | Read the breakdown before cutting | [Meta](https://www.facebook.com/business/help/264160060861852) |
| 20 | Instant forms are higher intent, with one qualifying question | Low-intent forms flood the team | Switch the type; add a question | [Meta](https://www.facebook.com/business/help/252352181957512) |
| 21 | No ad shows Creative limited or Creative fatigue | Fatigue raises cost per result | Add a materially different creative | [Meta](https://www.facebook.com/business/help/1346816142327858) |
| 22 | Live ads are distinct ideas | Meta groups look-alike ads | Brief new angles, formats and faces | [Meta](https://www.facebook.com/business/news/demystifying-creative-diversification) |
| 23 | Results are compared by idea as well as by ad | Winning ideas hide across ads | Name ads by idea and add them up | [Clarix Education](/case-studies/clarix) |
| 24 | The page matches the ad and loads in 2.5 seconds on a phone | The page sets your cost per lead | Fix headline, speed and form | [Landing pages](/blog/landing-page-checklist) |
| 25 | WhatsApp ads are judged on two-way chats and qualified leads | Started chats include every "Hi" | Track replies and outcomes in the CRM | [WhatsApp ads](/blog/click-to-whatsapp-ads-guide) |
| 26 | Leads reach a CRM within minutes | Downloads go back only 90 days | Connect a CRM or Leads Center | [Meta](https://www.facebook.com/business/help/1526849577619206) |
| 27 | Lead ads run when someone can reply; every lead has an owner | Slow replies lose enquiries | Schedule ads; assign each lead | [Follow-up](/blog/convert-enquiries-into-admissions) |
| 28 | Each ad set's budget covers cost per result × 50 ÷ 7 a day | Underfunded ad sets never learn | Fewer ad sets, or a more frequent event | [Budget per day](/blog/meta-ads-budget-per-day) |
| 29 | Your cost per lead target comes from margin and close rate | A benchmark isn't your break-even | Work out your break-even | [Cost per lead](/blog/cost-per-lead-benchmarks-india-uae) |
| 30 | Results are compared like for like, against the CRM | Seasons and settings move the numbers | Same months, same objective | [Meta ads in 2026](/blog/meta-ads-updates) |

*Our checklist, October 2026. "Meta" links go to Meta's own pages, read on 8 October 2026.*

## Frequently asked questions

### How often should you audit a Meta ads account?

Run the full checklist when you take over an account, before a season or a big budget increase, and whenever cost per result jumps for no clear reason. In between, check the quick items monthly: deduplication and match quality, creative fatigue, waiting leads and who has access.

### Can you audit your own account?

Yes. This checklist needs only Ads Manager, Events Manager and your lead records. Meta also has two built-in checks: opportunity score in Ads Manager, which ranks its recommendations, and Meta AI, which Meta said on 19 August 2026 can work with your ad campaigns to "audit and optimize campaigns". Neither knows your margins, and only your CRM knows which leads bought.

### Who should own the ad account?

The business that pays for the ads, in its own business portfolio, with the agency or freelancer given partner access. Meta's help page says an ad account created in a business portfolio stays there permanently, so an account an agency creates in its own portfolio can't later move to yours. Keep the pixel or dataset, the Page and the Instagram account in your portfolio too.

## Get a second pair of eyes on your account

Run the checklist once and you'll see which area costs you most. If you'd like Fidal P, our co-founder, to go through it with you, [book an ads audit consultation](/people/fidal-p#topic-ads-audit): one paid hour, online or at our office in Calicut, free for Marketlube clients, with a written action plan within 24 hours. If you'd rather hand over the account, [send us a brief](/contact).
