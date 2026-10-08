# Ranking evidence, 7 Oct 2026 (Google, the founder's own search)

One screenshot sent by the founder on 7 Oct 2026 ("this is the screenshot btw"), for his request to rank for "best academy marketing agency in kerala" and to show that Google lists Xale for academies.

**Context:** Chrome on the founder's MacBook (3360 × 2100 PNG, Retina), signed in to Google. Time from the file name (Screenshot 2026-10-07 at 3.34.32 PM), so 15:34 IST. Google's location line is not in the screenshot, so no place is claimed.

| # | File (original, git-ignored) | SHA-256 | Query (as typed) | Brand | What the screenshot shows | Claim on the site |
|---|---|---|---|---|---|---|
| 1 | `google-best-academy-crm-2026-10-07-1534.png` | `d2c2258de9d246db2b0aae6585a27725a7a00da82b02c66bf27c7446c1887d96` | best academy crm | Xale CRM | **Scrolled a little** (sticky search box; no tab row; the ad's top is cut off): one sponsored result (sitelinks "Schedule a Demo", "Request Pricing", "Our Reviews", "Top Features"; no advertiser name visible), "Hide sponsored result", then **Xale CRM** (`https://www.xale.in/best-academy-crm`, "Best Academy CRM 2026: Xale CRM for Institutes"), then Groweon and telecrm.in | On Google's first page for "best academy crm", as the first result after the sponsored one (7 Oct 2026). No exact position: the screenshot doesn't show the top of the results (the wording rule of 2 Oct) |

**Crop on the site:** `public/case-studies/xale/serp-best-academy-crm-2026-10-07.webp`, 1500 × 923: the search box with the query, the sponsored block (no advertiser name in view) and Xale's result. No browser tabs, address bar, the "Claude started debugging this browser" banner or the account picture.

**The page that ranked:** `https://www.xale.in/best-academy-crm` (the result's URL in the screenshot).

**Why "first page" (re-checked 7 Oct 2026 against the original, SHA-256 above):** the address bar shows a query typed into Google's search box (`q=best+academy+crm`, `rlz`, `oq=best+academy+crm`, `gs_lcrp`) with no page parameter in view (the URL is cut off at the right edge), the same shape as the 2 Oct screenshots. **Why "the first result after the sponsored one", not "the first result":** the page is scrolled, so anything above the sponsored block is out of the frame; Xale's result is directly under "Hide sponsored result", and that is all the screenshot proves. Never "#1", "top", "first on Google" or a place.

## Where the crop is used (7 Oct 2026, branch `content/academy`)

| Page | How |
|---|---|
| `/case-studies/xale` | A verified ranking row: "best academy crm", "On Google's first page", page `/best-academy-crm`, note "The first result after the sponsored one", label "Seen on Google · 7 Oct 2026", captured "7 Oct 2026, 15:34 IST" (`serpOct7` in `src/content/case-studies.ts`). The "Seen on Google" intro names Kerala only when every screenshot shows it, so it no longer does on this study |
| `/blog/coaching-centre-marketing-strategy` (E6) | A figure under "Where should every enquiry go?", registered with its size in `src/content/blog-figures.ts`, captioned with the search, the time and the crop |
| `/industries/education` | Text only: the FAQ "What does one team handle, and where do the enquiries go?", linking `/case-studies/xale` |
| `/people/althameem-ali` | Text only: verified rows are listed there by themselves |

The reported row "best crm for academies" on the Xale case study is a different query and stays reported.
