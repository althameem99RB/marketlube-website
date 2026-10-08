# Measurement setup: GA4, Clarity, Search Console and Bing (N2)

**Written:** 30 Sep 2026 (Phase B launch packs). **For:** PENDING **#2** (GA4 and Clarity IDs), **#33** (GA4 retention 14 months) and **#32** (Search Console and Bing access). All three block the cutover (SEO-V2 §4A). **Time:** about 45 minutes for the founder, in the company Google account.
**Rules:** PRACTICES §9 (measurement live at launch; a lead is a submitted form, a WhatsApp conversation or a call, not a click) and §8 (AI referrals tracked); EXECUTION-PLAN §7; CUTOVER-RUNBOOK §4.2, §6.3 and §6.4.

**What the site already does** (`src/components/analytics/`): nothing loads before consent. After "Accept", gtag.js runs with Consent Mode v2 (analytics granted, every ad signal denied, IP anonymised) and Clarity gets its consent signal. Tags load only on `marketlube.in` itself, never on the review link. Events sent:

| Event | When | Parameters | Counts as |
|---|---|---|---|
| `generate_lead` | the contact form was accepted by the server (email mode only, see below) | `market` (guessed), `services` (grow / brand / build / not-sure), `budget` (`not-given`) | **a lead** |
| `whatsapp_click` | a tap on our WhatsApp number, a brief the contact form handed to WhatsApp (`link_location` = `contact-form`), or a request the consultation form handed to WhatsApp (`consult-form`; the direct rows under that form are `consult`) | `link_location` | lead intent (a proxy) |
| `call_click` | a tap on a `tel:` link | `link_location` | lead intent (a proxy) |
| `email_click` | a tap on a `mailto:` link | `link_location` | lead intent (a proxy) |
| `consult_request` | the consultation form (consultant release: `/people/fidal-p`, `/people/althameem-ali`, `/business-consultation`) handed a request to WhatsApp, beside its `whatsapp_click` (`consult-form`); never for a filled honeypot | `consult_with` (fidal / althameem / both / undecided), `topic_count`, `topics` (the topic slugs, left out past 100 characters), `business_age`, `team_size`, `crm` (yes / not-yet / unset), `crm_tools` (left out past 100 characters), `session` (online / office / unset), `client` (yes / no), `page_path`. The choices ticked only, never the name, brand, website, the other tool's name or the note | consultation intent (a proxy) |
| `share` | the blog's share-to-WhatsApp | `method`, `content_type`, `item_id` | **not** a lead |

Clarity also receives a `lead` event on each accepted form (email mode), and a `consult` event with each `consult_request`.

**WhatsApp mode (now).** Since 2 Oct 2026 the contact form's Send hands the brief to WhatsApp (`site.contact.mode` = `"whatsapp"` in `src/content/site.ts`): nothing reaches our server, so the form never fires `generate_lead` and writes no register row. Each brief shows as one `whatsapp_click` with `link_location` = `contact-form` (already a key event): intent, because the visitor still has to press send in WhatsApp. The chats that arrive are the leads, logged by hand in the register (`form` = `whatsapp`, `docs/launch/lead-register.md`). `generate_lead`, the Clarity `lead` event and the automatic register row come back when the mode goes back to `"email"` (Resend set up). The consultation form hands off to WhatsApp in both modes (it has no email mode): each request is one `whatsapp_click` (`consult-form`) and one `consult_request`, and the chat that arrives is logged by hand with `form` = `consultation`.

---

## 1. Google Analytics 4 (#2, #33)

