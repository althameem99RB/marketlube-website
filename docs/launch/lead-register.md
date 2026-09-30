# Lead register: a 5-minute setup for PENDING #30 (N1)

**Written:** 30 Sep 2026 (Phase B launch packs). **Blocks the cutover:** yes (SEO-V2 §4A). **Who:** the founder, or anyone with the company's Google Workspace login. **Script:** `docs/launch/lead-register.gs`.

**Why it matters:** on Vercel Hobby the server logs last one hour, so without a register a lead that failed to email leaves no trace. With `LEAD_WEBHOOK_URL` set, the contact route sends every accepted lead to this sheet as one row, right after answering the visitor (it never slows the form down). The sheet is also where "organic leads a month" (SEO-V2 §7) gets counted, by source and market.

**What a row holds:** id, time, market, services, budget, attribution, name, email, phone, emailed, market_from, reply_on, form (the route's order), then each attribution field in its own column (UTM tags, click ids, referrer, landing page, form page), a `source` column worked out the same way as the lead email, the time in IST, and three empty columns for people: `status`, `owner`, `notes`. The visitor's message is **not** in the sheet; the email carries it.

---

## Setup (5 steps)

1. **Create the sheet in the company account.** In the Google Workspace account that owns `hello@marketlube.in` (not a personal Gmail; the privacy policy says the register lives "in our own business account"), open Google Sheets and create a blank sheet named `Marketlube lead register`. Share it only with the people who read the leads inbox.
2. **Paste the script.** In the sheet: Extensions → Apps Script. Delete what's in `Code.gs`, paste the whole of `docs/launch/lead-register.gs`, and save. Optional but recommended: Project Settings (the gear) → Script properties → add `LEAD_TOKEN` with a long random value (for example the output of `openssl rand -hex 16`).
3. **Deploy it as a web app.** Deploy → New deployment → Select type: **Web app**. Description `lead register v1`. Execute as: **Me**. Who has access: **Anyone** (the site posts without a Google login; the long URL and the token keep strangers out). Deploy, approve the permissions it asks for, and copy the **Web app URL** (it ends in `/exec`).
4. **Send the URL.** If you set a token, add it to the end: `https://script.google.com/macros/s/…/exec?token=<LEAD_TOKEN>`. Send that whole line to the build session, or paste it yourself in Vercel → `marketlube-redesign` → Settings → Environment Variables → **Production** → `LEAD_WEBHOOK_URL`, then redeploy (env changes need a fresh build).
5. **Test it.** Submit one real lead on the review link's `/contact` (the runbook's "one real test lead", §4.2). Within a minute a row appears in the `Leads` tab, with its id matching the email subject. Mark its `status` as `test`. If no row appears, see "Troubleshooting".

The first lead creates the `Leads` tab and its header row by itself.

## Check it without the site (optional)

```bash
URL='https://script.google.com/macros/s/…/exec?token=…'
curl -sL -X POST -H 'Content-Type: application/json' \
  -d '{"id":"ML-TEST-0001","time":"2026-10-01T04:30:00.000Z","market":"india","services":["grow"],"budget":"not-given","attribution":{"utm_source":"test"},"name":"Test lead","email":"not-given","phone":"not-given","emailed":false,"market_from":"none","reply_on":"email","form":"pick-v1"}' \
  "$URL"
# expected: {"ok":true,"id":"ML-TEST-0001"}; a second identical call answers "duplicate": true
```
Opening the URL in a browser shows `{"ok":true,"service":"marketlube-lead-register"}` and no data.

## What the script protects against

- **Strangers posting rows:** with `LEAD_TOKEN` set, a request without the right `?token=` writes nothing.
- **Formula injection:** every value is stored as text, so a name typed as `=IMPORTXML(…)` stays text. Phone numbers keep their `+`.
- **Double rows:** a lead id already in column A isn't written again.
- **Form changes:** a new field from the route gets its own column at the end; existing columns never move.
- **Retention:** `purgeOld()` deletes rows older than 24 months, matching the privacy policy. To run it monthly: Apps Script → Triggers → Add trigger → `purgeOld` → Time-driven → Month timer.

## Troubleshooting

- **No row, and Vercel's log shows `[lead] register webhook answered 4xx/5xx`:** the URL is wrong or the deployment was deleted. Redeploy (Deploy → Manage deployments) and update `LEAD_WEBHOOK_URL`.
- **No row and no warning in the log:** Apps Script always answers "200", even when it refuses, so a wrong token looks like success to the site. Check the token in the URL matches `LEAD_TOKEN` exactly.
- **`[lead] register webhook failed … TimeoutError`:** the route waits 3 seconds, and a sleeping Apps Script can take longer to wake. The row is usually written anyway; check the sheet. If it happens often, tell the build session (the timeout is in `registerLead` in `src/app/api/contact/route.ts`).
- **Editing the script later:** Deploy → Manage deployments → edit the existing deployment → Version: New version. That keeps the same URL. A *new deployment* gets a new URL and needs a new `LEAD_WEBHOOK_URL`.

## Weekly (the 30-minute slot, `docs/launch/scorecard.md` §5)

Count this week's rows against this week's lead emails: they should match. Fill in `status` (new, replied, qualified, won, lost, spam) and `owner` for every row. The monthly scorecard reads leads by `source` and `market` from here.