1. **Property.** analytics.google.com → Admin → Create → Property. Name `Marketlube (marketlube.in)`, time zone **India (GMT+05:30)**, currency **Indian rupee**. Business details: honest size band; objective "Generate leads".
2. **Web stream.** Data streams → Web → `https://marketlube.in`, name `marketlube.in`. Copy the **Measurement ID** (`G-…`): this is `NEXT_PUBLIC_GA4_ID`.
3. **Enhanced measurement** (the stream's gear): keep page views, scrolls, outbound clicks and file downloads. **Turn off "Form interactions"**: the site counts the form itself (`whatsapp_click` with `link_location` `contact-form` in WhatsApp mode, `generate_lead` only when the server accepts the lead in email mode), and GA4's automatic `form_submit` would count invalid, failed and fallback submissions too. Site search off (the site has none).
4. **Retention (#33).** Admin → Data collection and modification → Data retention → Event data retention **14 months**. Save. The privacy policy promises "no more than 14 months", and the default is 2 months, so this step is not optional.
5. **Key events.** Admin → Data display → Events → "Create key event" (or mark the event once it has fired): `generate_lead`, `whatsapp_click`, `call_click`, `email_click`, and `consult_request` (consultant release). **Not** `share`. In reports, count leads from the register (`docs/launch/lead-register.md`), with `generate_lead` as the cross-check in email mode; in WhatsApp mode the form fires no `generate_lead`, and its briefs show as `whatsapp_click` (`contact-form`). The three click events and `consult_request` are intent, reported beside the register and never added into "leads".
6. **Custom dimensions** (Admin → Custom definitions → Create, scope Event): `market`, `services`, `link_location`; for `consult_request` also `consult_with`, `topic_count`, `topics`, `business_age`, `team_size`, `crm`, `crm_tools`, `session` and `client`. Without them the event parameters can't be used in reports.
7. **Internal traffic.** On the office Wi-Fi, search "what is my IP" and note the address. Stream → Configure tag settings → Define internal traffic → rule `office`, IP address equals that address. Then Admin → Data filters → "Internal traffic" → leave it in **Testing** for a day, check in DebugView that office visits carry the filter, then set it **Active**. Add the founders' home IPs the same way if they work from home often.
8. **AI assistants channel** (PRACTICES §8). Admin → Data display → Channel groups → Create new channel group, name `Marketlube channels` (it starts as a copy of the default). Add channel `AI assistants` with the condition **Source matches regex**:
   ```
   ^(.*\.)?(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|bard\.google\.com|copilot\.microsoft\.com|claude\.ai|meta\.ai|chat\.deepseek\.com|grok\.com)$
   ```
   **OR** Medium exactly matches `ai-assistant` (GA4's own label, see the note below). **Move it above "Referral"** (channels are matched top-down; below Referral it never catches anything), and above GA4's "AI Assistant" channel if the copy includes it, so one row holds every assistant visit. Save, then use this group in Traffic acquisition reports.

   **4 Oct 2026: fix the live group. Founder task, or a Chrome agent in the founder's signed-in browser; not done yet.** The group went live on 2 Oct with `(^|\.)(chatgpt\.com|…|chat\.deepseek\.com)$`. GA4 matches a regex against the whole value ("Google Analytics supports full regex by default. This means that, without adding metacharacters, the expression only returns exactly matching values", [Google's regex help](https://support.google.com/analytics/answer/1034324), read 4 Oct 2026), so that pattern counts only the bare hostnames: `www.perplexity.ai` or any other subdomain falls through to Referral. Replace it with the pattern above (any subdomain, plus `grok.com`; the anchors keep "notchatgpt.com" out even where a tool matches partially) and add the Medium condition. Why the Medium condition:
   - **GA4's default "AI Assistant" channel** ([release note of 13 May 2026](https://support.google.com/analytics/answer/9164320); [definition](https://support.google.com/analytics/answer/9756891), both read 4 Oct 2026): when the referrer is on Google's list of assistants (it names ChatGPT, Gemini, DeepSeek, Copilot and Grok; the full list isn't published), GA4 sets the medium to `ai-assistant` and the campaign to `(ai-assistant)`. Google's AI Overviews and AI Mode are not in it; they stay under Organic Search. Matching that medium lets our channel take Google's list as well, while the regex catches assistants Google doesn't list: Search Engine Journal reported on 15 Jul 2026 that Perplexity still lands in Referral.
   - Keep reporting from `Marketlube channels`, and glance at the default group's AI Assistant row each month as a cross-check.
   - C15 (`track-ai-traffic-ga4`, goes live 30 Oct 2026) already prints the corrected pattern above, under "the channel group and reports below are the ones we run on marketlube.in" (its line 16), and adds "We are moving our own group to it." So change the live group before 30 Oct (FOUNDER-CHECKLIST R15-25). If that isn't done by then, hold C15 or edit its line 16; once it is done, the "moving" line can say so.
9. **Google signals:** leave off. The site denies ad storage anyway, and nothing here needs demographics.
10. **Search Console link** (after §3): Admin → Product links → Search Console links → Link → the `marketlube.in` domain property → the web stream.
11. **Access:** add the build session's reviewer email as **Viewer** only if the founder wants reports pulled; nobody else gets Editor.

## 2. Microsoft Clarity (#2)

1. clarity.microsoft.com → New project → name `marketlube.in`, site `https://marketlube.in`. Settings → Overview → copy the **Project ID**: this is `NEXT_PUBLIC_CLARITY_ID`. Skip the install snippet; the site loads Clarity itself after consent.
2. **Google Analytics integration:** Settings → Setup → Google Analytics → connect the GA4 property above (same Google account). Clarity then adds session links to GA4.
3. **Masking:** keep **Balanced** (the default). The contact form and the consultation form are masked in the site's code as well (`data-clarity-mask`), and no link on the page ever carries what a visitor typed: Clarity's click events record a clicked link's address whatever the masking, so the forms' WhatsApp and email links point at the bare number and address, and the brief or request opens only when they are clicked.
4. **IP blocking:** Settings → IP blocking → add the office IP from §1 step 7.
5. Recordings are kept 30 days by Clarity (favourites longer). Nothing to change.

## 3. Search Console (#32): the default, so nobody has to find the old owner

A `google-site-verification=…` TXT record already sits on marketlube.in (runbook §1), owned by an unknown Google account. **Default recorded 30 Sep 2026:** don't hunt for it.

1. From the founder's own Google account (two-factor on), search.google.com/search-console → Add property → **Domain** → `marketlube.in`. Google shows a new TXT value.
2. GoDaddy → DNS → add a **second** TXT record on `@` with that value (TTL 600 is fine). **Don't delete or edit the existing TXT record, and don't touch MX, SPF or DMARC** (mail runs on this zone, runbook §1).
3. Press Verify (it can take a few minutes to an hour). Every verified owner of a domain property sees its full data, including the history, so nothing is lost by not finding the first owner.
4. Settings → Users and permissions shows every verified owner. If the other one is unknown or belongs to a former contractor, the founder can remove it later by deleting that TXT record, once his own verification is in place.
5. Also add the URL-prefix property `https://www.marketlube.in/` (it verifies through the domain property). **Keep it 90 days after the cutover** (runbook §6.4): it shows the old `www` URLs dropping out.
6. **Before DNS moves** (runbook §4.2): export Pages → Indexed for the `www` property, and Performance → Search results for the last 16 months (queries and pages) as CSV into `docs/research/baseline/`. That is B2's month 0 and the old-URL list for runbook §9.
7. Settings → Associations → link the GA4 property (or do it from GA4, §1 step 10).

The site can also carry a verification meta tag (`NEXT_PUBLIC_GSC_VERIFICATION`), but the TXT record covers the whole domain and needs no deploy, so leave the variable unset.

## 4. Bing Webmaster Tools (#32)

1. bing.com/webmasters → sign in with the **same Google account** → "Import from Google Search Console". Bing copies the verified sites and sitemaps; no separate verification. (`NEXT_PUBLIC_BING_VERIFICATION` is only needed if the import isn't used.)
2. At T-0: submit `https://marketlube.in/sitemap.xml`, send the 15 runbook URLs through URL Submission, then run IndexNow (`docs/launch/indexnow.md`).
3. Bing feeds Copilot, so its index counts for AI answers (PRACTICES §8).

## 5. The values to hand over

| Variable (Vercel → `marketlube-redesign` → Production) | Value | From |
|---|---|---|
| `NEXT_PUBLIC_GA4_ID` | `G-…` | §1 step 2 |
| `NEXT_PUBLIC_CLARITY_ID` | the project ID (letters and digits) | §2 step 1 |
| `NEXT_PUBLIC_GSC_VERIFICATION` | leave unset (TXT verification) | §3 |
| `NEXT_PUBLIC_BING_VERIFICATION` | leave unset (imported) | §4 |

Both IDs are public by nature (they appear in every page's scripts). Send them to the build session, or paste them yourself and redeploy: `NEXT_PUBLIC_…` values are read at build time.

## 6. Proving it works (runbook §6.3, at T-0)

1. Private window on `https://marketlube.in/` → Accept → GA4 Realtime shows the visit; Clarity shows a live session within a few minutes.
2. Another private window → Decline → nothing loads (the browser's network panel shows no `googletagmanager` or `clarity.ms` request).
3. One real brief through `/contact` → WhatsApp opens to +91 90616 63675 with every field (name, needs, WhatsApp, email, page, message); DebugView shows `whatsapp_click` (`link_location` `contact-form`) and no `generate_lead`; send it, and log the chat in the register. (Email mode instead: the email arrives, the register row appears with source and market, and DebugView shows `generate_lead`.)
4. One consultation request from `/business-consultation` (consultant release) → WhatsApp opens to the same number with every answer typed in; DebugView shows `whatsapp_click` (`link_location` `consult-form`) and `consult_request` with the choices ticked and none of the typed answers; one Clarity recording of the form shows its inputs masked.
5. Tap WhatsApp, call and email once each → `whatsapp_click`, `call_click`, `email_click` in DebugView.
6. After 24 to 48 hours: the key events show under Reports → Engagement → Key events, and the "AI assistants" channel exists (it stays empty until someone arrives from an assistant).
7. **Landing pages (since 8 Oct 2026; 1 to 7 Oct had 4 of 50 sessions with landing page "(not set)").** Every GA4 session now opens with a `page_view` (`src/components/analytics/ga-session.ts`, unit test `scripts/ga-session.test.mjs` in `npm test`). In DebugView: (a) private window → open a blog post, scroll until the banner asks → Accept: the first event is `page_view` for that post. (b) The 30-minute restart without waiting: in that tab's console run `const real = Date.now; Date.now = () => real() + 31 * 60_000;`, then click on empty page space: a new `page_view` for the page arrives before anything else (the guard's; after a real 31-minute gap gtag.js also opens a new session on it, `session_start`). Reload to undo. (c) Another private window → Decline: `window.dataLayer` stays `undefined` and the network panel shows nothing to googletagmanager.com or google-analytics.com, before and after a 31-minute clock jump. A week after the release, Reports → Engagement → Landing page should show no "(not set)" row for new sessions.

## 7. What gets reported (monthly scorecard, `docs/launch/scorecard.md`)

- **Leads:** register rows by `source` and `market`, with `generate_lead` as the GA4 cross-check in email mode. WhatsApp conversations (in WhatsApp mode, every contact-form brief too) and calls are logged by hand in the register (`form` = `whatsapp` or `call`, and `consultation` for a consultation request), because a click is not a conversation; `whatsapp_click` with `link_location` `contact-form` counts briefs handed to WhatsApp, not chats that arrived, and `consult_request` counts consultation requests the same way.
- **Organic share:** leads whose source is google / bing / an AI assistant with medium organic or referral.
- **AI assistants:** sessions and key events in the "AI assistants" channel, next to the monthly prompt check (`docs/research/ai-prompts.md`).
